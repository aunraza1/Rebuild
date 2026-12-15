import type { Metadata } from 'next';
import Image from 'next/image';
import { LoginForm } from './login-form';

export const metadata: Metadata = { title: 'Sign in' };

export default function LoginPage() {
  return (
    <main className="admin-login">
      <div className="admin-login-card">
        <Image
          src="/brand/rebuild-logo.svg"
          alt="Rebuild Design and Realty"
          width={666}
          height={227}
          unoptimized
        />
        <h1>Admin portal</h1>
        <p>Sign in to manage website leads and property listings.</p>
        <LoginForm />
      </div>
    </main>
  );
}
