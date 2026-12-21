import { BASE_PATH } from "@/lib/siteConfig";

const bp = `${BASE_PATH}/africa-hackathon-2027`;

const participants = [
  { label: null, text: "University students enrolled across Africa" },
  { label: "Team size:", text: "2–5 members" },
  { label: "Academic level:", text: "Undergraduate, graduate or doctoral students" },
  { label: "Gender inclusion:", text: "At least one female participant per team" },
  { label: "Refugee inclusion:", text: "Open to refugees and asylum-seekers enrolled at accredited universities in Africa" },
];

const logos = [
  { src: "1_ID4Africa logo.svg", alt: "ID4Africa", cls: "" },
  { src: "MOSIP logo.png", alt: "MOSIP", cls: "is-mosip" },
  { src: "IDS logo.png", alt: "IDS", cls: "is-ids" },
];

export default function Africa2027WhoCanParticipate() {
  return (
    <>
      <style>{`
        .a27-elig-desc {
          margin: 1.75rem 0 0;
          font-size: 1.125rem;
          line-height: 1.7;
          color: #2f3a45;
        }
        .a27-elig-list li { font-size: 1.0625rem; margin-bottom: 0.9rem; }

        /* logo boxes keep a fixed one-fifth width, aligned left */
        .a27-logo-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-start;
          gap: 1rem;
        }
        .a27-logo-box {
          flex: 0 0 calc((100% - 4rem) / 5);
          min-width: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 8rem;
          padding: 1rem 1.5rem;
          background: #ffffff;
          border-radius: 3px;
        }
        .a27-logo-box img { display: block; max-width: 100%; max-height: 100%; height: 6rem; width: auto; object-fit: contain; }
        .a27-logo-box img.is-mosip { height: 5.5rem; }
        .a27-logo-box img.is-ids { height: 3.25rem; }


        @media (max-width: 64rem) {
          .a27-logo-box { flex-basis: calc((100% - 2rem) / 3); }
        }
        @media (max-width: 56rem) {
          .a27-elig-desc { margin-top: 1.25rem; }
        }
        @media (max-width: 37.5rem) {
          .a27-logo-box { flex-basis: calc((100% - 1rem) / 2); padding: 0.75rem 1rem; }
          .a27-logo-box { height: 6.5rem; }
        }
      `}</style>

      <section className="a27-sec" id="eligibility">
        <div className="a27-wrap a27-split">
          <div>
            <h2 className="a27-h2">Who can participate?</h2>
            <p className="a27-elig-desc">
              The hackathon will bring together university students and
              emerging innovators from across Africa.
            </p>
          </div>
          <ul className="a27-list a27-elig-list">
            {participants.map((item) => (
              <li key={item.text}>
                {item.label && <strong>{item.label} </strong>}
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="a27-sec a27-sec--tint" id="partners">
        <div className="a27-wrap">
          <div className="a27-sec-head">
            <h2 className="a27-h2">Partners and supporters</h2>
          </div>
          <div className="a27-logo-grid">
            {logos.map((l) => (
              <div className="a27-logo-box" key={l.src}>
                <img src={`${bp}/img/${l.src}`} alt={l.alt} className={l.cls} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
