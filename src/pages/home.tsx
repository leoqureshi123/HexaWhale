// Line 1: File path comment indicating the location of this home page component
// src/pages/home.tsx
// Line 2: Import React library for component creation
import React from "react";

// Line 3: Import Marquee component for scrolling text animation
import Marquee from "../components/Marquee.tsx";
// Line 4: Import CallToActionBanner component for promotional banners
import CallToActionBanner from "../components/calltoaction.tsx";
// Line 5: Import Hero component for main landing section
import Hero from "../components/Hero.tsx";
// Line 6: Import Card component for featured collections display
import Card from "../components/Cardspink.tsx";





// Line 7: Import Slick carousel CSS for slider functionality
import "slick-carousel/slick/slick.css";
// Line 8: Import Slick carousel theme CSS for styling
import "slick-carousel/slick/slick-theme.css";
// Line 9: Import Category component for tools section display
import Category from "../components/categorysection.tsx";
import Footer from "../components/Footer.tsx";
// Line 10: Import Heading component for agent-powered section
import Heading from "../components/Agent-powered.tsx";

import UnifiedPlatformSection from "../components/DitchSolution.tsx";

import Testimonial from "../components/Testimonial.tsx";



// Line 11: Functional component declaration with TypeScript React.FC interface
const home: React.FC = () => {

  

  const homeHeroStyle = {

    paddingTop: `7rem`,
    paddingBottom: `2.5rem`,
    display: `block`,
  };

  const bodyStyle = {
    backgroundImage: `none`,
  };

  return (
    <div className="bg-white min-h-screen" style={bodyStyle}>


      <div className="section_1 cc_home_hero pt-24" style={homeHeroStyle}>
        <Hero />
      </div>

      <Marquee />
      <CallToActionBanner />
      <h2 className="hidden lg:grid text-black tracking-[-0.02em] ml-9 mt-20 mb-1 font-inter text-[1.875rem] font-bold leading-[2.375rem]">
        Featured Moby Agent collections
      </h2>
      <Card />
      <div className="w-full min-h-[400px] bg-[linear-gradient(#ecfeff,#f4f6f880)]">
        {/* Section content yahan aayega */}
        <div className="flex items-center justify-start ">
          <div
            className="inline-block mt-20 ml-6 rounded-lg border border-[#10aee8]/80 
             text-[#10aee8] tracking-[0.1em] uppercase font-inter 
             text-sm md:text-base font-bold leading-6 
             px-4 py-3 text-center"
          >
            Platform
          </div>



        </div>
        <h2 className="text-[var(--black-new)] tracking-[-0.02em] mt-10 mb-0 font-inter text-[1.875rem] font-bold leading-[2.375rem] mx-5">
          Tools to scale every function
        </h2>

        <Category />

      </div>
      <Heading />
      <UnifiedPlatformSection />

      <Testimonial />

      <Footer />


    </div>



  );
};

export default home;