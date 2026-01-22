import React from "react";

const steps = [
  {
    number: 1,
    title: "Discover",
    text: "We conduct in-depth workshops and stakeholder interviews to understand your business context.",
    deliverables: "Business requirements, user stories, feasibility assessment",
  },
  {
    number: 2,
    title: "Define",
    text: "We transform requirements into technical specifications and architecture.",
    deliverables: "Technical specs, prototypes, architecture diagram",
  },
  {
    number: 3,
    title: "Design & Build",
    text: "Agile development with regular demos and feedback loops.",
    deliverables: "Weekly progress, bi-weekly demos, staging access",
  },
  {
    number: 4,
    title: "Validate",
    text: "Comprehensive testing including UAT and security audits.",
    deliverables: "UAT sign-off, performance results, security report",
  },
  {
    number: 5,
    title: "Launch & Support",
    text: "Production deployment and ongoing support.",
    deliverables: "Deployment, documentation, training",
  },
];

const Process = () => {
  return (
    <section id="process" className="process">
      <div className="container">
        <div className="section-title">
          <h2>Our Development Process</h2>
        </div>

        <div className="process-steps">
          {steps.map((step) => (
            <div key={step.number} className="step fade-in visible">
              <div className="step-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <p>
                <strong>Deliverables:</strong> {step.deliverables}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
