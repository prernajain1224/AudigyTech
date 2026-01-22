import React from "react";

const industries = [
  "Manufacturing & Industrial",
  "FinTech & Payments",
  "Healthcare & Clinical",
  "EdTech & Learning",
  "Services & Field Ops",
  "E-commerce & Retail",
  "Logistics & Supply Chain",
  "Real Estate",
  "Media & Entertainment",
  "Non-Profit & Social",
];

const Industries = () => {
  return (
    <section className="industries">
      <div className="container">
        <div className="section-title">
          <h2>Industries We've Worked With</h2>
        </div>

        <div className="industries-intro fade-in visible">
          <p>
            Our cross-industry experience gives us unique insights into common
            business challenges and effective technological solutions.
          </p>
        </div>

        <div className="industries-list">
          {industries.map((item, index) => (
            <div key={index} className="industry-tag fade-in visible">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
