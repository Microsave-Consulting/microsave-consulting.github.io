// Hidden for now: set to true to show the "Fully funded trip" boarding pass again.
const SHOW_TRIP = false;

const featured = {
  title: "Fully funded trip to ID4Africa AGM",
  desc: "Finalist teams from the regional semifinals will receive an all-expenses-paid trip to Cape Town, South Africa, in June 2027, to compete in the Africa Digital ID Hackathon finals during the ID4Africa Annual General Meeting.",
};

// Ticket stub details, all taken from the description above.
const stub = [
  { label: "Destination", value: "Cape Town, South Africa" },
  { label: "When", value: "June 2027" },
  { label: "Event", value: "ID4Africa AGM" },
];

const benefits = [
  {
    title: "Valuable technical experience",
    desc: "Gain practical experience in verifiable credentials, digital identity wallets, digital identity systems and application development.",
  },
  {
    title: "Expert mentorship",
    desc: "Receive guidance from experts in digital identity, technology, and use-case development.",
  },
  {
    title: "Networking and collaboration",
    desc: "Connect with Africa's digital identity ecosystem, including government institutions, universities, technology companies and potential employers.",
  },
  {
    title: "Recognition and opportunities",
    desc: "Receive certificates of achievement, recognition for outstanding innovations and potential internship opportunities with partner institutions.",
  },
];

function PlaneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
      <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
    </svg>
  );
}

