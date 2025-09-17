/**
 * Quick test for registration validation
 * Run with: npm run test-registration
 */

import { CreatePatientSchema, CreateDoctorSchema, CreateAdminSchema } from '../schema/index.js';

function testValidation() {
  console.log('🧪 Testing Registration Validation...\n');

  // Test patient data (mimicking what frontend sends)
  const patientData = {
    email: 'test@example.com',
    password: 'password123',
    role: 'patient',
    firstName: 'John',
    lastName: 'Doe',
    phoneNumber: '9876543210',
    dateOfBirth: '1990-01-01', // String instead of Date
    gender: 'male',
    address: {
      street: '123 Main St',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      country: 'India'
    },
    patientInfo: {
      medicalRecordNumber: 'MR123456',
      emergencyContact: {
        name: 'Jane Doe',
        relationship: 'Spouse',
        phoneNumber: '9876543211'
      },
      allergies: ['Penicillin'],
      chronicConditions: [],
      currentMedications: [],
      preferredTraditionalMedicine: []
    }
  };

  try {
    console.log('📋 Testing Patient Schema...');
    const validatedPatient = CreatePatientSchema.parse(patientData);
    console.log('✅ Patient validation passed!');
  } catch (error) {
    console.log('❌ Patient validation failed:');
    console.log(JSON.stringify(error.errors, null, 2));
  }

  // Test doctor data
  const doctorData = {
    email: 'doctor@example.com',
    password: 'password123',
    role: 'doctor',
    firstName: 'Dr. Jane',
    lastName: 'Smith',
    phoneNumber: '9876543210',
    doctorInfo: {
      medicalLicenseNumber: 'ML123456',
      specialization: ['Cardiology'],
      qualification: ['MBBS', 'MD'],
      hospitalAffiliation: 'City Hospital',
      consultationFee: 500,
      namasteAccessLevel: 'basic'
    }
  };

  try {
    console.log('\n👨‍⚕️ Testing Doctor Schema...');
    const validatedDoctor = CreateDoctorSchema.parse(doctorData);
    console.log('✅ Doctor validation passed!');
  } catch (error) {
    console.log('❌ Doctor validation failed:');
    console.log(JSON.stringify(error.errors, null, 2));
  }

  // Test admin data
  const adminData = {
    email: 'admin@example.com',
    password: 'password123',
    role: 'admin',
    firstName: 'Admin',
    lastName: 'User',
    adminInfo: {
      adminLevel: 'hospital',
      permissions: ['basic_admin']
    }
  };

  try {
    console.log('\n👨‍💼 Testing Admin Schema...');
    const validatedAdmin = CreateAdminSchema.parse(adminData);
    console.log('✅ Admin validation passed!');
  } catch (error) {
    console.log('❌ Admin validation failed:');
    console.log(JSON.stringify(error.errors, null, 2));
  }

  console.log('\n🔍 Validation test complete!');
}

// Run the test
if (import.meta.url === `file://${process.argv[1]}`) {
  testValidation();
}

export { testValidation };
