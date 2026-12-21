import { BASE_PATH } from "@/lib/siteConfig";
import Term from "@/components/AfricaHackathon2027Blue/Term";

const WALLET_TIP =
  "A digital identity wallet is an application that enables individuals to receive, manage, store, and present digital identity information and credentials.";
const VC_TIP =
  "A verifiable credential is a cryptographically signed claim about a person, issued by a trusted entity such as a national ID authority, university, or others.";

export default function Africa2027About() {
  return (
    <>
      <style>{`
        .a27-about-lead {
          margin: 1.75rem 0 0;
          font-size: 1.1875rem;
          line-height: 1.6;
          font-weight: 500;
          color: #14254a;
        }
        /* dotted map of Africa in the page blues and violet */
        .a27-about-map {
          display: block;
          width: min(100%, 26rem);
          height: auto;
          margin-top: 3rem;
        }
        @media (max-width: 56rem) {
          .a27-about-lead { margin-top: 1.25rem; }
          .a27-about-map { display: none; }
        }
      `}</style>

      <section className="a27-sec" id="about">
        <div className="a27-wrap a27-split">
          <div>
            <h2 className="a27-h2">About</h2>
            <p className="a27-about-lead">
              After two successful editions, we are back with a
              continental-level hackathon to support Africa&apos;s DPI journey.
            </p>
            <img
              className="a27-about-map"
              src={`${BASE_PATH}/africa-hackathon-2027/africa_dots.svg`}
              alt="Map of Africa"
              width={580}
              height={616}
              loading="lazy"
            />
          </div>

          <div className="a27-body">
            <p>
              Organised jointly by{" "}
              <strong>Carnegie Mellon University Africa&apos;s Upanzi DPI Network</strong>{" "}
              and <strong>MSC (MicroSave Consulting)</strong>, the Africa Digital
              ID Hackathon 2027 will encourage developing innovative, locally
              contextualised use cases of{" "}
              <Term tip={WALLET_TIP}>digital identity wallets</Term> and{" "}
              <Term tip={VC_TIP}>Verifiable Credentials (VCs)</Term>.
            </p>
            <p>
              The hackathon invites university students to design and prototype
              solutions of national digital ID, preferably using digital identity wallets and Verifiable
              Credentials, with expert mentorship, regional semi-finals, and a
              grand finale at the{" "}
              <strong>ID4Africa Annual General Meeting 2027, in Cape Town, South Africa</strong>.
            </p>
            <p>
              As African countries continue to strengthen their digital public
              infrastructure, digital identity wallets and Verifiable
              Credentials offer new opportunities to make national digital
              identity more portable, interoperable, and user-centric. They let
              individuals hold and share verified information about themselves
              across institutions and services, reducing repeated verification
              and improving access to essential services.
            </p>
            <p>
              As a participant, you will get to explore how these technologies
              can address real-world challenges across various sectors such as
              healthcare, education, agriculture, financial inclusion, social
              protection, and public services.
            </p>
            <p>
              Through expert mentorship and hands-on learning, the hackathon
              will encourage participants to develop practical solutions that
              respond to the evolving needs of African communities.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
