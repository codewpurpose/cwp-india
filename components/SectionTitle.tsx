import type { ReactNode } from "react";
import { DecodeLabel } from "@/components/Fx";

/** A numbered mono label ("02 / Host") over a Fraunces section heading. */
export function SectionTitle({
  id,
  label,
  children,
  center = false,
  className = "",
}: {
  id?: string;
  label: string;
  children: ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`${center ? "text-center" : ""} ${className}`}>
      <p className={`home-label ${center ? "home-label-center" : ""}`}><DecodeLabel text={label} /></p>
      <h2 id={id} className="home-heading mt-3 text-[clamp(2rem,3.6vw,3rem)]">
        {children}
      </h2>
    </div>
  );
}
