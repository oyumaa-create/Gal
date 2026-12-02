import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

/** A dashboard card with an honest empty state. Real data replaces `empty` in later phases. */
export default function Panel({
  title, icon: Icon, empty, className = "", children,
}: { title: string; icon: LucideIcon; empty?: string; className?: string; children?: ReactNode }) {
  return (
    <section className={`card ${className}`}>
      <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-white">
        <Icon size={20} className="text-violet-neon" aria-hidden /> {title}
      </h2>
      {children ?? (
        <p className="rounded-2xl border border-dashed border-violet/30 p-4 text-sm text-mist/70">{empty}</p>
      )}
    </section>
  );
}
