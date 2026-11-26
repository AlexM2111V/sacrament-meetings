import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Leader Sign In",
  description: "Sign in for bishopric members who manage the sacrament meeting schedule.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className="mx-auto w-full max-w-sm">
      <p className="text-center text-xs font-semibold uppercase tracking-widest text-accent">
        Leader Tools
      </p>
      <h1 className="mt-2 text-center text-2xl font-semibold">Bishopric Sign In</h1>
      <p className="mt-2 text-center text-sm text-muted">
        Sign in to create, edit and delete sacrament meeting programs.
      </p>
      {/* The form reads ?callbackUrl= from the URL, which is only known per request. */}
      <Suspense>
        <LoginForm />
      </Suspense>
    </div>
  );
}
