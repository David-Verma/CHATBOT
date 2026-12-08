import { memoryDb } from '../config/db.js';
import { AIFactory } from './ai/aiFactory.js';

export class ChatService {
  static getConversations(userId = 'usr_default') {
    const list = Array.from(memoryDb.conversations.values())
      .filter((c) => c.userId === userId && !c.isArchived)
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    return list;
  }

  static getConversationById(id, userId = 'usr_default') {
    return memoryDb.conversations.get(id) || null;
  }

  static createConversation(userId = 'usr_default', title = 'New Conversation', model = 'gpt-4o') {
    const id = `conv_${Date.now()}`;
    const newChat = {
      id,
      userId,
      title,
      model,
      isPinned: false,
      isArchived: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messagesCount: 0,
    };
    memoryDb.conversations.set(id, newChat);
    memoryDb.messages.set(id, []);
    return newChat;
  }

  static getMessages(conversationId) {
    return memoryDb.messages.get(conversationId) || [];
  }

  static saveMessage(conversationId, messageObj) {
    const list = memoryDb.messages.get(conversationId) || [];
    const fullMsg = {
      id: messageObj.id || `msg_${Date.now()}`,
      conversationId,
      sender: messageObj.sender || 'user',
      content: messageObj.content || '',
      model: messageObj.model || null,
      attachments: messageObj.attachments || [],
      createdAt: messageObj.createdAt || new Date().toISOString(),
    };
    list.push(fullMsg);
    memoryDb.messages.set(conversationId, list);

    // Update conversation metadata
    const chat = memoryDb.conversations.get(conversationId);
    if (chat) {
      chat.updatedAt = new Date().toISOString();
      chat.messagesCount = list.length;
      if (chat.title === 'New Conversation' && messageObj.sender === 'user' && messageObj.content) {
        chat.title = messageObj.content.length > 32 ? `${messageObj.content.substring(0, 30)}...` : messageObj.content;
      }
      memoryDb.conversations.set(conversationId, chat);
    }

    return fullMsg;
  }

  static renameConversation(conversationId, newTitle) {
    const chat = memoryDb.conversations.get(conversationId);
    if (chat) {
      chat.title = newTitle;
      chat.updatedAt = new Date().toISOString();
      memoryDb.conversations.set(conversationId, chat);
      return chat;
    }
    return null;
  }

  static deleteConversation(conversationId) {
    memoryDb.conversations.delete(conversationId);
    memoryDb.messages.delete(conversationId);
    return true;
  }

  static togglePin(conversationId) {
    const chat = memoryDb.conversations.get(conversationId);
    if (chat) {
      chat.isPinned = !chat.isPinned;
      memoryDb.conversations.set(conversationId, chat);
      return chat;
    }
    return null;
  }
}
