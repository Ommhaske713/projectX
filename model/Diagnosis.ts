import mongoose, { Document, Schema } from 'mongoose';

interface IDiagnosis extends Document {
  patientId: mongoose.Types.ObjectId;
  doctorId: mongoose.Types.ObjectId;

  primaryDiagnosis: string;
  secondaryDiagnoses?: string[];
  
  // Classification codes
  icd11Code?: string; 
  icdTm2Code?: string;
  namasteCode?: string;

  diagnosisDate: Date;
  symptoms: string[];
  clinicalFindings?: string;
  diagnosticTests?: {
    testName: string;
    result: string;
    date: Date;
    normalRange?: string;
  }[];
  
  severity: 'mild' | 'moderate' | 'severe' | 'critical';
  prognosis?: 'excellent' | 'good' | 'fair' | 'poor' | 'guarded';

  traditionalDiagnosis?: {
    system: string;
    constitution?: string; 
    imbalance?: string;
    pulse?: string;
    tongue?: string;
    other?: string;
  };

  status: 'active' | 'resolved' | 'chronic' | 'in_remission';
  notes?: string;
}

const DiagnosisSchema = new Schema<IDiagnosis>({
  patientId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  doctorId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  
  primaryDiagnosis: {
    type: String,
    required: true
  },
  secondaryDiagnoses: [String],
  
  icd11Code: String,
  icdTm2Code: String,
  namasteCode: String,
  
  diagnosisDate: {
    type: Date,
    required: true,
    index: true
  },
  symptoms: {
    type: [String],
    required: true
  },
  clinicalFindings: String,
  diagnosticTests: [{
    testName: { type: String, required: true },
    result: { type: String, required: true },
    date: { type: Date, required: true },
    normalRange: String
  }],
  
  severity: {
    type: String,
    enum: ['mild', 'moderate', 'severe', 'critical'],
    required: true
  },
  prognosis: {
    type: String,
    enum: ['excellent', 'good', 'fair', 'poor', 'guarded']
  },
  
  traditionalDiagnosis: {
    system: String,
    constitution: String,
    imbalance: String,
    pulse: String,
    tongue: String,
    other: String
  },
  
  status: {
    type: String,
    enum: ['active', 'resolved', 'chronic', 'in_remission'],
    default: 'active'
  },
  notes: String
}, {
  timestamps: true
});

DiagnosisSchema.index({ patientId: 1, diagnosisDate: -1 });
DiagnosisSchema.index({ doctorId: 1, diagnosisDate: -1 });
DiagnosisSchema.index({ icd11Code: 1 });
DiagnosisSchema.index({ icdTm2Code: 1 });
DiagnosisSchema.index({ namasteCode: 1 });
DiagnosisSchema.index({ status: 1 });

export const Diagnosis = mongoose.models.Diagnosis || mongoose.model<IDiagnosis>('Diagnosis', DiagnosisSchema);
export type { IDiagnosis };