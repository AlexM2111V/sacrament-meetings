import type { Metadata } from "next";
import type { ReactNode } from "react";

// Leader-facing pages: creating, editing and deleting meetings. proxy.ts sends signed-out
// visitors to /login before these render; each page also calls requireLeaderPage() in case a
// route is missing from the proxy's list; and the Server Actions in lib/actions.ts check the
// session again before any write.

// Sign-in-only pages have nothing for search engines.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent print:hidden">
        Leader Tools
      </p>
      {children}
    </div>
  );
}
