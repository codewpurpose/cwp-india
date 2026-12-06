"use client";

import { useId, useState } from "react";
import { AnimatedContent } from "@/components/bits/AnimatedContent";

type FaqItem = { q: string; a: string };

function Item({ item }: { item: FaqItem }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <div className="home-rule">
      <h3>
        <button
          type="button"
          onClick={() => setOpen((e) => !e)}
          aria-expanded={open}
          aria-controls={panelId}
          className="home-row-link flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left md:py-6"
        >
          <span className="home-row-text home-heading text-[1.2rem] md:text-[1.45rem]">{item.q}</span>
          <span className="home-round" aria-hidden="true">
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
              className={`shrink-0 transition-transform duration-300 motion-reduce:transition-none ${
                open ? "rotate-45" : ""
              }`}
            >
              <path d="M7 1v12M1 7h12" />
            </svg>
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        aria-hidden={!open}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p
            className={`max-w-2xl pb-6 pr-14 text-[15px] leading-[1.6] text-[var(--home-ink-soft)] transition-opacity duration-300 motion-reduce:transition-none md:text-base ${
              open ? "opacity-100" : "opacity-0"
            }`}
          >
            {item.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="home-rule-b flex flex-col">
      {items.map((item, index) => (
        <AnimatedContent key={item.q} delay={index * 60} distance={16}>
          <Item item={item} />
        </AnimatedContent>
      ))}
    </div>
  );
}
