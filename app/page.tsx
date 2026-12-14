import Hero from "./Components/Hero";
import AboutPage from "./Components/AboutPage";
import Skills from "./Components/Skills";
import Experience from "./Components/Experience";
import Sensitive from "./Components/Sensitive";
import Contact from "./Components/Contact";
import ProjectsSection from "./Components/ProjectsSection";
import CertificationsSection from "./Components/CertificationsSection";

const HomePage = () => {
  return (
    <div>
      <Hero />
      <Skills />
      <ProjectsSection />
      <CertificationsSection />
      {/* Work experience: only with the employer link */}
      <Sensitive>
        <Experience />
      </Sensitive>
      <AboutPage />
      <Contact />
    </div>
  );
};

export default HomePage;
