'use client';

import Link from 'next/link';
import { Mail, Lock } from 'lucide-react';
import { useLoginForm } from '@/hooks/useLoginForm';
import { useSocialAuth } from '@/hooks/useSocialAuth';
import { AuthCard } from './AuthCard';
import { Input } from '@/components/ui/input';
import { AuthButton } from './AuthButton';
import { SocialAuthButton } from './SocialAuthButton';
import { AuthDivider } from './AuthDivider';

export function LoginForm() {
  const { register, errors, isSubmitting, handleSubmit } = useLoginForm();
  const { isLoading: isGoogleLoading, signInWithGoogle } = useSocialAuth();

  return (
    <AuthCard
      title="Welcome Back"
      subtitle="Sign in to manage your AI receptionist and practice portal"
      badge="Practice Access"
      footer={
        <p className="text-xs text-slate-500">
          Don&apos;t have an account?{' '}
          <Link
            href="/signup"
            className="font-semibold text-teal-600 transition-colors hover:text-teal-700 hover:underline"
          >
            Start 14-day free trial
          </Link>
        </p>
      }
    >
      <div className="space-y-4">
        {/* Social Auth */}
        <SocialAuthButton
          isLoading={isGoogleLoading}
          onClick={signInWithGoogle}
        >
          Continue with Google
        </SocialAuthButton>

        {/* Divider */}
        <AuthDivider label="or continue with email" />

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Email Input */}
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

          {/* Password Input */}
          <div>
            <Input
              label="Password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••••••"
              icon={Lock}
              error={errors.password?.message}
              required
              {...register('password')}
            />
            <div className="mt-1.5 flex justify-end">
              <Link
                href="/forgot-password"
                className="text-[11px] font-medium text-slate-500 transition-colors hover:text-teal-600"
              >
                Forgot password?
              </Link>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-1">
            <AuthButton isLoading={isSubmitting} loadingText="Signing in...">
              Sign In to Dashboard
            </AuthButton>
          </div>

          {/* Trust Badges */}
          <div className="pt-2 flex items-center justify-center gap-4 text-[10px] text-slate-400">
            <span>🔒 256-bit SSL Encryption</span>
            <span>•</span>
            <span>HIPAA Ready</span>
          </div>
        </form>
      </div>
    </AuthCard>
  );
}
