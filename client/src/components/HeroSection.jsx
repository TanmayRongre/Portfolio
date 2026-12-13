import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Asterisk, ChevronDown } from "lucide-react";
import TornPaperEdge from "./TornPaperEdge";
import PortraitSticker from "./PortraitSticker";

gsap.registerPlugin(ScrollTrigger);

const NAME = "TANMAY RONGRE";
const NAME_SIZE = "text-[clamp(2.3rem,9.5vw,9rem)]";

/* ======================================================================
   ★  INFO PAGE — EDIT ME!  ★
   Everything about you on the yellow sheet lives here. Change the words,
   add/remove cards, tilt them (`rotate`), or move them (`pos` uses
   Tailwind classes — e.g. `left-[4vw] top-[11%]`, `bottom-[10%]`).
   Cards with `lines` render as bullet facts; cards with `links` render
   as clickable sticker links. On small screens only the first card
   shows — add `lg:block` (already on the others) or remove `hidden`
   to show a card on mobile too.
   ====================================================================== */
const INFO = {
  // Text inside the black pill stuck over the torn seam
  pill: "Info — all about me",

  cards: [
    {
      title: "Who?",
      rotate: "-rotate-2",
      pos: "absolute left-4 top-[12%] w-44 sm:left-8 lg:left-[4vw] lg:top-[11%] lg:w-56",
      lines: [
        "Tanmay Rongre",
        "MERN-stack developer",
        "React · Node · GSAP",
        "Somewhere on the internet",
      ],
    },
    {
      title: "My stack",
      rotate: "rotate-[1.5deg]",
      pos: "absolute right-[4vw] top-[10%] hidden w-52 lg:block",
      lines: [
        "MongoDB ✦ Express",
        "React ✦ Node.js",
        "GSAP ✦ Tailwind CSS",
        "Forever learning",
      ],
    },
    {
      title: "Right now",
      rotate: "rotate-1",
      pos: "absolute bottom-[10%] left-[5vw] hidden w-52 lg:block",
      lines: [
        "Building this portfolio",
        "Polishing scroll animations",
        "Open to internships",
        "Coffee level: critical",
      ],
    },
    {
      title: "Say hi",
      rotate: "-rotate-1",
      pos: "absolute bottom-[12%] right-[5vw] hidden w-48 lg:block",
      // ✏️ swap these placeholder URLs for your real profiles
      links: [
        { label: "GitHub", href: "https://github.com/" },
        { label: "LinkedIn", href: "https://www.linkedin.com/" },
        { label: "Email me", href: "mailto:hello@example.com" },
      ],
    },
  ],

  // Scrolling strip along the bottom of the sheet (repeat freely)
  ticker: "Open to work ✦ MERN stack ✦ React ✦ Node.js ✦ GSAP ✦ Tailwind ✦ ",
};

/**
 * Scroll-driven hero, scrubbed by a single pinned ScrollTrigger timeline:
 *
 *   Phase 1 — the dot travels from centre to the middle-left edge.
 *   Phase 2 — the dot rebounds to the middle-right; the name is revealed
 *             behind it (the reveal shares the dot's exact timing + easing,
 *             so the dot's edge IS the reveal edge — the name trails it).
 *   Phase 3 — a torn-edge yellow paper sheet rises from the bottom and the
 *             portrait sticker pops up over the seam. The sheet carries the
 *             funky INFO page (see the INFO object below): tilted sticker
 *             cards around the portrait, an INFO pill on the seam, and a
 *             ticker strip along the sheet's bottom edge.
 *
 * Travel distances are measured from the rendered name width, so the dot
 * lands exactly on the name's edges at any viewport size.
 */
