import { verifyEmailConfig, sendVerificationEmail } from '@/lib/email';

// Simple test for email configuration
async function testEmailConfig() {
  console.log('🧪 Testing Email Configuration...');
  
  try {
    // Test if email config is valid
    const isConfigValid = await verifyEmailConfig();
    
    if (isConfigValid) {
      console.log('✅ Email configuration is valid');
      console.log('📧 Email settings:');
      console.log(`   User: ${process.env.EMAIL_USER}`);
      console.log(`   Password: ${'*'.repeat(process.env.EMAIL_PASS?.length || 0)}`);
      
      // Optionally send a test email (uncomment to test)
      /*
      const testEmail = process.env.EMAIL_USER; // Send to yourself
      if (testEmail) {
        await sendVerificationEmail(testEmail, '123456', 'Test User');
        console.log('✅ Test verification email sent successfully');
      }
      */
      
    } else {
      console.log('❌ Email configuration failed');
      console.log('🔧 Please check your EMAIL_USER and EMAIL_PASS in .env file');
    }
    
  } catch (error) {
    console.error('❌ Email test failed:', error);
  }
}

// Export for use
export { testEmailConfig };

// Run if called directly
if (require.main === module) {
  testEmailConfig();
}
