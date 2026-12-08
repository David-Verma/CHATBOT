import mongoose from 'mongoose';
import dns from 'node:dns';
import { ENV } from './env.js';

// ────────────────────────────────────────────
// Volatile store is retained for tests and legacy imports, but is never selected
// automatically by the production server.
// ────────────────────────────────────────────
class InMemoryStore {
  constructor() {
    this.users = new Map();
    this.conversations = new Map();
    this.messages = new Map();
    this.memories = new Map();
    this.files = new Map();
    this.subscriptions = new Map();
    this.usages = new Map();
    this.isInMemory = false;
  }
}

export const memoryDb = new InMemoryStore();

// ────────────────────────────────────────────
// Connect to MongoDB
// ────────────────────────────────────────────
export async function connectDB() {
  try {
    dns.setServers(ENV.MONGODB_DNS_SERVERS);
    const conn = await mongoose.connect(ENV.MONGODB_URI, {
      serverSelectionTimeoutMS: 8000,
    });

    console.log(`[MongoDB] Connected to Atlas: ${conn.connection.host}`);
    memoryDb.isInMemory = false;

    // Handle disconnection gracefully
    mongoose.connection.on('disconnected', () => {
      console.warn('[MongoDB] Disconnected. Attempting to reconnect...');
    });
    mongoose.connection.on('error', (err) => {
      console.error('[MongoDB] Connection error:', err.message);
    });

  } catch (error) {
    memoryDb.isInMemory = false;
    console.error('[MongoDB] DATABASE_NOT_CONNECTED:', error.message);
    throw new Error('DATABASE_NOT_CONNECTED');
  }
}
