import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { clinicsData, blogsData } from './data.js';
import Clinic from '../models/Clinic.js';
import Blog from '../models/Blog.js';

dotenv.config();

const seedDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri || uri.includes('<username>') || uri.includes('xxxxx')) {
    console.error('\n❌ ERROR: MONGODB_URI is not set or contains placeholder values.');
    console.error('Please configure your backend/.env file with a valid connection string before seeding.');
    console.error('Example: MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/orthonow');
    process.exit(1);
  }

  try {
    console.log('🔄 Connecting to MongoDB for seeding...');
    await mongoose.connect(uri);
    console.log('✅ Connected successfully!');

    // Clear existing data
    console.log('🧹 Clearing existing Clinics...');
    await Clinic.deleteMany({});
    console.log('🧹 Clearing existing Blogs...');
    await Blog.deleteMany({});

    // Seed data
    console.log(`🌱 Seeding ${clinicsData.length} clinics...`);
    await Clinic.insertMany(clinicsData);
    
    console.log(`🌱 Seeding ${blogsData.length} blogs...`);
    await Blog.insertMany(blogsData);

    console.log('\n🎉 Database Seeded Successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`❌ Seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedDB();
