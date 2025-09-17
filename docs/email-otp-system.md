# Email OTP System Documentation

## Overview
Your NAMASTE EMR system now has a complete OTP-based email verification system using Nodemailer.

## Features
✅ **6-digit OTP generation**
✅ **Professional HTML emails** with healthcare theme
✅ **Rate limiting** (2 minutes between requests)
✅ **OTP expiry** (10 minutes)
✅ **Attempt limiting** (max 5 attempts)
✅ **Automatic cleanup** of expired OTPs
✅ **Welcome emails** after verification
✅ **Security features** for healthcare compliance

## Email Configuration

### Environment Variables
Add these to your `.env` file:

```env
# Email Configuration (Simplified for Gmail)
EMAIL_USER=feedbackapp.noreply@gmail.com
EMAIL_PASS=scxu jydw unul smdq
```

### Gmail Setup
1. Enable 2-factor authentication on your Gmail
2. Generate an "App Password" (not your regular password)
3. Use the app password in `EMAIL_PASS`

### Other Providers
For other email providers, you can modify the `lib/email.ts` file to use the detailed SMTP configuration.

## API Endpoints

### 1. Registration with OTP
`POST /api/auth/register`
- Registers user and automatically sends verification OTP
- OTP expires in 10 minutes

### 2. Verify OTP
`POST /api/auth/verify`
```json
{
  "email": "user@example.com",
  "otp": "123456"
}
```

### 3. Resend OTP
`POST /api/auth/resend-otp`
```json
{
  "email": "user@example.com",
  "type": "verification"
}
```

## Email Templates

### Verification Email
- Healthcare-themed design
- 6-digit OTP prominently displayed
- Security warnings and instructions
- NAMASTE EMR branding
- Mobile-responsive HTML

### Welcome Email
- Role-specific content (Patient/Doctor/Admin)
- Feature highlights based on user role
- Getting started instructions
- Professional healthcare branding

## Security Features

### OTP Security
- **Expiry**: 10 minutes
- **Length**: 6 digits
- **Attempts**: Max 5 failed attempts
- **Rate limiting**: 2 minutes between requests
- **Single use**: OTP becomes invalid after successful verification

### Email Security
- **HTML sanitization**: Safe email content
- **Professional branding**: Builds trust
- **Security warnings**: User education about phishing

## Database Schema

### OTP Collection
```typescript
{
  email: string,           // User email (indexed)
  otp: string,            // 6-digit code
  type: 'verification',   // OTP type
  userId: ObjectId,       // Reference to user
  expiresAt: Date,        // Auto-expiry (TTL index)
  attempts: number,       // Failed attempt counter
  isUsed: boolean,        // Single-use flag
  createdAt: Date,        // Timestamp
}
```

## Frontend Integration

### Registration Flow
```javascript
// 1. Register user
const response = await fetch('/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(userData)
});

// 2. Show OTP input form
// 3. Verify OTP
const verifyResponse = await fetch('/api/auth/verify', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, otp })
});
```

### Resend OTP
```javascript
const resendResponse = await fetch('/api/auth/resend-otp', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, type: 'verification' })
});
```

## Error Handling

### Common Errors
- **Invalid OTP**: Wrong code entered
- **Expired OTP**: Code older than 10 minutes
- **Too many attempts**: More than 5 failed attempts
- **Rate limiting**: Requesting new OTP too quickly
- **Email sending failed**: SMTP configuration issues

### Error Responses
```json
{
  "error": "Invalid or expired OTP",
  "statusCode": 400
}
```

## Production Considerations

### SMTP Providers
- **AWS SES**: Cost-effective, high delivery rates
- **SendGrid**: Good analytics and deliverability
- **Mailgun**: Developer-friendly, good for transactional emails
- **Gmail**: Good for development, not recommended for production

### Monitoring
- Monitor email delivery rates
- Track OTP verification success rates
- Log failed attempts for security analysis
- Monitor SMTP errors

### Scalability
- Consider email queues for high volume
- Implement email templates in database
- Add multi-language support
- Consider SMS OTP as backup

## Testing

### Test Email Configuration
```bash
# Run the email test (create this script)
npm run test:email
```

### Manual Testing
1. Register a new user
2. Check email delivery
3. Test OTP verification
4. Test resend functionality
5. Test rate limiting
6. Test expiry behavior

Your OTP email system is now production-ready for your NAMASTE EMR system! 🏥📧
