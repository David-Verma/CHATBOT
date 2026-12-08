# 🤖 AI Chatbot SaaS Platform

A production-style, modular AI Chatbot SaaS platform designed for high performance, extensible multi-model AI integrations, memory persistence, document analysis, and subscription management.

---

## 📁 Repository Structure Overview

```
ai-chatbot-saas/
│
├── client/                     # Frontend Application (React + Vite + Tailwind CSS)
│   ├── public/                 # Static assets
│   └── src/
│       ├── assets/             # Icons, illustrations, animations
│       ├── components/         # Reusable UI component library (common, layout, feedback)
│       ├── features/           # Atomic domain modules (auth, chat, files, admin, etc.)
│       ├── context/            # Global React state (Auth, Chat, Theme)
│       ├── hooks/              # Custom reusable React hooks (useChatStream, etc.)
│       ├── services/           # Axios network API layer
│       ├── routes/             # App routing and route guards (Protected, Admin)
│       ├── utils/              # Client helpers, formatters, validators
│       └── constants/          # Application limits, models, constants
│
├── server/                     # Backend API (Node.js + Express + MongoDB)
│   ├── src/
│   │   ├── config/             # DB, Env, AI, and Payment configurations
│   │   ├── models/             # Mongoose schemas (User, Chat, Message, Memory, etc.)
│   │   ├── routes/             # Express API endpoint definitions (/api/v1/*)
│   │   ├── controllers/        # HTTP request & response handlers
│   │   ├── services/           # Core business logic & AI Adapter Factory
│   │   ├── middlewares/        # Auth, Role, Quota, Rate-limit, and Error middlewares
│   │   ├── utils/              # Token helpers, response formatters, logger
│   │   └── constants/          # Roles, HTTP codes, plan tiers
│   ├── uploads/                # Temporary local storage for uploaded documents
│   └── logs/                   # Log output files (error.log, combined.log)
│
├── docs/                       # Architecture, API specs, and Viva preparation guides
└── scripts/                    # Database seeding and migration utilities
```

---

## 🚀 Phased Implementation Roadmap

- **Phase 1 — Core Chatbot**: Real-time streaming AI chat interface (Vite + Express + SSE + OpenAI/Gemini Adapter).
- **Phase 2 — Persistence & Memory**: User authentication (JWT), chat history persistence, and long-term memory extraction.
- **Phase 3 — File & Document Interaction**: Upload documents (PDF/TXT), parse text, and query the AI with document context.
- **Phase 4 — Payments & Quotas**: Stripe/Razorpay integration, tier quotas, and automatic plan upgrade/downgrade webhooks.
- **Phase 5 — Admin Dashboard**: Real-time platform analytics, user directory, token consumption metrics, and moderation tools.
- **Phase 6 — Production Hardening**: Rate limiting, security headers (Helmet), Winston structured logging, and error handling.

---

## 📚 Documentation Links
* [Architecture Blueprint](docs/architecture.md)
* [API Specifications](docs/api-specs.md)
* [Viva & Major Project Guide](docs/viva-cheat-sheet.md)
