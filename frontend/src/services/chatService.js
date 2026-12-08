import { API_BASE_URL, apiRequest } from './api';

export const ChatService = {
  async getModels() {
    return apiRequest('/chats/models');
  },

  async getConversations() {
    return apiRequest('/chats');
  },

  async createConversation(title = 'New Conversation', model = 'gpt-4o') {
    return apiRequest('/chats', {
      method: 'POST',
      body: JSON.stringify({ title, model }),
    });
  },

  async getMessages(conversationId, unlockToken = null) {
    const headers = unlockToken ? { 'x-unlock-token': unlockToken } : {};
    return apiRequest(`/chats/${conversationId}/messages`, { headers });
  },

  async renameConversation(id, title) {
    return apiRequest(`/chats/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ title }),
    });
  },

  async deleteConversation(id) {
    return apiRequest(`/chats/${id}`, {
      method: 'DELETE',
    });
  },

  async togglePin(id) {
    return apiRequest(`/chats/${id}/pin`, {
      method: 'PATCH',
    });
  },

  async lockConversation(id, pin) {
    return apiRequest(`/chats/${id}/lock`, {
      method: 'POST',
      body: JSON.stringify({ pin }),
    });
  },

  async unlockConversation(id, pin) {
    return apiRequest(`/chats/${id}/unlock`, {
      method: 'POST',
      body: JSON.stringify({ pin }),
    });
  },

  async removeLock(id, pin) {
    return apiRequest(`/chats/${id}/lock`, {
      method: 'DELETE',
      body: JSON.stringify({ pin }),
    });
  },

  async forgotPin(id) {
    return apiRequest(`/chats/${id}/forgot-pin`, {
      method: 'POST',
    });
  },

  async resetPin(id, otp, newPin) {
    return apiRequest(`/chats/${id}/reset-pin`, {
      method: 'POST',
      body: JSON.stringify({ otp, newPin }),
    });
  },

  /**
   * Stream message response from SSE endpoint
   */
  async streamMessage({
    conversationId,
    content,
    model,
    attachments,
    unlockToken,
    signal,
    onInit,
    onChunk,
    onDone,
    onError,
  }) {
    const token = localStorage.getItem('nexa_token');
    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(unlockToken ? { 'x-unlock-token': unlockToken } : {}),
    };

    let response;
    try {
      response = await fetch(`${API_BASE_URL}/messages/stream`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          conversationId,
          content,
          model,
          attachments,
        }),
        signal,
      });
    } catch (networkErr) {
      if (networkErr.name === 'AbortError') {
        console.log('[Stream] Generation aborted by user.');
        return;
      }
      console.error('[Network Error]:', networkErr);
      const error = new Error('Backend server is unreachable. Please check backend server connection.');
      error.code = 'NETWORK_ERROR';
      if (onError) onError(error);
      return;
    }

    if (!response.ok) {
      const errJson = await response.json().catch(() => ({}));
      const error = new Error(
        errJson.error?.message || `Server responded with status ${response.status}`
      );
      error.code = errJson.error?.code || `HTTP_${response.status}`;
      error.status = response.status;

      if (response.status === 401) {
        localStorage.removeItem('nexa_token');
        localStorage.removeItem('nexa_user');
        error.message = 'Authentication session expired. Please log in again.';
      }

      if (onError) onError(error);
      return;
    }

    try {
      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || ''; // save incomplete line

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed || !trimmed.startsWith('data: ')) continue;
          if (trimmed === 'data: [DONE]') {
            return;
          }

          let data;
          try {
            data = JSON.parse(trimmed.slice(6));
          } catch {
            continue;
          }

          if (data.type === 'init' && onInit) {
            onInit(data);
          } else if (data.type === 'chunk' && onChunk) {
            onChunk(data.text);
          } else if (data.type === 'done' && onDone) {
            onDone(data.message);
          } else if (data.type === 'error') {
            const error = new Error(data.error || 'AI generation failed.');
            error.code = data.code || 'AI_ERROR';
            if (onError) onError(error);
            return;
          }
        }
      }
    } catch (streamErr) {
      if (streamErr.name === 'AbortError') {
        console.log('[Stream] Generation aborted by user.');
      } else {
        console.error('[Stream Reader Error]:', streamErr);
        if (onError) onError(streamErr);
      }
    }
  },
};
