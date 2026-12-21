import Africa2027Theme from "@/components/AfricaHackathon2027Blue/Theme";
import Africa2027Navbar from "@/components/AfricaHackathon2027Blue/Navbar";
import Africa2027Hero from "@/components/AfricaHackathon2027Blue/Hero";
import Africa2027About from "@/components/AfricaHackathon2027Blue/About";
import Africa2027IdeathonJourney from "@/components/AfricaHackathon2027Blue/IdeathonJourney";
import Africa2027WhoCanParticipate from "@/components/AfricaHackathon2027Blue/WhoCanParticipate";
import Africa2027Benefits from "@/components/AfricaHackathon2027Blue/Benefits";
import Africa2027GetInvolved from "@/components/AfricaHackathon2027Blue/GetInvolved";
import Africa2027Registration from "@/components/AfricaHackathon2027Blue/Registration";
import Africa2027Footer from "@/components/AfricaHackathon2027Blue/Footer";

export const metadata = {
  title: "Africa Digital ID Hackathon 2027",
  description:
    "A continental-level hackathon for university students to design and prototype solutions using digital identity wallets and Verifiable Credentials, with a grand finale at the ID4Africa AGM 2027 in Cape Town. Organised by CMU Africa's Upanzi DPI Network and MicroSave Consulting.",
};

export default function AfricaHackathon2027BluePage() {
  return (
    <div className="a27-page">
      <Africa2027Theme />
      <Africa2027Navbar />
      <div style={{ paddingTop: "5rem" }}>
        <Africa2027Hero />
        <Africa2027About />
        <Africa2027IdeathonJourney />
        <Africa2027WhoCanParticipate />
        <Africa2027Benefits />
        <Africa2027GetInvolved />
        <Africa2027Registration />
        <Africa2027Footer />
      </div>
    </div>
  );
}
