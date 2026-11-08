"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { AdminGuard } from "@/components/admin/AdminGuard";
import { AuthProvider } from "@/lib/auth";

const OPEN_PATHS = ["/admin/login", "/admin/reset-password"];

/** Client half of the admin layout: auth context and the sign-in guard. */
export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <AuthProvider>
      <div className="flex flex-1 flex-col bg-sand font-sans text-ink">
        {OPEN_PATHS.includes(pathname) ? children : <AdminGuard>{children}</AdminGuard>}
      </div>
    </AuthProvider>
  );
}
