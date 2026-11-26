"use client";

import { useActionState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { authenticate } from "@/lib/actions";
import { safeCallbackUrl } from "@/lib/callback-url";

const controlClass =
  "mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-foreground aria-invalid:border-danger";
const labelClass = "block text-sm font-medium";

export default function LoginForm() {
  // proxy.ts adds ?callbackUrl= when it sends someone here from a leader page.
  const callbackUrl = safeCallbackUrl(useSearchParams().get("callbackUrl"));
  const [state, formAction, isPending] = useActionState(authenticate, undefined);
  const errorMessage = state?.error;
  const passwordRef = useRef<HTMLInputElement>(null);

  // After a failed attempt the email is kept and the password is cleared, so put the cursor
  // where the next keystroke belongs.
  useEffect(() => {
    if (state) passwordRef.current?.focus();
  }, [state]);

  return (
    <form action={formAction} className="mt-6 flex flex-col gap-4 rounded-card border border-border bg-surface/40 p-6">
      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          // The server echoes the email back after a failed attempt, so it survives the reset.
          defaultValue={state?.email}
          aria-invalid={errorMessage ? true : undefined}
          aria-describedby="login-error"
          className={controlClass}
        />
      </div>
      <div>
        <label htmlFor="password" className={labelClass}>
          Password
        </label>
        <input
          ref={passwordRef}
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={6}
          aria-invalid={errorMessage ? true : undefined}
          aria-describedby="login-error"
          className={controlClass}
        />
      </div>
      <input type="hidden" name="redirectTo" value={callbackUrl} />
      <button
        type="submit"
        // aria-disabled instead of disabled, so the button keeps keyboard focus while signing in.
        aria-disabled={isPending}
        onClick={(event) => {
          if (isPending) event.preventDefault();
        }}
        className="rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground hover:opacity-90 aria-disabled:cursor-wait aria-disabled:opacity-70"
      >
        {isPending ? "Signing in…" : "Sign in"}
      </button>
      <p id="login-error" role="alert" className="min-h-5 text-center text-sm text-danger">
        {errorMessage}
      </p>
    </form>
  );
}
