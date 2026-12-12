import Hero from "../../components/Hero/Hero.jsx";
import Journey from "../../components/Journey/Journey.jsx";
import LiveGarage from "../../components/LiveGarage/LiveGarage.jsx";
import Features from "../../components/Features/Features.jsx";
import Partner from "../../components/Partner/Partner.jsx";
import DownloadApp from "../../components/DownloadApp/DownloadApp.jsx";

export default function Home() {
  return (
    <main>
      <Hero />
      <Journey />
      <LiveGarage />
      <Features />
      <Partner />
      <DownloadApp />
    </main>
  );
}
