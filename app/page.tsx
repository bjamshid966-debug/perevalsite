import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AltitudeGauge from "@/components/AltitudeGauge";
import Facts from "@/components/Facts";
import Routes from "@/components/Routes";
import Calculator from "@/components/Calculator";
import Seasons from "@/components/Seasons";
import Guides from "@/components/Guides";
import Gear from "@/components/Gear";
import Faq from "@/components/Faq";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <AltitudeGauge />
      <main>
        <Hero />
        <Facts />
        <Routes />
        <Calculator />
        <Seasons />
        <Guides />
        <Gear />
        <Faq />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
