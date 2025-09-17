'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'authenticated') {
      router.push('/dashboard');
    }
  }, [status, router]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Hero Section */}
      <section className="relative px-4 pt-16 pb-32">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              <span className="text-blue-600">NAMASTE</span> EMR
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Bridging Traditional and Modern Medicine with 
              <span className="text-green-600 font-semibold"> ICD-11 TM2 Integration</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              href="/auth/register"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
            >
              Get Started
            </Link>
            <Link
              href="/auth/signin"
              className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg"
            >
              Sign In
            </Link>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <div className="text-4xl mb-4">🌿</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Traditional Medicine Systems
              </h3>
              <p className="text-gray-600">
                Comprehensive integration of Ayurveda, Siddha, Unani, and other traditional medicine systems
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <div className="text-4xl mb-4">🏥</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Modern EHR Standards
              </h3>
              <p className="text-gray-600">
                Compliant with Indian EHR standards and international healthcare protocols
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Secure & Compliant
              </h3>
              <p className="text-gray-600">
                DPDP 2023 compliant with ABHA ID integration and secure data handling
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Medicine Systems Showcase */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Supported Traditional Medicine Systems
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Access comprehensive databases of traditional treatments with modern classification
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="text-3xl mb-3">🕉️</div>
              <h3 className="font-semibold text-gray-900 mb-2">Ayurveda</h3>
              <p className="text-sm text-gray-600">Ancient Indian medical system</p>
            </div>

            <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="text-3xl mb-3">⚗️</div>
              <h3 className="font-semibold text-gray-900 mb-2">Siddha</h3>
              <p className="text-sm text-gray-600">Traditional Tamil medicine</p>
            </div>

            <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="text-3xl mb-3">🌙</div>
              <h3 className="font-semibold text-gray-900 mb-2">Unani</h3>
              <p className="text-sm text-gray-600">Greco-Arabic medical tradition</p>
            </div>

            <div className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="text-3xl mb-3">🧘</div>
              <h3 className="font-semibold text-gray-900 mb-2">Yoga & More</h3>
              <p className="text-sm text-gray-600">Holistic wellness approaches</p>
            </div>
          </div>
        </div>
      </section>

      {/* User Roles Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Built for Healthcare Professionals
            </h2>
            <p className="text-xl text-gray-600">
              Role-based access for patients, doctors, and administrators
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="text-4xl mb-4">👤</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Patients</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Access medical records</li>
                <li>• Book appointments</li>
                <li>• Traditional medicine preferences</li>
                <li>• Secure health data</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="text-4xl mb-4">👨‍⚕️</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Doctors</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Patient management</li>
                <li>• Traditional medicine database</li>
                <li>• ICD-11 TM2 classification</li>
                <li>• Prescription management</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="text-4xl mb-4">👨‍💼</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Administrators</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• System management</li>
                <li>• User oversight</li>
                <li>• Compliance monitoring</li>
                <li>• Analytics & reporting</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to get started?</h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Join the revolution in integrating traditional and modern medicine 
            with our comprehensive EMR system.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth/register"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Create Account
            </Link>
            <Link
              href="/auth/signin"
              className="bg-gray-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
            >
              Sign In
            </Link>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-700 text-gray-400 text-sm">
            <p>&copy; 2024 NAMASTE EMR. Integrating traditional medicine with modern healthcare.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
