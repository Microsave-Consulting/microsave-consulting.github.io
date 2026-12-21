import { BASE_PATH } from "@/lib/siteConfig";
import { APPLY_URL } from "@/components/AfricaHackathon2027Blue/links";

const A = `${BASE_PATH}/africa-hackathon-2027`;

// Banner rebuilt in the digitalidinnovations.com look: the main site's light
// blue/lavender wave background, navy + blue text, and the banner's artwork
// recoloured from purple to navy blue. Text is real HTML, so it reflows on
// every screen size (same approach as the PNG hackathon hero).
export default function Africa2027Hero() {
  return (
    <div id="top">
      <style>{`
        .a27-hero {
          position: relative;
          overflow: hidden;
          background: #eef3fc url("${BASE_PATH}/home/explore-library-bg.svg") center / cover no-repeat;
          color: #1f3a6d;
          padding: 4rem 0 3.5rem;
        }
        .a27-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
          gap: 3rem;
          align-items: center;
        }
        .a27-hero-title { display: block; width: min(100%, 30rem); height: auto; }
        .a27-hero-tag {
          margin: 1.75rem 0 0;
          max-width: 34rem;
          font-size: clamp(1.25rem, 2.1vw, 1.75rem);
          font-weight: 600;
          line-height: 1.3;
          color: #1f3a6d;
        }
        .a27-hero-chips { display: flex; flex-wrap: wrap; gap: 0.625rem; margin-top: 1.5rem; }
        .a27-hero-chips span {
          padding: 0.55rem 0.9rem;
          border-radius: 0.625rem;
          background: linear-gradient(135deg, #dbe8ff 0%, #ece2ff 100%);
          border: 1px solid rgba(27, 102, 209, 0.25);
          color: #1f3a6d;
          font-weight: 600;
          font-size: 0.9375rem;
          line-height: 1.3;
        }
        .a27-hero-date {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin: 1.75rem 0 0;
          font-size: 1.0625rem;
          font-weight: 600;
          color: #1f3a6d;
        }
        .a27-hero-date svg { flex: 0 0 auto; color: #1b66d1; }

        @keyframes a27-btn-glow {
          0%, 100% { box-shadow: 0 0 1rem 0 rgba(27, 102, 209, 0.35); }
          50%      { box-shadow: 0 0 1.75rem 0.25rem rgba(138, 108, 255, 0.45); }
        }
        .a27-hero-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-top: 1.25rem;
          padding: 0.8rem 2.5rem;
          background: #1f3a6d;
          border-radius: 9999px;
          font-weight: 600;
          font-size: 1rem;
          line-height: 1.5;
          color: #ffffff;
          text-decoration: none;
          white-space: nowrap;
          animation: a27-btn-glow 2.8s ease-in-out infinite;
          transition: background 0.25s, transform 0.25s, box-shadow 0.25s;
        }
        .a27-hero-btn:hover {
          background: #1b66d1;
          transform: translateY(-3px);
          box-shadow: 0 10px 2rem rgba(27, 102, 209, 0.4);
          animation: none;
        }
        .a27-hero-btn:active { transform: translateY(-1px); }

        .a27-hero-orgs-label {
          margin: 2.5rem 0 0;
          font-size: 0.8125rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #64748b;
        }
        /* The organisers' original logos, in their own colours. */
        .a27-hero-orgs {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          width: min(100%, 26rem);
          margin-top: 0.9rem;
        }
        .a27-hero-orgs img { display: block; height: auto; }
        .a27-hero-orgs .is-cmu { width: 18%; }
        .a27-hero-orgs .is-upanzi { width: 39%; }
        .a27-hero-orgs .is-msc { width: 26%; }

        /* The banner's own illustration in its original colours, on a
           transparent background (no card, border or glow). */
        .a27-hero-art {
          position: relative;
          justify-self: center;
          width: 100%;
        }
        .a27-hero-art img { position: relative; display: block; width: 100%; height: auto; }

        @media (max-width: 56rem) {
          .a27-hero { padding: 2.75rem 0 2.5rem; }
          .a27-hero-grid { grid-template-columns: 1fr; gap: 2.25rem; }
          .a27-hero-art { max-width: 32rem; }
          .a27-hero-title { width: min(85%, 24rem); }
        }
        @media (max-width: 37.5rem) {
          .a27-hero-chips span { font-size: 0.875rem; }
          .a27-hero-date { font-size: 1rem; }
          .a27-hero-btn { display: flex; width: 100%; }
          .a27-hero-orgs-label { margin-top: 2rem; }
        }
      `}</style>

      <section className="a27-hero" aria-label="Africa Digital ID Hackathon 2027">
        <div className="a27-wrap a27-hero-grid">
          <div>
            <h1 style={{ margin: 0 }}>
              <img className="a27-hero-title" src={`${A}/logo_title_2027_blue.png`} alt="Africa Digital ID Hackathon 2027" width={1215} height={506} fetchPriority="high" />
            </h1>
            <p className="a27-hero-tag">Building the Next Generation of Trusted Digital Identity Use Cases in Africa</p>
            <div className="a27-hero-chips">
              <span>Finals at ID4Africa AGM, Cape Town, South Africa</span>
              <span>Digital Identity Wallets &amp; Verifiable Credentials</span>
            </div>
            <p className="a27-hero-date">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M3 10h18M8 3v4M16 3v4" />
                <path d="M9 15.5l2 2 4-4" />
              </svg>
              Registration closes February 1, 2027
            </p>
            <a className="a27-hero-btn" href={APPLY_URL} target="_blank" rel="noopener noreferrer">Apply for Hackathon</a>
            <p className="a27-hero-orgs-label">Organized by</p>
            <div className="a27-hero-orgs">
              <img className="is-cmu" src={`${A}/org_cmu.png`} alt="Carnegie Mellon University Africa" width={200} height={169} />
              <img className="is-upanzi" src={`${A}/org_upanzi.png`} alt="Upanzi Digital Public Infrastructure Network" width={2234} height={612} />
              <img className="is-msc" src={`${A}/org_msc.png`} alt="MSC (MicroSave Consulting)" width={2172} height={1228} />
            </div>
          </div>
          <div className="a27-hero-art">
            <img src={`${A}/banner_art_2027.png`} alt="A digital ID wallet on a phone holding verified credentials, protected by a security shield" width={1151} height={940} fetchPriority="high" />
          </div>
        </div>
      </section>
    </div>
  );
}
