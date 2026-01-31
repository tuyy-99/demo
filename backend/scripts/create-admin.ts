/**
 * One-time script to create the first admin user.
 * Usage: npm run create-admin
 * Set ADMIN_EMAIL, ADMIN_NAME, ADMIN_PASSWORD in .env (or pass as env when running).
 */
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { User } from '../src/models/User';

dotenv.config();

const email = process.env.ADMIN_EMAIL;
const name = process.env.ADMIN_NAME ?? 'Admin';
const password = process.env.ADMIN_PASSWORD;

async function main() {
  if (!process.env.MONGODB_URI) {
    console.error('MONGODB_URI is required');
    process.exit(1);
  }
  if (!email || !password) {
    console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env (or environment)');
    process.exit(1);
  }
  await mongoose.connect(process.env.MONGODB_URI);
  const existing = await User.findOne({ email });
  if (existing) {
    if (existing.role === 'ADMIN') {
      console.log('Admin user already exists:', email);
    } else {
      existing.role = 'ADMIN';
      await existing.save();
      console.log('Updated user to ADMIN:', email);
    }
  } else {
    await User.create({ name, email, password, role: 'ADMIN' });
    console.log('Created admin user:', email);
  }
  await mongoose.disconnect();
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
