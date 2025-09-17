import mongoose, { Document, Schema } from 'mongoose';
import { TraditionalMedicineSystem } from './User';

interface ITreatmentHistory extends Document {
  patientId: mongoose.Types.ObjectId;
  doctorId?: mongoose.Types.ObjectId;
  treatmentType: 'traditional' | 'modern' | 'mixed';

  traditionalMedicine?: {
    system: TraditionalMedicineSystem;
    practitioner: string;
    treatment: string;
    icdTm2Code?: string; 
    namasteCode?: string;
  };

  modernMedicine?: {
    diagnosis: string;
    treatment: string;
    medications: string[];
    icd11Code?: string;
  };

  treatmentDate: Date;
  duration?: string;
  dosage?: string;
  notes?: string;
  followUpRequired: boolean;
  followUpDate?: Date;

  outcome?: 'improved' | 'cured' | 'no_change' | 'worsened';
  sideEffects?: string[];

  patientConsent: boolean;
  consentDate: Date;
}

const TreatmentHistorySchema = new Schema<ITreatmentHistory>({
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
  treatmentType: {
    type: String,
    enum: ['traditional', 'modern', 'mixed'],
    required: true
  },
  
  traditionalMedicine: {
    system: {
      type: String,
      enum: Object.values(TraditionalMedicineSystem)
    },
    practitioner: String,
    treatment: String,
    icdTm2Code: String,
    namasteCode: String
  },
  
  modernMedicine: {
    diagnosis: String,
    treatment: String,
    medications: [String],
    icd11Code: String
  },
  
  treatmentDate: {
    type: Date,
    required: true,
    index: true
  },
  duration: String,
  dosage: String,
  notes: String,
  followUpRequired: {
    type: Boolean,
    default: false
  },
  followUpDate: Date,
  
  outcome: {
    type: String,
    enum: ['improved', 'cured', 'no_change', 'worsened']
  },
  sideEffects: [String],
  
  patientConsent: {
    type: Boolean,
    required: true
  },
  consentDate: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
});

TreatmentHistorySchema.index({ patientId: 1, treatmentDate: -1 });
TreatmentHistorySchema.index({ doctorId: 1, treatmentDate: -1 });
TreatmentHistorySchema.index({ 'traditionalMedicine.system': 1 });
TreatmentHistorySchema.index({ 'traditionalMedicine.icdTm2Code': 1 });

export const TreatmentHistory = mongoose.models.TreatmentHistory || mongoose.model<ITreatmentHistory>('TreatmentHistory', TreatmentHistorySchema);
export type { ITreatmentHistory };
