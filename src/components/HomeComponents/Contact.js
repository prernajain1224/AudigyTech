import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-title">
          <h2>Let's Build Something That Actually Works</h2>
        </div>

        <div className="contact-intro fade-in visible">
          <p>
            If you're tired of software that doesn't match how your business
            runs, or if you're facing operational challenges that technology
            could solve, let's have a conversation.
          </p>
          <p>
            Contact us today to schedule a discovery call. We'll discuss your
            challenges, answer your questions, and explore how custom software
            could transform your operations.
          </p>
        </div>

        <div className="contact-info">
          <div className="contact-item fade-in visible">
            <div className="contact-icon">
              <i className="fas fa-envelope"></i>
            </div>
            <div className="contact-details">
              <h3>Email</h3>
              <p>contact@audigytechnologies.com</p>
              <p className="small">We respond within 4 business hours</p>
            </div>
          </div>

          {/* <div className="contact-item fade-in visible">
            <div className="contact-icon">
              <i className="fas fa-phone"></i>
            </div>
            <div className="contact-details">
              <h3>Phone</h3>
              <p>+91-XXXXXXXXXX</p>
              <p className="small">Mon–Fri, 9:00 AM – 6:00 PM IST</p>
            </div>
          </div> */}

          <div className="contact-item fade-in visible">
            <div className="contact-icon">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <div className="contact-details">
              <h3>Location</h3>
              <p>Based in India, serving clients worldwide</p>
              <p className="small">Remote collaboration with global teams</p>
            </div>
          </div>
        </div>

        <a
          href="mailto:contact@audigytechnologies.com"
          className="btn fade-in visible"
        >
          Schedule Free Consultation
        </a>
      </div>
    </section>
  );
};

export default Contact;
