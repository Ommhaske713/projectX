import mongoose, { Document, Schema } from 'mongoose';

interface IConsent extends Document {
  patientId: mongoose.Types.ObjectId;
  doctorId?: mongoose.Types.ObjectId;

  consentType: 'treatment' | 'data_sharing' | 'research' | 'traditional_medicine' | 'telemedicine';
  consentStatus: 'given' | 'withdrawn' | 'expired' | 'pending';
  
  description: string;
  consentDate: Date;
  expiryDate?: Date;
  withdrawalDate?: Date;
  withdrawalReason?: string;

  digitalSignature?: string;
  ipAddress?: string;
  deviceInfo?: string;
  
  witnessName?: string;
  witnessSignature?: string;
  witnessDate?: Date;

  traditionalMedicineConsent?: {
    systems: string[]; 
    procedures: string[];
    riskAcknowledgment: boolean;
    alternativesTreatmentDiscussed: boolean;
  };

  dataSharingConsent?: {
    purposeOfSharing: string;
    recipientOrganizations: string[];
    dataTypes: string[];
    retentionPeriod: string;
  };

  researchConsent?: {
    studyName?: string;
    studyDescription?: string;
    voluntaryParticipation: boolean;
    rightToWithdraw: boolean;
  };

  legalBasis?: string;
  regulatoryCompliance: string[];
  
  notes?: string;
}

const ConsentSchema = new Schema<IConsent>({
  patientId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  doctorId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    index: true
  },
  
  consentType: {
    type: String,
    enum: ['treatment', 'data_sharing', 'research', 'traditional_medicine', 'telemedicine'],
    required: true,
    index: true
  },
  consentStatus: {
    type: String,
    enum: ['given', 'withdrawn', 'expired', 'pending'],
    required: true,
    index: true
  },
  
  description: {
    type: String,
    required: true
  },
  consentDate: {
    type: Date,
    required: true,
    index: true
  },
  expiryDate: Date,
  withdrawalDate: Date,
  withdrawalReason: String,
  
  digitalSignature: String,
  ipAddress: String,
  deviceInfo: String,
  
  witnessName: String,
  witnessSignature: String,
  witnessDate: Date,
  
  traditionalMedicineConsent: {
    systems: [String],
    procedures: [String],
    riskAcknowledgment: { type: Boolean, default: false },
    alternativesTreatmentDiscussed: { type: Boolean, default: false }
  },
  
  dataSharingConsent: {
    purposeOfSharing: String,
    recipientOrganizations: [String],
    dataTypes: [String],
    retentionPeriod: String
  },
  
  researchConsent: {
    studyName: String,
    studyDescription: String,
    voluntaryParticipation: { type: Boolean, default: false },
    rightToWithdraw: { type: Boolean, default: true }
  },
  
  legalBasis: String,
  regulatoryCompliance: {
    type: [String],
    default: ['DPDP_2023']
  },
  
  notes: String
}, {
  timestamps: true
});

ConsentSchema.index({ patientId: 1, consentType: 1, consentStatus: 1 });
ConsentSchema.index({ doctorId: 1, consentDate: -1 });
ConsentSchema.index({ consentStatus: 1, expiryDate: 1 });
ConsentSchema.index({ consentType: 1, consentDate: -1 });

ConsentSchema.statics.hasValidConsent = function(patientId: mongoose.Types.ObjectId, consentType: string) {
  return this.findOne({
    patientId,
    consentType,
    consentStatus: 'given',
    $or: [
      { expiryDate: { $exists: false } },
      { expiryDate: { $gt: new Date() } }
    ]
  });
};

export const Consent = mongoose.models.Consent || mongoose.model<IConsent>('Consent', ConsentSchema);
export type { IConsent };