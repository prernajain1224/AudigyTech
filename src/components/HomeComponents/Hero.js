import React from "react";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content fade-in visible">
          <h1>Audigy Technologies</h1>

          <p className="hero-tagline">
            Building Software That Fits How Businesses Actually Work
          </p>

          <p>
            For over 12 years, we've been the trusted partner for businesses
            seeking to transform complex operational challenges into elegant,
            scalable software solutions.
          </p>

          <p>
            Our approach combines deep technical expertise with business acumen,
            ensuring that every application we build delivers real ROI.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="btn">
              Start Your Project
            </a>
            <a href="#services" className="btn btn-outline">
              Explore Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
