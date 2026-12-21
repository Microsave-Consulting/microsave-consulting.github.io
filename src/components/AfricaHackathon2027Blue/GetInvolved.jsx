import { PARTNER_URL } from "@/components/AfricaHackathon2027Blue/links";

const partners = [
  {
    label: "National digital ID authorities",
    text: "Forge country partnerships to identify priority challenges, share relevant use cases, provide mentorship, and engage teams on digital ID projects.",
  },
  {
    label: "Universities and research institutions",
    text: "Mobilize student participation, host learning sessions and regional semi-finals, and provide academic mentorship.",
  },
  {
    label: "Technology companies",
    text: "Provide technical expertise, tools, sandbox infrastructure and mentorship.",
  },
  {
    label: "Development partners",
    text: "Support thematic challenges, capacity-building activities and the development of locally relevant solutions.",
  },
  {
    label: "Innovation hubs and accelerators",
    text: "Support promising teams with incubation, prototyping and pathways to implementation.",
  },
  {
    label: "Call for mentors",
    text: "Experienced professionals from the digital ID and DPI sectors can mentor semi-finalist teams in refining their ideas and developing prototypes.",
  },
];

// From: "Partners can contribute by providing mentorship, delivering expert
// sessions, sponsoring thematic challenges, offering sandbox infrastructure and
// technical resources, and supporting regional events."
const contributions = [
  "Providing mentorship",
  "Delivering expert sessions",
  "Sponsoring thematic challenges",
  "Offering sandbox infrastructure and technical resources",
  "Supporting regional events",
];

export default function Africa2027GetInvolved() {
  return (
    <>
      <style>{`
        .a27-gi-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
          gap: 4rem;
          align-items: start;
        }

        .a27-gi-panel {
          grid-column: 1 / -1;
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          align-items: center;
          gap: 1.5rem 3rem;
          margin-top: 1rem;
          padding: 2rem 2.5rem;
          background: #14254a;
          color: #ffffff;
          border-radius: 3px;
          border-left: 6px solid #6fa8ff;
        }
        .a27-gi-panel-label {
          margin: 0 0 1.125rem;
          font-size: 0.8125rem;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #6fa8ff;
        }
        .a27-gi-checks {
          display: flex;
          flex-wrap: wrap;
          gap: 0.875rem 2.25rem;
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .a27-gi-checks li {
          display: flex;
          align-items: center;
          gap: 0.625rem;
          font-size: 1rem;
          line-height: 1.4;
          white-space: nowrap;
        }
        .a27-gi-tick {
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 1.375rem;
          height: 1.375rem;
          border-radius: 3px;
          background: #6fa8ff;
          color: #14254a;
        }
        .a27-gi-panel .a27-btn { background: #ffffff; border-color: #ffffff; color: #1f3a6d; }
        .a27-gi-panel .a27-btn:hover { background: #ffffff; border-color: #ffffff; color: #1b66d1; box-shadow: 0 10px 28px rgba(111, 168, 255, 0.45); }

        .a27-gi-list { margin: 0; padding: 0; list-style: none; counter-reset: gi; }
        .a27-gi-item {
          position: relative;
          display: grid;
          grid-template-columns: 4.5rem minmax(0, 1fr);
          gap: 1.25rem;
          padding: 1.75rem 1.5rem 1.75rem 1.25rem;
          border-top: 1px solid rgba(27, 102, 209, 0.3);
          transition: background 0.2s ease;
        }
        .a27-gi-item:last-child { border-bottom: 1px solid rgba(27, 102, 209, 0.3); }
        .a27-gi-item::before {
          content: "";
          position: absolute;
          left: 0; top: -1px; bottom: -1px;
          width: 4px;
          background: #6fa8ff;
          transform: scaleY(0);
          transform-origin: top;
          transition: transform 0.25s ease;
        }
        .a27-gi-item:hover { background: #f2f6fc; }
        .a27-gi-item:hover::before { transform: scaleY(1); }
        .a27-gi-num {
          font-size: 2.75rem;
          font-weight: 800;
          line-height: 1;
          letter-spacing: -0.04em;
          /* Outline only. Some digits (like 6) are built from overlapping
             shapes, so a plain outline shows a stray line inside them. Filling
             with the background colour and painting the (doubled) outline
             underneath hides that line and keeps a clean 1.5px outer edge. */
          color: #ffffff;
          -webkit-text-stroke: 3px #1b66d1;
          paint-order: stroke fill;
          transition: color 0.2s ease;
        }
        .a27-gi-item:hover .a27-gi-num { color: #1b66d1; }
        .a27-gi-item h3 {
          margin: 0 0 0.5rem;
          font-size: 1.3125rem;
          font-weight: 700;
          line-height: 1.3;
          letter-spacing: -0.01em;
        }
        .a27-gi-item p { margin: 0; font-size: 1rem; line-height: 1.65; color: #2f3a45; }

        @media (max-width: 56rem) {
          .a27-gi-layout { grid-template-columns: 1fr; gap: 2.5rem; }
        }
        @media (max-width: 64rem) {
          .a27-gi-panel { grid-template-columns: 1fr; }
          .a27-gi-panel .a27-btn { justify-self: start; }
        }
        @media (max-width: 37.5rem) {
          .a27-gi-item { grid-template-columns: 3rem minmax(0, 1fr); gap: 0.875rem; padding: 1.375rem 0.5rem 1.375rem 0.75rem; }
          .a27-gi-num { font-size: 2rem; }
          .a27-gi-panel { padding: 1.5rem 1.25rem 1.75rem; }
          .a27-gi-checks { flex-direction: column; }
          .a27-gi-checks li { white-space: normal; }
          .a27-gi-panel .a27-btn { justify-self: stretch; }
        }
      `}</style>

      <section className="a27-sec" id="get-involved">
        <div className="a27-wrap a27-gi-layout">
          <div className="a27-gi-aside">
            <h2 className="a27-h2">Get involved: Partners and supporters</h2>
            <p className="a27-sec-sub">We welcome collaboration with:</p>
          </div>

          <ol className="a27-gi-list">
            {partners.map((p, i) => (
              <li className="a27-gi-item" key={p.label}>
                <span className="a27-gi-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{p.label}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="a27-gi-panel">
            <div>
              <p className="a27-gi-panel-label">Partners can contribute by</p>
              <ul className="a27-gi-checks">
                {contributions.map((c) => (
                  <li key={c}>
                    <span className="a27-gi-tick" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="5 12.5 10 17 19 7.5" />
                      </svg>
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <a className="a27-btn" href={PARTNER_URL}>
              Become a partner/mentor <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
