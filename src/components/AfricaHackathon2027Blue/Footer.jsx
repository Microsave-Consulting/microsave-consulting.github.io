const hashtags = [
  { tag: "#AfricaDigitalIDHackathon", q: "africadigitalidhackathon" },
  { tag: "#DigitalID", q: "digitalid" },
  { tag: "#ID4Africa", q: "id4africa" },
  { tag: "#DigitalIdentity", q: "digitalidentity" },
];

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const social = [
  { label: "MSC on X", href: "https://x.com/MicroSave", Icon: XIcon },
  { label: "MSC on LinkedIn", href: "https://www.linkedin.com/company/microsave/", Icon: LinkedInIcon },
  { label: "Upanzi Network on LinkedIn", href: "https://www.linkedin.com/company/upanzinetwork/", Icon: LinkedInIcon },
];

export default function Africa2027Footer() {
  return (
    <>
      <style>{`
        /* Same palette as the main website footer: white background, slate text
           (#334155), navy (#1F3A6D) accents, light grey borders and an
           off-white (#FBFBFB) bottom bar. */
        .a27-footer {
          background: #ffffff;
          color: #334155;
          border-top: 1px solid #f1f1f1;
          box-shadow: 0 -1px 0 0 #f1f1f1;
          padding: 4.5rem 0 0;
        }
        .a27-footer-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 2.5rem;
        }
        .a27-footer h3 {
          margin: 0 0 1.25rem;
          font-size: 1.75rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #1f3a6d;
        }
        .a27-footer-sub { margin: 0 0 0.75rem; font-size: 1rem; color: #64748b; }
        .a27-footer-links { display: flex; flex-direction: column; gap: 0.5rem; }
        .a27-footer a {
          color: #334155;
          text-decoration: underline;
          text-decoration-color: rgba(51, 65, 85, 0.35);
          text-underline-offset: 3px;
          font-size: 1.0625rem;
          overflow-wrap: anywhere;
          transition: color 150ms ease, text-decoration-color 150ms ease;
        }
        .a27-footer a:hover { color: #1f3a6d; text-decoration-color: #1f3a6d; }
        .a27-footer-social { gap: 0.75rem; }
        .a27-footer a.a27-footer-social-link {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          align-self: flex-start;
          text-decoration: none;
        }
        .a27-footer-social-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 2rem;
          height: 2rem;
          border-radius: 0.5rem;
          background: #1f3a6d;
          color: #ffffff;
          transition: background 0.15s;
        }
        .a27-footer a.a27-footer-social-link:hover .a27-footer-social-icon { background: #1b66d1; }
        .a27-footer-tags { display: flex; flex-wrap: wrap; gap: 0.5rem 1rem; }
        .a27-footer-tags a { color: #1b66d1; text-decoration: none; }
        .a27-footer-tags a:hover { color: #1f3a6d; text-decoration: underline; }
        .a27-footer-bottom {
          margin-top: 3.5rem;
          background: #fbfbfb;
          border-top: 1px solid #f1f1f1;
          padding: 1.25rem 0;
        }
        .a27-footer-bottom .a27-wrap {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.75rem 2rem;
          font-size: 0.9375rem;
          color: #334155;
        }
        .a27-footer-bottom a { font-size: 0.9375rem; }

        @media (max-width: 56rem) {
          .a27-footer-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 37.5rem) {
          .a27-footer { padding: 3.5rem 0 0; }
          .a27-footer-grid { grid-template-columns: 1fr; gap: 2.25rem; }
          .a27-footer h3 { font-size: 1.5rem; }
        }
      `}</style>

      <footer className="a27-footer" id="contact">
        <div className="a27-wrap">
          <div className="a27-footer-grid">
            <div>
              <h3>Questions?</h3>
              <p className="a27-footer-sub">Contact our support team</p>
              <div className="a27-footer-links">
                <a href="mailto:digitalidinnovation@microsave.net">digitalidinnovation@microsave.net</a>
                <a href="mailto:upanzi@andrew.cmu.edu">upanzi@andrew.cmu.edu</a>
              </div>
            </div>
            <div>
              <h3>Stay connected</h3>
              <div className="a27-footer-links a27-footer-social">
                {social.map(({ label, href, Icon }) => (
                  <a key={label} className="a27-footer-social-link" href={href} target="_blank" rel="noopener noreferrer">
                    <span className="a27-footer-social-icon"><Icon /></span>
                    {label}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h3>Join the conversation</h3>
              <div className="a27-footer-tags">
                {hashtags.map((h) => (
                  <a
                    key={h.tag}
                    href={`https://www.linkedin.com/search/results/all/?keywords=%23${h.q}&origin=HASH_TAG_FROM_FEED`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {h.tag}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="a27-footer-bottom">
          <div className="a27-wrap">
            <span>© {new Date().getFullYear()} MicroSave Consulting All rights reserved.</span>
            <a href="https://www.digitalidinnovations.com" target="_blank" rel="noopener noreferrer">
              Explore Digital ID Innovation Platform ↗
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
