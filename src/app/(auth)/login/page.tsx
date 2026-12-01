import { Suspense } from 'react';
import { AuthLayout, LoginForm } from '@/components/auth';

export default function LoginPage() {
  return (
    <AuthLayout>
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </AuthLayout>
  );
}
