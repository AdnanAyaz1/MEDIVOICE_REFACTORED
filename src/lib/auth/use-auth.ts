import 'server-only';

import { auth } from '@/lib/auth/auth';
import { headers } from 'next/headers';

export async function getAuth() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return session;
}
