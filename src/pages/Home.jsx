
import React from "react";

import FeaturedProperties from "../components/Home/FeaturedProperties/FeaturedProperties.jsx";
import Hero from "../components/Home/Hero/Hero.jsx";
import PropertyTypes from "../components/Home/PropertyTypes/PropertyTypes.jsx";
import OurAdvantages from "../components/Home/OurAdvantages/OurAdvantages.jsx";
import Testimonials from "../components/Home/Testimonials/Testimonials.jsx";



const Home = () => {
  return (
    <>
    
    <Hero/>
    <FeaturedProperties />
    <PropertyTypes />
    <OurAdvantages />
    <Testimonials />

    </>
  );
};

export default Home;



