"use client";

import { useState } from "react";
import { BASE_PATH } from "@/lib/siteConfig";
import { APPLY_URL } from "@/components/AfricaHackathon2027Blue/links";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Stages", href: "#stages" },
  { label: "Eligibility", href: "#eligibility" },
  { label: "Benefits", href: "#benefits" },
  { label: "Get involved", href: "#get-involved" },
  { label: "Contact", href: "#contact" },
];

export default function Africa2027Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <style>{`
        .a27-nav, .a27-nav-mobile { font-family: "Albert Sans", system-ui, sans-serif; }
        .a27-nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          height: 5rem;
          background: #ffffff;
          border-bottom: 1px solid #e5eaf3;
          box-shadow: 0 2px 12px rgba(31, 58, 109, 0.06);
          display: flex;
          align-items: center;
        }
        .a27-nav-inner {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
        }
        .a27-nav-brand { display: flex; align-items: center; flex-shrink: 0; }
        .a27-nav-brand img { display: block; height: 3.5rem; width: auto; }
        .a27-nav-right { display: flex; align-items: center; gap: 2.25rem; }
        .a27-nav-links { display: flex; align-items: center; gap: 1.75rem; }
        .a27-nav-link {
          position: relative;
          padding: 0.375rem 0;
          font-size: 1rem;
          font-weight: 500;
          letter-spacing: 0.01em;
          color: #2f3a45;
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.15s;
        }
        .a27-nav-link::after {
          content: "";
          position: absolute;
          left: 0; right: 0; bottom: -0.125rem;
          height: 2px;
          background: #1b66d1;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.2s ease;
        }
        .a27-nav-link:hover { color: #1b66d1; }
        .a27-nav-link:hover::after { transform: scaleX(1); }
        .a27-nav-cta {
          padding: 0.625rem 1.375rem;
          background: #1f3a6d;
          color: #ffffff;
          border: 2px solid #1f3a6d;
          border-radius: 9999px;
          font-size: 0.9375rem;
          font-weight: 600;
          letter-spacing: 0.01em;
          text-decoration: none;
          white-space: nowrap;
          transition: background 0.15s, color 0.15s;
        }
        .a27-nav-cta:hover { background: #1b66d1; border-color: #1b66d1; color: #ffffff; }

        .a27-nav-hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
        }
        .a27-nav-hamburger span {
          display: block;
          width: 22px;
          height: 2px;
          background: #1f3a6d;
          border-radius: 2px;
          transition: transform 0.3s, opacity 0.3s;
        }
        .a27-nav-hamburger.active span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .a27-nav-hamburger.active span:nth-child(2) { opacity: 0; }
        .a27-nav-hamburger.active span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        .a27-nav-mobile {
          position: fixed;
          top: 5rem; left: 0; right: 0;
          z-index: 99;
          background: #ffffff;
          border-bottom: 1px solid #e5eaf3;
          box-shadow: 0 12px 24px rgba(31, 58, 109, 0.08);
          display: flex;
          flex-direction: column;
          gap: 1.125rem;
          padding: 1.5rem 1.25rem 1.75rem;
          transform: translateY(-110%);
          opacity: 0;
          pointer-events: none;
          transition: transform 0.3s ease, opacity 0.3s ease;
        }
        .a27-nav-mobile.open { transform: translateY(0); opacity: 1; pointer-events: auto; }
        .a27-nav-mobile .a27-nav-link { font-size: 1.0625rem; }
        .a27-nav-mobile .a27-nav-cta { align-self: flex-start; font-size: 0.9375rem; padding: 0.7rem 1.25rem; }

        @media (max-width: 62rem) {
          .a27-nav-right { display: none; }
          .a27-nav-hamburger { display: flex; }
        }
      `}</style>

      <nav className="a27-nav" aria-label="Main">
        <div className="a27-wrap a27-nav-inner">
          <a className="a27-nav-brand" href="#top">
            <img
              src={`${BASE_PATH}/africa-hackathon-2027/logo_title_2027_blue.png`}
              alt="Africa Digital ID Hackathon 2027"
              width={1215}
              height={506}
            />
          </a>
          <div className="a27-nav-right">
            <div className="a27-nav-links">
              {NAV_LINKS.map((l) => (
                <a key={l.label} className="a27-nav-link" href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>
            <a className="a27-nav-cta" href={APPLY_URL} target="_blank" rel="noopener noreferrer">
              Apply for Hackathon
            </a>
          </div>
          <button
            className={`a27-nav-hamburger${open ? " active" : ""}`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`a27-nav-mobile${open ? " open" : ""}`}>
        {NAV_LINKS.map((l) => (
          <a key={l.label} className="a27-nav-link" href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a className="a27-nav-cta" href={APPLY_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
          Apply for Hackathon
        </a>
      </div>
    </>
  );
}
