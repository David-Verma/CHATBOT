# 📡 Comprehensive API Specification (v1)

**Base URL**: `/api/v1`

---

## 1. Authentication (`/auth`)
* `POST   /auth/register` — Register new user (email, password, name)
* `POST   /auth/login` — Authenticate user, return Access Token & set HttpOnly Refresh Cookie
* `POST   /auth/refresh-token` — Exchange Refresh Token for new Access Token
* `POST   /auth/logout` — Invalidate session & clear cookies
* `GET    /auth/me` — Retrieve current authenticated user context

---

## 2. User & Account Management (`/users`)
* `GET    /users/profile` — Fetch user profile, preferences, and custom instructions
* `PATCH  /users/profile` — Update theme, custom system prompt, memory toggles
* `PATCH  /users/change-password` — Change account password (requires old password)
* `DELETE /users/account` — Permanently delete account and cascade delete associated data

---

## 3. Conversations (`/chats`)
* `GET    /chats` — Get paginated list of user conversations (filters: `isArchived`, `isPinned`)
* `POST   /chats` — Create a new blank conversation session
* `GET    /chats/search?q=:query` — Search across conversation titles and message contents
* `GET    /chats/:id` — Get single conversation details
* `PATCH  /chats/:id` — Rename conversation title
* `PATCH  /chats/:id/pin` — Toggle conversation pin state
* `PATCH  /chats/:id/archive` — Toggle conversation archive state
* `DELETE /chats/:id` — Delete conversation and all its messages
* `GET    /chats/:id/export` — Export conversation to JSON or Markdown

---

## 4. Messages & AI Streaming (`/messages`)
* `GET    /messages/chat/:conversationId` — Get paginated message history for a conversation
* `POST   /messages/stream` — Send user message & stream assistant response via Server-Sent Events (SSE)
* `POST   /messages/regenerate/:messageId` — Regenerate assistant response for a specific turn
* `DELETE /messages/:id` — Delete a single message turn

---

## 5. AI Utilities & Models (`/ai`)
* `GET    /ai/models` — List available AI models based on the user's active subscription tier
* `POST   /ai/count-tokens` — Estimate token usage for a given text snippet

---

## 6. AI Memory (`/memories`)
* `GET    /memories` — List all active persistent memory facts for the logged-in user
* `POST   /memories` — Manually add a new memory fact
* `PATCH  /memories/:id` — Edit an existing memory fact
* `DELETE /memories/:id` — Delete a specific memory fact
* `DELETE /memories/clear-all` — Delete all memories for the user

---

## 7. Files & Document Processing (`/files`)
* `POST   /files/upload` — Upload file (PDF/TXT/DOCX), parse text, return `documentId`
* `GET    /files/:id` — Fetch file metadata and extraction status
* `DELETE /files/:id` — Delete uploaded file and clean storage

---

## 8. Subscriptions (`/subscriptions`)
* `GET    /subscriptions/plans` — List available subscription tiers and feature limits
* `GET    /subscriptions/current` — Get current active subscription details & status
* `POST   /subscriptions/create-checkout-session` — Initialize Stripe / Razorpay checkout session
* `POST   /subscriptions/cancel` — Cancel subscription at the end of the current billing cycle

---

## 9. Payments & Billing (`/payments`)
* `GET    /payments/history` — Get user's payment invoice history & receipts
* `POST   /payments/webhook` — Asynchronous payment gateway webhook listener

---

## 10. Usage & Quota (`/usage`)
* `GET    /usage/summary` — Get user's token usage, message counts, and remaining daily limits

---

## 11. Admin Management (`/admin`) *(Guarded: role === 'admin')*
* `GET    /admin/analytics/overview` — Platform KPIs (DAU, MAU, token costs, total revenue)
* `GET    /admin/analytics/ai-usage` — Model usage breakdown and token consumption charts
* `GET    /admin/users` — Paginated user directory with search, filtering, and plan badges
* `PATCH  /admin/users/:id/status` — Suspend or reactivate a user account
* `PATCH  /admin/users/:id/role` — Update user role (`user` / `admin`)
* `GET    /admin/subscriptions` — Overview of active subscriptions and churn rate
* `GET    /admin/payments` — Global transaction log
