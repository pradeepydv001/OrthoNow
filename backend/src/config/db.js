import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  // Check if URI is missing or is the default placeholder
  if (!uri || uri.includes('<username>') || uri.includes('xxxxx')) {
    console.warn('\n==================================================================');
    console.warn('⚠️  MONGODB_URI IS NOT YET CONFIGURED IN YOUR .env FILE!');
    console.warn('Backend is running, but database connection is bypassed.');
    console.warn('To connect your database:');
    console.warn('  1. Create a "backend/.env" file (copy of backend/.env.example)');
    console.warn('  2. Replace MONGODB_URI with your MongoDB Atlas connection string.');
    console.warn('==================================================================\n');
    return false;
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000 // 5 seconds timeout
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error('\n==================================================================');
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.error('Please verify your MONGODB_URI connection string and IP Whitelist on Atlas.');
    console.error('The backend will continue running, but DB requests will fail.');
    console.error('==================================================================\n');
    return false;
  }
};

export default connectDB;
