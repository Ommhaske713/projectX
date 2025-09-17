/**
 * Quick test script for the NAMASTE EMR email system
 * Run with: npm run test-email
 */

import { sendVerificationEmail } from '../lib/email.js';

async function testEmailSystem() {
  console.log('🧪 Testing NAMASTE EMR Email System...\n');

  try {
    // Test OTP generation
    const testOTP = Math.floor(100000 + Math.random() * 900000).toString();
    console.log(`📧 Generated test OTP: ${testOTP}`);

    // Test email sending
    const testEmail = 'test@example.com';
    const testName = 'Test User';
    
    console.log(`📤 Attempting to send verification email to: ${testEmail}`);
    
    await sendVerificationEmail(testEmail, testName, testOTP);
    
    console.log('✅ Email sent successfully!');
    console.log('\n📋 Summary:');
    console.log(`   • Email service: Gmail (${process.env.EMAIL_USER})`);
    console.log(`   • Recipient: ${testEmail}`);
    console.log(`   • OTP: ${testOTP}`);
    console.log(`   • Template: HTML with NAMASTE EMR branding`);
    
  } catch (error) {
    console.error('❌ Email test failed:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('   • Check EMAIL_USER and EMAIL_PASS in .env file');
    console.log('   • Ensure Gmail App Password is correct');
    console.log('   • Verify internet connection');
    console.log('   • Check if 2FA is enabled on Gmail account');
  }
}

// Run the test
if (import.meta.url === `file://${process.argv[1]}`) {
  testEmailSystem();
}

export { testEmailSystem };
