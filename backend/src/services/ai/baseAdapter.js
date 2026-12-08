/**
 * Abstract Base AI Adapter Interface
 */
export class BaseAIAdapter {
  constructor(apiKey, defaultModel) {
    this.apiKey = apiKey;
    this.defaultModel = defaultModel;
  }

  /**
   * Stream completion chunk by chunk
   * @param {Array} messages - [{ role, content }]
   * @param {Object} options - { model, temperature, maxTokens }
   * @param {Function} onChunk - callback(textChunk)
   * @param {Function} onDone - callback(fullText)
   * @param {Function} onError - callback(error)
   */
  async streamCompletion(messages, options, onChunk, onDone, onError) {
    throw new Error('streamCompletion() must be implemented by adapter subclass');
  }

  /**
   * Generate title from first prompt
   */
  async generateTitle(prompt) {
    if (!prompt) return 'New Conversation';
    return prompt.length > 32 ? `${prompt.substring(0, 30)}...` : prompt;
  }
}
