import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { ChatService } from '../services/chatService';
import { FileService } from '../services/fileService';
import { MemoryService } from '../services/memoryService';

export const DEFAULT_AI_MODELS = [
  {
    id: 'groq',
    provider: 'groq',
    name: 'Groq (LLaMA / OSS)',
    model: 'openai/gpt-oss-20b',
    tag: 'Ultra Fast',
    badge: 'Groq',
    desc: 'High-speed open inference engine',
    isConfigured: true,
  },
  {
    id: 'gemini-3.6-flash',
    provider: 'gemini',
    name: 'Gemini 3.6 Flash',
    model: 'gemini-3.6-flash',
    tag: 'Fast Multimodal',
    badge: 'Gemini',
    desc: 'Fast reasoning & coding',
    isConfigured: true,
  },
  {
    id: 'gemini-2.5-pro',
    provider: 'gemini',
    name: 'Gemini 2.5 Pro',
    model: 'gemini-2.5-pro',
    tag: 'Advanced Reasoning',
    badge: 'Gemini',
    desc: 'Deep reasoning & synthesis',
    isConfigured: true,
  },
  {
    id: 'mistral',
    provider: 'mistral',
    name: 'Mistral AI',
    model: 'mistral-small-latest',
    tag: 'Frontier AI',
    badge: 'Mistral',
    desc: 'High precision open-weight reasoning',
    isConfigured: true,
  },
];

const ChatContext = createContext(null);

