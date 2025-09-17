/**
 * Test registration API directly
 * Run with: node scripts/test-register.js
 */

async function testRegistration() {
  console.log('🧪 Testing Registration API...\n');

  const testData = {
    email: 'test@example.com',
    password: 'password123',
    role: 'patient',
    firstName: 'John',
    lastName: 'Doe',
    phoneNumber: '9876543210',
    patientInfo: {
      medicalRecordNumber: `MR${Date.now()}`,
      emergencyContact: {
        name: 'Jane Doe',
        relationship: 'Spouse',
        phoneNumber: '9876543211'
      },
      allergies: [],
      chronicConditions: [],
      currentMedications: [],
      preferredTraditionalMedicine: []
    }
  };

  try {
    console.log('📤 Sending registration request...');
    console.log('Data:', JSON.stringify(testData, null, 2));

    const response = await fetch('http://localhost:3000/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(testData)
    });

    const result = await response.json();

    if (response.ok) {
      console.log('✅ Registration successful!');
      console.log('Response:', result);
    } else {
      console.log('❌ Registration failed with status:', response.status);
      console.log('Error response:', JSON.stringify(result, null, 2));
    }

  } catch (error) {
    console.error('🚨 Network error:', error.message);
  }
}

// Run the test
testRegistration();
