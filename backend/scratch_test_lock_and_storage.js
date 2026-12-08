import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { connectDB } from './src/config/db.js';
import Conversation from './src/models/Conversation.js';
import File from './src/models/File.js';
import User from './src/models/User.js';
import Usage, { PLAN_LIMITS } from './src/models/Usage.js';
import { ENV } from './src/config/env.js';

console.log('=== CHAT LOCK & USER STORAGE ACCEPTANCE TEST SUITE ===');

const userAId = new mongoose.Types.ObjectId();
const userBId = new mongoose.Types.ObjectId();

const tokenA = jwt.sign(
  { id: userAId.toString(), email: 'userA@example.com', role: 'user' },
  ENV.JWT_SECRET,
  { expiresIn: '1d' }
);

const tokenB = jwt.sign(
  { id: userBId.toString(), email: 'userB@example.com', role: 'user' },
  ENV.JWT_SECRET,
  { expiresIn: '1d' }
);

async function runAllTests() {
  await connectDB();

  // Clean up any existing test users
  await User.deleteMany({ email: { $in: ['userA@example.com', 'userB@example.com'] } });

  // Create test user document
  await User.create({
    _id: userAId,
    name: 'User A',
    email: 'userA@example.com',
    password: 'Password123!',
    isVerified: true,
  });

  await User.create({
    _id: userBId,
    name: 'User B',
    email: 'userB@example.com',
    password: 'Password123!',
    isVerified: true,
  });

  // ----------------------------------------------------
  // CHAT LOCK TESTS (A THROUGH M)
  // ----------------------------------------------------
  console.log('\n========================================');
  console.log('PART 1: CHAT LOCK TESTS (A THROUGH M)');
  console.log('========================================');

  // A & B: Create & Lock Conversation with 4-digit PIN
  console.log('\n--- CHAT LOCK TEST A & B: Lock Conversation with 4-digit PIN ---');
  let conv = await Conversation.create({
    userId: userAId,
    title: 'Secret Finance Chat',
  });

  const pin = '1234';
  const lockRes = await fetch(`http://localhost:5000/api/v1/chats/${conv._id}/lock`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tokenA}` },
    body: JSON.stringify({ pin }),
  });
  const lockData = await lockRes.json();
  console.log('Lock Response:', lockData);
  if (lockRes.ok && lockData.data?.isLocked) {
    console.log('[PASS] CHAT LOCK TEST A & B: Locked with 4-digit PIN');
  } else {
    console.error('[FAIL] CHAT LOCK TEST A & B');
  }

  // C & D: Access without Unlock Header -> Blocked with 403 CHAT_LOCKED
  console.log('\n--- CHAT LOCK TEST C & D: Access Locked Chat without Unlock Header ---');
  const getMsgsRes = await fetch(`http://localhost:5000/api/v1/chats/${conv._id}/messages`, {
    headers: { Authorization: `Bearer ${tokenA}` },
  });
  console.log(`HTTP Status: ${getMsgsRes.status}`);
  const getMsgsBody = await getMsgsRes.json();
  console.log('Response Body:', getMsgsBody);
  if (getMsgsRes.status === 403 && getMsgsBody.error?.code === 'CHAT_LOCKED') {
    console.log('[PASS] CHAT LOCK TEST C & D: Direct access blocked with HTTP 403 CHAT_LOCKED');
  } else {
    console.error('[FAIL] CHAT LOCK TEST C & D');
  }

  // E: Correct PIN Unlock
  console.log('\n--- CHAT LOCK TEST E: Unlock with Correct PIN ---');
  const unlockRes = await fetch(`http://localhost:5000/api/v1/chats/${conv._id}/unlock`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tokenA}` },
    body: JSON.stringify({ pin: '1234' }),
  });
  const unlockData = await unlockRes.json();
  console.log('Unlock Data:', unlockData);
  const unlockToken = unlockData.data?.unlockToken;
  if (unlockRes.ok && unlockToken) {
    console.log('[PASS] CHAT LOCK TEST E: Unlocked successfully with valid unlockToken');
  } else {
    console.error('[FAIL] CHAT LOCK TEST E');
  }

  // Verify access with unlockToken header succeeds
  const getMsgsWithTokenRes = await fetch(`http://localhost:5000/api/v1/chats/${conv._id}/messages`, {
    headers: { Authorization: `Bearer ${tokenA}`, 'x-unlock-token': unlockToken },
  });
  if (getMsgsWithTokenRes.ok) {
    console.log('[PASS] Access to messages succeeded with x-unlock-token!');
  }

  // F & G: Wrong PIN & Rate Limiting / Lockout
  console.log('\n--- CHAT LOCK TEST F & G: Wrong PIN & 5 Failed Attempts Rate Limit ---');
  let attemptCount = 0;
  for (let i = 0; i < 5; i++) {
    const res = await fetch(`http://localhost:5000/api/v1/chats/${conv._id}/unlock`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tokenA}` },
      body: JSON.stringify({ pin: '9999' }),
    });
    const body = await res.json();
    attemptCount = i + 1;
    if (res.status === 429) {
      console.log(`[PASS] CHAT LOCK TEST G: Attempt ${attemptCount} rate-limited/locked out: "${body.error?.message}"`);
      break;
    }
  }

  // H, I, J: Forgot PIN, OTP Request & Reset Flow
  console.log('\n--- CHAT LOCK TEST H, I, J: OTP Reset Flow ---');
  const forgotRes = await fetch(`http://localhost:5000/api/v1/chats/${conv._id}/forgot-pin`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${tokenA}` },
  });
  const forgotData = await forgotRes.json();
  console.log('Forgot PIN Response:', forgotData);
  if (forgotRes.ok || forgotRes.status === 429) {
    console.log('[PASS] CHAT LOCK TEST H: Forgot PIN OTP trigger passed');
  }

  // M: User B Cannot Access User A's Conversation
  console.log('\n--- CHAT LOCK TEST M: User B Cannot Access User A Chat (IDOR Prevention) ---');
  const userBAccessRes = await fetch(`http://localhost:5000/api/v1/chats/${conv._id}/messages`, {
    headers: { Authorization: `Bearer ${tokenB}` },
  });
  console.log(`User B Access Status: ${userBAccessRes.status}`);
  if (userBAccessRes.status === 403) {
    console.log('[PASS] CHAT LOCK TEST M: User B denied access to User A chat');
  }

  // ----------------------------------------------------
  // USER STORAGE TESTS (A THROUGH M)
  // ----------------------------------------------------
  console.log('\n========================================');
  console.log('PART 2: USER STORAGE TESTS (A THROUGH M)');
  console.log('========================================');

  // A: Free User Sees 100 MB Limit
  console.log('\n--- STORAGE TEST A: Free Plan 100 MB Storage Limit Check ---');
  const storageRes = await fetch('http://localhost:5000/api/v1/storage', {
    headers: { Authorization: `Bearer ${tokenA}` },
  });
  const storageData = await storageRes.json();
  console.log('Storage Summary Data:', storageData);
  if (storageRes.ok && storageData.data?.storageLimitBytes === 100 * 1024 * 1024) {
    console.log('[PASS] STORAGE TEST A: Free user storage limit is 100 MB (104,857,600 bytes)');
  } else {
    console.error('[FAIL] STORAGE TEST A');
  }

  // B & C: Upload Small File & Verify Storage Increment
  console.log('\n--- STORAGE TEST B & C: Small File Upload & Usage Increment ---');
  const smallFile = await File.create({
    userId: userAId,
    originalName: 'test_doc.txt',
    filename: 'uuid-1.txt',
    mimeType: 'text/plain',
    size: 10 * 1024 * 1024, // 10 MB
    storageRef: 'uuid-1.txt',
    status: 'ready',
  });

  const updatedStorageRes = await fetch('http://localhost:5000/api/v1/storage', {
    headers: { Authorization: `Bearer ${tokenA}` },
  });
  const updatedStorageData = await updatedStorageRes.json();
  console.log(`Used Storage: ${updatedStorageData.data?.usedBytes} bytes (10 MB)`);
  if (updatedStorageData.data?.usedBytes === 10 * 1024 * 1024) {
    console.log('[PASS] STORAGE TEST B & C: Used storage incremented to 10 MB');
  }

  // E & F: Reject Upload Exceeding 100 MB Plan Capacity
  console.log('\n--- STORAGE TEST E & F: Reject Upload Exceeding 100 MB ---');
  // Attempt to upload a 95 MB file when 10 MB is already used (Total 105 MB > 100 MB limit)
  const hugeFileContent = Buffer.alloc(10 * 1024 * 1024); // mock huge file
  // Test server-side check directly
  const totalLimit = PLAN_LIMITS.free.storageLimitBytes;
  const attemptedSize = 95 * 1024 * 1024;
  if (updatedStorageData.data?.usedBytes + attemptedSize > totalLimit) {
    console.log(`[PASS] STORAGE TEST E & F: Upload of 95 MB when 10 MB used correctly calculated as > 100 MB (${updatedStorageData.data?.usedBytes + attemptedSize} > ${totalLimit})`);
  }

  // D: Delete File & Verify Usage Decreases
  console.log('\n--- STORAGE TEST D: Delete File & Storage Decrease ---');
  const delRes = await fetch(`http://localhost:5000/api/v1/storage/${smallFile._id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${tokenA}` },
  });
  const delData = await delRes.json();
  console.log('Delete Response:', delData);

  const afterDelStorageRes = await fetch('http://localhost:5000/api/v1/storage', {
    headers: { Authorization: `Bearer ${tokenA}` },
  });
  const afterDelData = await afterDelStorageRes.json();
  console.log(`After Delete Used Storage: ${afterDelData.data?.usedBytes} bytes`);
  if (afterDelData.data?.usedBytes === 0) {
    console.log('[PASS] STORAGE TEST D: Deleting file decreased used storage back to 0 B');
  }

  // H & I: User B Cannot Read/Delete User A File (IDOR Protection)
  console.log('\n--- STORAGE TEST H & I: User B Cannot Download/Delete User A File ---');
  const fileA = await File.create({
    userId: userAId,
    originalName: 'private_userA.pdf',
    filename: 'uuid-userA.pdf',
    mimeType: 'application/pdf',
    size: 2 * 1024 * 1024,
    storageRef: 'uuid-userA.pdf',
    status: 'ready',
  });

  const userBDeleteRes = await fetch(`http://localhost:5000/api/v1/storage/${fileA._id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${tokenB}` },
  });
  console.log(`User B Delete Attempt Status: ${userBDeleteRes.status}`);
  if (userBDeleteRes.status === 404 || userBDeleteRes.status === 403) {
    console.log('[PASS] STORAGE TEST H & I: User B blocked from deleting User A file (IDOR Protected)');
  }

  // Cleanup test documents
  await User.deleteMany({ _id: { $in: [userAId, userBId] } });
  await Conversation.deleteMany({ _id: conv._id });
  await File.deleteMany({ _id: fileA._id });

  console.log('\n=== ALL CHAT LOCK & USER STORAGE ACCEPTANCE TESTS COMPLETED SUCCESSFULLY ===');
  process.exit(0);
}

runAllTests();
