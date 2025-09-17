import { z } from 'zod';
import { TraditionalMedicineSystemSchema } from './userSchema';


export const TreatmentHistorySchema = z.object({
  patientId: z.string().min(1, 'Patient ID is required'),
  doctorId: z.string().optional(),
  treatmentType: z.enum(['traditional', 'modern', 'mixed']),
  
  traditionalMedicine: z.object({
    system: TraditionalMedicineSystemSchema,
    practitioner: z.string().min(1, 'Practitioner name is required'),
    treatment: z.string().min(1, 'Treatment description is required'),
    icdTm2Code: z.string().optional(),
    namasteCode: z.string().optional()
  }).optional(),
  
  modernMedicine: z.object({
    diagnosis: z.string().min(1, 'Diagnosis is required'),
    treatment: z.string().min(1, 'Treatment is required'),
    medications: z.array(z.string()),
    icd11Code: z.string().optional()
  }).optional(),
  
  treatmentDate: z.date(),
  duration: z.string().optional(),
  dosage: z.string().optional(),
  notes: z.string().optional(),
  followUpRequired: z.boolean().default(false),
  followUpDate: z.date().optional(),
  
  outcome: z.enum(['improved', 'cured', 'no_change', 'worsened']).optional(),
  sideEffects: z.array(z.string()).optional(),
  
  patientConsent: z.boolean(),
  consentDate: z.date()
});

export const DiagnosisSchema = z.object({
  patientId: z.string().min(1, 'Patient ID is required'),
  doctorId: z.string().min(1, 'Doctor ID is required'),
  
  primaryDiagnosis: z.string().min(1, 'Primary diagnosis is required'),
  secondaryDiagnoses: z.array(z.string()).optional(),
  
  icd11Code: z.string().optional(),
  icdTm2Code: z.string().optional(),
  namasteCode: z.string().optional(),
  
  diagnosisDate: z.date(),
  symptoms: z.array(z.string()).min(1, 'At least one symptom is required'),
  clinicalFindings: z.string().optional(),
  
  diagnosticTests: z.array(z.object({
    testName: z.string().min(1, 'Test name is required'),
    result: z.string().min(1, 'Test result is required'),
    date: z.date(),
    normalRange: z.string().optional()
  })).optional(),
  
  severity: z.enum(['mild', 'moderate', 'severe', 'critical']),
  prognosis: z.enum(['excellent', 'good', 'fair', 'poor', 'guarded']).optional(),
  
  traditionalDiagnosis: z.object({
    system: z.string(),
    constitution: z.string().optional(),
    imbalance: z.string().optional(),
    pulse: z.string().optional(),
    tongue: z.string().optional(),
    other: z.string().optional()
  }).optional(),
  
  status: z.enum(['active', 'resolved', 'chronic', 'in_remission']).default('active'),
  notes: z.string().optional()
});

export const ConsentSchema = z.object({
  patientId: z.string().min(1, 'Patient ID is required'),
  doctorId: z.string().optional(),
  
  consentType: z.enum(['treatment', 'data_sharing', 'research', 'traditional_medicine', 'telemedicine']),
  consentStatus: z.enum(['given', 'withdrawn', 'expired', 'pending']),
  
  description: z.string().min(1, 'Consent description is required'),
  consentDate: z.date(),
  expiryDate: z.date().optional(),
  withdrawalDate: z.date().optional(),
  withdrawalReason: z.string().optional(),
  
  digitalSignature: z.string().optional(),
  ipAddress: z.string().regex(/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/, 'Invalid IP address').optional(),
  deviceInfo: z.string().optional(),
  
  witnessName: z.string().optional(),
  witnessSignature: z.string().optional(),
  witnessDate: z.date().optional(),
  
  traditionalMedicineConsent: z.object({
    systems: z.array(z.string()),
    procedures: z.array(z.string()),
    riskAcknowledgment: z.boolean().default(false),
    alternativesTreatmentDiscussed: z.boolean().default(false)
  }).optional(),
  
  dataSharingConsent: z.object({
    purposeOfSharing: z.string(),
    recipientOrganizations: z.array(z.string()),
    dataTypes: z.array(z.string()),
    retentionPeriod: z.string()
  }).optional(),
  
  researchConsent: z.object({
    studyName: z.string().optional(),
    studyDescription: z.string().optional(),
    voluntaryParticipation: z.boolean().default(false),
    rightToWithdraw: z.boolean().default(true)
  }).optional(),
  
  legalBasis: z.string().optional(),
  regulatoryCompliance: z.array(z.string()).default(['DPDP_2023']),
  notes: z.string().optional()
});

// API Response Schemas ...
export const CreateTreatmentHistorySchema = TreatmentHistorySchema;
export const UpdateTreatmentHistorySchema = TreatmentHistorySchema.partial().extend({
  patientId: z.string().min(1, 'Patient ID is required')
});

export const CreateDiagnosisSchema = DiagnosisSchema;
export const UpdateDiagnosisSchema = DiagnosisSchema.partial().extend({
  patientId: z.string().min(1, 'Patient ID is required')
});

export const CreateConsentSchema = ConsentSchema;
export const UpdateConsentSchema = ConsentSchema.partial().extend({
  patientId: z.string().min(1, 'Patient ID is required')
});

export const GetPatientHistorySchema = z.object({
  patientId: z.string().min(1, 'Patient ID is required'),
  startDate: z.date().optional(),
  endDate: z.date().optional(),
  treatmentType: z.enum(['traditional', 'modern', 'mixed']).optional()
});

export const GetDoctorPatientsSchema = z.object({
  doctorId: z.string().min(1, 'Doctor ID is required'),
  limit: z.number().positive().max(100).default(20),
  offset: z.number().nonnegative().default(0)
});

export type TreatmentHistory = z.infer<typeof TreatmentHistorySchema>;
export type CreateTreatmentHistory = z.infer<typeof CreateTreatmentHistorySchema>;
export type UpdateTreatmentHistory = z.infer<typeof UpdateTreatmentHistorySchema>;

export type Diagnosis = z.infer<typeof DiagnosisSchema>;
export type CreateDiagnosis = z.infer<typeof CreateDiagnosisSchema>;
export type UpdateDiagnosis = z.infer<typeof UpdateDiagnosisSchema>;

export type Consent = z.infer<typeof ConsentSchema>;
export type CreateConsent = z.infer<typeof CreateConsentSchema>;
export type UpdateConsent = z.infer<typeof UpdateConsentSchema>;

export type GetPatientHistoryQuery = z.infer<typeof GetPatientHistorySchema>;
export type GetDoctorPatientsQuery = z.infer<typeof GetDoctorPatientsSchema>;
