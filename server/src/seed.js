import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import Service from './models/Service.js';
import { SERVICES } from './data/services.js';

try {
  await connectDB(process.env.MONGODB_URI);
  for (const s of SERVICES) {
    await Service.updateOne({ slug: s.slug }, { $set: s }, { upsert: true });
  }
  console.log(`Seeded ${SERVICES.length} services.`);
} catch (err) {
  console.error('Seed failed:', err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
