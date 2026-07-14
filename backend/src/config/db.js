import mongoose from 'mongoose';
import env from './env.js';

mongoose.set('strictQuery', true);

/**
 * Connect to MongoDB. Kept small on purpose: the API fails fast at boot
 * instead of accepting traffic with a broken datastore.
 */
export const connectDB = async (uri = env.mongoUri) => {
  mongoose.connection.on('connected', () => {
    console.log(`[db] connected to ${mongoose.connection.name}`);
  });
  mongoose.connection.on('error', (error) => {
    console.error('[db] connection error:', error.message);
  });
  mongoose.connection.on('disconnected', () => {
    console.warn('[db] disconnected');
  });

  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 10000,
    maxPoolSize: 10,
  });

  return mongoose.connection;
};

export const disconnectDB = async () => {
  await mongoose.connection.close();
};

export default connectDB;
