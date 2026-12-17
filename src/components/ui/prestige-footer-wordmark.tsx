"use client";

import * as React from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-7 shrink-0", className)} aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#0D0F18" stroke="rgba(255,255,255,0.12)" />
      <circle cx="20" cy="20" r="8" fill="none" stroke="#F4F4F5" strokeWidth="3.5" />
      <circle cx="11" cy="11" r="3.5" fill="#0033FF" />
    </svg>
  );
}

export { BrandMark };

export const EASE = [0.16, 1, 0.3, 1] as const;

export const accentVars =
  "[--footer-accent:#0033FF] [--background:#070709] [--foreground:#F4F4F5] [--border:rgba(255,255,255,0.08)]";

export const ring =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#0033FF]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070709]";

export const preventPlaceholder = (
  event: React.MouseEvent<HTMLAnchorElement>,
  onAction?: () => void,
) => {
  if (onAction) {
    event.preventDefault();
    onAction();
    return;
  }
  if (event.currentTarget.getAttribute("href") === "#") event.preventDefault();
};

export type FooterLink = {
  label: string;
  href: string;
  badge?: string;
  external?: boolean;
  onClick?: () => void;
};
export type FooterGroup = { title: string; links: FooterLink[] };

export const defaultGroups: FooterGroup[] = [
  {
    title: "Product",
    links: [
      { label: "Web Player", href: "#player" },
      { label: "Downloads", href: "#downloads" },
      { label: "Kinetic Stage", href: "#inside-clox", badge: "Live" },
      { label: "320kbps Audio", href: "#inside-clox" },
    ],
  },
  {
    title: "Platforms",
    links: [
      { label: "Windows & Mac", href: "#downloads" },
      { label: "iPhone & iPad", href: "#downloads" },
      { label: "Android App", href: "#downloads" },
      { label: "Browser Player", href: "#player" },
    ],
  },
  {
    title: "Experience",
    links: [
      { label: "Synced Lyrics", href: "#inside-clox" },
      { label: "Smart Queue", href: "#player" },
      { label: "Liked Songs", href: "#player" },
      { label: "Playlists", href: "#player" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Zero Ads", href: "#" },
    ],
  },
];

function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path
        d="M5 11 11 5M6 5h5v5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FooterAnchor({ link, className }: { link: FooterLink; className?: string }) {
  return (
    <a
      href={link.href}
      onClick={(e) => preventPlaceholder(e, link.onClick)}
      {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={cn(
        "group inline-flex items-center gap-1.5 rounded-sm text-[14px] text-[#F4F4F5]/60 transition-colors duration-150 hover:text-[#F4F4F5]",
        ring,
        className,
      )}
    >
      {link.label}
      {link.external ? (
        <ArrowUpRight className="size-3 opacity-50 transition-[opacity,transform] duration-200 group-hover:translate-x-px group-hover:-translate-y-px group-hover:opacity-100" />
      ) : null}
      {link.badge ? (
        <span className="rounded-full bg-[#0033FF]/20 px-1.5 text-[10.5px] leading-[18px] font-medium text-[#99FFE4]">
          {link.badge}
        </span>
      ) : null}
    </a>
  );
}

const socialIcons = {
  X: (
    <path d="M13.6 10.4 20.2 3h-1.9l-5.5 6.2L8.4 3H3.5l7 9.9L3.5 21h1.9l6-6.8 4.8 6.8h4.9l-7.5-10.6Zm-2.4 2.9-.7-1-5.5-7.7h2.4l4.4 6.2.7 1 5.8 8.1h-2.4l-4.7-6.6Z" />
  ),
  GitHub: (
    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
  ),
  LinkedIn: (
    <path d="M6.5 9.5H4V20h2.5V9.5ZM5.2 4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM20 20h-2.5v-5.4c0-1.6-.6-2.5-1.8-2.5-1 0-1.5.7-1.7 1.4-.1.2-.1.6-.1.9V20h-2.5V9.5H14v1.7c.4-.7 1.3-1.9 3.2-1.9 2.3 0 4 1.5 4 4.8V20Z" />
  ),
  YouTube: (
    <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
  ),
} as const;

export type SocialName = keyof typeof socialIcons;

export function SocialLinks({
  names = ["X", "GitHub", "YouTube"],
  className,
}: {
  names?: SocialName[];
  className?: string;
}) {
  return (
    <ul className={cn("-mx-1.5 flex items-center", className)}>
      {names.map((name) => (
        <li key={name}>
          <a
            href="#"
            onClick={(e) => preventPlaceholder(e)}
            aria-label={name}
            className={cn(
              "grid size-8 place-items-center rounded-full text-[#F4F4F5]/50 transition-colors duration-150 hover:bg-white/[0.06] hover:text-[#F4F4F5]",
              ring,
            )}
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
              {socialIcons[name]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function scrollParent(node: HTMLElement | null): HTMLElement | Window {
  let el = node?.parentElement ?? null;
  while (el && el !== document.body) {
    if (/(auto|scroll|overlay)/.test(getComputedStyle(el).overflowY)) return el;
    el = el.parentElement;
  }
  return window;
}

export function scrollToTop(node: HTMLElement | null) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  scrollParent(node).scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

type FooterWordmarkProps = {
  brand?: string;
  tagline?: string;
  groups?: FooterGroup[];
  timeZone?: string;
  city?: string;
  className?: string;
};

const minuteStore = {
  subscribe(callback: () => void) {
    const id = window.setInterval(callback, 15_000);
    return () => window.clearInterval(id);
  },
};

function useClock(timeZone: string) {
  return React.useSyncExternalStore(
    minuteStore.subscribe,
    () =>
      new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone }).format(new Date()),
    () => "",
  );
}

function Wordmark({ text }: { text: string }) {
  const boxRef = React.useRef<HTMLDivElement>(null);
  const measureRef = React.useRef<HTMLSpanElement>(null);
  const [shown, setShown] = React.useState(false);

  React.useLayoutEffect(() => {
    const box = boxRef.current;
    const measure = measureRef.current;
    if (!box || !measure) return;
    const fit = () => {
      const natural = measure.getBoundingClientRect().width + 6.5;
      if (natural <= 6.5) return;
      const size = (box.clientWidth / natural) * 100;
      box.style.setProperty("--wordmark-size", `${size}px`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    document.fonts?.ready.then(fit).catch(() => {});
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(box);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [text]);

  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--wx", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--wy", `${event.clientY - box.top}px`);
  };

  const letters =
    "block whitespace-nowrap text-center font-black leading-[0.82] tracking-[-0.06em] [font-size:var(--wordmark-size,22vw)]";

  return (
    <div
      ref={boxRef}
      aria-hidden
      onPointerMove={move}
      className="group/wm relative overflow-hidden select-none [--wx:50%] [--wy:0px]"
      style={{ height: "calc(var(--wordmark-size, 22vw) * 0.72)" }}
    >
      <span
        ref={measureRef}
        className="invisible absolute top-0 left-0 font-black tracking-[-0.06em] whitespace-nowrap [font-size:100px]"
      >
        {text}
      </span>
      <div
        className={cn(
          "pt-[0.06em] transition-[transform,opacity] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none [font-size:var(--wordmark-size,22vw)]",
          shown ? "translate-y-0 opacity-100" : "translate-y-[18%] opacity-0",
        )}
      >
        <div className="relative">
          <span
            className={cn(letters, "bg-clip-text text-transparent")}
            style={{
              backgroundImage:
                "linear-gradient(to bottom, rgba(244,244,245,0.16), rgba(244,244,245,0.03) 85%)",
            }}
          >
            {text}
          </span>
          <span
            className={cn(
              letters,
              "absolute inset-0 bg-clip-text text-transparent opacity-0 transition-opacity duration-500 group-hover/wm:opacity-100 motion-reduce:hidden",
            )}
            style={{
              backgroundImage:
                "linear-gradient(to bottom, rgba(153,255,228,0.65), rgba(0,51,255,0.45) 90%)",
              WebkitMaskImage: "radial-gradient(240px circle at var(--wx) var(--wy), #000, transparent 70%)",
              maskImage: "radial-gradient(240px circle at var(--wx) var(--wy), #000, transparent 70%)",
            }}
          >
            {text}
          </span>
        </div>
      </div>
    </div>
  );
}

function FooterWordmark({
  brand = "CLOX",
  tagline = "No ads. Just music. Stream 320kbps audio with kinetic synced lyrics in your browser or as an app on your device.",
  groups = defaultGroups,
  timeZone = "Asia/Kolkata",
  city = "Streaming Live",
  className,
}: FooterWordmarkProps) {
  const footerRef = React.useRef<HTMLElement>(null);
  const time = useClock(timeZone);

  return (
    <footer
      ref={footerRef}
      className={cn(
        "w-full overflow-hidden border-t border-white/[0.08] bg-[#070709] font-['Plus_Jakarta_Sans'] text-[#F4F4F5]",
        accentVars,
        className,
      )}
    >
      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <div className="flex flex-col items-start">
            <a
              href="#"
              onClick={(e) => preventPlaceholder(e)}
              className={cn("inline-flex items-center gap-2.5 rounded-md text-[16px] font-black tracking-[-0.02em]", ring)}
            >
              <BrandMark className="size-7" />
              {brand}
            </a>
            <p className="mt-4 max-w-[34ch] text-[14px] leading-[1.6] text-pretty text-[#F4F4F5]/60">
              {tagline}
            </p>
            <SocialLinks className="mt-6" />
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {groups.map((group) => (
              <div key={group.title}>
                <p className="text-[13px] font-medium text-white">{group.title}</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <FooterAnchor link={link} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.08] py-5 text-[12.5px] text-[#F4F4F5]/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {brand}. No Ads. Just Music.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-1.5 text-[#F4F4F5]/70">
              <span className="w-1.5 h-1.5 rounded-full bg-[#99FFE4]" />
              Status: <span className="text-[#99FFE4]">operational</span>
            </span>
            <span className="tabular-nums" suppressHydrationWarning>
              {city}
              {time ? ` • ${time}` : ""}
            </span>
            <button
              type="button"
              onClick={() => scrollToTop(footerRef.current)}
              className={cn(
                "group inline-flex cursor-pointer items-center gap-1.5 rounded-sm text-[#F4F4F5]/60 transition-colors hover:text-[#F4F4F5]",
                ring,
              )}
            >
              Back to top
              <ArrowUp className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>

      <div className="px-2 sm:px-4">
        <Wordmark text={brand} />
      </div>
    </footer>
  );
}

export { FooterWordmark, type FooterWordmarkProps };

export default FooterWordmark;
