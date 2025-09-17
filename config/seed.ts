import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import 'dotenv/config';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uri = process.env.MONGODB_URI

async function seedDatabase() {
  try {
    //@ts-ignore
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');

    const db = mongoose.connection.db;
    if (!db) throw new Error('Database connection not established');
    
    const ayurvedaCollection = db.collection('ayurveda');
    const existingCount = await ayurvedaCollection.countDocuments();
    
    if (existingCount > 0) {
      console.log('🚫 Database already seeded! Found', existingCount, 'Ayurveda records.');
      console.log('💡 To re-seed, first clear the collections or use --force flag');
      return;
    }

    console.log('🌱 Starting database seeding...');
    const files = ['ayurveda.json', 'siddha.json', 'unani.json'];

    for (const file of files) {
      const filePath = path.join(__dirname, '..', 'json_data', file);
      const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      const collectionName = file.replace('.json', '');
      const collection = db.collection(collectionName);
      await collection.insertMany(data);
      console.log(`✅ Seeded ${data.length} documents into ${collectionName}`);
    }

    console.log('🎉 All traditional medicine data seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

seedDatabase();