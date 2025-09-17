'use client';

import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    }
  }, [status, router]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const handleSignOut = async () => {
    await signOut({ callbackUrl: '/auth/signin' });
  };

  const getDashboardContent = () => {
    switch (session.user.role) {
      case 'admin':
        return (
          <div className="space-y-6">
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-purple-900 mb-3">
                👨‍💼 Administrator Dashboard
              </h2>
              <p className="text-purple-700 mb-4">
                Manage users, system settings, and monitor platform health.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/dashboard/admin/users" className="bg-white p-4 rounded border hover:shadow-md transition-shadow">
                  <h3 className="font-medium text-gray-900">User Management</h3>
                  <p className="text-sm text-gray-600">Manage doctors, patients, and staff</p>
                </Link>
                <Link href="/dashboard/admin/system" className="bg-white p-4 rounded border hover:shadow-md transition-shadow">
                  <h3 className="font-medium text-gray-900">System Settings</h3>
                  <p className="text-sm text-gray-600">Configure EMR settings and policies</p>
                </Link>
              </div>
            </div>
          </div>
        );
      
      case 'doctor':
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-blue-900 mb-3">
                👨‍⚕️ Doctor Dashboard
              </h2>
              <p className="text-blue-700 mb-4">
                Access patient records, create prescriptions, and manage appointments.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link href="/dashboard/doctor/patients" className="bg-white p-4 rounded border hover:shadow-md transition-shadow">
                  <h3 className="font-medium text-gray-900">My Patients</h3>
                  <p className="text-sm text-gray-600">View and manage patient records</p>
                </Link>
                <Link href="/dashboard/doctor/appointments" className="bg-white p-4 rounded border hover:shadow-md transition-shadow">
                  <h3 className="font-medium text-gray-900">Appointments</h3>
                  <p className="text-sm text-gray-600">Schedule and manage appointments</p>
                </Link>
                <Link href="/dashboard/doctor/prescriptions" className="bg-white p-4 rounded border hover:shadow-md transition-shadow">
                  <h3 className="font-medium text-gray-900">Prescriptions</h3>
                  <p className="text-sm text-gray-600">Create and manage prescriptions</p>
                </Link>
              </div>
            </div>
            
            {/* Traditional Medicine Integration */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-green-900 mb-3">
                🌿 Traditional Medicine Tools
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded border">
                  <h4 className="font-medium text-gray-900">Ayurveda Database</h4>
                  <p className="text-sm text-gray-600">Access traditional Ayurveda treatments</p>
                </div>
                <div className="bg-white p-4 rounded border">
                  <h4 className="font-medium text-gray-900">Siddha Medicine</h4>
                  <p className="text-sm text-gray-600">Browse Siddha medicinal knowledge</p>
                </div>
                <div className="bg-white p-4 rounded border">
                  <h4 className="font-medium text-gray-900">Unani System</h4>
                  <p className="text-sm text-gray-600">Explore Unani medicine options</p>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'patient':
        return (
          <div className="space-y-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-green-900 mb-3">
                👤 Patient Portal
              </h2>
              <p className="text-green-700 mb-4">
                Access your medical records, book appointments, and manage your health.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link href="/dashboard/patient/records" className="bg-white p-4 rounded border hover:shadow-md transition-shadow">
                  <h3 className="font-medium text-gray-900">Medical Records</h3>
                  <p className="text-sm text-gray-600">View your health history</p>
                </Link>
                <Link href="/dashboard/patient/appointments" className="bg-white p-4 rounded border hover:shadow-md transition-shadow">
                  <h3 className="font-medium text-gray-900">Appointments</h3>
                  <p className="text-sm text-gray-600">Book and manage appointments</p>
                </Link>
                <Link href="/dashboard/patient/prescriptions" className="bg-white p-4 rounded border hover:shadow-md transition-shadow">
                  <h3 className="font-medium text-gray-900">Prescriptions</h3>
                  <p className="text-sm text-gray-600">View current medications</p>
                </Link>
              </div>
            </div>
            
            {/* Health Summary */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">
                📊 Health Summary
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded border">
                  <h4 className="font-medium text-gray-900">Traditional Medicine Preferences</h4>
                  <p className="text-sm text-gray-600">Your preferred traditional medicine systems</p>
                </div>
                <div className="bg-white p-4 rounded border">
                  <h4 className="font-medium text-gray-900">Recent Visits</h4>
                  <p className="text-sm text-gray-600">Latest appointments and treatments</p>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900">Welcome to NAMASTE EMR</h2>
            <p className="text-gray-600">Your dashboard will appear here based on your role.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">NAMASTE EMR</h1>
              <p className="text-sm text-gray-600">
                Welcome back, {session.user.firstName} {session.user.lastName}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="px-3 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full capitalize">
                {session.user.role}
              </span>
              <button
                onClick={handleSignOut}
                className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* User Info Card */}
          <div className="bg-white shadow rounded-lg p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Profile Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-gray-700">Name:</span>
                <span className="ml-2 text-gray-600">{session.user.firstName} {session.user.lastName}</span>
              </div>
              <div>
                <span className="font-medium text-gray-700">Email:</span>
                <span className="ml-2 text-gray-600">{session.user.email}</span>
              </div>
              <div>
                <span className="font-medium text-gray-700">Role:</span>
                <span className="ml-2 text-gray-600 capitalize">{session.user.role}</span>
              </div>
              <div>
                <span className="font-medium text-gray-700">Status:</span>
                <span className="ml-2 text-green-600">
                  {session.user.isVerified ? 'Email Verified' : 'Email Pending'}
                </span>
              </div>
              <div>
                <span className="font-medium text-gray-700">Account Status:</span>
                <span className="ml-2 text-gray-600">
                  {session.user.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
          </div>

          {/* Role-specific Dashboard Content */}
          {getDashboardContent()}

          {/* Quick Actions */}
          <div className="mt-8 bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                <h4 className="font-medium text-gray-900">📋 View Profile</h4>
                <p className="text-sm text-gray-600">Update your personal information</p>
              </button>
              <button className="text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                <h4 className="font-medium text-gray-900">🔒 Security Settings</h4>
                <p className="text-sm text-gray-600">Change password and security options</p>
              </button>
              <button className="text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                <h4 className="font-medium text-gray-900">📞 Support</h4>
                <p className="text-sm text-gray-600">Get help and contact support</p>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
