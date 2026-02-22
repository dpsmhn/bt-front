import React from "react";

import Hero from "../components/home/Hero";
import FirstFeature from "../components/home/FirstFeature";
import SecondFeature from "../components/home/SecondFeature";
import ThirdFeature from "../components/home/ThirdFeature";
import FourthFeature from "../components/home/FourthFeature";
import CTA from "../components/home/CTA";
import Footer from "../components/home/Footer";
import Customers from "../components/home/Customers";

const HomePage = () => {
  return (
    <div>
        <Hero/>
        <FirstFeature/>
        <SecondFeature/>
        <ThirdFeature/>
        <FourthFeature/>
        <Customers/>
        <CTA/>
    </div>
  );
};

export default HomePage;
