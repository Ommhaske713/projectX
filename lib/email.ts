import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail', 
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function verifyEmailConfig() {
  try {
    await transporter.verify();
    console.log('Email configuration verified');
    return true;
  } catch (error) {
    console.error('Email configuration error:', error);
    return false;
  }
}

export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function sendVerificationEmail(email: string, otp: string, userName: string) {
  try {
    const mailOptions = {
      from: `"NAMASTE EMR System" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Verify Your Account - NAMASTE EMR System',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Account Verification</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .otp-box { background: white; border: 2px dashed #667eea; padding: 20px; margin: 20px 0; text-align: center; border-radius: 10px; }
            .otp-code { font-size: 32px; font-weight: bold; color: #667eea; letter-spacing: 5px; }
            .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #666; }
            .btn { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🏥 NAMASTE EMR System</h1>
              <p>Integrating Traditional & Modern Medicine</p>
            </div>
            <div class="content">
              <h2>Welcome, ${userName}!</h2>
              <p>Thank you for registering with our NAMASTE EMR System. To complete your account verification, please use the OTP code below:</p>
              
              <div class="otp-box">
                <p>Your Verification Code:</p>
                <div class="otp-code">${otp}</div>
                <p><small>This code expires in 10 minutes</small></p>
              </div>
              
              <p><strong>Important Security Information:</strong></p>
              <ul>
                <li>🔒 This OTP is valid for 10 minutes only</li>
                <li>🚫 Never share this code with anyone</li>
                <li>📧 This email was sent to verify your account registration</li>
                <li>⚠️ If you didn't register for an account, please ignore this email</li>
              </ul>
              
              <h3>About NAMASTE EMR System:</h3>
              <p>Our system integrates traditional medicine practices (Ayurveda, Siddha, Unani) with modern healthcare, supporting ICD-11 TM2 classification for comprehensive patient care.</p>
              
              <div class="footer">
                <p>NAMASTE EMR System - Bridging Traditional & Modern Healthcare</p>
                <p>This is an automated email. Please do not reply to this message.</p>
                <p>&copy; 2025 NAMASTE EMR System. All rights reserved.</p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
        Welcome to NAMASTE EMR System!
        
        Hello ${userName},
        
        Your verification code is: ${otp}
        
        This code expires in 10 minutes.
        
        If you didn't register for an account, please ignore this email.
        
        Thank you,
        NAMASTE EMR System Team
      `
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Verification email sent to:', email);
    return result;
  } catch (error) {
    console.error('Failed to send verification email:', error);
    throw new Error('Failed to send verification email');
  }
}

export async function sendWelcomeEmail(email: string, userName: string, role: string) {
  try {
    const roleInfo = {
      patient: {
        title: 'Patient',
        features: [
          'View your medical records and treatment history',
          'Access traditional medicine recommendations',
          'Book appointments with certified practitioners',
          'Manage your health data securely'
        ]
      },
      doctor: {
        title: 'Healthcare Provider',
        features: [
          'Access NAMASTE traditional medicine database',
          'Create ICD-11 TM2 compliant diagnoses',
          'Manage patient treatments and records',
          'Integrate traditional and modern medicine approaches'
        ]
      },
      admin: {
        title: 'System Administrator',
        features: [
          'Manage user accounts and permissions',
          'Oversee system operations and security',
          'Access comprehensive audit logs',
          'Configure traditional medicine classifications'
        ]
      }
    };

    const userRole = roleInfo[role as keyof typeof roleInfo] || roleInfo.patient;

    const mailOptions = {
      from: `"NAMASTE EMR System" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Welcome to NAMASTE EMR System - ${userRole.title}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Welcome to NAMASTE EMR</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #4CAF50 0%, #2E7D32 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .feature-list { background: white; padding: 20px; border-radius: 10px; margin: 20px 0; }
            .feature-item { padding: 10px 0; border-bottom: 1px solid #eee; }
            .feature-item:last-child { border-bottom: none; }
            .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #666; }
            .btn { display: inline-block; background: #4CAF50; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🎉 Welcome to NAMASTE EMR!</h1>
              <p>Your account has been verified successfully</p>
            </div>
            <div class="content">
              <h2>Hello ${userName}!</h2>
              <p>Congratulations! Your account as a <strong>${userRole.title}</strong> has been successfully verified and activated.</p>
              
              <div class="feature-list">
                <h3>What you can do now:</h3>
                ${userRole.features.map(feature => 
                  `<div class="feature-item">✅ ${feature}</div>`
                ).join('')}
              </div>
              
              <div style="text-align: center;">
                <a href="${process.env.NEXTAUTH_URL}/auth/signin" class="btn">Sign In to Your Account</a>
              </div>
              
              <h3>About NAMASTE EMR System:</h3>
              <p>NAMASTE (National Ayurveda, Siddha, and Unani Terminology Ecosystem) EMR is designed to bridge traditional and modern healthcare practices, ensuring comprehensive patient care while maintaining compliance with international standards like ICD-11 TM2.</p>
              
              <p><strong>Security & Privacy:</strong> Your data is protected with enterprise-grade security, including encrypted storage of sensitive information like Aadhaar numbers.</p>
              
              <div class="footer">
                <p>Need help? Contact our support team or visit our documentation.</p>
                <p>NAMASTE EMR System - Transforming Healthcare Through Integration</p>
                <p>&copy; 2025 NAMASTE EMR System. All rights reserved.</p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Welcome email sent to:', email);
    return result;
  } catch (error) {
    console.error('Failed to send welcome email:', error);
    throw new Error('Failed to send welcome email');
  }
}

export async function sendPasswordResetEmail(email: string, resetToken: string, userName: string) {
  try {
    const resetUrl = `${process.env.NEXTAUTH_URL}/auth/reset-password?token=${resetToken}`;

    const mailOptions = {
      from: `"NAMASTE EMR System" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Password Reset Request - NAMASTE EMR System',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Password Reset</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #FF6B6B 0%, #C44569 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .btn { display: inline-block; background: #FF6B6B; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
            .warning { background: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🔒 Password Reset Request</h1>
            </div>
            <div class="content">
              <h2>Hello ${userName},</h2>
              <p>We received a request to reset your password for your NAMASTE EMR System account.</p>
              
              <div style="text-align: center;">
                <a href="${resetUrl}" class="btn">Reset Your Password</a>
              </div>
              
              <div class="warning">
                <strong>⚠️ Security Notice:</strong>
                <ul>
                  <li>This link expires in 1 hour</li>
                  <li>If you didn't request this reset, please ignore this email</li>
                  <li>For security, change your password if you suspect unauthorized access</li>
                </ul>
              </div>
              
              <p>If the button doesn't work, copy and paste this link into your browser:</p>
              <p style="word-break: break-all; color: #666;">${resetUrl}</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Password reset email sent to:', email);
    return result;
  } catch (error) {
    console.error('Failed to send password reset email:', error);
    throw new Error('Failed to send password reset email');
  }
}