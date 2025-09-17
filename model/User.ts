import mongoose, { Document, Schema } from 'mongoose';

// user roles defined
export enum UserRole {
  PATIENT = 'patient',
  DOCTOR = 'doctor',
  ADMIN = 'admin'
}

// traditional medicine systems
export enum TraditionalMedicineSystem {
  AYURVEDA = 'ayurveda',
  SIDDHA = 'siddha',
  UNANI = 'unani',
  HOMEOPATHY = 'homeopathy',
  YOGA_NATUROPATHY = 'yoga_naturopathy'
}

// User Interface 
interface IUser extends Document {
  userId: string;
  email: string;
  password?: string;
  role: UserRole;

  firstName: string;
  lastName: string;
  dateOfBirth?: Date;
  gender?: 'male' | 'female' | 'other';
  phoneNumber?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    pincode?: string;
    country?: string;
  };

  aadhaarLastFour?: string; 
  aadhaarHash?: string;
  abhaId?: string;
  
  // Patient fields : 
  // lagle tr change kr
  patientInfo?: {
    medicalRecordNumber: string;
    emergencyContact?: {
      name: string;
      relationship: string;
      phoneNumber: string;
    };
    allergies?: string[];
    chronicConditions?: string[];
    currentMedications?: string[];
    preferredTraditionalMedicine?: TraditionalMedicineSystem[];

  };

  // Doctor fields 
  doctorInfo?: {
    medicalLicenseNumber: string;
    specialization: string[];
    qualification: string[];
    hospitalAffiliation?: string;
    consultationFee?: number;
    traditionalMedicineCertifications?: {
      system: TraditionalMedicineSystem;
      certificationBody: string;
      certificationNumber: string;
      validUntil: Date;
    }[];
    namasteAccessLevel?: 'basic' | 'advanced' | 'expert';
  };
  
  // Admin fields 
  adminInfo?: {
    adminLevel: 'system' | 'hospital' | 'department';
    permissions: string[];
    managedFacilities?: string[];
  };

  isActive: boolean;
  isVerified: boolean;
  lastLogin?: Date;
  
}

// User Schema
const UserSchema = new Schema<IUser>({
  userId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: true,
    minlength: 8
  },
  role: {
    type: String,
    enum: Object.values(UserRole),
    required: true,
    index: true
  },
  
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  dateOfBirth: Date,
  gender: {
    type: String,
    enum: ['male', 'female', 'other']
  },
  phoneNumber: {
    type: String,
    match: [/^[6-9]\d{9}$/, 'Please enter a valid Indian phone number']
  },
  address: {
    street: String,
    city: String,
    state: String,
    pincode: {
      type: String,
      match: [/^[1-9][0-9]{5}$/, 'Please enter a valid Indian pincode']
    },
    country: {
      type: String,
      default: 'India'
    }
  },
  
  aadhaarLastFour: {
    type: String,
    sparse: true,
    match: [/^[0-9]{4}$/, 'Last four digits of Aadhaar should be 4 digits']
  },
  aadhaarHash: {
    type: String,
    sparse: true
  },
  abhaId: {
    type: String,
    sparse: true
  },

  patientInfo: {
    medicalRecordNumber: String,
    emergencyContact: {
      name: String,
      relationship: String,
      phoneNumber: String
    },
    allergies: [String],
    chronicConditions: [String],
    currentMedications: [String],
    preferredTraditionalMedicine: [{
      type: String,
      enum: Object.values(TraditionalMedicineSystem)
    }]
  },
  
  doctorInfo: {
    medicalLicenseNumber: String,
    specialization: [String],
    qualification: [String],
    hospitalAffiliation: String,
    consultationFee: Number,
    traditionalMedicineCertifications: [{
      system: {
        type: String,
        enum: Object.values(TraditionalMedicineSystem)
      },
      certificationBody: String,
      certificationNumber: String,
      validUntil: Date
    }],
    namasteAccessLevel: {
      type: String,
      enum: ['basic', 'advanced', 'expert'],
      default: 'basic'
    }
  },
  
  adminInfo: {
    adminLevel: {
      type: String,
      enum: ['system', 'hospital', 'department']
    },
    permissions: [String],
    managedFacilities: [String]
  },

  isActive: {
    type: Boolean,
    default: true
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  lastLogin: Date
}, {
  timestamps: true,
  toJSON: {
    transform: function(doc, ret) {
      delete ret.password;
      return ret;
    }
  }
});

UserSchema.index({ role: 1, isActive: 1 });
UserSchema.index({ 'patientInfo.medicalRecordNumber': 1 });
UserSchema.index({ 'doctorInfo.medicalLicenseNumber': 1 });
UserSchema.index({ email: 1, role: 1 });

UserSchema.pre('save', function(next) {

  if (this.role === UserRole.PATIENT && !this.patientInfo?.medicalRecordNumber) {
    return next(new Error('Medical record number is required for patients'));
  }
  
  if (this.role === UserRole.DOCTOR && !this.doctorInfo?.medicalLicenseNumber) {
    return next(new Error('Medical license number is required for doctors'));
  }
  
  if (this.role === UserRole.ADMIN && !this.adminInfo?.adminLevel) {
    return next(new Error('Admin level is required for administrators'));
  }
  
  next();
});

// Custom Methods
UserSchema.methods.getFullName = function(): string {
  return `${this.firstName} ${this.lastName}`;
};

UserSchema.methods.canAccessTraditionalMedicine = function(system: TraditionalMedicineSystem): boolean {
  if (this.role === UserRole.ADMIN) return true;
  
  if (this.role === UserRole.DOCTOR) {
    return this.doctorInfo?.traditionalMedicineCertifications?.some(
      (cert: {
        system: TraditionalMedicineSystem;
        certificationBody: string;
        certificationNumber: string;
        validUntil: Date;
      }) => cert.system === system && cert.validUntil > new Date()
    ) || false;
  }
  
  return false;
};

UserSchema.statics.findByRole = function(role: UserRole) {
  return this.find({ role, isActive: true });
};

UserSchema.statics.findDoctorsBySpecialization = function(specialization: string) {
  return this.find({
    role: UserRole.DOCTOR,
    'doctorInfo.specialization': { $in: [specialization] },
    isActive: true
  });
};

export const User = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
export type { IUser };