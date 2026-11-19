import type { Metadata } from "next";
import { AuthPanel } from "@/components/site/AuthPanel";
import { ResetPassword } from "./ResetPassword";

export const metadata: Metadata = {
  title: "Set a new password | Luqmah",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return (
    <AuthPanel>
      <ResetPassword />
    </AuthPanel>
  );
}
