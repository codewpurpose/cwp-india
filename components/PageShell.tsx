import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Sparks } from "@/components/Fx";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="home-enter flex flex-1 flex-col">
        <Sparks>{children}</Sparks>
      </main>
      <SiteFooter />
    </>
  );
}
