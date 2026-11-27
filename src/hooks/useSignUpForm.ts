'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-hot-toast';
import { signUpSchema, type SignUpInput } from '@/lib/validations/auth';
import { authClient } from '@/lib/auth/auth-client';
import type { UseSignUpFormReturn } from '@/types';
import { useRouter } from 'next/navigation';


export function useSignUpForm(): UseSignUpFormReturn {
  const router = useRouter();

  const {
    register,
    handleSubmit: rhfHandleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
    mode: 'onTouched',
  });

  const passwordValue = watch('password') || '';

  const passwordCriteria = {
    hasMinLength: passwordValue.length >= 8,
    hasLetter: /[A-Za-z]/.test(passwordValue),
    hasNumber: /[0-9]/.test(passwordValue),
  };

  const onSubmit = async (data: SignUpInput) => {
    try {
      const { error } = await authClient.signUp.email({
        name: data.name,
        email: data.email,
        password: data.password,
      });

      if (error) {
        const errorMsg = error.message || 'Failed to create your account.';
        toast.error(errorMsg);
        return;
      }
      reset();
      toast.success('Account created successfully!');
      router.push('/onboarding');
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'An error occurred during sign up.';
      toast.error(errorMsg);
    }
  };

  const handleSubmit = rhfHandleSubmit(onSubmit);

  return {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    passwordValue,
    passwordCriteria,
    reset,
  };
}
