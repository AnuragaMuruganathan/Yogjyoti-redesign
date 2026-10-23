import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Philosophy from "@/components/Philosophy";
import Offerings from "@/components/Offerings";
import Portfolio from "@/components/Portfolio";
import CtaFooter from "@/components/CtaFooter";
import { VideoProvider } from "@/components/VideoModal";

export default function Home() {
  return (
    <VideoProvider>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Philosophy />
        <Offerings />
        <Portfolio />
      </main>
      <CtaFooter />
    </VideoProvider>
  );
}
