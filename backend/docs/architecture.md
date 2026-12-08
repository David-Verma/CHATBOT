# 🏗️ AI Chatbot SaaS — Comprehensive Architecture Blueprint

## 1. Architectural Philosophy: Modular Monolith
To ensure optimal balance between academic explainability (B.Tech CSE Major Project Viva) and production robustness, this system adopts a **Clean Layered Modular Monolithic Architecture**. 

- **Frontend (Client)**: Feature-Driven React architecture with Vite, Tailwind CSS, Context API, and optimistic UI updates with streaming abort capabilities.
- **Backend (Server)**: Controller-Service-Repository pattern in Node.js / Express with strict middleware separation for security, authentication, quota verification, rate limiting, and global error handling.
- **Persistence (Database)**: Normalized MongoDB architecture via Mongoose with separate collections for User, Profile, Conversation, Message, Memory, Document, Plan, Subscription, Payment, and Usage.
- **AI Engine**: Provider-Agnostic Adapter Pattern with Server-Sent Events (SSE) streaming and AbortSignal cancellation support.

---

## 2. Component Layering & Separation of Concerns

```
[ HTTP Requests ]
       │
       ▼
[ Security & Rate Limiting Middlewares ] (Helmet, CORS, Express Rate Limit)
       │
       ▼
[ Authentication Middleware ] (JWT verification & User extraction)
       │
       ▼
[ Authorization & Quota Middlewares ] (Role checking & Subscription quota validation)
       │
       ▼
[ Controller Layer ] (Extracts parameters, calls services, sends HTTP responses)
       │
       ▼
[ Service Layer ] (Core Business Logic, Prompt Assembly, Transaction handling)
       │
       ├───> [ AI Service / Adapter Factory ] ───> [ OpenAI / Gemini / Anthropic ]
       ├───> [ Payment Service ]              ───> [ Stripe / Razorpay Gateways ]
       └───> [ Storage Service ]              ───> [ Local Disk / Cloud Storage ]
       │
       ▼
[ Data Access Layer (Mongoose Models) ] ───> [ MongoDB Collections ]
```

---

## 3. Database Entity Architecture & Data Model

### Entity Strategy: Referencing vs Embedding

| Entity | Primary Purpose | Storage Strategy | Justification |
| :--- | :--- | :--- | :--- |
| **User** | Authentication & Core Identity | Root Document | High-read security boundary. Kept lightweight without embedding heavy relations. |
| **Profile** | User preferences, custom instructions | 1:1 Reference | Keeps the authentication `User` document fast and minimal while allowing custom system instructions and theme configs. |
| **Conversation** | Chat session container & metadata | 1:N Reference to User | Indexed on `userId` and `lastMessageAt`. Contains search keywords, pinned/archive states, and aggregate tokens. |
| **Message** | Individual atomic chat turns | 1:N Reference to Conversation | **Must NOT be embedded in Conversation**. Chat sessions grow indefinitely; embedding would quickly breach MongoDB's 16MB document limit. |
| **Memory** | Long-term extracted user facts | 1:N Reference to User | Independent lifecycle: can be edited, queried, disabled, or purged without affecting chat histories. |
| **Document (File)** | Uploaded files & parsed text | 1:N Reference to User | Stores file metadata, storage location, and extracted text snippets. Referenced by Messages. |
| **Plan** | Subscription tier definitions | Static Master Catalog | Stores tier limits (daily messages, max tokens, file uploads, allowed models). |
| **Subscription** | User's active billing contract | 1:1 Reference to User & Plan | Tracks gateway subscription IDs, status (`active`, `canceled`, `past_due`), and renewal periods. |
| **Payment** | Immutable transaction log | 1:N Reference to User & Subscription | Dedicated audit trail for invoices, receipts, and revenue tracking. |
| **Usage** | Aggregated daily/monthly counters | 1:N Reference to User (by Date) | Prevents write-contention on the User model during high-frequency chat interactions. |

---

## 4. End-to-End Chat & Streaming Flow

```
1. User types a message in React UI.
2. React ChatContext creates a client-side temporary message (Optimistic UI) and initializes an AbortController.
3. Network request sent: POST /api/v1/messages/stream with JWT in Authorization header.
4. AuthMiddleware validates JWT -> attaches req.user.
5. QuotaMiddleware queries Usage model for today's date -> verifies if user is within Plan limits.
6. Controller saves the User message into MongoDB.
7. Service loads:
   - Recent N messages from Conversation.
   - Active Memories for User from Memory collection.
   - Attached Document context from Document collection.
   - User custom instructions from Profile.
8. PromptBuilder compiles system prompt, memory facts, file text, and dialogue history.
9. AIFactory loads selected AI adapter (e.g. OpenAIAdapter).
10. Express sets headers: Content-Type: text/event-stream, Cache-Control: no-cache, Connection: keep-alive.
11. Provider streams tokens -> Express writes SSE data packets -> Client reads via ReadableStream reader.
12. If user clicks "Stop Generation", AbortController signals abort -> Server closes SSE stream and saves partial response.
13. On completion, the full Assistant response is persisted to MongoDB, Usage counters are incremented, and an async worker checks for new personal facts to store in Memory.
```

---

## 5. Security & Protection Checklist
- **Password Hashing**: `bcrypt` (cost factor 12).
- **JWT Protection**: Short-lived access token in memory + HttpOnly, SameSite=Strict cookie for refresh token.
- **XSS & Injection**: Sanitized inputs via Zod/Joi, Helmet headers, parameterized Mongoose queries.
- **DDoS & Spam**: `express-rate-limit` per IP on auth routes, and token bucket per user on streaming routes.
- **Account Deletion (GDPR/Privacy)**: Cascading soft/hard delete across User, Profile, Conversations, Messages, Memories, Documents, and Subscriptions.
