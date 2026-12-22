"use client";
import { useId, useState, type ReactNode } from "react";
import styles from "@/ui/styles/markdown-styles.module.css";
type SidenoteProps = { children: ReactNode; note: ReactNode; number?: number };
export default function Sidenote({
  children,
  note,
  number = 1,
}: SidenoteProps) {
  const id = useId();
  const [active, setActive] = useState(false);
  return (
    <>
      {children}
      <sup>
        <a
          id={`${id}-ref`}
          href={`#${id}`}
          aria-label={`Footnote ${number}`}
          aria-describedby={id}
          className="text-[var(--muted-text)] no-underline transition-colors hover:text-accent focus-visible:text-accent"
          onMouseEnter={() => setActive(true)}
          onMouseLeave={() => setActive(false)}
          onFocus={() => setActive(true)}
          onBlur={() => setActive(false)}
          onClick={(event) => {
            if (window.matchMedia("(min-width: 1025px)").matches)
              event.preventDefault();
          }}
        >
          {number}
        </a>
      </sup>
      <span
        className={styles.footnoteRail}
        style={{
          position: "absolute",
          left: "calc(100% + 1.5rem)",
          top: 0,
          width: "clamp(8rem, calc((100vw - 48rem) / 2 - 1.5rem), 16rem)",
        }}
        aria-hidden="true"
      >
        <span
          className={`${styles.quickSidenote} ${active ? styles.quickSidenoteActive : ""}`}
          style={{ top: 0 }}
        >
          <span className={styles.footnoteLabel}>[{number}]</span>
          {note}
        </span>
      </span>
      <span
        id={id}
        className="mt-4 block text-sm text-[var(--muted-text)] min-[1025px]:sr-only"
      >
        [{number}] {note}{" "}
        <a href={`#${id}-ref`} aria-label={`Back to footnote ${number}`}>
          ↩
        </a>
      </span>
    </>
  );
}
