"use client";

import { useId, useRef, useState } from "react";

// A word or phrase with an explanation that pops up above it.
// Opens on hover (desktop), on tap (phones) and on keyboard focus;
// Escape or tapping elsewhere closes it. The bubble is nudged sideways
// so it never runs off the edge of the screen.
export default function Term({ children, tip }) {
  const id = useId();
  const bubbleRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [shift, setShift] = useState(0);

  const place = () => {
    const el = bubbleRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const left = r.left - shift;
    const right = r.right - shift;
    const gap = 12;
    if (left < gap) setShift(gap - left);
    else if (right > window.innerWidth - gap) setShift(window.innerWidth - gap - right);
    else setShift(0);
  };

  return (
    <>
      <style>{`
        .a27-term {
          position: relative;
          white-space: nowrap;
          color: inherit;
          /* soft highlighter look instead of an underline */
          background: rgba(27, 102, 209, 0.1);
          padding: 0.0625rem 0.3rem;
          border-radius: 0.3rem;
          cursor: help;
          outline: none;
          transition: background 0.15s ease;
        }
        .a27-term:hover,
        .a27-term:focus,
        .a27-term.is-open { background: rgba(27, 102, 209, 0.2); }
        .a27-term:focus-visible { box-shadow: 0 0 0 2px rgba(27, 102, 209, 0.45); }
        /* small "i" icon set as a superscript at the end of the term,
           so it reads as hoverable */
        .a27-term-icon {
          display: inline-block;
          width: 0.62em;
          height: 0.62em;
          margin-left: 0.15em;
          vertical-align: super;
          color: #1b66d1;
        }
        .a27-term-tip {
          position: absolute;
          left: 50%;
          bottom: calc(100% + 0.75rem);
          z-index: 20;
          width: max-content;
          max-width: min(20rem, calc(100vw - 1.5rem));
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          background: #1f3a6d;
          color: #ffffff;
          font-size: 0.9375rem;
          font-weight: 400;
          line-height: 1.55;
          white-space: normal;
          text-align: left;
          box-shadow: 0 0.75rem 2rem rgba(20, 37, 74, 0.25);
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transform: translate(calc(-50% + var(--a27-tip-shift, 0px)), 0.25rem);
          transition: opacity 0.15s ease, transform 0.15s ease, visibility 0.15s;
        }
        .a27-term-arrow {
          position: absolute;
          left: 50%;
          bottom: calc(100% + 0.75rem - 0.375rem);
          z-index: 21;
          width: 0.75rem;
          height: 0.75rem;
          background: #1f3a6d;
          opacity: 0;
          visibility: hidden;
          transform: translate(-50%, 0.25rem) rotate(45deg);
          transition: opacity 0.15s ease, transform 0.15s ease, visibility 0.15s;
        }
        .a27-term:hover .a27-term-tip,
        .a27-term:focus .a27-term-tip,
        .a27-term.is-open .a27-term-tip {
          opacity: 1;
          visibility: visible;
          transform: translate(calc(-50% + var(--a27-tip-shift, 0px)), 0);
        }
        .a27-term:hover .a27-term-arrow,
        .a27-term:focus .a27-term-arrow,
        .a27-term.is-open .a27-term-arrow {
          opacity: 1;
          visibility: visible;
          transform: translate(-50%, 0) rotate(45deg);
        }
      `}</style>
      <span
        className={`a27-term${open ? " is-open" : ""}`}
        tabIndex={0}
        aria-describedby={id}
        style={{ "--a27-tip-shift": `${shift}px` }}
        onMouseEnter={place}
        onFocus={place}
        onClick={() => { place(); setOpen((o) => !o); }}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => { if (e.key === "Escape") { setOpen(false); e.currentTarget.blur(); } }}
      >
        {children}
        <svg className="a27-term-icon" viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="8" cy="4.9" r="1" fill="currentColor" />
          <path d="M8 7.2v4.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <span className="a27-term-arrow" aria-hidden="true" />
        <span className="a27-term-tip" role="tooltip" id={id} ref={bubbleRef}>
          {tip}
        </span>
      </span>
    </>
  );
}
