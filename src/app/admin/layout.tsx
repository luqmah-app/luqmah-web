import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";

// Server layout so admin pages can carry noindex metadata; the client logic lives in AdminShell.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <AdminShell>{children}</AdminShell>;
}
