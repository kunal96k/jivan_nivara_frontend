import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import type { LangCode } from '../i18n/types';

export const KARUNA_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Karuna-style staggered kinetic headline reveal:
 * - For English (Latin), splits into words + characters so each letter glides up cleanly.
 * - For Hindi & Marathi (Devanagari), animates word-by-word so conjuncts and matras stay intact.
 */
export function KarunaSplitHeading({
  text,
  lang,
  className = '',
}: {
  text: string;
  lang: LangCode;
  className?: string;
}) {
  const words = text.split(' ');
  const isLatin = lang === 'en';
  let charCursor = 0;

  return (
    <h1 className={className} aria-label={text}>
      {words.map((word, wIdx) => {
        if (!isLatin) {
          return (
            <span
              key={`${word}-${wIdx}`}
              className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.06em]"
            >
              <motion.span
                aria-hidden="true"
                className="inline-block"
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.65,
                  delay: 0.08 + wIdx * 0.055,
                  ease: KARUNA_EASE,
                }}
              >
                {word}
              </motion.span>
            </span>
          );
        }

        const chars = Array.from(word);
        return (
          <span
            key={`${word}-${wIdx}`}
            className="inline-flex overflow-hidden align-bottom mr-[0.25em] pb-[0.04em]"
          >
            {chars.map((ch, cIdx) => {
              const delay = 0.06 + charCursor * 0.018;
              charCursor += 1;
              return (
                <motion.span
                  key={`${ch}-${cIdx}`}
                  aria-hidden="true"
                  className="inline-block"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.58,
                    delay,
                    ease: KARUNA_EASE,
                  }}
                >
                  {ch}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </h1>
  );
}

function ScrollWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

/**
 * Karuna-style scroll-scrubbed paragraph reveal:
 * Words smoothly illuminate from 22% to 100% opacity as the user scrolls past.
 */
export function ScrollRevealParagraph({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'end 0.48'],
  });

  const words = text.split(' ');
  const total = Math.max(words.length, 1);

  return (
    <p ref={containerRef} className={className} aria-label={text}>
      {words.map((word, idx) => {
        const start = idx / total;
        const end = Math.min(1, start + 1 / total + 0.08);
        return (
          <ScrollWord
            key={`${word}-${idx}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}

/**
 * Karuna-style vertical dual-text roll hover effect for buttons & CTAs.
 * Place inside any parent with `group` class (e.g., Link or button).
 */
export function KarunaRollLabel({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`karuna-roll-wrap ${className}`}>
      <span className="karuna-roll-primary">{children}</span>
      <span className="karuna-roll-secondary" aria-hidden="true">
        {children}
      </span>
    </span>
  );
}

/**
 * Karuna's signature Make a Difference terracotta S-curve with right-pointing arrowhead
 * and scroll-triggered pathLength draw animation passing through the 3 step nodes.
 */
export function KarunaCurvePath() {
  return (
    <svg
      viewBox="0 0 1360 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="hidden lg:block absolute inset-x-0 top-0 w-full h-[320px] pointer-events-none"
      aria-hidden="true"
    >
      <motion.path
        d="M 28 223 C 185 268, 345 205, 497 133 C 649 61, 805 68, 967 28 C 1065 4, 1155 10, 1236 16"
        stroke="#C85A38"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0.4 }}
        whileInView={{ pathLength: 1, opacity: 0.95 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 1.35, ease: KARUNA_EASE }}
      />
      <motion.path
        d="M 1226 8 L 1244 16.5 L 1225 24 Z"
        fill="#C85A38"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.35, delay: 1.15, ease: KARUNA_EASE }}
      />
    </svg>
  );
}
