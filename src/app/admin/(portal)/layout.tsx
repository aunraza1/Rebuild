import { Suspense } from 'react';
import { SignOutButton } from '@/features/admin/shell/sign-out-button';
import { AdminFrame } from '@/features/admin/shell/admin-frame';
import { requireAdmin } from '@/lib/server/auth/session';

/** Signed-in portal chrome. Each page and action still checks the session itself. */
export default function PortalLayout({ children }: LayoutProps<'/admin'>) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading portal…</p>}>
      <Portal>{children}</Portal>
    </Suspense>
  );
}

async function Portal({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return (
    <AdminFrame admin={{ name: admin.name, email: admin.email }} signOut={<SignOutButton />}>
      {children}
    </AdminFrame>
  );
}
