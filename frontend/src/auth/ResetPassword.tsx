import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { resetPassword } from "../lib/api";
import { AuthCard, LedgerField } from "./AuthCard";
import { ErrorCallout, inputCls, primaryBtn } from "../ui/primitives";

// @uxid frontend/src/auth/ResetPassword::ResetPassword
export function ResetPassword({ token }: { token: string | null }) {
  const [password, setPassword] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) {
      setError("Missing reset token. Use the link from your email.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await resetPassword(token, password);
      setDone(true);
    } catch (err) {
      setError(String(err));
    } finally {
      setBusy(false);
    }
  };

  if (!token) {
    return (
      <AuthCard
        heading="Missing token"
        intro="This page expects a one-time token from the reset email link."
      >
        <a /* @uxid frontend/src/auth/ResetPassword::ResetPassword.link */ href="/auth/forgot" className="text-sm text-muted hover:text-seal">
          Request a new reset link
        </a>
      </AuthCard>
    );
  }

  if (done) {
    return (
      <AuthCard
        heading="Password updated"
        intro="Your new password is set. Sign in to continue."
      >
        <a /* @uxid frontend/src/auth/ResetPassword::ResetPassword.link-2 */ href="/auth/signin" className={primaryBtn + " inline-block"}>
          Sign in
        </a>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      heading="Choose a new password"
      intro="At least 8 characters. The reset link expires soon, so finish here."
    >
      <form /* @uxid frontend/src/auth/ResetPassword::ResetPassword.form */ className="flex flex-col gap-6" onSubmit={submit}>
        <LedgerField label="New password">
          <input /* @uxid frontend/src/auth/ResetPassword::ResetPassword.password */
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={password}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
            className={inputCls}
          />
        </LedgerField>
        {error && <ErrorCallout message={error} />}
        <button /* @uxid frontend/src/auth/ResetPassword::ResetPassword.button */ type="submit" disabled={busy} className={primaryBtn}>
          {busy ? "Updating…" : "Update password"}
        </button>
      </form>
    </AuthCard>
  );
}
