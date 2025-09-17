import { User } from "@/model/User";
import dbConnect from "@/lib/dbConnect";
import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            id: 'credentials',
            name: 'Credentials',
            credentials: {
                email: { label: 'Email', type: 'email' },
                password: { label: 'Password', type: 'password' },
                role: { label: 'Role', type: 'text' },
            },
            async authorize(credentials: any): Promise<any> {
                if (!credentials?.email || !credentials?.password) {
                    throw new Error('Please provide email and password');
                }
                
                await dbConnect();
                
                try {
                    const user = await User.findOne({
                        email: credentials.email.toLowerCase(),
                        isActive: true
                    });

                    if (!user) {
                        throw new Error('Invalid credentials');
                    }

                    if (!user.isVerified) {
                        throw new Error('Please verify your account before logging in');
                    }

                    if (credentials.role && user.role !== credentials.role) {
                        throw new Error(`Access denied. This login is for ${credentials.role}s only`);
                    }

                    const isPasswordCorrect = user.password 
                        ? await bcrypt.compare(credentials.password, user.password)
                        : false;

                    if (!isPasswordCorrect) {
                        throw new Error('Invalid credentials');
                    }

                    await User.findByIdAndUpdate(user._id, { 
                        lastLogin: new Date() 
                    });

                    return {
                        id: user._id?.toString() || user.id,
                        email: user.email,
                        firstName: user.firstName,
                        lastName: user.lastName,
                        role: user.role,
                        isVerified: user.isVerified,
                        isActive: user.isActive,
                        patientInfo: user.patientInfo,
                        doctorInfo: user.doctorInfo,
                        adminInfo: user.adminInfo,
                    };
                } catch (err: any) {
                    console.error('Authentication error:', err.message);
                    throw new Error(err.message || 'Authentication failed');
                }
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }: { token: any; user: any }) {
            if (user) {
                token.id = user.id;
                token.email = user.email;
                token.firstName = user.firstName;
                token.lastName = user.lastName;
                token.role = user.role;
                token.isVerified = user.isVerified;
                token.isActive = user.isActive;
                token.patientInfo = user.patientInfo;
                token.doctorInfo = user.doctorInfo;
                token.adminInfo = user.adminInfo;
            }
            return token;
        },
        async session({ session, token }: { session: any; token: any }) {
            if (token) {
                session.user.id = token.id;
                session.user.email = token.email;
                session.user.firstName = token.firstName;
                session.user.lastName = token.lastName;
                session.user.role = token.role;
                session.user.isVerified = token.isVerified;
                session.user.isActive = token.isActive;
                session.user.patientInfo = token.patientInfo;
                session.user.doctorInfo = token.doctorInfo;
                session.user.adminInfo = token.adminInfo;
                session.user.fullName = `${token.firstName} ${token.lastName}`;
                session.user.isPatient = token.role === 'patient';
                session.user.isDoctor = token.role === 'doctor';
                session.user.isAdmin = token.role === 'admin';
            }
            return session;
        }
    },
    pages: {
        signIn: '/auth/signin',
        error: '/auth/error'
    },
    session: {
        strategy: 'jwt',
        maxAge: 24 * 60 * 60,
    },
    secret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET
}