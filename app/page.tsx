import AboutSection from "@/components/AboutSection";
import ContactBanner from "@/components/ContactBanner";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import LuxuryBanner from "@/components/LuxuryBanner";
import ReviewsSection from "@/components/ReviewSection";
import WorkSection from "@/components/WorkSection";
// import LongMarquee from "@/components/LongMarquee";
import LogoMarquee from "@/components/LongMarquee";
import PropertiesSection from "@/components/PropertiesSection";
import Navbar from "@/components/navbar";
import HeroSection from "@/components/HeroSection";

export default function Page() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <LogoMarquee />
      <AboutSection />
      <LuxuryBanner />
      <PropertiesSection />
      <WorkSection />
      <ReviewsSection />
      {/* <ContactBanner /> */}
      <ContactSection />
      <Footer />
    </main>
  );
}