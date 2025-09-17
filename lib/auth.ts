import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { UserRole } from "@/model/User";

export async function getCurrentUser() {
  const session = await getServerSession(authOptions);
  return session?.user || null;
}

export async function hasRole(requiredRole: UserRole): Promise<boolean> {
  const user = await getCurrentUser();
  return user?.role === requiredRole;
}

export async function hasAnyRole(roles: UserRole[]): Promise<boolean> {
  const user = await getCurrentUser();
  return user ? roles.includes(user.role) : false;
}

export async function requireAuth() {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error('Authentication required');
  }
  return user;
}

export async function requireRole(requiredRole: UserRole) {
  const user = await requireAuth();
  if (user.role !== requiredRole) {
    throw new Error(`Access denied. ${requiredRole} role required.`);
  }
  return user;
}

export async function requireAnyRole(roles: UserRole[]) {
  const user = await requireAuth();
  if (!roles.includes(user.role)) {
    throw new Error(`Access denied. One of these roles required: ${roles.join(', ')}`);
  }
  return user;
}

export async function canAccessPatientData(patientId: string): Promise<boolean> {
  const user = await getCurrentUser();
  if (!user) return false;

  if (user.role === 'admin') return true;

  if (user.role === 'patient') {
    return user.id === patientId;
  }

  if (user.role === 'doctor') {
    return true;
  }
  
  return false;
}

export async function canAccessTraditionalMedicine(): Promise<boolean> {
  const user = await getCurrentUser();
  if (!user) return false;
  
  if (user.role === 'admin') return true;
  
  if (user.role === 'doctor') {
    return user.doctorInfo?.namasteAccessLevel !== undefined;
  }

  if (user.role === 'patient') return true;
  
  return false;
}

export async function getUserPermissions(): Promise<string[]> {
  const user = await getCurrentUser();
  if (!user) return [];
  
  const basePermissions = ['read_profile', 'update_profile'];
  
  switch (user.role) {
    case 'admin':
      return [
        ...basePermissions,
        'manage_users',
        'manage_system',
        'view_all_patients',
        'view_all_doctors',
        'manage_facilities',
        'access_audit_logs',
        'manage_traditional_medicine'
      ];
      
    case 'doctor':
      return [
        ...basePermissions,
        'view_assigned_patients',
        'create_diagnosis',
        'create_treatment',
        'access_medical_records',
        'manage_appointments',
        ...(user.doctorInfo?.namasteAccessLevel ? ['access_traditional_medicine'] : [])
      ];
      
    case 'patient':
      return [
        ...basePermissions,
        'view_own_medical_records',
        'book_appointments',
        'provide_consent',
        'view_treatment_history'
      ];
      
    default:
      return basePermissions;
  }
}