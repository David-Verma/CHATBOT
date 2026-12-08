import { BaseAIAdapter } from './baseAdapter.js';

export class OpenAIAdapter extends BaseAIAdapter {
  constructor(apiKey, defaultModel = 'gpt-4o') {
    super(apiKey, defaultModel);
  }

  async streamCompletion(messages, options, onChunk, onDone, onError) {
    try {
      if (!this.apiKey) {
        throw new Error('OPENAI_API_KEY is not configured on the server.');
      }

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: options.model || this.defaultModel,
          messages,
          temperature: options.temperature ?? 0.7,
          stream: true,
        }),
      });

      if (!response.ok) {
        await response.text();
        const error = new Error('OpenAI request failed.');
        error.status = response.status;
        error.code = response.status === 429 ? 'AI_RATE_LIMITED' : 'AI_PROVIDER_ERROR';
        throw error;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let fullText = '';
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop(); // keep last incomplete line

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed || !trimmed.startsWith('data: ')) continue;
          if (trimmed === 'data: [DONE]') break;

          try {
            const json = JSON.parse(trimmed.slice(6));
            const delta = json.choices?.[0]?.delta?.content || '';
            if (delta) {
              fullText += delta;
              onChunk(delta);
            }
          } catch (e) {
            // ignore parse glitch for SSE comment
          }
        }
      }

      onDone(fullText, { provider: 'openai', model: options.model || this.defaultModel });
    } catch (err) {
      onError(err);
    }
  }
}
