const stages = [
  {
    num: "01",
    title: "Upskilling and ideation",
    date: "December 2026 – January 2027",
    items: [
      "Free online course on foundations of Digital ID, Verifiable Credentials, and digital identity wallets.",
      "Introduction to credential issuance, storage, presentation and verification.",
      "Open calls for ideas addressing local challenges in Africa.",
    ],
  },
  {
    num: "02",
    title: "Idea evaluation and prototyping",
    date: "February – March 2027",
    items: [
      "Evaluation and shortlisting of promising ideas.",
      "Access to technical resources and learning materials.",
      "Technical and use-case mentorship by industry experts for shortlisted teams.",
      "Prototype development and testing.",
      "Refinement of solutions based on feedback.",
    ],
  },
  {
    num: "03",
    title: "Regional semi-finals",
    date: "April 2027",
    items: [
      "Regional competitions hosted at partner institutions across Africa.",
      "Demonstration of working prototypes and presentation of use cases.",
      "Selection of the best teams to advance to the continental finals.",
    ],
  },
  {
    num: "04",
    title: "Continental finals",
    date: "June 2027 – ID4Africa AGM",
    finale: true,
    items: [
      "Final teams present their solutions to an expert jury at ID4Africa AGM, 2027.",
      "Live demonstrations of developed applications.",
      "Recognition of outstanding innovations.",
      "Networking with national ID authorities, technology providers, investors and development partners.",
    ],
  },
];

