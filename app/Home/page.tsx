import React from "react";
import Hero from "../Components/Hero";
import AboutPage from "../Components/AboutPage";
import Skills from "../Components/Skills";
import Experience from "../Components/Experience";
import Contact from "../Components/Contact";
import ProjectsSection from "../Components/ProjectsSection";
import CertificationsSection from "../Components/CertificationsSection";

const HomePage = () => {
  return (
    <div>
      <Hero />
      <Skills />
      <ProjectsSection />
      <CertificationsSection />
      <Experience />
      <AboutPage />
      <Contact />
    </div>
  );
};

export default HomePage;
