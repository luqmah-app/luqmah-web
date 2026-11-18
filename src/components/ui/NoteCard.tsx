import { Info } from "lucide-react";
import type { ReactNode } from "react";

export function NoteCard({ title = "Note", children }: { title?: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-note border border-note-border bg-white p-3.5">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-butter text-ink">
        <Info size={18} aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-0.5">
        <p className="text-[15px] font-bold">{title}</p>
        <div className="text-sm leading-[1.4] text-body">{children}</div>
      </div>
    </div>
  );
}
