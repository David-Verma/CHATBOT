import { BaseAIAdapter } from './baseAdapter.js';

export class OpenAICompatibleAdapter extends BaseAIAdapter {
  constructor({ apiKey, provider, endpoint, defaultModel, headers = {} }) {
    super(apiKey, defaultModel);
    this.provider = provider;
    this.endpoint = endpoint;
    this.headers = headers;
  }

  async streamCompletion(messages, options, onChunk, onDone, onError) {
    let fullText = '';
    const targetModel = options.model || this.defaultModel;
    try {
      if (!this.apiKey) {
        const error = new Error(`${this.provider} API key is not configured.`);
        error.code = 'AI_NOT_CONFIGURED';
        throw error;
      }

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), options.timeoutMs || 120000);
      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
          ...this.headers,
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: targetModel,
          messages,
          temperature: options.temperature ?? 0.7,
          max_tokens: options.maxTokens || 512,
          stream: true,
        }),
      });

      clearTimeout(timeout);

      if (!response.ok) {
        const responseBody = (await response.text()).trim().slice(0, 2000);
        const error = new Error(
          `${this.provider} request failed (HTTP ${response.status}): ${responseBody || 'empty response body'}`
        );
        error.status = response.status;
        error.code = response.status === 429 ? 'AI_RATE_LIMITED' : 'AI_PROVIDER_ERROR';
        throw error;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        let done, value;
        try {
          const res = await reader.read();
          done = res.done;
          value = res.value;
        } catch (readErr) {
          if (fullText.trim()) break; // Complete cleanly if stream ended after emitting
          throw readErr;
        }
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed || !trimmed.startsWith('data: ')) continue;
          if (trimmed === 'data: [DONE]') continue;
          try {
            const data = JSON.parse(trimmed.slice(6));
            const text = data.choices?.[0]?.delta?.content || '';
            if (text) {
              fullText += text;
              onChunk(text);
            }
          } catch {
            // Ignore incomplete SSE records.
          }
        }
      }

      onDone(fullText, { provider: this.provider, model: targetModel });
    } catch (error) {
      if (fullText.trim()) {
        onDone(fullText, { provider: this.provider, model: targetModel });
        return;
      }
      if (error.name === 'AbortError') error.code = 'AI_TIMEOUT';
      onError(error);
    }
  }
}
