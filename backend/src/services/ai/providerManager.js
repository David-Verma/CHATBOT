import { ENV } from '../../config/env.js';
import { GeminiAdapter } from './geminiAdapter.js';
import { OpenAICompatibleAdapter } from './openaiCompatibleAdapter.js';

function isTransient(error) {
  if (error.code === 'AI_RATE_LIMITED' || error.code === 'AI_TIMEOUT') return true;
  return [408, 409, 425, 429, 500, 502, 503, 504].includes(error.status);
}

export function getConfiguredModels() {
  const models = [];
  if (ENV.GROQ_API_KEY) {
    models.push({
      id: 'groq',
      provider: 'groq',
      name: 'Groq (LLaMA / OSS)',
      model: ENV.GROQ_MODEL || 'openai/gpt-oss-20b',
      tag: 'Ultra Fast',
      badge: 'Groq',
      desc: 'High-speed open inference engine',
      isConfigured: true,
    });
  }
  if (ENV.GEMINI_API_KEY) {
    models.push({
      id: 'gemini-3.6-flash',
      provider: 'gemini',
      name: 'Gemini 3.6 Flash',
      model: 'gemini-3.6-flash',
      tag: 'Fast Multimodal',
      badge: 'Gemini',
      desc: 'Fast reasoning & coding',
      isConfigured: true,
    });
  }
  if (ENV.OPENROUTER_API_KEY) {
    models.push({
      id: 'openrouter',
      provider: 'openrouter',
      name: 'OpenRouter',
      model: ENV.OPENROUTER_MODEL || 'meta-llama/llama-3.3-70b-instruct:free',
      tag: 'Multi-Model',
      badge: 'OpenRouter',
      desc: 'Aggregated cloud models',
      isConfigured: true,
    });
  }
  if (ENV.MISTRAL_API_KEY) {
    models.push({
      id: 'mistral',
      provider: 'mistral',
      name: 'Mistral AI',
      model: ENV.MISTRAL_MODEL || 'mistral-small-latest',
      tag: 'European Frontier',
      badge: 'Mistral',
      desc: 'High precision open-weight reasoning',
      isConfigured: true,
    });
  }
  return models;
}

function createProviders(requestedModel) {
  const available = {};

  if (ENV.GROQ_API_KEY) {
    available.groq = {
      key: 'groq',
      adapter: new OpenAICompatibleAdapter({
        apiKey: ENV.GROQ_API_KEY,
        provider: 'groq',
        endpoint: 'https://api.groq.com/openai/v1/chat/completions',
        defaultModel: ENV.GROQ_MODEL || 'openai/gpt-oss-20b',
      }),
      model: ENV.GROQ_MODEL || 'openai/gpt-oss-20b',
    };
  }

  if (ENV.GEMINI_API_KEY) {
    const geminiModel = requestedModel && requestedModel.startsWith('gemini') ? requestedModel : (ENV.GEMINI_MODEL || 'gemini-3.6-flash');
    available.gemini = {
      key: 'gemini',
      adapter: new GeminiAdapter(ENV.GEMINI_API_KEY, geminiModel),
      model: geminiModel,
    };
  }

  if (ENV.MISTRAL_API_KEY) {
    const mistralModel = requestedModel && requestedModel.startsWith('mistral') ? requestedModel : (ENV.MISTRAL_MODEL || 'mistral-small-latest');
    available.mistral = {
      key: 'mistral',
      adapter: new OpenAICompatibleAdapter({
        apiKey: ENV.MISTRAL_API_KEY,
        provider: 'mistral',
        endpoint: 'https://api.mistral.ai/v1/chat/completions',
        defaultModel: ENV.MISTRAL_MODEL || 'mistral-small-latest',
      }),
      model: mistralModel,
    };
  }

  if (ENV.OPENROUTER_API_KEY) {
    const openRouterModel = requestedModel && requestedModel.startsWith('openrouter')
      ? (requestedModel.includes(':') ? requestedModel.split(':')[1] : ENV.OPENROUTER_MODEL)
      : (ENV.OPENROUTER_MODEL || 'meta-llama/llama-3.3-70b-instruct:free');

    available.openrouter = {
      key: 'openrouter',
      adapter: new OpenAICompatibleAdapter({
        apiKey: ENV.OPENROUTER_API_KEY,
        provider: 'openrouter',
        endpoint: 'https://openrouter.ai/api/v1/chat/completions',
        defaultModel: ENV.OPENROUTER_MODEL,
        headers: {
          'HTTP-Referer': ENV.CLIENT_URL,
          'X-Title': 'NEXA AI',
        },
      }),
      model: openRouterModel,
    };
  }

  // Determine requested preference cleanly without breaking fallback
  let preferred = null;
  if (requestedModel) {
    if (requestedModel === 'groq' || requestedModel.startsWith('groq') || requestedModel === ENV.GROQ_MODEL) {
      preferred = 'groq';
    } else if (requestedModel.startsWith('gemini') || requestedModel === 'gemini') {
      preferred = 'gemini';
    } else if (requestedModel.startsWith('mistral') || requestedModel === 'mistral') {
      preferred = 'mistral';
    } else if (requestedModel === 'openrouter' || requestedModel.startsWith('openrouter') || requestedModel === ENV.OPENROUTER_MODEL) {
      preferred = 'openrouter';
    }
  }

  // Base fallback order: Groq -> Gemini -> Mistral -> OpenRouter
  const baseOrder = ['groq', 'gemini', 'mistral', 'openrouter'];
  let order = [...baseOrder];

  if (preferred && baseOrder.includes(preferred)) {
    order = [preferred, ...baseOrder.filter((k) => k !== preferred)];
  }

  return order.map((key) => available[key]).filter(Boolean);
}

export class AIProviderManager {
  constructor(requestedModel) {
    this.requestedModel = requestedModel;
    this.providers = createProviders(requestedModel);
  }

  async streamCompletion(messages, options, onChunk, onDone, onError) {
    if (this.providers.length === 0) {
      const error = new Error('No AI provider is configured on the server.');
      error.code = 'AI_NOT_CONFIGURED';
      onError(error);
      return;
    }

    let lastError = null;
    for (const provider of this.providers) {
      let emitted = false;
      const result = await new Promise((resolve) => {
        provider.adapter.streamCompletion(
          messages,
          { ...options, model: provider.model },
          (chunk) => {
            emitted = true;
            onChunk(chunk);
          },
          (text, metadata) => {
            onDone(text, metadata || { provider: provider.key, model: provider.model });
            resolve('done');
          },
          (error) => {
            lastError = error;
            console.error(`[AI Provider Error]\nprovider=${provider.key}\nmodel=${provider.model}\nstatus=${error.status || 'N/A'}\ncode=${error.code || 'UNKNOWN'}\nmessage=${error.message}`);

            // Fallback decision: If no chunks emitted yet, attempt next provider in chain
            if (!emitted) {
              console.warn(`[AI Provider Fallback] ${provider.key} failed. Attempting next configured provider...`);
              resolve('retry');
            } else {
              // Chunks were already streamed, error mid-generation cannot safely switch provider mid-stream
              onError(error);
              resolve('stop');
            }
          }
        );
      });

      if (result === 'done') return;
      if (result === 'stop') return;
    }

    // All configured providers failed
    const error = lastError || new Error('All configured AI providers failed.');
    error.code = lastError?.code === 'AI_NOT_CONFIGURED' ? 'AI_NOT_CONFIGURED' : 'AI_PROVIDERS_UNAVAILABLE';
    onError(error);
  }
}
