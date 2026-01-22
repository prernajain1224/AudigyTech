import React from "react";
import useFadeIn from "../../hooks/useFadeIn";

const features = [
  {
    icon: "fa-chart-line",
    title: "12+ Years of Real-World Experience",
    desc:
      "We've successfully delivered software solutions across diverse industries including manufacturing, fintech, healthcare, education, and field services.",
  },
  {
    icon: "fa-lightbulb",
    title: "Product-First Thinking",
    desc:
      "We don't just execute features from a requirements document. We engage as strategic partners, asking questions about business objectives, user needs, and market positioning.",
  },
  {
    icon: "fa-puzzle-piece",
    title: "Custom, Not Cookie-Cutter",
    desc:
      "Every business has unique workflows, constraints, and opportunities. We design solutions that fit your specific operational reality.",
  },
  {
    icon: "fa-comments",
    title: "Clear Communication",
    desc:
      "We maintain complete transparency throughout the development process with regular updates, demos, and opportunities for feedback.",
  },
  {
    icon: "fa-handshake",
    title: "Long-Term Ownership Mindset",
    desc:
      "We build systems with maintainability, scalability, and extensibility as core requirements—not afterthoughts.",
  },
  {
    icon: "fa-shield-alt",
    title: "Enterprise-Grade Quality",
    desc:
      "We implement rigorous testing protocols including unit testing, integration testing, and security audits.",
  },
];

const WhyChoose = () => {
  useFadeIn(); // 👈 fade-in animation hook

  return (
    <section
      id="why-choose"
      className="why-choose"
      style={{ backgroundColor: "#f9fafc" }}
    >
      <div className="container">
        <div className="section-title">
          <h2>Why Choose Audigy</h2>
        </div>

        <p
          style={{
            textAlign: "center",
            maxWidth: "900px",
            margin: "0 auto 40px",
            fontSize: "1.15rem",
          }}
        >
          We differentiate ourselves through a combination of deep technical
          expertise, business understanding, and a partnership approach that
          prioritizes your long-term success over short-term deliverables.
        </p>

        <div className="features-grid">
          {features.map((item, index) => (
            <div key={index} className="feature-card fade-in">
              <div className="feature-icon">
                <i className={`fas ${item.icon}`}></i>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
