import { DefaultSession, DefaultUser } from "next-auth";
import { UserRole } from "@/model/User";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email: string;
      firstName: string;
      lastName: string;
      role: UserRole;
      isVerified: boolean;
      isActive: boolean;
      fullName: string;
      isPatient: boolean;
      isDoctor: boolean;
      isAdmin: boolean;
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
        preferredTraditionalMedicine?: string[];
      };
      doctorInfo?: {
        medicalLicenseNumber: string;
        specialization: string[];
        qualification: string[];
        hospitalAffiliation?: string;
        consultationFee?: number;
        namasteAccessLevel?: 'basic' | 'advanced' | 'expert';
      };
      adminInfo?: {
        adminLevel: 'system' | 'hospital' | 'department';
        permissions: string[];
        managedFacilities?: string[];
      };
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    isVerified: boolean;
    isActive: boolean;
    patientInfo?: any;
    doctorInfo?: any;
    adminInfo?: any;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    isVerified: boolean;
    isActive: boolean;
    patientInfo?: any;
    doctorInfo?: any;
    adminInfo?: any;
  }
}
