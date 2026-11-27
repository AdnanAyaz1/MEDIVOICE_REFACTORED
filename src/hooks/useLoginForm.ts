'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-hot-toast';
import { loginSchema, type LoginInput } from '@/lib/validations/auth';
import { authClient } from '@/lib/auth/auth-client';
import type { UseLoginFormReturn } from '@/types';
import { User } from '@prisma/client';

export function useLoginForm(): UseLoginFormReturn {
  const router = useRouter();

  const {
    register,
    handleSubmit: rhfHandleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onTouched',
  });

  const onSubmit = async (data: LoginInput) => {
    try {
      const { data: resData, error } = await authClient.signIn.email({
        email: data.email,
        password: data.password,
      });

      if (error) {
        const errorMsg = error.message || 'Failed to sign in. Please check your credentials.';
        toast.error(errorMsg);
        return;
      }

      toast.success('Signed in successfully!');

      const user = resData?.user as User;
      if (user?.onboarding) {
        router.push('/dashboard/settings');
      } else {
        router.push('/onboarding');
      }
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error ? err.message : 'Failed to sign in. Please check your credentials.';
      toast.error(errorMsg);
    }
  };

  const handleSubmit = rhfHandleSubmit(onSubmit);

  return {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    reset,
  };
}
