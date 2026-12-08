import { AIProviderManager } from './providerManager.js';

export class AIFactory {
  static getAdapter(requestedModel) {
    return new AIProviderManager(requestedModel);
  }
}