export default function Africa2027Benefits() {
  return (
    <>
      <style>{`
        /* ── Boarding-pass feature ── */
        .a27-pass {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1fr) 19rem;
          background: #14254a;
          border-radius: 6px;
          box-shadow: 0 24px 48px rgba(20, 37, 74, 0.35);
          margin-bottom: 3.5rem;
          overflow: hidden;
        }
        .a27-pass::before {
          content: "";
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 6px;
          background: repeating-linear-gradient(90deg, #6fa8ff 0 2.5rem, transparent 2.5rem 3rem);
        }
        .a27-pass-main { padding: 2.75rem 2.5rem 2.5rem; }
        .a27-pass-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          margin: 0 0 1rem;
          font-size: 0.8125rem;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #6fa8ff;
        }
        .a27-pass-tag svg { transform: rotate(45deg); }
        .a27-pass-title {
          margin: 0 0 1rem;
          font-size: clamp(1.625rem, 2.8vw, 2.375rem);
          font-weight: 700;
          line-height: 1.12;
          letter-spacing: -0.025em;
          color: #ffffff;
        }
        .a27-pass-desc {
          margin: 0;
          max-width: 40rem;
          font-size: 1.0625rem;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.82);
        }

        .a27-pass-stub {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 1.125rem;
          padding: 2.75rem 2rem 2rem;
          background: #6fa8ff;
          color: #14254a;
        }
        /* perforation + punched notches */
        .a27-pass-stub::before {
          content: "";
          position: absolute;
          top: 0; bottom: 0; left: -1px;
          border-left: 3px dotted #14254a;
        }
        .a27-pass-notch {
          position: absolute;
          left: -0.875rem;
          width: 1.75rem;
          height: 1.75rem;
          border-radius: 50%;
          background: #1b66d1;
          z-index: 1;
        }
        .a27-pass-notch.is-top { top: -0.875rem; }
        .a27-pass-notch.is-bottom { bottom: -0.875rem; }

        .a27-pass-row span {
          display: block;
          font-size: 0.6875rem;
          font-weight: 800;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          opacity: 0.65;
        }
        .a27-pass-row strong { display: block; margin-top: 0.15rem; font-size: 1.125rem; font-weight: 800; letter-spacing: -0.01em; }
        .a27-pass-code {
          margin-top: auto;
          height: 2.75rem;
          background: repeating-linear-gradient(90deg,
            #14254a 0 2px, transparent 2px 5px,
            #14254a 5px 6px, transparent 6px 9px,
            #14254a 9px 12px, transparent 12px 14px);
          opacity: 0.85;
        }

        /* ── Benefit tiles ── */
        .a27-ben-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }
        .a27-ben-tile {
          position: relative;
          display: grid;
          grid-template-columns: 5rem minmax(0, 1fr);
          gap: 1.25rem;
          padding: 2rem 2rem 2rem 1.75rem;
          border: 1px solid rgba(255, 255, 255, 0.22);
          border-radius: 3px;
          background: rgba(255, 255, 255, 0.05);
          transition: background 0.25s ease, color 0.25s ease, transform 0.25s ease, border-color 0.25s ease;
        }
        .a27-ben-num {
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 0.9;
          letter-spacing: -0.05em;
          color: transparent;
          -webkit-text-stroke: 1.5px #6fa8ff;
          transition: color 0.25s ease, -webkit-text-stroke-color 0.25s ease;
        }
        .a27-ben-tile h3 {
          margin: 0 0 0.6rem;
          font-size: 1.3125rem;
          font-weight: 700;
          line-height: 1.3;
          letter-spacing: -0.01em;
        }
        .a27-ben-tile p {
          margin: 0;
          font-size: 1rem;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.85);
          transition: color 0.25s ease;
        }
        .a27-ben-tile:hover {
          background: #6fa8ff;
          border-color: #6fa8ff;
          color: #14254a;
          transform: translateY(-4px);
        }
        .a27-ben-tile:hover .a27-ben-num { color: #14254a; -webkit-text-stroke-color: #14254a; }
        .a27-ben-tile:hover p { color: #2f3a45; }

        @media (max-width: 56rem) {
          .a27-pass { grid-template-columns: 1fr; }
          .a27-pass-main { padding: 2.5rem 1.75rem 2rem; }
          .a27-pass-stub {
            flex-direction: row;
            flex-wrap: wrap;
            gap: 1rem 2rem;
            padding: 1.75rem;
          }
          .a27-pass-stub::before { top: -1px; bottom: auto; left: 0; right: 0; border-left: 0; border-top: 3px dotted #14254a; }
          .a27-pass-notch { top: -0.875rem !important; bottom: auto !important; }
          .a27-pass-notch.is-top { left: -0.875rem; }
          .a27-pass-notch.is-bottom { left: auto; right: -0.875rem; }
          .a27-pass-code { flex-basis: 100%; height: 2rem; }
        }
        @media (max-width: 48rem) {
          .a27-ben-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 37.5rem) {
          .a27-pass-main { padding: 2.25rem 1.25rem 1.75rem; }
          .a27-pass-stub { padding: 1.5rem 1.25rem; flex-direction: column; gap: 0.875rem; }
          .a27-pass-code { flex-basis: auto; width: 100%; height: 2rem; margin-top: 0.25rem; }
          .a27-ben-tile { grid-template-columns: 3.25rem minmax(0, 1fr); gap: 0.875rem; padding: 1.5rem 1.25rem; }
          .a27-ben-num { font-size: 2.5rem; }
        }
      `}</style>

      <section className="a27-sec a27-sec--purple" id="benefits">
        <div className="a27-wrap">
          <div className="a27-sec-head">
            <h2 className="a27-h2">Benefits of participating</h2>
          </div>

          {SHOW_TRIP && (
            <article className="a27-pass">
              <div className="a27-pass-main">
                <p className="a27-pass-tag">
                  <PlaneIcon /> For finalist teams
                </p>
                <h3 className="a27-pass-title">{featured.title}</h3>
                <p className="a27-pass-desc">{featured.desc}</p>
              </div>
              <div className="a27-pass-stub">
                <span className="a27-pass-notch is-top" aria-hidden="true" />
                <span className="a27-pass-notch is-bottom" aria-hidden="true" />
                {stub.map((s) => (
                  <div className="a27-pass-row" key={s.label}>
                    <span>{s.label}</span>
                    <strong>{s.value}</strong>
                  </div>
                ))}
                <div className="a27-pass-code" aria-hidden="true" />
              </div>
            </article>
          )}

          <div className="a27-ben-grid">
            {benefits.map((b, i) => (
              <div className="a27-ben-tile" key={b.title}>
                <span className="a27-ben-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
