import HeroSection from "../sections/HeroSection";
import AboutSection from "../sections/AboutSection";
import FeaturedProjects from "../sections/FeaturedProjects";
import SkillsSection from "../sections/SkillsSection";
import ExperienceSection from "../sections/ExperienceSection";
import EducationSection from "../sections/EducationSection";
import CertificationsSection from "../sections/CertificationsSection";
import CodingPreview from "../sections/CodingPreview";
import ContactSection from "../sections/ContactSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <FeaturedProjects />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <CertificationsSection />
      <CodingPreview />
      <ContactSection />
    </>
  );
}
