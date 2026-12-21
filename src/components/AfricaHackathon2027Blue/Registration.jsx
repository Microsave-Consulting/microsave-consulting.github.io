import { APPLY_URL } from "@/components/AfricaHackathon2027Blue/links";

export default function Africa2027Registration() {
  return (
    <>
      <style>{`
        .a27-reg-desc {
          margin: 0 0 2rem;
          font-size: 1.1875rem;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.9);
        }
        .a27-reg-desc strong { color: #6fa8ff; }
        .a27-sec--ink.a27-reg {
          background:
            radial-gradient(ellipse at 80% 40%, rgba(27, 102, 209, 0.55) 0%, rgba(138, 108, 255, 0.18) 40%, rgba(20, 37, 74, 0) 75%),
            #14254a;
        }
      `}</style>

      <section className="a27-sec a27-sec--ink a27-reg" id="register">
        <div className="a27-wrap a27-split">
          <div>
            <h2 className="a27-h2">Ready to build the future of digital identity in Africa?</h2>
          </div>
          <div>
            <p className="a27-reg-desc">
              Form your team of 2 to 5, pick a challenge that matters to your
              community, and submit your idea by <strong>1 February 2027</strong>.
            </p>
            <a className="a27-btn" href={APPLY_URL} target="_blank" rel="noopener noreferrer">
              Apply for Hackathon <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
