import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { User, UserRole } from '@/model/User';
import { OTP } from '@/model/OTP';
import dbConnect from '@/lib/dbConnect';
import { CreatePatientSchema, CreateDoctorSchema, CreateAdminSchema } from '@/schema';
import { AadhaarUtils } from '@/model';
import { sendVerificationEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log('📥 Received registration data:', JSON.stringify(body, null, 2));
    
    await dbConnect();

    if (!body.email || !body.password || !body.role) {
      console.log('❌ Missing required fields:', { 
        hasEmail: !!body.email, 
        hasPassword: !!body.password, 
        hasRole: !!body.role 
      });
      return NextResponse.json(
        { error: 'Email, password, and role are required' },
        { status: 400 }
      );
    }

    const existingUser = await User.findOne({ 
      email: body.email.toLowerCase() 
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      );
    }

    let validatedData;
    try {
      console.log('🔍 Validating user data:', { 
        role: body.role, 
        email: body.email,
        hasPassword: !!body.password,
        firstName: body.firstName,
        lastName: body.lastName,
        hasPatientInfo: !!body.patientInfo,
        hasDoctorInfo: !!body.doctorInfo,
        hasAdminInfo: !!body.adminInfo
      });

      const validationData = {
        ...body,
        ...(body.role === 'patient' && !body.patientInfo && {
          patientInfo: {
            medicalRecordNumber: `MR${Date.now()}`,
            allergies: [],
            chronicConditions: [],
            currentMedications: [],
            preferredTraditionalMedicine: []
          }
        }),
        ...(body.role === 'doctor' && !body.doctorInfo && {
          doctorInfo: {
            medicalLicenseNumber: '',
            specialization: [],
            qualification: [],
            namasteAccessLevel: 'basic'
          }
        }),
        ...(body.role === 'admin' && !body.adminInfo && {
          adminInfo: {
            adminLevel: 'hospital',
            permissions: ['basic_admin']
          }
        })
      };

      switch (body.role) {
        case 'patient':
          console.log('📋 Validating patient data...');
          console.log('Patient info structure:', JSON.stringify(validationData.patientInfo, null, 2));
          validatedData = CreatePatientSchema.parse(validationData);
          break;
        case 'doctor':
          console.log('👨‍⚕️ Validating doctor data...');
          console.log('Doctor info structure:', JSON.stringify(validationData.doctorInfo, null, 2));
          validatedData = CreateDoctorSchema.parse(validationData);
          break;
        case 'admin':
          console.log('👨‍💼 Validating admin data...');
          console.log('Admin info structure:', JSON.stringify(validationData.adminInfo, null, 2));
          validatedData = CreateAdminSchema.parse(validationData);
          break;
        default:
          return NextResponse.json(
            { error: 'Invalid role. Must be patient, doctor, or admin' },
            { status: 400 }
          );
      }
      console.log('✅ Validation successful!');
    } catch (zodError: any) {
      console.error('❌ Validation failed:', {
        name: zodError.name,
        message: zodError.message,
        errors: zodError.errors || zodError.issues || 'No error details available'
      });
      return NextResponse.json(
        { 
          error: 'Validation failed', 
          details: zodError.errors || zodError.issues || [{ message: zodError.message }]
        },
        { status: 400 }
      );
    }

    // Hash password
    const saltRounds = 12; // Higher for healthcare security
    const hashedPassword = await bcrypt.hash(validatedData.password, saltRounds);

    // Handle Aadhaar if provided
    let aadhaarData = {};
    if (body.aadhaarNumber) {
      try {
        const { hash, lastFour } = AadhaarUtils.hashAadhaar(body.aadhaarNumber);
        aadhaarData = {
          aadhaarHash: hash,
          aadhaarLastFour: lastFour
        };
      } catch (error) {
        return NextResponse.json(
          { error: 'Invalid Aadhaar number format' },
          { status: 400 }
        );
      }
    }

    const userIdPrefix = {
      patient: 'PAT',
      doctor: 'DOC', 
      admin: 'ADM'
    }[validatedData.role];
    
    const userId = `${userIdPrefix}${Date.now()}${Math.random().toString(36).substr(2, 4).toUpperCase()}`;

    const userData = {
      ...validatedData,
      ...aadhaarData,
      userId,
      password: hashedPassword,
      email: validatedData.email.toLowerCase(),
      isActive: true,
      isVerified: false,
    };

    const newUser = new User(userData);
    await newUser.save();

    try {
      const { otp, expiresAt } = await (OTP as any).createOTP(
        newUser.email, 
        'verification', 
        (newUser._id as any)?.toString()
      );

      await sendVerificationEmail(
        newUser.email, 
        otp, 
        `${newUser.firstName} ${newUser.lastName}`
      );

      console.log('✅ Verification email sent to:', newUser.email);
    } catch (emailError) {
      console.error('❌ Failed to send verification email:', emailError);
    }

    const userResponse = {
      id: newUser._id,
      userId: newUser.userId,
      email: newUser.email,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      role: newUser.role,
      isVerified: newUser.isVerified,
      isActive: newUser.isActive,
    };

    return NextResponse.json(
      { 
        message: 'User registered successfully', 
        user: userResponse,
        note: 'Please check your email for the verification code'
      },
      { status: 201 }
    );

  } catch (error: any) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error during registration' },
      { status: 500 }
    );
  }
}
