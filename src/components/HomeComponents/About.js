import React from "react";


const About = () => {
  return (
    <>
      {/* ABOUT */}
      <section id="about" className="about">
        <div className="container">
          <div className="section-title">
            <h2>About Us</h2>
          </div>

          <div className="about-content">
            <div className="about-text fade-in visible">
              <div className="about-text-image"></div>
              <p>
                Audigy Technologies was founded in 2011 with a simple yet powerful
                vision: to create software that genuinely serves business needs.
              </p>
              <p>
                Our team comprises seasoned architects, designers, and developers
                who solve complex business problems through technology.
              </p>
              <p>
                We build long-term partnerships and provide ongoing support as
                your business evolves.
              </p>
            </div>

            <div className="about-image fade-in visible">
              <div className="about-image-main">
                <div className="stats-container">
                  <div className="stat">
                    <h3 className="counter">12+</h3>
                    <p>Years Experience</p>
                  </div>
                  <div className="stat">
                    <h3 className="counter">200+</h3>
                    <p>Projects Delivered</p>
                  </div>
                  <div className="stat">
                    <h3 className="counter">50+</h3>
                    <p>Happy Clients</p>
                  </div>
                </div>
              </div>

              <div className="about-image-overlay">
                <h4>100%</h4>
                <p>Client Satisfaction Rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
};

export default About;
