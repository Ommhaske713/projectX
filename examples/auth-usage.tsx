// // 1. REGISTER A NEW PATIENT
// const registerPatient = async () => {
//   const patientData = {
//     // Basic info
//     email: "patient@example.com",
//     password: "securePassword123",
//     role: "patient",
//     firstName: "John",
//     lastName: "Doe",
//     dateOfBirth: "1990-01-01",
//     gender: "male",
//     phoneNumber: "9876543210",
    
//     // Address
//     address: {
//       street: "123 Main St",
//       city: "Mumbai",
//       state: "Maharashtra",
//       pincode: "400001",
//       country: "India"
//     },
    
//     // Aadhaar (optional - will be hashed securely)
//     aadhaarNumber: "234567890123",
//     abhaId: "john.doe@abdm",
    
//     // Patient-specific info
//     patientInfo: {
//       medicalRecordNumber: "MR2024001",
//       emergencyContact: {
//         name: "Jane Doe",
//         relationship: "Wife",
//         phoneNumber: "9876543211"
//       },
//       allergies: ["Penicillin", "Peanuts"],
//       chronicConditions: ["Diabetes Type 2"],
//       currentMedications: ["Metformin"],
//       preferredTraditionalMedicine: ["ayurveda"]
//     }
//   };

//   const response = await fetch('/api/auth/register', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(patientData)
//   });
  
//   const result = await response.json();
//   console.log(result);
// };

// // 2. REGISTER A NEW DOCTOR
// const registerDoctor = async () => {
//   const doctorData = {
//     email: "doctor@hospital.com",
//     password: "doctorPassword123",
//     role: "doctor",
//     firstName: "Dr. Sarah",
//     lastName: "Smith",
//     phoneNumber: "9876543212",
    
//     // Doctor-specific info
//     doctorInfo: {
//       medicalLicenseNumber: "MCI123456",
//       specialization: ["Cardiology", "Internal Medicine"],
//       qualification: ["MBBS", "MD Cardiology"],
//       hospitalAffiliation: "City General Hospital",
//       consultationFee: 1000,
//       traditionalMedicineCertifications: [
//         {
//           system: "ayurveda",
//           certificationBody: "CCIM",
//           certificationNumber: "AYU2024001",
//           validUntil: "2025-12-31"
//         }
//       ],
//       namasteAccessLevel: "advanced"
//     }
//   };

//   const response = await fetch('/api/auth/register', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(doctorData)
//   });
  
//   const result = await response.json();
//   console.log(result);
// };

// // 3. VERIFY ACCOUNT
// const verifyAccount = async () => {
//   const response = await fetch('/api/auth/verify', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({
//       email: "patient@example.com",
//       verificationCode: "123456"
//     })
//   });
  
//   const result = await response.json();
//   console.log(result);
// };

// // 4. SIGN IN USING NEXTAUTH
// import { signIn, signOut, useSession } from 'next-auth/react';

// const signInUser = async () => {
//   const result = await signIn('credentials', {
//     email: "patient@example.com",
//     password: "securePassword123",
//     role: "patient", // Optional: enforce role-specific login
//     redirect: false
//   });
  
//   if (result?.error) {
//     console.error('Sign in error:', result.error);
//   } else {
//     console.log('Signed in successfully');
//   }
// };

// // 5. GET CURRENT USER INFO
// const getCurrentUserInfo = async () => {
//   const response = await fetch('/api/auth/user');
//   const result = await response.json();
//   console.log(result);
// };

// // 6. USE SESSION IN COMPONENTS
// function UserDashboard() {
//   const { data: session, status } = useSession();
  
//   if (status === 'loading') return <p>Loading...</p>;
  
//   if (!session) {
//     return <p>Please sign in to access this page</p>;
//   }
  
//   return (
//     <div>
//       <h1>Welcome, {session.user.fullName}</h1>
//       <p>Role: {session.user.role}</p>
      
//       {session.user.isPatient && (
//         <div>
//           <h2>Patient Dashboard</h2>
//           <p>Medical Record: {session.user.patientInfo?.medicalRecordNumber}</p>
//         </div>
//       )}
      
//       {session.user.isDoctor && (
//         <div>
//           <h2>Doctor Dashboard</h2>
//           <p>License: {session.user.doctorInfo?.medicalLicenseNumber}</p>
//           <p>Specializations: {session.user.doctorInfo?.specialization?.join(', ')}</p>
//         </div>
//       )}
      
//       {session.user.isAdmin && (
//         <div>
//           <h2>Admin Dashboard</h2>
//           <p>Admin Level: {session.user.adminInfo?.adminLevel}</p>
//         </div>
//       )}
      
//       <button onClick={() => signOut()}>Sign Out</button>
//     </div>
//   );
// }

// export {
//   registerPatient,
//   registerDoctor,
//   verifyAccount,
//   signInUser,
//   getCurrentUserInfo,
//   UserDashboard
// };
