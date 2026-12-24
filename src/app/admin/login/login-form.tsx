'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { formValues, sendJson } from '@/lib/api-client';

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    const result = await sendJson<{ redirectTo: string }>(
      '/api/admin/login',
      formValues(event.currentTarget),
    );
    if (result.ok) {
      router.replace(result.redirectTo);
      router.refresh();
      return;
    }
    setPending(false);
    setError(result.error);
  }

  return (
    <form className="admin-login-form" method="post" onSubmit={onSubmit} noValidate>
      <label className="field">
        <span>Email</span>
        <input
          name="email"
          type="email"
          autoComplete="username"
          placeholder="you@company.com"
          required
        />
      </label>
      <label className="field">
        <span>Password</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          required
        />
      </label>
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
      <button className="button button--primary" type="submit" disabled={pending}>
        {pending ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  );
}
