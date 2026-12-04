import 'server-only';

import { getCookieCache } from 'better-auth/cookies';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth/auth';

/**
 * Verifies the Better Auth signed cookie cache locally first (~1ms, zero DB hit),
 * falling back to `auth.api.getSession` when the cookie cache is absent or expired.
 */
export async function getAuth(req?: Request) {
  const reqHeaders = req ? req.headers : await headers();

  const cachedSession = await getCookieCache(reqHeaders, {
    strategy: 'compact',
    secret: process.env.BETTER_AUTH_SECRET,
  });

  if (cachedSession?.user?.id) {
    return cachedSession;
  }

  return auth.api.getSession({
    headers: reqHeaders,
  });
}
