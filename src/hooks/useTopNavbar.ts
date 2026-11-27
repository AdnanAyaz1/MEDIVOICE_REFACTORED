'use client';

import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth/auth-client';

export function useTopNavbar() {
  const router = useRouter();
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const handleSignOut = useCallback(async () => {
    await authClient.signOut();
    localStorage.removeItem('mv_clinic');
    localStorage.removeItem('mv_user');
    router.push('/login');
  }, [router]);

  return {
    profileOpen,
    setProfileOpen,
    notificationsOpen,
    setNotificationsOpen,
    handleSignOut,
  };
}