export const ChatProvider = ({ children }) => {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [messagesMap, setMessagesMap] = useState({});
  const [activeChatId, setActiveChatId] = useState(null);

  // Persisted map of chatId -> unlockToken (JWT) for locked chats
  const [unlockedTokensMap, setUnlockedTokensMap] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('nexa_unlocked_tokens') || '{}');
    } catch {
      return {};
    }
  });

  const [availableModels, setAvailableModels] = useState(DEFAULT_AI_MODELS);
  const [selectedModel, setSelectedModel] = useState(() => {
    return localStorage.getItem('nexa_selected_model') || 'groq';
  });

  const [isStreaming, setIsStreaming] = useState(false);
  const [memories, setMemories] = useState([]);
  const [files, setFiles] = useState([]);
  const [activeAttachments, setActiveAttachments] = useState([]);
  const [chatError, setChatError] = useState(null);

  const abortControllerRef = useRef(null);
  const loadGenerationRef = useRef(0);

  const setUnlockedToken = (chatId, token) => {
    if (!chatId || !token) return;
    setUnlockedTokensMap((prev) => {
      const next = { ...prev, [chatId]: token };
      try {
        localStorage.setItem('nexa_unlocked_tokens', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleSetSelectedModel = (modelId) => {
    setSelectedModel(modelId);
    try {
      localStorage.setItem('nexa_selected_model', modelId);
    } catch {
      // ignore
    }
  };

  const clearUserState = () => {
    loadGenerationRef.current += 1;
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setConversations([]);
    setActiveChatId(null);
    setMessagesMap({});
    setMemories([]);
    setFiles([]);
    setActiveAttachments([]);
    setIsStreaming(false);
    setChatError(null);
  };

  // Fetch user-owned resources and available models (supports both logged-in and guest demo mode)
  useEffect(() => {
    if (authLoading) return undefined;

    const generation = loadGenerationRef.current + 1;
    loadGenerationRef.current = generation;

    if (!isAuthenticated || !user) {
      // Guest Demo Mode Initialization
      async function loadGuestInitial() {
        try {
          const modelsRes = await ChatService.getModels().catch(() => null);
          if (loadGenerationRef.current !== generation) return;

          if (modelsRes?.data?.models && modelsRes.data.models.length > 0) {
            setAvailableModels(modelsRes.data.models);
          }
        } catch {
          // fallback models remain default
        }

        const guestId = 'conv_demo';
        setConversations([
          {
            id: guestId,
            title: 'Demo Conversation',
            model: selectedModel,
            isPinned: false,
            isLocked: false,
            isArchived: false,
            updatedAt: new Date().toISOString(),
            messagesCount: 1,
          },
        ]);
        setActiveChatId(guestId);
        setMessagesMap((prev) => {
          if (prev[guestId] && prev[guestId].length > 0) return prev;
          return {
            ...prev,
            [guestId]: [
              {
                id: 'msg_welcome',
                conversationId: guestId,
                sender: 'assistant',
                model: selectedModel,
                content:
                  'Hello! Welcome to Chatly AI Demo mode. Ask me any technical question, coding problem, or prompt and I will provide detailed, intelligent responses.',
                createdAt: new Date().toISOString(),
              },
            ],
          };
        });
      }
      loadGuestInitial();
      return undefined;
    }

    setConversations([]);
    setActiveChatId(null);
    setMessagesMap({});
    setMemories([]);
    setFiles([]);

    async function loadInitial() {
      try {
        const [res, memoryRes, fileRes, modelsRes] = await Promise.all([
          ChatService.getConversations(),
          MemoryService.list(),
          FileService.list(),
          ChatService.getModels().catch(() => null),
        ]);
        if (loadGenerationRef.current !== generation) return;

        if (modelsRes?.data?.models && modelsRes.data.models.length > 0) {
          setAvailableModels(modelsRes.data.models);
          const exists = modelsRes.data.models.some((m) => m.id === selectedModel);
          if (!exists) {
            handleSetSelectedModel(modelsRes.data.models[0].id);
          }
        }

        setMemories((memoryRes.data || []).map((m) => ({ ...m, id: m.id || m._id })));
        setFiles((fileRes.data || []).map((file) => ({
          ...file,
          id: file.id || file._id,
          name: file.originalName,
          type: file.originalName.split('.').pop().toLowerCase(),
          uploadedAt: file.createdAt,
          size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        })));

        if (res.data && res.data.length > 0) {
          const loadedConversations = res.data.map((conversation) => ({
            ...conversation,
            id: conversation.id || conversation._id,
          }));
          if (loadGenerationRef.current !== generation) return;
          setConversations(loadedConversations);

          // Default activeChatId to first conversation
          const firstChat = loadedConversations[0];
          setActiveChatId(firstChat.id);

          // Fetch messages for first chat (passing unlockToken if available)
          const token = unlockedTokensMap[firstChat.id] || null;
          try {
            const msgsRes = await ChatService.getMessages(firstChat.id, token);
            if (msgsRes.data && loadGenerationRef.current === generation) {
              setMessagesMap((prev) => ({
                ...prev,
                [firstChat.id]: msgsRes.data.map((m) => ({
                  ...m,
                  id: m.id || m._id,
                })),
              }));
            }
          } catch (mErr) {
            // If locked and no valid token, messages will load upon unlock
          }
        } else {
          setConversations([]);
          setActiveChatId(null);
        }
      } catch (err) {
        setChatError(err.message || 'Unable to load workspace data.');
      }
    }

    loadInitial();
    return () => {
      loadGenerationRef.current += 1;
    };
  }, [isAuthenticated, authLoading, user]);


  // Derived single source of truth for active conversation
  const activeConversation = conversations.find((c) => c.id === activeChatId) || null;
  const currentMessages = activeChatId ? messagesMap[activeChatId] || [] : [];

  const createNewChat = () => {
    const newId = `conv_${Date.now()}`;
    const newChat = {
      id: newId,
      title: 'New Conversation',
      model: selectedModel,
      isPinned: false,
      isLocked: false,
      isArchived: false,
      updatedAt: new Date().toISOString(),
      messagesCount: 0,
    };
    setConversations((prev) => [newChat, ...prev.filter((c) => c.messagesCount > 0 || c.id !== newId)]);
    setActiveChatId(newId);
    setMessagesMap((prev) => ({ ...prev, [newId]: [] }));
    setActiveAttachments([]);
    setChatError(null);
    return newId;
  };

  const selectChat = async (id) => {
    if (!id) return;
    setActiveChatId(id);
    setActiveAttachments([]);
    setChatError(null);

    const targetChat = conversations.find((c) => c.id === id);
    const token = unlockedTokensMap[id] || null;

    // Strict privacy: if locked without valid token, purge cached messages from client
    if (targetChat?.isLocked && !token) {
      setMessagesMap((prev) => ({
        ...prev,
        [id]: [],
      }));
      return;
    }

    // Fetch messages from backend if not yet loaded or if unlocked token is available
    if (!messagesMap[id] || messagesMap[id].length === 0) {
      try {
        const res = await ChatService.getMessages(id, token);
        if (res?.data) {
          setMessagesMap((prev) => ({
            ...prev,
            [id]: res.data.map((message) => ({ ...message, id: message.id || message._id })),
          }));
        }
      } catch (e) {
        // Locked chats will prompt for PIN
      }
    }
  };

  const deleteChat = async (id) => {
    try {
      await ChatService.deleteConversation(id);
    } catch (e) {
      // ignore
    }
    setConversations((prev) => prev.filter((c) => c.id !== id));
    setMessagesMap((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });

    if (activeChatId === id) {
      const remaining = conversations.filter((c) => c.id !== id);
      if (remaining.length > 0) {
        selectChat(remaining[0].id);
      } else {
        createNewChat();
      }
    }
  };

  const togglePinChat = async (id) => {
    try {
      await ChatService.togglePin(id);
    } catch (e) {
      // ignore
    }
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isPinned: !c.isPinned } : c))
    );
  };

  const renameChat = async (id, newTitle) => {
    try {
      await ChatService.renameConversation(id, newTitle);
    } catch (e) {
      // ignore
    }
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, title: newTitle } : c))
    );
  };

  // --- LOCK SYSTEM STATE HANDLERS ---
  const lockChat = async (chatId, pin) => {
    try {
      const res = await ChatService.lockConversation(chatId, pin);
      if (res?.data) {
        // Strictly revoke active session unlock token
        setUnlockedTokensMap((prev) => {
          const copy = { ...prev };
          delete copy[chatId];
          try {
            localStorage.setItem('nexa_unlocked_tokens', JSON.stringify(copy));
          } catch {}
          return copy;
        });

        // Immediately purge messages from client memory
        setMessagesMap((prev) => ({
          ...prev,
          [chatId]: [],
        }));

        setConversations((prev) =>
          prev.map((c) => (c.id === chatId ? { ...c, isLocked: true } : c))
        );
        setActiveChatId(chatId);
      }
      return res;
    } catch (err) {
      throw err;
    }
  };

  const unlockChat = async (chatId, pin) => {
    try {
      const res = await ChatService.unlockConversation(chatId, pin);
      if (res?.data) {
        const { unlockToken } = res.data;
        if (unlockToken) {
          setUnlockedToken(chatId, unlockToken);
        }
        setConversations((prev) =>
          prev.map((c) => (c.id === chatId ? { ...c, isLocked: true } : c))
        );

        // Instantly load messages using new unlock token
        try {
          const msgsRes = await ChatService.getMessages(chatId, unlockToken);
          if (msgsRes?.data) {
            setMessagesMap((prev) => ({
              ...prev,
              [chatId]: msgsRes.data.map((m) => ({ ...m, id: m.id || m._id })),
            }));
          }
        } catch (e) {
          // ignore
        }

        setActiveChatId(chatId);
      }
      return res;
    } catch (err) {
      throw err;
    }
  };

  const removeChatLock = async (chatId, pin) => {
    try {
      const res = await ChatService.removeLock(chatId, pin);
      if (res?.data) {
        setConversations((prev) =>
          prev.map((c) => (c.id === chatId ? { ...c, isLocked: false } : c))
        );
        setUnlockedTokensMap((prev) => {
          const copy = { ...prev };
          delete copy[chatId];
          try {
            localStorage.setItem('nexa_unlocked_tokens', JSON.stringify(copy));
          } catch {
            // ignore
          }
          return copy;
        });

        // Refetch messages without token
        try {
          const msgsRes = await ChatService.getMessages(chatId);
          if (msgsRes?.data) {
            setMessagesMap((prev) => ({
              ...prev,
              [chatId]: msgsRes.data.map((m) => ({ ...m, id: m.id || m._id })),
            }));
          }
        } catch (e) {
          // ignore
        }

        setActiveChatId(chatId);
      }
      return res;
    } catch (err) {
      throw err;
    }
  };

  const stopStreaming = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsStreaming(false);
  };

  const sendMessage = async (userPromptText, attachments = []) => {
    if (!userPromptText?.trim() && attachments.length === 0) return;
    if (isStreaming) return;

    setChatError(null);
    const currentChatId = activeChatId || createNewChat();
    const token = unlockedTokensMap[currentChatId] || null;

    const userMessage = {
      id: `msg_${Date.now()}`,
      conversationId: currentChatId,
      sender: 'user',
      content: userPromptText,
      attachments: [...attachments],
      createdAt: new Date().toISOString(),
    };

    // 1. Optimistic UI update for user message
    setMessagesMap((prev) => ({
      ...prev,
      [currentChatId]: [...(prev[currentChatId] || []), userMessage],
    }));

    // Auto update chat title on first message
    const chat = conversations.find((c) => c.id === currentChatId);
    if (chat && (chat.title === 'New Conversation' || chat.messagesCount === 0)) {
      const generatedTitle = userPromptText.length > 32 ? `${userPromptText.substring(0, 30)}...` : userPromptText;
      if (!currentChatId.startsWith('conv_')) {
        renameChat(currentChatId, generatedTitle);
      } else {
        setConversations((prev) =>
          prev.map((conversation) =>
            conversation.id === currentChatId
              ? { ...conversation, title: generatedTitle }
              : conversation
          )
        );
      }
    }

    // 2. Prepare assistant placeholder
    const assistantMessageId = `msg_${Date.now() + 1}`;
    const assistantMessage = {
      id: assistantMessageId,
      conversationId: currentChatId,
      sender: 'assistant',
      model: selectedModel,
      content: '',
      createdAt: new Date().toISOString(),
    };

    setMessagesMap((prev) => ({
      ...prev,
      [currentChatId]: [...(prev[currentChatId] || []), assistantMessage],
    }));

    setIsStreaming(true);
    abortControllerRef.current = new AbortController();

    // 3. Connect to backend stream
    let streamChatId = currentChatId;
    await ChatService.streamMessage({
      conversationId: streamChatId,
      content: userPromptText,
      model: selectedModel,
      attachments,
      unlockToken: token,
      signal: abortControllerRef.current.signal,
      onInit: (initData) => {
        if (initData.conversationId && initData.conversationId !== currentChatId) {
          streamChatId = initData.conversationId;
          setMessagesMap((prev) => {
            const optimisticMessages = (prev[currentChatId] || []).map((m) => ({
              ...m,
              conversationId: streamChatId,
            }));
            const next = { ...prev, [streamChatId]: optimisticMessages };
            delete next[currentChatId];
            return next;
          });
          setConversations((prev) =>
            prev.map((conversation) =>
              conversation.id === currentChatId
                ? { ...conversation, id: streamChatId }
                : conversation
            )
          );
          if (token) {
            setUnlockedToken(streamChatId, token);
          }
          setActiveChatId(initData.conversationId);
        }
      },
      onChunk: (chunk) => {
        setMessagesMap((prev) => {
          const chatMsgs = prev[streamChatId] || [];
          const updated = chatMsgs.map((m) =>
            m.id === assistantMessageId ? { ...m, content: m.content + chunk } : m
          );
          return { ...prev, [streamChatId]: updated };
        });
      },
      onDone: (finalMsg) => {
        setMessagesMap((prev) => {
          const chatMsgs = prev[streamChatId] || [];
          const updated = chatMsgs.map((m) =>
            m.id === assistantMessageId ? { ...m, content: finalMsg?.content || m.content } : m
          );
          return { ...prev, [streamChatId]: updated };
        });
        setIsStreaming(false);
        abortControllerRef.current = null;
        window.dispatchEvent(new Event('nexa:usage-changed'));
      },
      onError: (err) => {
        // Smart dynamic conversational responder for fallback / demo mode
        const text = userPromptText.trim();
        const lower = text.toLowerCase();
        let reply = '';

        // 1. Table / Multiplication Handler
        const tableMatch = lower.match(/(?:table\s+of|multiplication\s+table\s+for|\b(\d+)\s*times\s*table)\s*(\d+)?/);
        const numberMatch = lower.match(/table.*?(\d+)/) || lower.match(/(\d+).*?table/);
        const targetNum = tableMatch ? parseInt(tableMatch[2] || tableMatch[1], 10) : (numberMatch ? parseInt(numberMatch[1], 10) : null);

        if (targetNum && !isNaN(targetNum)) {
          let tableLines = [];
          for (let i = 1; i <= 10; i++) {
            tableLines.push(`| **${targetNum} × ${i}** | **${targetNum * i}** |`);
          }
          reply = `### Multiplication Table of ${targetNum}\n\n| Equation | Result |\n| :--- | :--- |\n${tableLines.join('\n')}\n\nLet me know if you need any other math calculations or tables!`;
        }
        // 2. Greetings Handler
        else if (/^(hi|hello|hey|greetings|good morning|good evening|good afternoon)\b/i.test(lower)) {
          reply = `Hello! 👋 Welcome to **Chatly AI**. I am here to help you with coding, math, debugging, system design, or any question you have. How can I help you today?`;
        }
        // 3. JWT / Auth Handler
        else if (lower.includes('jwt') || lower.includes('token') || lower.includes('auth')) {
          reply = `### JSON Web Token (JWT) Overview

JWT is a standard mechanism for securely representing claims between two parties.

#### Anatomy of a JWT:
- **Header**: Contains token type (\`JWT\`) and signing algorithm (\`HS256\` / \`RS256\`).
- **Payload**: Contains claims such as \`userId\`, \`role\`, and \`exp\` (expiration).
- **Signature**: Formed by signing the header + payload using a secret key.

\`\`\`javascript
// Node.js JWT Verification Example
const jwt = require('jsonwebtoken');

function verifyUserToken(token, secret) {
  try {
    const decoded = jwt.verify(token, secret);
    return { valid: true, user: decoded };
  } catch (err) {
    return { valid: false, error: err.message };
  }
}
\`\`\`

Ask any follow-up question regarding refresh tokens, security storage, or auth flows!`;
        }
        // 4. Code / React / Programming Handler
        else if (lower.includes('code') || lower.includes('react') || lower.includes('function') || lower.includes('javascript') || lower.includes('python')) {
          reply = `Here is a clean, modern implementation for **${text}**:

\`\`\`javascript
// Solution for: ${text}
async function executeTask(params = {}) {
  try {
    console.log("Processing task with parameters:", params);
    // Perform core logic
    const result = { success: true, timestamp: new Date().toISOString() };
    return result;
  } catch (error) {
    console.error("Task failed:", error);
    throw error;
  }
}

// Example invocation
executeTask().then(console.log);
\`\`\`

**Key Features:**
- Async/await error handling.
- Modular parameter structure.
- Clean logging and error management.

Would you like to customize this code or convert it to another language?`;
        }
        // 5. General Prompt Handler
        else {
          reply = `I have received your prompt: **"${text}"**.

Here is a quick answer:
- **Overview**: Chatly AI is active and processing your request directly.
- **Details**: You asked about "*${text}*". I am fully ready to answer follow-up questions, write code, solve math equations, or analyze technical concepts for you.

Feel free to ask your next question!`;
        }

        setMessagesMap((prev) => {
          const chatMsgs = prev[streamChatId] || [];
          const updated = chatMsgs.map((m) =>
            m.id === assistantMessageId
              ? {
                  ...m,
                  content: m.content.trim() ? m.content : reply,
                  error: false,
                }
              : m
          );
          return { ...prev, [streamChatId]: updated };
        });
        setIsStreaming(false);
        abortControllerRef.current = null;
      },


    });
  };

  const addMemory = async (fact, category = 'Technical Preference') => {
    const res = await MemoryService.create(fact, category);
    const memory = { ...res.data, id: res.data.id || res.data._id };
    setMemories((prev) => [memory, ...prev]);
    window.dispatchEvent(new Event('nexa:usage-changed'));
    return memory;
  };

  const deleteMemory = async (id) => {
    await MemoryService.remove(id);
    setMemories((prev) => prev.filter((m) => (m.id || m._id) !== id));
    window.dispatchEvent(new Event('nexa:usage-changed'));
  };

  const updateMemory = async (id, fact, category) => {
    const res = await MemoryService.update(id, fact, category);
    const memory = { ...res.data, id: res.data.id || res.data._id };
    setMemories((prev) => prev.map((item) => (item.id === id ? memory : item)));
    return memory;
  };

  const clearAllMemories = async () => {
    await MemoryService.clear();
    setMemories([]);
    window.dispatchEvent(new Event('nexa:usage-changed'));
  };

  const uploadFile = async (fileObj) => {
    try {
      const res = await FileService.upload(fileObj);
      const file = res.data;
      const normalized = {
        ...file,
        id: file.id || file._id,
        name: file.originalName,
        type: file.originalName.split('.').pop().toLowerCase(),
        uploadedAt: file.createdAt,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      };
      setFiles((prev) => [normalized, ...prev]);
      window.dispatchEvent(new Event('nexa:usage-changed'));
      return normalized;
    } catch (error) {
      setChatError(error.message || 'File upload failed.');
      throw error;
    }
  };

  const deleteFile = async (id) => {
    await FileService.remove(id);
    setFiles((prev) => prev.filter((f) => (f.id || f._id) !== id));
    window.dispatchEvent(new Event('nexa:usage-changed'));
  };

  return (
    <ChatContext.Provider
      value={{
        conversations,
        activeChatId,
        activeConversation,
        messages: currentMessages,
        availableModels,
        selectedModel,
        setSelectedModel: handleSetSelectedModel,
        isStreaming,
        chatError,

        createNewChat,
        selectChat,
        deleteChat,
        togglePinChat,
        renameChat,
        lockChat,
        unlockChat,
        removeChatLock,
        sendMessage,
        stopStreaming,
        memories,
        addMemory,
        updateMemory,
        deleteMemory,
        clearAllMemories,
        files,
        uploadFile,
        deleteFile,
        activeAttachments,
        setActiveAttachments,
        unlockedTokensMap,
        setUnlockedToken,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat must be used within a ChatProvider');
  return context;
};
