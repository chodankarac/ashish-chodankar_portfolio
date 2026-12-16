import React from "react";
import Button from "./ui/Button";

const Hero = () => {
  return (
    <div className="py-[104px] px-[32px]">
      <div>---- SOFTWARE ENGINEER (FRONTEND)</div>
      <div>Interfaces for data-heavy products, built to stay fast.</div>
      <div>
        Software Engineer with 4+ years in frontend development using React.js,
        Next.js and TypeScript. I deliver high-performance features and
        dashboards that improve user engagement and data visualization, working
        with cross-functional teams to gather and analyze requirements.
      </div>
      <Button>Get In Touch</Button>
      <Button variant="secondary">View Selected Work</Button>
      <div>AT A GLANCE</div>
    </div>
  );
};

export default Hero;
