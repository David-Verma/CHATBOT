import { BaseAIAdapter } from './baseAdapter.js';

export class GeminiAdapter extends BaseAIAdapter {
  constructor(apiKey, defaultModel = 'gemini-1.5-flash') {
    super(apiKey, defaultModel);
  }

  mapModelName(requested) {
    if (!requested) return 'gemini-1.5-flash';
    const lower = requested.toLowerCase();
    if (lower.includes('pro')) return 'gemini-1.5-pro';
    return 'gemini-1.5-flash';
  }

  async streamCompletion(messages, options, onChunk, onDone, onError) {
    let fullText = '';
    const rawModel = options.model || this.defaultModel;
    const modelName = this.mapModelName(rawModel);
    try {
      if (!this.apiKey) {
        const error = new Error('GEMINI_API_KEY is not configured on the server.');
        error.code = 'AI_NOT_CONFIGURED';
        throw error;
      }

      const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:streamGenerateContent?alt=sse&key=${this.apiKey}`;


      // Convert standard messages format to Gemini contents
      const contents = messages
        .filter((m) => m.role !== 'system')
        .map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }],
        }));

      const systemMessage = messages.find((m) => m.role === 'system');
      const bodyPayload = {
        contents,
        generationConfig: {
          temperature: options.temperature ?? 0.7,
          maxOutputTokens: options.maxTokens || 512,
        },
      };

      if (systemMessage) {
        bodyPayload.systemInstruction = {
          parts: [{ text: systemMessage.content }],
        };
      }

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), options.timeoutMs || 120000);
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyPayload),
        signal: controller.signal,
      });

      clearTimeout(timeout);

      if (!response.ok) {
        const errText = (await response.text()).trim().slice(0, 2000);
        const error = new Error(`Google Gemini request failed (HTTP ${response.status}): ${errText || 'empty response'}`);
        error.status = response.status;
        error.code = response.status === 429 ? 'AI_RATE_LIMITED' : 'AI_PROVIDER_ERROR';
        throw error;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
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

          try {
            const json = JSON.parse(trimmed.slice(6));
            const candidate = json.candidates?.[0];
            const textChunk = candidate?.content?.parts?.[0]?.text || '';
            if (textChunk) {
              fullText += textChunk;
              onChunk(textChunk);
            }
          } catch (e) {
            // ignore JSON parse for incomplete chunk
          }
        }
      }

      onDone(fullText, { provider: 'gemini', model: modelName });
    } catch (err) {
      if (fullText.trim()) {
        onDone(fullText, { provider: 'gemini', model: modelName });
        return;
      }
      if (err.name === 'AbortError') {
        try { err.code = 'AI_TIMEOUT'; } catch {}
      }
      onError(err);
    }
  }
}
