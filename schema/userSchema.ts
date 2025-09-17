import { z } from 'zod';

export const UserRoleSchema = z.enum(['patient', 'doctor', 'admin']);

export const TraditionalMedicineSystemSchema = z.enum([
  'ayurveda',
  'siddha', 
  'unani',
  'homeopathy',
  'yoga_naturopathy'
]);

export const GenderSchema = z.enum(['male', 'female', 'other']);

export const AddressSchema = z.object({
  street: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  pincode: z.string().regex(/^[1-9][0-9]{5}$/, 'Invalid Indian pincode').optional(),
  country: z.string().default('India')
});

export const EmergencyContactSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  relationship: z.string().min(1, 'Relationship is required'),
  phoneNumber: z.string().regex(/^[5-9]\d{9}$/, 'Invalid phone number - must be 10 digits starting with 5-9')
});

export const PatientInfoSchema = z.object({
  medicalRecordNumber: z.string().min(1, 'Medical record number is required'),
  emergencyContact: EmergencyContactSchema.optional(),
  allergies: z.array(z.string()).optional(),
  chronicConditions: z.array(z.string()).optional(),
  currentMedications: z.array(z.string()).optional(),
  preferredTraditionalMedicine: z.array(TraditionalMedicineSystemSchema).optional()
});

export const TraditionalMedicineCertificationSchema = z.object({
  system: TraditionalMedicineSystemSchema,
  certificationBody: z.string().min(1, 'Certification body is required'),
  certificationNumber: z.string().min(1, 'Certification number is required'),
  validUntil: z.string().transform((str) => new Date(str)).refine(date => date > new Date(), 'Certification must be valid')
});

export const DoctorInfoSchema = z.object({
  medicalLicenseNumber: z.string().min(1, 'Medical license number is required'),
  specialization: z.array(z.string()).min(1, 'At least one specialization is required'),
  qualification: z.array(z.string()).min(1, 'At least one qualification is required'),
  hospitalAffiliation: z.string().optional(),
  consultationFee: z.number().positive().optional(),
  traditionalMedicineCertifications: z.array(TraditionalMedicineCertificationSchema).optional(),
  namasteAccessLevel: z.enum(['basic', 'advanced', 'expert']).default('basic')
});

export const AdminInfoSchema = z.object({
  adminLevel: z.enum(['system', 'hospital', 'department']),
  permissions: z.array(z.string()).min(1, 'At least one permission is required'),
  managedFacilities: z.array(z.string()).optional()
});

export const BaseUserSchema = z.object({
  userId: z.string().min(1, 'User ID is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters').optional(),
  role: UserRoleSchema,

  firstName: z.string().min(1, 'First name is required').trim(),
  lastName: z.string().min(1, 'Last name is required').trim(),
  dateOfBirth: z.string().transform((str) => str ? new Date(str) : undefined).optional(),
  gender: GenderSchema.optional(),
  phoneNumber: z.string().regex(/^[5-9]\d{9}$/, 'Invalid phone number - must be 10 digits starting with 5-9').optional(),
  address: AddressSchema.optional(),

  aadhaarLastFour: z.string().regex(/^[0-9]{4}$/, 'Last four digits should be 4 digits').optional(),
  abhaId: z.string().optional(),

  isActive: z.boolean().default(true),
  isVerified: z.boolean().default(false),
  lastLogin: z.string().transform((str) => str ? new Date(str) : undefined).optional()
});

export const CreateUserSchema = BaseUserSchema.omit({ userId: true }).extend({
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const UpdateUserSchema = BaseUserSchema.partial().extend({
  userId: z.string().min(1, 'User ID is required'),
});

export const LoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required')
});

export const CreatePatientSchema = CreateUserSchema.extend({
  role: z.literal('patient'),
  patientInfo: PatientInfoSchema
});

export const CreateDoctorSchema = CreateUserSchema.extend({
  role: z.literal('doctor'),
  doctorInfo: DoctorInfoSchema
});

export const CreateAdminSchema = CreateUserSchema.extend({
  role: z.literal('admin'),
  adminInfo: AdminInfoSchema
});

export const CreateAnyUserSchema = z.discriminatedUnion('role', [
  CreatePatientSchema,
  CreateDoctorSchema,
  CreateAdminSchema
]);

export const AadhaarInputSchema = z.object({
  aadhaarNumber: z.string().regex(/^[2-9]{1}[0-9]{3}[0-9]{4}[0-9]{4}$/, 'Invalid Aadhaar number format')
});

export type UserRole = z.infer<typeof UserRoleSchema>;
export type TraditionalMedicineSystem = z.infer<typeof TraditionalMedicineSystemSchema>;
export type BaseUser = z.infer<typeof BaseUserSchema>;
export type CreateUser = z.infer<typeof CreateUserSchema>;
export type UpdateUser = z.infer<typeof UpdateUserSchema>;
export type CreatePatient = z.infer<typeof CreatePatientSchema>;
export type CreateDoctor = z.infer<typeof CreateDoctorSchema>;
export type CreateAdmin = z.infer<typeof CreateAdminSchema>;
export type CreateAnyUser = z.infer<typeof CreateAnyUserSchema>;
export type LoginCredentials = z.infer<typeof LoginSchema>;
export type AadhaarInput = z.infer<typeof AadhaarInputSchema>;
