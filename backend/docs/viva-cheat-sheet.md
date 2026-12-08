# 🎓 B.Tech CSE Major Project — Viva & Defense Guide

## Key Engineering Questions & Answers

### 1. Why use the Adapter Pattern for AI Integration?
> **Answer**: Direct hardcoded OpenAI calls cause vendor lock-in. The Adapter Pattern provides a unified interface (`streamResponse`, `generateTitle`), allowing us to switch between OpenAI, Google Gemini, Anthropic, or local open-source LLMs without touching core business logic or frontend code.

### 2. How is real-time AI streaming implemented?
> **Answer**: Rather than waiting for the entire LLM response (which creates high latency for long responses), we use **Server-Sent Events (SSE)** with `Content-Type: text/event-stream`. The Express server pipes token chunks to the client as they arrive, and the React frontend renders them immediately.

### 3. How does the AI Memory system work?
> **Answer**: 
> 1. **Short-Term Context**: Last N messages from the active conversation are fed into the prompt window.
> 2. **Long-Term Memory**: Important facts (e.g., tech stack preferences, user traits) are stored in the `Memory` MongoDB collection. Before sending a prompt, active memories are injected into the system instruction block.

### 4. How are subscription quotas enforced?
> **Answer**: Through a dedicated `quotaMiddleware`. Before passing a chat request to the AI service, it checks `UsageLog` against the user's active `Plan` limits. If the user exceeds their daily/monthly message or token quota, the request is intercepted with a `403 Quota Exceeded` response.

### 5. How is user authentication secured?
> **Answer**: We use a dual-token JWT mechanism:
> - **Access Token**: Short lifespan (15 minutes), kept in client memory to mitigate XSS exposure.
> - **Refresh Token**: Long lifespan (7 days), stored in an `HttpOnly`, `SameSite=Strict`, `Secure` cookie to prevent unauthorized JavaScript access.
