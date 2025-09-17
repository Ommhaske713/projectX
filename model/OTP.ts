import mongoose, { Document, Schema, Model } from 'mongoose';

interface IOTP extends Document {
  email: string;
  otp: string;
  type: 'verification' | 'password_reset';
  userId?: mongoose.Types.ObjectId;
  expiresAt: Date;
  attempts: number;
  isUsed: boolean;
  createdAt: Date;
}

interface IOTPMethods {

}

interface IOTPStatics {
  createOTP(email: string, type: 'verification' | 'password_reset', userId?: string): Promise<{ otp: string; expiresAt: Date }>;
  verifyOTP(email: string, otp: string, type: 'verification' | 'password_reset'): Promise<IOTP | null>;
  canRequestOTP(email: string, type: 'verification' | 'password_reset'): Promise<boolean>;
}

type OTPModel = Model<IOTP, {}, IOTPMethods> & IOTPStatics;

const OTPSchema = new Schema<IOTP>({
  email: {
    type: String,
    required: true,
    lowercase: true
  },
  otp: {
    type: String,
    required: true,
    length: 6
  },
  type: {
    type: String,
    enum: ['verification', 'password_reset'],
    required: true
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  expiresAt: {
    type: Date,
    required: true,
    default: () => new Date(Date.now() + 10 * 60 * 1000) // 10 minutes from now
  },
  attempts: {
    type: Number,
    default: 0,
    max: 5
  },
  isUsed: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

OTPSchema.index({ email: 1, type: 1, isUsed: 1 });
OTPSchema.index({ otp: 1, expiresAt: 1 });

OTPSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

OTPSchema.statics.createOTP = async function(email: string, type: 'verification' | 'password_reset', userId?: string) {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  await this.updateMany(
    { email, type, isUsed: false },
    { isUsed: true }
  );

  const newOTP = new this({
    email,
    otp,
    type,
    userId: userId ? new mongoose.Types.ObjectId(userId) : undefined,
    expiresAt: new Date(Date.now() + 10 * 60 * 1000) // 10 minutes
  });
  
  await newOTP.save();
  return { otp, expiresAt: newOTP.expiresAt };
};

OTPSchema.statics.verifyOTP = async function(email: string, otp: string, type: 'verification' | 'password_reset') {
  const otpRecord = await this.findOne({
    email,
    otp,
    type,
    isUsed: false,
    expiresAt: { $gt: new Date() }
  });
  
  if (!otpRecord) {
    await this.updateOne(
      { 
        email, 
        type, 
        isUsed: false, 
        expiresAt: { $gt: new Date() } 
      },
      { $inc: { attempts: 1 } }
    );
    return null;
  }

  if (otpRecord.attempts >= 5) {
    await this.updateOne(
      { _id: otpRecord._id },
      { isUsed: true }
    );
    throw new Error('Too many failed attempts. Please request a new OTP.');
  }

  await this.updateOne(
    { _id: otpRecord._id },
    { isUsed: true }
  );
  
  return otpRecord;
};

OTPSchema.statics.canRequestOTP = async function(email: string, type: 'verification' | 'password_reset') {
  const recentOTP = await this.findOne({
    email,
    type,
    createdAt: { $gt: new Date(Date.now() - 2 * 60 * 1000) }
  });
  
  return !recentOTP;
};

export const OTP = (mongoose.models.OTP as OTPModel) || mongoose.model<IOTP, OTPModel>('OTP', OTPSchema);
export type { IOTP };
