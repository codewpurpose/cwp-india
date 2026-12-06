import Link from "next/link";
import { CwpLogo, GitHubIcon, InstagramIcon, XIcon } from "@/components/icons";
import { LINKS } from "@/lib/links";
import {
  FOOTER_LEARN,
  FOOTER_INVOLVED,
  FOOTER_RESOURCES,
} from "@/lib/data";
import { Marquee } from "@/components/Fx";
import { Dock, DockItem } from "@/components/bits/Dock";

const SOCIAL_LINKS = [
  { href: LINKS.instagram, label: "Follow us on Instagram", Icon: InstagramIcon },
  { href: LINKS.x, label: "Follow us on X", Icon: XIcon },
  { href: LINKS.github, label: "CodeWithPurpose on GitHub", Icon: GitHubIcon },
];

const FOOTER_COLUMNS = [
  { heading: "Learn", items: FOOTER_LEARN },
  { heading: "Get Involved", items: FOOTER_INVOLVED },
  { heading: "Resources", items: FOOTER_RESOURCES },
];

const LINK = "text-[#fcf4e8]/85 transition-colors hover:text-[var(--home-leaf)]";

/** Night-green closing band: the logo and a line about CWP India, link columns, socials. */
export function SiteFooter() {
  return (
    <footer id="contact" className="home-dark scroll-mt-24 overflow-hidden">
      <div className="home-rule-b py-5 text-[var(--home-leaf)]">
        <Marquee rows={["Free coding education ✦ Led by students ✦ "]} className="home-title px-3 text-[clamp(2.2rem,5vw,4rem)]" />
      </div>
      <div className="home-wrap grid gap-12 py-14 md:py-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Link href={LINKS.index} aria-label="CodeWithPurpose India home" className="inline-block">
            <CwpLogo className="cwp-logo-lg !text-[var(--home-leaf)]" />
          </Link>
          <p className="home-heading mt-6 text-[clamp(1.85rem,3vw,2.5rem)]">
            New <em>here?</em>
          </p>
          <p className="mt-4 max-w-sm text-[0.95rem] text-[var(--home-ink-soft)]">
            Courses are on the global site. For local workshops or chapters,
            start with the India links.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="home-label mb-4 !text-[#fcf4e8]/55 before:!hidden">{col.heading}</h3>
              <ul className="space-y-2 text-[0.95rem]">
                {col.items.map((item) => {
                  const href = LINKS[item.href];
                  const isLocal = href.startsWith("/") && !href.startsWith("//");
                  return (
                    <li key={item.label}>
                      {isLocal ? (
                        <Link href={href} className={LINK}>
                          {item.label}
                        </Link>
                      ) : (
                        <a href={href} className={LINK}>
                          {item.label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="home-wrap">
        <div className="home-rule flex flex-wrap items-center justify-between gap-4 py-6 text-[0.85rem] text-[#fcf4e8]/55">
          <p>© 2026 CodeWithPurpose India</p>
          <Dock>
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
              <DockItem key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-full w-full items-center justify-center rounded-full bg-[#fcf4e8]/10 text-[#fcf4e8] transition-colors hover:bg-[var(--home-leaf)] hover:text-[var(--home-night)]"
                >
                  <Icon className="h-[44%] w-[44%]" />
                </a>
              </DockItem>
            ))}
          </Dock>
        </div>
      </div>
    </footer>
  );
}
