/**
 * Database Status Checker for NAMASTE EMR
 * Check seeded traditional medicine data without re-running seed
 */

import mongoose from 'mongoose';
import 'dotenv/config';

const uri = process.env.MONGODB_URI;

async function checkDatabaseStatus() {
  try {
    console.log('🔍 Checking NAMASTE EMR Database Status...\n');
    
    //@ts-ignore
    await mongoose.connect(uri);
    console.log('✅ Connected to MongoDB\n');

    const db = mongoose.connection.db;
    if (!db) throw new Error('Database connection not established');

    const collections = ['ayurveda', 'siddha', 'unani'];
    let totalRecords = 0;

    console.log('📊 Traditional Medicine Collections:');
    console.log('═══════════════════════════════════\n');

    for (const collectionName of collections) {
      const collection = db.collection(collectionName);
      const count = await collection.countDocuments();
      totalRecords += count;
      
      console.log(`🌿 ${collectionName.toUpperCase()}: ${count.toLocaleString()} records`);
      
      if (count > 0) {
        // Get a sample document to show data structure
        const sample = await collection.findOne({});
        if (sample) {
          console.log(`   📝 Sample: ${sample.name || sample.title || 'No name field'}`);
        }
      }
      console.log('');
    }

    console.log('═══════════════════════════════════');
    console.log(`📈 Total Traditional Medicine Records: ${totalRecords.toLocaleString()}`);
    
    if (totalRecords > 0) {
      console.log('✅ Database is properly seeded and ready!');
      console.log('💡 No need to run seed script again.');
    } else {
      console.log('⚠️  Database appears empty. Consider running:');
      console.log('   npm run seed');
    }

    // Check for user collections too
    console.log('\n🔐 User Management Collections:');
    console.log('═══════════════════════════════════');
    
    const userCollections = ['users', 'otps', 'sessions'];
    for (const collectionName of userCollections) {
      try {
        const collection = db.collection(collectionName);
        const count = await collection.countDocuments();
        console.log(`👥 ${collectionName}: ${count} records`);
      } catch (error) {
        console.log(`👥 ${collectionName}: Collection not created yet`);
      }
    }

  } catch (error) {
    console.error('❌ Error checking database:', error instanceof Error ? error.message : String(error));
  } finally {
    await mongoose.disconnect();
    console.log('\n🔌 Disconnected from MongoDB');
  }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  checkDatabaseStatus();
}

export { checkDatabaseStatus };
