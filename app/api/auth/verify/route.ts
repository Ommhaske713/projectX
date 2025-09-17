import { NextRequest, NextResponse } from 'next/server';
import { User } from '@/model/User';
import { OTP } from '@/model/OTP';
import dbConnect from '@/lib/dbConnect';
import { sendWelcomeEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const { email, otp } = await request.json();
    
    if (!email || !otp) {
      return NextResponse.json(
        { error: 'Email and OTP are required' },
        { status: 400 }
      );
    }

    await dbConnect();

    try {
      const otpRecord = await (OTP as any).verifyOTP(email.toLowerCase(), otp, 'verification');
      
      if (!otpRecord) {
        return NextResponse.json(
          { error: 'Invalid or expired OTP' },
          { status: 400 }
        );
      }
    } catch (error: any) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    const user = await User.findOneAndUpdate(
      { email: email.toLowerCase(), isVerified: false },
      { isVerified: true },
      { new: true }
    );

    if (!user) {
      return NextResponse.json(
        { error: 'User not found or already verified' },
        { status: 404 }
      );
    }

    try {
      await sendWelcomeEmail(
        user.email, 
        `${user.firstName} ${user.lastName}`, 
        user.role
      );
      console.log('✅ Welcome email sent to:', user.email);
    } catch (emailError) {
      console.error('❌ Failed to send welcome email:', emailError);
    }

    return NextResponse.json(
      { 
        message: 'Account verified successfully', 
        user: {
          id: user._id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          isVerified: user.isVerified
        }
      },
      { status: 200 }
    );

  } catch (error: any) {
    console.error('Verification error:', error);
    return NextResponse.json(
      { error: 'Internal server error during verification' },
      { status: 500 }
    );
  }
}
