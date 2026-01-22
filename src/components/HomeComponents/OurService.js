import React from "react";

const services = [
  {
    icon: "fa-laptop-code",
    title: "Custom Business Software",
    desc: "Fully customized solutions designed around your unique workflows and business logic.",
    tech: "React, Angular, Vue.js, Node.js, Python, .NET Core",
  },
  {
    icon: "fa-globe",
    title: "Web Application Development",
    desc: "Scalable, secure, and high-performance web applications.",
    tech: "PWA, SPA, RESTful APIs, Microservices",
  },
  {
    icon: "fa-mobile-alt",
    title: "Mobile App Development",
    desc: "Native and cross-platform mobile applications.",
    tech: "React Native, Flutter, Swift, Kotlin",
  },
  {
    icon: "fa-search",
    title: "Product Discovery & Consulting",
    desc: "Strategic guidance to validate ideas and define product roadmaps.",
    tech: "MVP Planning, Technical Due Diligence, Architecture Review",
  },
  {
    icon: "fa-cogs",
    title: "ERP & Workflow Automation",
    desc: "Custom ERP and workflow automation systems.",
    tech: "Manufacturing ERP, Field Service, Inventory Management",
  },
  {
    icon: "fa-headset",
    title: "Support & Maintenance",
    desc: "Post-launch support and performance optimization.",
    tech: "SLA-based Support, Retainer Agreements, On-demand Assistance",
  },
];

const Services = () => {
  return (
    <section id="services">
      <div className="container">
        <div className="section-title">
          <h2>Our Services</h2>
        </div>

        <div className="services-intro fade-in visible">
          <p>
            We offer comprehensive software development services that cover the
            entire product lifecycle—from initial concept to ongoing evolution.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card fade-in visible">
              <div className="service-icon">
                <i className={`fas ${service.icon}`}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <p>
                <strong>Technologies:</strong> {service.tech}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
