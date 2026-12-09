import React from "react";
import Hero from "../Components/Hero";
import AboutPage from "../Components/AboutPage";
import Skills from "../Components/Skills";
import Experience from "../Components/Experience";

const HomePage = () => {
  return (
    <div>
      <Hero />
      <Skills />
      <Experience />
      <AboutPage />
    </div>
  );
};

export default HomePage;