export default function HeroSection() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const root = rootRef.current;
      const dot = root.querySelector("[data-dot]");
      const nameText = root.querySelector("[data-name-text]");
      const nameReveal = root.querySelector("[data-name-reveal]");
      const nameGhost = root.querySelector("[data-name-ghost]");
      const scrollCue = root.querySelector("[data-scroll-cue]");
      const cornerNotes = root.querySelectorAll("[data-corner-note]");
      const paperSheet = root.querySelector("[data-paper-sheet]");
      const portraitSticker = root.querySelector("[data-portrait-sticker]");
      const infoCards = root.querySelectorAll("[data-info-card]");
      const infoPill = root.querySelector("[data-info-pill]");

      // Centre → name edge distance, measured live from the lettering.
      const measureTravel = () =>
        Math.max(0, (nameText?.offsetWidth ?? 0) / 2 - 6);
      let travel = measureTravel();

      // Initial (pre-scroll) states — set before first paint, no flash.
      // NOTE: clip-path endpoints must use identical inset() syntax/units
      // (all-%), or GSAP can't interpolate and the reveal snaps instead of
      // sweeping with the dot.
      gsap.set(nameReveal, { clipPath: "inset(0% 100% 0% 0%)" });
      gsap.set(paperSheet, { yPercent: 100 });
      gsap.set(portraitSticker, { y: 170, rotation: 5, opacity: 0 });
      gsap.set([infoPill, ...infoCards], { opacity: 0, y: 26, scale: 0.9 });

      // Reduced motion: compose the finished hero statically, no pin/scrub.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(nameReveal, { clipPath: "inset(0% 0% 0% 0%)" });
        gsap.set(paperSheet, { yPercent: 0 });
        gsap.set(portraitSticker, { y: 0, rotation: -2, opacity: 1 });
        gsap.set([infoPill, ...infoCards], { opacity: 1, y: 0, scale: 1 });
        gsap.set([dot, scrollCue, ...cornerNotes], { opacity: 0 });
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root, // the <section> itself carries data-hero-pin; querySelector would miss the root,
          start: "top top",
          end: () => `+=${window.innerHeight * 3.1}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: () => {
            travel = measureTravel();
          },
        },
      });

      // Scroll cue (and corner notes) exit as soon as the journey starts.
      tl.to(scrollCue, { opacity: 0, y: -12, duration: 0.35, ease: "power1.out" }, 0)
        .to(cornerNotes, { opacity: 0, duration: 0.4, ease: "power1.out" }, 0.15);

      // PHASE 1 — centre → middle-left edge of the name.
      tl.to(dot, { x: () => -travel, duration: 1.1, ease: "power2.inOut" }, 0);

      // PHASE 2 — rebound across to the middle-right. The clip-path reveal
      // uses the identical timing/easing, so the name appears to be
      // "dragged" into view behind the rightward-moving dot.
      tl.to(dot, { x: () => travel, duration: 1.9, ease: "power2.inOut" }, 1.1)
        .to(
          nameReveal,
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.9, ease: "power2.inOut" },
          1.1,
        )
        .to(nameGhost, { opacity: 0.12, duration: 0.9, ease: "power1.out" }, 1.7);

      // PHASE 3 — torn yellow sheet rises from the bottom; the portrait
      // sticker pops up over the seam as the dot tucks away.
      tl.to(paperSheet, { yPercent: 0, duration: 1.15, ease: "power2.inOut" }, 3.15)
        .to(
          portraitSticker,
          { y: 0, rotation: -2, opacity: 1, duration: 1.0, ease: "power3.out" },
          3.5,
        )
        .to(
          [infoPill, ...infoCards],
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            ease: "back.out(1.8)",
            stagger: 0.1,
          },
          3.85,
        )
        .to(dot, { scale: 0, opacity: 0, duration: 0.35, ease: "power1.in" }, 3.65);

      // Name width depends on the display font — re-measure once it loads.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="top"
      data-hero-pin
      className="relative h-svh w-full overflow-hidden bg-ink"
    >
    {/* Halftone texture bleeding in from the corners */}
    <div
      aria-hidden="true"
      className="halftone-dots-light absolute -right-16 -top-16 h-80 w-80 opacity-70 [mask-image:radial-gradient(circle,black_30%,transparent_70%)]"
    />
    <div
      aria-hidden="true"
      className="halftone-dots-light absolute -bottom-20 -left-20 h-96 w-96 opacity-50 [mask-image:radial-gradient(circle,black_25%,transparent_70%)]"
    />

    {/* Corner notes framing the empty stage */}
    <p
      data-corner-note
      className="absolute left-5 top-5 z-30 font-mono text-[10px] uppercase tracking-[0.3em] text-cream/60 sm:left-8 sm:top-7"
    >
      Tanmay Rongre — Portfolio
    </p>
    <p
      data-corner-note
      className="absolute right-5 top-5 z-30 font-mono text-[10px] uppercase tracking-[0.3em] text-cream/60 sm:right-8 sm:top-7"
    >
      MERN · GSAP · ©2026
    </p>

    {/* Name lockup — ghost outline underlay + solid letters revealed
        left-to-right by the rightward-travelling dot. Stacked above the
        paper sheet (z-20) so the finished name sits on top of the yellow
        paper rather than being covered by it; below portrait (z-30). */}
    <div className="pointer-events-none absolute inset-x-0 top-1/2 z-[25] -translate-y-1/2 px-4">
      <div className="-rotate-1">
        <div className="relative mx-auto w-fit">
          <div
            aria-hidden="true"
            data-name-ghost
            className={`text-stroke-cream font-display ${NAME_SIZE} select-none uppercase leading-none tracking-tight opacity-35`}
          >
            {NAME}
          </div>
          <div
            data-name-reveal
            className="absolute inset-0 will-change-[clip-path]"
          >
            <h1
              data-name-text
              className={`font-display ${NAME_SIZE} select-none uppercase leading-none tracking-tight text-cream`}
              style={{ textShadow: "0.045em 0.045em 0 #fdd82d" }}
            >
              {NAME}
            </h1>
          </div>
        </div>
      </div>
    </div>

    {/* THE DOT — starts dead-centre; the scroll cue below it */}
    <div
      data-dot
      aria-hidden="true"
      className="absolute left-1/2 top-1/2 z-30 -ml-[11px] -mt-[11px] h-[22px] w-[22px] will-change-transform"
    >
      <span className="dot-pulse block h-full w-full rounded-full bg-paper shadow-[3px_3px_0_0_#fff6ef]" />
    </div>

    {/* Torn yellow paper sheet — rises in Phase 3 and becomes the
        INFO page: halftone print, sticker cards, seam pill, ticker */}
    <div
      data-paper-sheet
      className="absolute inset-x-0 bottom-0 top-[7vh] z-20 will-change-transform"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -translate-y-[calc(100%_-2px)]"
        style={{ filter: "drop-shadow(0 -8px 10px rgba(3,2,2,0.55))" }}
      >
        <TornPaperEdge className="block h-[36px] w-full text-paper" />
      </div>
      <div className="absolute inset-0 bg-paper" />
      <div
        aria-hidden="true"
        className="halftone-dots absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_55%)]"
      />
      <div
        aria-hidden="true"
            className="halftone-dots absolute bottom-0 right-0 h-72 w-72 opacity-70 [mask-image:radial-gradient(circle_at_bottom_right,black_20%,transparent_70%)]"
      />

      {/* INFO collage — funky sticker cards taped around the portrait.
          Copy/position/tilt all come from the INFO object at the top
          of this file. Lives inside the sheet so the cards ride up
          with it; z-30 here = above the paper, below the portrait. */}
      {INFO.cards.map((card) => (
        <div
          key={card.title}
          data-info-card
          className={`${card.pos} ${card.rotate} z-30 border-2 border-ink bg-cream p-4 text-ink shadow-hard will-change-transform`}
        >
          {/* washi tape strip */}
          <div
            aria-hidden="true"
            className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-2 bg-ink/15"
          />
          <p className="font-display text-base uppercase tracking-wide">
            {card.title}
          </p>
          {card.lines ? (
            <ul className="mt-2 space-y-1 font-mono text-[11px] font-bold uppercase leading-tight tracking-wide text-ink/75">
              {card.lines.map((line) => (
                <li key={line}>✦ {line}</li>
              ))}
            </ul>
          ) : (
            <ul className="mt-2 space-y-1.5">
              {card.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wider underline decoration-2 underline-offset-4 transition-colors hover:text-ink/60"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}

      {/* INFO pill stuck over the torn seam */}
      <div
        data-info-pill
        className="absolute left-1/2 top-0 z-30 -translate-x-1/2 -translate-y-1/2 -rotate-2 will-change-transform"
      >
        <span className="inline-flex items-center gap-2 border-2 border-ink bg-ink px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-cream shadow-hard-cream">
          <Asterisk className="h-4 w-4 text-paper" strokeWidth={2.5} />
          {INFO.pill}
        </span>
      </div>

      {/* Ticker strip along the bottom of the sheet — two identical
          halves so the CSS marquee loops seamlessly */}
      <div className="absolute inset-x-0 bottom-0 z-30 overflow-hidden border-t-2 border-ink bg-ink py-2 text-paper">
        <div className="ticker-track flex w-max whitespace-nowrap">
          {[0, 1].map((half) => (
            <span
              key={half}
              aria-hidden={half === 1}
              className="font-mono text-[11px] font-bold uppercase tracking-[0.25em]"
            >
              {INFO.ticker.repeat(4)}
            </span>
          ))}
        </div>
      </div>
    </div>

    {/* Portrait sticker, anchored by its TOP edge at the old size's
        position (93svh − old width), so the bigger width grows the
        photo downward only — never creeping up over the name — and
        bleeds slightly off the bottom edge. The real transparent
        cut-out lives in src/assets (see PortraitSticker). */}
    <div
      data-portrait
      className="absolute left-1/2 top-[calc(93svh_-_min(40vw,330px))] z-30 w-[min(48vw,380px)] -translate-x-1/2"
    >
      <div data-portrait-sticker className="will-change-transform">
        <PortraitSticker />
      </div>
    </div>

    {/* Scroll cue */}
    <div
      data-scroll-cue
      className="absolute bottom-8 left-1/2 z-30 -translate-x-1/2"
    >
      <div className="flex flex-col items-center gap-2 text-cream/70">
        <span className="font-mono text-[11px] uppercase tracking-[0.35em]">
          Scroll
        </span>
        <ChevronDown className="cue-bob h-5 w-5" strokeWidth={2.5} />
      </div>
    </div>
    </section>
  );
}