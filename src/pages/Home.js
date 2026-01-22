import React from "react";
import Hero from "../components/HomeComponents/Hero";
import Contact from "../components/HomeComponents/Contact";
import About from "../components/HomeComponents/About";
import Services from "../components/HomeComponents/OurService";
import Process from "../components/HomeComponents/OurProcess";
import WhyChoose from "../components/HomeComponents/WhyChoose";
import Industries from "../components/HomeComponents/Industries";
import OurValues from "../components/HomeComponents/OurValues";


const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <WhyChoose />
       <OurValues />
        <Process />
      <Services />
       <Industries />
      <Contact />
    </>
  );
};

export default Home;
