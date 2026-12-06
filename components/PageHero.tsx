import type { ReactNode } from "react";
import { AccentLast, RiseLines } from "@/components/Title";
import { DecodeLabel } from "@/components/Fx";

/**
 * Top of every inner page: a numbered mono label, a huge centred uppercase
 * title whose last word is the green italic accent, then the intro and actions.
 */
export function PageHero({
  label,
  title,
  description,
  children,
}: {
  /** Small numbered label above the title, e.g. "01 / About". */
  label: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-12 pb-12 md:pt-20 md:pb-16">
      <div className="home-wrap flex flex-col items-center text-center">
        <p className="home-label home-label-center"><DecodeLabel text={label} /></p>
        <h1 className="home-title mt-5 max-w-5xl text-[clamp(2.2rem,8vw,6.5rem)]">
          <RiseLines lines={[<AccentLast key="t" text={title} />]} />
        </h1>
        {description && (
          <p className="home-lede mt-6 max-w-2xl text-[clamp(1.1rem,1.8vw,1.35rem)]">
            {description}
          </p>
        )}
        {children && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
            {children}
          </div>
        )}
        <div aria-hidden="true" className="home-cue mt-12 hidden lg:block" />
      </div>
    </section>
  );
}

export function PageSection({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-12 md:py-20 ${className}`}>
      <div className="home-wrap">{children}</div>
    </section>
  );
}
