export { User, UserRole, TraditionalMedicineSystem } from './User';
export { TreatmentHistory } from './TreatmentHistory';
export { Diagnosis } from './Diagnosis';
export { Consent } from './Consent';
export { OTP } from './OTP';

export type { IUser } from './User';
export type { ITreatmentHistory } from './TreatmentHistory';
export type { IDiagnosis } from './Diagnosis';
export type { IConsent } from './Consent';
export type { IOTP } from './OTP';

import { User } from './User';
import { TreatmentHistory } from './TreatmentHistory';
import { Diagnosis } from './Diagnosis';
import { Consent } from './Consent';

import crypto from 'crypto';

export class AadhaarUtils {
  static hashAadhaar(aadhaarNumber: string): { hash: string; lastFour: string } {

    if (!/^[2-9]{1}[0-9]{3}[0-9]{4}[0-9]{4}$/.test(aadhaarNumber)) {
      throw new Error('Invalid Aadhaar number format');
    }

    const salt = process.env.AADHAAR_SALT || 'default_salt_change_in_production';
    const hash = crypto.createHash('sha256').update(aadhaarNumber + salt).digest('hex');
    const lastFour = aadhaarNumber.slice(-4);
    
    return { hash, lastFour };
  }

  static verifyAadhaar(aadhaarNumber: string, storedHash: string): boolean {
    try {
      const { hash } = this.hashAadhaar(aadhaarNumber);
      return hash === storedHash;
    } catch (error) {
      return false;
    }
  }

  static maskAadhaar(lastFour: string): string {
    return `XXXX XXXX ${lastFour}`;
  }
}

export class DatabaseUtils {
  static async getPatientMedicalProfile(patientId: string) {
    const [patient, treatments, diagnoses, consents] = await Promise.all([
      User.findById(patientId),
      TreatmentHistory.find({ patientId }).sort({ treatmentDate: -1 }).populate('doctorId', 'firstName lastName'),
      Diagnosis.find({ patientId }).sort({ diagnosisDate: -1 }).populate('doctorId', 'firstName lastName'),
      Consent.find({ patientId }).sort({ consentDate: -1 })
    ]);
    
    return {
      patient,
      treatments,
      diagnoses,
      consents
    };
  }

  static async getDoctorPatients(doctorId: string) {
    const [treatments, diagnoses] = await Promise.all([
      TreatmentHistory.find({ doctorId }).populate('patientId', 'firstName lastName medicalRecordNumber').sort({ treatmentDate: -1 }),
      Diagnosis.find({ doctorId }).populate('patientId', 'firstName lastName medicalRecordNumber').sort({ diagnosisDate: -1 })
    ]);

    const patientMap = new Map();
    
    [...treatments, ...diagnoses].forEach(record => {
      const patient = record.patientId;
      if (patient && !patientMap.has(patient._id.toString())) {
        patientMap.set(patient._id.toString(), {
          patient,
          lastActivity: (record as any).treatmentDate || (record as any).diagnosisDate
        });
      }
    });
    
    return Array.from(patientMap.values()).sort((a, b) => 
      new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime()
    );
  }
}
