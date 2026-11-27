import { DashboardShell } from '@/components/dashboard';
import { getAuth } from '@/lib/auth/use-auth';
import type { DashboardLayoutProps } from '@/types';
import { redirect } from 'next/navigation';

export default async function DashboardLayout({ children }: DashboardLayoutProps) {
  const session = await getAuth();

  if (!session) {
    redirect('/login');
  }
  
  return <DashboardShell>{children}</DashboardShell>;
}
