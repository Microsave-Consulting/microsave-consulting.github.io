// Shared look for the blue variant of the Africa Digital ID Hackathon 2027 page:
// colours and font of digitalidinnovations.com (navy, blue, light-blue accent),
// square cards with a blue top bar and large tight headings.
export default function Africa2027Theme() {
  return (
    <style>{`
      html { scroll-behavior: smooth; scroll-padding-top: 5rem; }

      .a27-page {
        --a27-ink: #14254a;
        --a27-purple: #1b66d1;
        --a27-yellow: #6fa8ff;
        --a27-tint: #f2f6fc;
        --a27-text: #2f3a45;
        font-family: "Albert Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
        color: var(--a27-ink);
        -webkit-font-smoothing: antialiased;
      }
      .a27-page *, .a27-page *::before, .a27-page *::after { box-sizing: border-box; }

      .a27-wrap { max-width: 73.75rem; margin: 0 auto; padding: 0 1.5rem; }

      .a27-sec { padding: 6rem 0; background: #ffffff; }
      .a27-sec--tint { background: var(--a27-tint); }
      .a27-sec--purple { background: linear-gradient(135deg, #1f3a6d 0%, #1b66d1 100%); color: #ffffff; }
      .a27-sec--ink { background: var(--a27-ink); color: #ffffff; }

      .a27-h2 {
        margin: 0;
        font-size: clamp(2.125rem, 4.2vw, 3.5rem);
        font-weight: 700;
        line-height: 1.06;
        letter-spacing: -0.035em;
        color: var(--a27-purple);
      }
      .a27-sec--purple .a27-h2, .a27-sec--ink .a27-h2 { color: #ffffff; }
      .a27-sec-head { margin-bottom: 3rem; max-width: 52rem; }
      .a27-sec-sub {
        margin: 1.25rem 0 0;
        font-size: 1.125rem;
        line-height: 1.7;
        color: var(--a27-text);
      }
      .a27-sec--purple .a27-sec-sub,
      .a27-sec--ink .a27-sec-sub { color: rgba(255, 255, 255, 0.88); }

      .a27-split {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
        gap: 4rem;
        align-items: start;
      }

      .a27-body p {
        margin: 0 0 1.125rem;
        font-size: 1.0625rem;
        line-height: 1.75;
        color: var(--a27-text);
      }
      .a27-body p:last-child { margin-bottom: 0; }
      .a27-body strong { color: var(--a27-ink); }

      .a27-card {
        background: #ffffff;
        border: 1px solid rgba(27, 102, 209, 0.45);
        border-top: 4px solid var(--a27-purple);
        border-radius: 3px;
        padding: 1.75rem;
        color: var(--a27-ink);
      }
      .a27-card-kicker {
        margin: 0;
        font-size: 0.8125rem;
        font-weight: 800;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: var(--a27-purple);
      }
      .a27-card-title {
        margin: 0.75rem 0 0.5rem;
        font-size: 1.375rem;
        font-weight: 700;
        line-height: 1.3;
        letter-spacing: -0.01em;
      }
      .a27-card-text {
        margin: 0;
        font-size: 1rem;
        line-height: 1.65;
        color: var(--a27-text);
      }

      .a27-list { margin: 0; padding-left: 1.25rem; }
      .a27-list li {
        margin-bottom: 0.6rem;
        font-size: 1rem;
        line-height: 1.6;
        color: var(--a27-text);
      }
      .a27-list li:last-child { margin-bottom: 0; }
      .a27-list li::marker { color: var(--a27-purple); }
      .a27-list strong { color: var(--a27-ink); }

      .a27-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.9rem 1.75rem;
        background: #1f3a6d;
        color: #ffffff;
        border: 2px solid #1f3a6d;
        border-radius: 9999px;
        font-size: 1rem;
        font-weight: 700;
        text-decoration: none;
        white-space: nowrap;
        transition: transform 0.15s ease, box-shadow 0.15s ease;
      }
      .a27-btn:hover { transform: translateY(-2px); background: #1b66d1; border-color: #1b66d1; box-shadow: 0 10px 24px rgba(27, 102, 209, 0.3); }
      /* on dark backgrounds: white pill with navy text, light-blue glow on hover */
      .a27-sec--ink .a27-btn { background: #ffffff; border-color: #ffffff; color: #1f3a6d; }
      .a27-sec--ink .a27-btn:hover {
        background: #ffffff;
        border-color: #ffffff;
        color: #1b66d1;
        box-shadow: 0 10px 28px rgba(111, 168, 255, 0.45);
      }

      @media (max-width: 56rem) {
        .a27-sec { padding: 4.5rem 0; }
        .a27-split { grid-template-columns: 1fr; gap: 1.75rem; }
        .a27-sec-head { margin-bottom: 2.25rem; }
      }
      @media (max-width: 37.5rem) {
        .a27-wrap { padding: 0 1.25rem; }
        .a27-sec { padding: 3.5rem 0; }
        .a27-card { padding: 1.375rem 1.25rem; }
        .a27-btn { width: 100%; justify-content: center; }
      }
    `}</style>
  );
}
