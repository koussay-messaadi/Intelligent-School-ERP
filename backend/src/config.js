const mongoose = require('mongoose');

const env = process.env;

const config = {
  port: Number(env.PORT || 5000),
  mongoUri: env.MONGO_URI || 'mongodb://localhost:27017/school-erp',
  jwtSecret: env.JWT_SECRET || 'dev-only-change-me',
  jwtExpiresIn: env.JWT_EXPIRES_IN || '7d',
  clientUrl: env.CLIENT_URL || 'http://localhost:5173',
  openAiKey: env.OPENAI_API_KEY || '',
};

async function connectDatabase() {
  mongoose.set('strictQuery', true);
  await mongoose.connect(config.mongoUri);
  console.log(`[db] connected to ${config.mongoUri}`);
  return mongoose.connection;
}

module.exports = { config, connectDatabase };
