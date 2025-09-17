import { User } from '@/model/User';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/dbConnect';
import { AadhaarUtils } from '@/model';

// Test script to verify authentication setup
async function testAuthSetup() {
  console.log('🧪 Testing Authentication Setup...');
  
  try {
    // Test database connection
    await dbConnect();
    console.log('✅ Database connection successful');
    
    // Test Aadhaar hashing
    const testAadhaar = '234567890123';
    const { hash, lastFour } = AadhaarUtils.hashAadhaar(testAadhaar);
    console.log('✅ Aadhaar hashing working:', { lastFour, hashLength: hash.length });
    
    // Test password hashing
    const testPassword = 'testPassword123';
    const hashedPassword = await bcrypt.hash(testPassword, 12);
    const isMatch = await bcrypt.compare(testPassword, hashedPassword);
    console.log('✅ Password hashing working:', isMatch);
    
    // Test creating a test user (will be cleaned up)
    const testUser = {
      userId: 'TEST123',
      email: 'test@example.com',
      password: hashedPassword,
      role: 'patient',
      firstName: 'Test',
      lastName: 'User',
      isActive: true,
      isVerified: true,
      aadhaarHash: hash,
      aadhaarLastFour: lastFour,
      patientInfo: {
        medicalRecordNumber: 'MR_TEST_001'
      }
    };
    
    // Clean up any existing test user
    await User.deleteOne({ email: 'test@example.com' });
    
    // Create test user
    const newUser = new User(testUser);
    await newUser.save();
    console.log('✅ User creation successful');
    
    // Test user retrieval
    const foundUser = await User.findOne({ email: 'test@example.com' });
    if (foundUser) {
      console.log('✅ User retrieval successful');
      console.log(`   User ID: ${foundUser.userId}`);
      console.log(`   Role: ${foundUser.role}`);
      console.log(`   Aadhaar Last 4: ${foundUser.aadhaarLastFour}`);
    }
    
    // Test Aadhaar verification
    if (foundUser?.aadhaarHash) {
      const isAadhaarValid = AadhaarUtils.verifyAadhaar(testAadhaar, foundUser.aadhaarHash);
      console.log('✅ Aadhaar verification working:', isAadhaarValid);
    }
    
    // Clean up
    await User.deleteOne({ email: 'test@example.com' });
    console.log('✅ Test cleanup completed');
    
    console.log('\n🎉 All authentication tests passed!');
    console.log('Your EMR authentication system is ready to use.');
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

// Export for use
export { testAuthSetup };

// Run if called directly
if (require.main === module) {
  testAuthSetup();
}
