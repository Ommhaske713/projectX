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

    const files = ['ayurveda.json', 'siddha.json', 'unani.json'];

    for (const file of files) {
      const filePath = path.join(__dirname, '..', 'json_data', file);
      const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      const collectionName = file.replace('.json', '');
      //@ts-ignore
      const collection = mongoose.connection.db.collection(collectionName);
      await collection.insertMany(data);
      console.log(`Seeded ${data.length} documents into ${collectionName}`);
    }

    console.log('All data seeded successfully');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

seedDatabase();