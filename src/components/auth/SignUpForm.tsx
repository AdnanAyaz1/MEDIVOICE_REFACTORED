'use client';

import Link from 'next/link';
import { User, Mail, Lock } from 'lucide-react';
import { useSignUpForm } from '@/hooks/useSignUpForm';
import { useSocialAuth } from '@/hooks/useSocialAuth';
import { AuthCard } from './AuthCard';
import { Input } from '@/components/ui/input';
import { AuthButton } from './AuthButton';
import { SocialAuthButton } from './SocialAuthButton';
import { AuthDivider } from './AuthDivider';
import { PasswordStrengthIndicator } from './PasswordStrengthIndicator';

export function SignUpForm() {
  const { register, errors, isSubmitting, passwordValue, passwordCriteria, handleSubmit } =
    useSignUpForm();
  const { isLoading: isGoogleLoading, signInWithGoogle } = useSocialAuth();

  return (
    <AuthCard
      title="Create Your Account"
      subtitle="Deploy an autonomous AI receptionist for your medical practice"
      badge="14-Day Free Trial"
      footer={
        <p className="text-xs text-slate-500">
          Already have an account?{' '}
          <Link
            href="/login"
            className="font-semibold text-teal-600 transition-colors hover:text-teal-700 hover:underline"
          >
            Sign in
          </Link>
        </p>
      }
    >
      <div className="space-y-3.5">
        {/* Social Auth */}
        <SocialAuthButton
          isLoading={isGoogleLoading}
          onClick={signInWithGoogle}
        >
          Sign up with Google
        </SocialAuthButton>

        {/* Divider */}
        <AuthDivider label="or register with email" />

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
          {/* Full Name */}
          <Input
            label="Your Full Name"
            autoComplete="name"
            placeholder="Dr. Alex Morgan"
            icon={User}
            error={errors.name?.message}
            required
            {...register('name')}
          />

          {/* Work Email */}
          <Input
            label="Work Email"
            type="email"
            autoComplete="email"
            placeholder="doctor@clinic.com"
            icon={Mail}
            error={errors.email?.message}
            required
            {...register('email')}
          />

          {/* Password */}
          <div>
            <Input
              label="Password"
              type="password"
              autoComplete="new-password"
              placeholder="Minimum 8 characters"
              icon={Lock}
              error={errors.password?.message}
              required
              {...register('password')}
            />

            <div className="mt-2">
              <PasswordStrengthIndicator
                criteria={passwordCriteria}
                show={passwordValue.length > 0}
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-1.5">
            <AuthButton isLoading={isSubmitting} loadingText="Creating your clinic account...">
              Start Free 14-Day Trial
            </AuthButton>
          </div>

          {/* Terms notice */}
          <p className="text-center text-[10px] text-slate-500 leading-relaxed pt-1">
            By continuing, you agree to MediVoice&apos;s{' '}
            <Link href="/terms" className="underline hover:text-slate-800">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="/privacy" className="underline hover:text-slate-800">
              Privacy Policy
            </Link>
            . No credit card required upfront.
          </p>
        </form>
      </div>
    </AuthCard>
  );
}
