import React from "react";
import Hero from "../Components/Hero";
import AboutPage from "../Components/AboutPage";
import Skills from "../Components/Skills";
import Experience from "../Components/Experience";
import Contact from "../Components/Contact";

const HomePage = () => {
  return (
    <div>
      <Hero />
      <Skills />
      <Experience />
      <AboutPage />
      <Contact />
    </div>
  );
};

export default HomePage;
