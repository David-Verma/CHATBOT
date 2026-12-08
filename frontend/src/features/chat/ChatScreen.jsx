import React, { useRef, useEffect } from 'react';
import { useChat } from '../../context/ChatContext';
import { EmptyState } from './EmptyState';
import { MessageBubble } from './MessageBubble';
import { ChatInput } from './ChatInput';
import { ChatVaultScreen } from '../../components/chat/ChatVaultScreen';

export const ChatScreen = () => {
  const { messages, isStreaming, sendMessage, activeConversation, unlockedTokensMap } = useChat();
  const messagesEndRef = useRef(null);

  const chatId = activeConversation?.id || activeConversation?._id;
  const isChatLocked = Boolean(activeConversation?.isLocked && !unlockedTokensMap[chatId]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isStreaming]);

  const handleSelectPrompt = (promptText) => {
    sendMessage(promptText, []);
  };

  if (isChatLocked) {
    return (
      <div className="flex-1 flex flex-col h-full overflow-hidden relative nexa-app-bg">
        <ChatVaultScreen conversation={activeConversation} />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden relative nexa-app-bg">
      {/* Scrollable Conversation Workspace (Strict max-w-[850px] Centered Container) */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin px-4 sm:px-6">
        {messages.length === 0 ? (
          <EmptyState onSelectPrompt={handleSelectPrompt} />
        ) : (
          <div className="max-w-[850px] mx-auto py-6 space-y-3">
            {messages.map((msg, index) => (
              <MessageBubble
                key={msg.id || index}
                message={msg}
                isLast={index === messages.length - 1}
                isStreaming={isStreaming && index === messages.length - 1}
                onRegenerate={
                  msg.sender === 'assistant'
                    ? () => sendMessage('Please provide an alternative explanation.', [])
                    : null
                }
              />
            ))}
            <div ref={messagesEndRef} className="h-6" />
          </div>
        )}
      </div>

      {/* Floating Centered Chat Input Tray */}
      <ChatInput />
    </div>
  );
};
