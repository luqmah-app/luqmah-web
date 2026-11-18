import { redirect } from "next/navigation";

// shortcut: the Outreach nav item lands on the pending queue until the Outreach page is rebuilt (step 5b).
export default function OutreachHome() {
  redirect("/admin/outreach/pending");
}