export default function Africa2027IdeathonJourney() {
  return (
    <>
      <style>{`
        .a27-stages-title {
          margin: 1.5rem 0 0;
          font-size: clamp(1.375rem, 2.2vw, 1.875rem);
          font-weight: 700;
          line-height: 1.25;
          letter-spacing: -0.015em;
          color: #1b66d1;
        }
        .a27-stages-title + .a27-sec-sub { margin-top: 0.75rem; }
        .a27-tl { position: relative; }
        .a27-tl::before {
          content: "";
          position: absolute;
          top: 0; bottom: 0;
          left: 50%;
          width: 2px;
          transform: translateX(-50%);
          background: linear-gradient(180deg, rgba(27, 102, 209, 0.15) 0%, #1b66d1 12%, #1b66d1 80%, #6fa8ff 100%);
        }

        .a27-tl-row {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1fr) 5.5rem minmax(0, 1fr);
          align-items: center;
        }
        .a27-tl-row + .a27-tl-row { margin-top: -4.5rem; }

        .a27-tl-node {
          grid-column: 2;
          grid-row: 1;
          justify-self: center;
          position: relative;
          z-index: 1;
          width: 3.5rem;
          height: 3.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #1b66d1;
          color: #ffffff;
          font-size: 1.125rem;
          font-weight: 800;
          letter-spacing: 0.04em;
          border-radius: 3px;
          box-shadow: 0 0 0 6px #f2f6fc;
          transform: rotate(45deg);
        }
        .a27-tl-node span { transform: rotate(-45deg); }
        .a27-tl-row.is-finale .a27-tl-node { background: #6fa8ff; color: #14254a; }

        .a27-tl-date {
          grid-row: 1;
          margin: 0;
          font-size: 0.8125rem;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #1b66d1;
        }
        .a27-tl-date small {
          display: block;
          margin-bottom: 0.35rem;
          font-size: 0.75rem;
          color: #64748b;
          letter-spacing: 0.2em;
        }
        .a27-tl-row.is-finale .a27-tl-date { color: #14254a; }

        .a27-tl-card {
          grid-row: 1;
          position: relative;
          overflow: hidden;
          background: #ffffff;
          border: 1px solid rgba(27, 102, 209, 0.45);
          border-top: 4px solid #1b66d1;
          border-radius: 3px;
          padding: 1.75rem 1.75rem 1.75rem;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .a27-tl-card:hover { transform: translateY(-3px); box-shadow: 6px 6px 0 rgba(27, 102, 209, 0.18); }
        .a27-tl-card > * { position: relative; z-index: 1; }

        .a27-tl-kicker {
          margin: 0;
          font-size: 0.8125rem;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #1b66d1;
        }
        .a27-tl-title {
          margin: 0.6rem 0 1rem;
          font-size: 1.375rem;
          font-weight: 700;
          line-height: 1.3;
          letter-spacing: -0.01em;
        }
        .a27-tl-mdate { display: none; }

        /* odd rows: card left, date right */
        .a27-tl-row:nth-child(odd) .a27-tl-card { grid-column: 1; }
        .a27-tl-row:nth-child(odd) .a27-tl-date { grid-column: 3; text-align: left; padding-left: 0.5rem; }
        /* even rows: date left, card right */
        .a27-tl-row:nth-child(even) .a27-tl-card { grid-column: 3; }
        .a27-tl-row:nth-child(even) .a27-tl-date { grid-column: 1; text-align: right; padding-right: 0.5rem; }

        .a27-tl-row.is-finale .a27-tl-card {
          background: #14254a;
          border-color: #14254a;
          border-top-color: #6fa8ff;
          color: #ffffff;
        }
        .a27-tl-row.is-finale .a27-tl-kicker { color: #6fa8ff; }
        .a27-tl-row.is-finale .a27-list li { color: rgba(255, 255, 255, 0.88); }
        .a27-tl-row.is-finale .a27-list li::marker { color: #6fa8ff; }
        .a27-tl-row.is-finale .a27-tl-card:hover { box-shadow: 6px 6px 0 #6fa8ff; }

        @media (max-width: 56rem) {
          .a27-tl::before { left: 1.25rem; transform: none; }
          .a27-tl-row { grid-template-columns: 2.5rem minmax(0, 1fr); column-gap: 1.25rem; align-items: start; }
          .a27-tl-row + .a27-tl-row { margin-top: 1.5rem; }
          .a27-tl-node { grid-column: 1 !important; width: 2.5rem; height: 2.5rem; font-size: 0.875rem; margin-top: 1.5rem; box-shadow: 0 0 0 5px #f2f6fc; }
          .a27-tl-date { display: none; }
          .a27-tl-row .a27-tl-card { grid-column: 2 !important; padding: 1.375rem 1.25rem; }
          .a27-tl-mdate {
            display: block;
            margin: 0 0 1rem;
            font-size: 0.9375rem;
            font-weight: 700;
            color: #1b66d1;
          }
          .a27-tl-row.is-finale .a27-tl-mdate { color: #6fa8ff; }
          .a27-tl-title { margin-bottom: 0.4rem; }
        }
      `}</style>

      <section className="a27-sec a27-sec--tint" id="stages">
        <div className="a27-wrap">
          <div className="a27-sec-head">
            <h2 className="a27-h2">Explore the Hackathon</h2>
            <h3 className="a27-stages-title">Stages of the Africa Digital ID Hackathon</h3>
            <p className="a27-sec-sub">
              The 2027 edition will follow a four-phase journey, combining
              technical upskilling, idea development, prototyping, regional
              semifinals, and continental finals.
            </p>
          </div>

          <div className="a27-tl">
            {stages.map((s) => (
              <div className={`a27-tl-row${s.finale ? " is-finale" : ""}`} key={s.num}>
                <div className="a27-tl-node" aria-hidden="true">
                  <span>{s.num}</span>
                </div>
                <p className="a27-tl-date" aria-hidden="true">
                  <small>Phase {s.num}</small>
                  {s.date}
                </p>
                <article className="a27-tl-card">
                  <p className="a27-tl-kicker">Phase {s.num}</p>
                  <h3 className="a27-tl-title">{s.title}</h3>
                  <p className="a27-tl-mdate">{s.date}</p>
                  <ul className="a27-list">
                    {s.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
