import { Suspense } from 'react';
import { AuthLayout, SignUpForm } from '@/components/auth';

export default function SignUpPage() {
  return (
    <AuthLayout>
      <Suspense fallback={null}>
        <SignUpForm />
      </Suspense>
    </AuthLayout>
  );
}
