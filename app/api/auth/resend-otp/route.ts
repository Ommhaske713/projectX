import { NextRequest, NextResponse } from 'next/server';
import { User } from '@/model/User';
import { OTP } from '@/model/OTP';
import dbConnect from '@/lib/dbConnect';
import { sendVerificationEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const { email, type = 'verification' } = await request.json();
    
    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    await dbConnect();

    const user = await User.findOne({ 
      email: email.toLowerCase() 
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    if (type === 'verification' && user.isVerified) {
      return NextResponse.json(
        { error: 'User is already verified' },
        { status: 400 }
      );
    }

    const canRequest = await (OTP as any).canRequestOTP(email.toLowerCase(), type);
    if (!canRequest) {
      return NextResponse.json(
        { error: 'Please wait 2 minutes before requesting a new OTP' },
        { status: 429 }
      );
    }

    const { otp, expiresAt } = await (OTP as any).createOTP(
      email.toLowerCase(), 
      type, 
      (user._id as any)?.toString()
    );

    try {
      if (type === 'verification') {
        await sendVerificationEmail(
          user.email, 
          otp, 
          `${user.firstName} ${user.lastName}`
        );
      }

      console.log(`✅ ${type} OTP sent to:`, user.email);
    } catch (emailError) {
      console.error(`❌ Failed to send ${type} email:`, emailError);
      return NextResponse.json(
        { error: 'Failed to send OTP email' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { 
        message: `${type === 'verification' ? 'Verification' : 'Password reset'} OTP sent successfully`,
        expiresAt: expiresAt.toISOString()
      },
      { status: 200 }
    );

  } catch (error: any) {
    console.error('Resend OTP error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
