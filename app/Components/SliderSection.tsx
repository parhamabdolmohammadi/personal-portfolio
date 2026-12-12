"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@radix-ui/react-icons";

type Props = {
  id: string; // section id, for links like /#projects
  eyebrow: string; // small label above the heading
  title: string;
  description: string;
  items: { key: string; node: ReactNode }[];
  seeAll: { href: string; label: string };
};

// A home page section: cards in a row that slides with back and forward
// buttons. One card fits on phones, two on tablets, three on desktop.
// Swiping or scrolling sideways works too.
const SliderSection = ({
  id,
  eyebrow,
  title,
  description,
  items,
  seeAll,
}: Props) => {
  const track = useRef<HTMLUListElement>(null);
  const [canBack, setCanBack] = useState(false);
  const [canForward, setCanForward] = useState(true);

  // Turn the buttons off at either end of the row.
  const updateButtons = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setCanBack(el.scrollLeft > 4);
    setCanForward(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    updateButtons();
    el.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);
    return () => {
      el.removeEventListener("scroll", updateButtons);
      window.removeEventListener("resize", updateButtons);
    };
  }, [updateButtons]);

  // Move by one screenful of cards.
  const slide = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth, behavior: "smooth" });
  };

  const arrowButton =
    "flex size-11 cursor-pointer items-center justify-center rounded-full bg-foreground/10 text-foreground transition-colors hover:bg-brand/20 hover:text-brand disabled:cursor-default disabled:opacity-30 disabled:hover:bg-foreground/10 disabled:hover:text-foreground";

  return (
    <section id={id} className="scroll-mt-24 px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Heading, with the back/forward buttons on the right */}
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-end md:justify-between md:text-left">
          <div>
            <p className="text-sm font-medium tracking-widest text-brand uppercase">
              {eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 max-w-2xl text-foreground/70">{description}</p>
          </div>
          <div className="flex shrink-0 gap-3">
            <button
              type="button"
              onClick={() => slide(-1)}
              disabled={!canBack}
              aria-label={`Previous ${eyebrow.toLowerCase()}`}
              className={arrowButton}
            >
              <ChevronLeftIcon width="20" height="20" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => slide(1)}
              disabled={!canForward}
              aria-label={`Next ${eyebrow.toLowerCase()}`}
              className={arrowButton}
            >
              <ChevronRightIcon width="20" height="20" aria-hidden />
            </button>
          </div>
        </div>

        {/* The sliding row. The padding and negative margin leave room for
            the cards' shadows and hover lift, so they aren't clipped. */}
        <ul
          ref={track}
          aria-label={eyebrow}
          className="-mx-3 mt-8 flex snap-x snap-mandatory scroll-px-3 gap-6 overflow-x-auto scroll-smooth px-3 pt-2 pb-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map(({ key, node }) => (
            <li
              key={key}
              className="w-full shrink-0 snap-start empty:hidden sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
            >
              {node}
            </li>
          ))}
        </ul>

        <div className="mt-2 text-center">
          <Link
            href={seeAll.href}
            className="inline-flex items-center gap-2 rounded-xl bg-foreground/10 px-5 py-2.5 font-medium transition-colors hover:bg-foreground/15"
          >
            {seeAll.label}
            <ArrowRightIcon width="15" height="15" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SliderSection;
