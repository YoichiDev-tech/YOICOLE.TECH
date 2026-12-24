import SiteHeader from "../components/layout/SiteHeader";
import SiteFooter from "../components/layout/SiteFooter";

import HeroSection from "../components/sections/HeroSection";
import ServicesSection from "../components/sections/ServicesSection";
import WorkSection from "../components/sections/WorkSection";
import ProcessSection from "../components/sections/ProcessSection";
import AboutSection from "../components/sections/AboutSection";
import ContactSection from "../components/sections/ContactSection";
import FoundingPartnersSection from "../components/sections/FoundingPartnersSection";

function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        <HeroSection />
        <ServicesSection />
        <WorkSection />
        <ProcessSection />
        <FoundingPartnersSection />
        <AboutSection />
        <ContactSection />
      </main>

      <SiteFooter />
    </>
  );
}

export default Home;