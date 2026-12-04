import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { prisma } from '../prisma';

export const auth = betterAuth({
  // Application
  // appName: "Clinic Management",

  // baseURL: process.env.BETTER_AUTH_URL,
  // basePath: "/api/auth",

  database: prismaAdapter(prisma, {
    provider: 'postgresql',
  }),

  // Email & Password Authentication
  emailAndPassword: {
    enabled: true,
    // disableSignUp: false,
    // autoSignIn: true,
    // minPasswordLength: 8,
    // maxPasswordLength: 128,
    // requireEmailVerification: false,
    // revokeSessionsOnPasswordReset: true,
    // resetPasswordTokenExpiresIn: 3600,

    // Send password reset email
    // sendResetPassword: async ({ user, url, token }) => {},

    // Called after password reset
    // onPasswordReset: async ({ user }) => {},
  },

  // Email Verification
  // emailVerification: {
  //   sendVerificationEmail: async ({ user, url, token }) => {},
  //   sendOnSignUp: false,
  //   autoSignInAfterVerification: true,
  //   expiresIn: 3600,
  // },

  // User Configuration
  user: {
    // modelName: "User",

    additionalFields: {
      onboarding: {
        type: 'boolean',
        required: false,
        defaultValue: false,
        input: false,
      },
      clinicId: {
        type: 'string',
        required: false,
        input: false,
      },
      role: {
        type: 'string',
        required: false,
        defaultValue: 'ADMIN',
        input: false,
      },
    },

    // Change email
    // changeEmail: {
    //   enabled: true,
    //   updateEmailWithoutVerification: false,
    // },

    // Delete account
    // deleteUser: {
    //   enabled: true,
    //   beforeDelete: async (user) => {},
    //   afterDelete: async (user) => {},
    // },
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },

  // Session Configuration
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60, // 5 minutes
      strategy: 'compact',
    },
  },

  // Account Configuration
  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ['google'],
    },
  },

  // Redirect Better Auth API/OAuth errors to the login page instead of the built-in error screen
  onAPIError: {
    errorURL: '/login',
  },

  // Rate Limiting
  // rateLimit: {
  //   enabled: true,
  //   window: 10,
  //   max: 100,
  //   storage: "database",
  // },

  // Security & Cookies
  // advanced: {
  //   useSecureCookies: true,
  //   disableCSRFCheck: false,
  //   disableOriginCheck: false,
  //   cookiePrefix: "clinic",
  // },

  // Trusted origins
  // trustedOrigins: [
  //   "http://localhost:3000",
  // ],
});
