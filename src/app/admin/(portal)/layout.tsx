import { Suspense } from 'react';
import { logout } from '@/features/admin/actions';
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
    <AdminFrame
      admin={{ name: admin.name, email: admin.email }}
      signOut={
        <form action={logout}>
          <button type="submit" className="admin-signout">
            Sign out
          </button>
        </form>
      }
    >
      {children}
    </AdminFrame>
  );
}
