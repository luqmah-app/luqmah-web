import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthPanel } from "@/components/site/AuthPanel";
import { Confirm } from "./Confirm";

export const metadata: Metadata = {
  title: "Confirm | Luqmah",
  robots: { index: false, follow: false },
};

// Server page so it can carry noindex metadata. Suspense is needed for useSearchParams at build time.
export default function ConfirmPage() {
  return (
    <AuthPanel>
      <Suspense fallback={<p>Checking your link...</p>}>
        <Confirm />
      </Suspense>
    </AuthPanel>
  );
}
