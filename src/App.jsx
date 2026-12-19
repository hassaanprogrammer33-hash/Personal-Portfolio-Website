import React from "react";
import Navbar from "./Navbar";
import Herosection from "./Herosection";
import Technologies from "./Technologies";
import Work from "./Work";
import Architecture from "./Architecture";
import HowIBuild from "./HowIBuild";
import SkillsSection from "./SkillsSection";
import ExperienceTimeline from "./ExperienceTimeline";
import AboutSection from "./AboutSection";
import GithubSection from "./GithubSection";
import Email from "./Email";
import Footer from "./Footer";


const App = () => {
  return (
    <div>
      <Navbar />

      <div id="home">
        <Herosection />
      </div>

      <Technologies />

      <div id="work">
        <Work />
      </div>

      <div id="architecture">
        <Architecture />
      </div>

      <div id="process">
        <HowIBuild />
      </div>

      <div id="skills">
        <SkillsSection />
      </div>

      <div id="experience">
        <ExperienceTimeline />
      </div>

      <div id="about">
        <AboutSection />
      </div>

      <div id="github">
        <GithubSection />
      </div>

      <div id="contact">
        <Email />
      </div>

      <Footer />
     
    </div>
  );
};

export default App;
