import readline from 'readline';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { getDb } from './db.js';

dotenv.config();

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((resolve) => rl.question(q, resolve));

async function main() {
  const emailArg = process.argv[2] || (await ask('Admin email (admin@vedikreality.com or vedikrealty@gmail.com): '));
  const cleanEmail = String(emailArg).trim().toLowerCase();
  const allowed = ['admin@vedikreality.com', 'vedikrealty@gmail.com'];
  if (!allowed.includes(cleanEmail)) {
    console.error('Error: Only authorized Vedik Realty admin emails are allowed.');
    process.exit(1);
  }

  const newPass = process.env.ADMIN_NEW_PASSWORD || (await ask('Enter new strong password (min 10 chars): '));
  if (!newPass || newPass.length < 10) {
    console.error('Error: Password must be at least 10 characters.');
    process.exit(1);
  }

  const db = await getDb();
  const hash = await bcrypt.hash(newPass.trim(), 10);
  await db.run(
    `INSERT INTO admin_users (email, password, name) VALUES (?, ?, ?)
     ON CONFLICT(email) DO UPDATE SET password = excluded.password`,
    [cleanEmail, hash, 'Vedik Realty Administrator']
  );
  console.log(`Updated password hash in database for ${cleanEmail}.`);
  rl.close();
}

main().catch((e) => {
  console.error(e);
  rl.close();
  process.exit(1);
});
