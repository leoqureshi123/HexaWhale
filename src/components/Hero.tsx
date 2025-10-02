import React from "react";
import hexgazeVideo from "../assets/images/hexgaze.mp4";

const Hero: React.FC = () => {
  return (
    <section className="container mx-2  max-w-7xl -mt-10 px-4 py-12 md:py-20">
      {/* Mobile-only content */}
      <div className="md:hidden text-center flex flex-col items-center">
        {/* Mobile Video */}
        <div className="w-full relative overflow-hidden mb-8">
          <video
            src={hexgazeVideo}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-[400px] object-cover rounded-lg"
          />
        </div>

        {/* Mobile Trust Badge - Styled to look like desktop, but smaller */}
        <div className="flex items-center justify-center mb-8">
          <div
            className="inline-block rounded-lg text-center border border-[#10aee8]/80"
            style={{
              boxSizing: "border-box",
              color: "#10aee8",
              letterSpacing: ".1em",
              textTransform: "uppercase",
              fontFamily: "Inter, sans-serif",
              fontSize: ".75rem",
              fontWeight: 700,
              lineHeight: "1rem",
              paddingTop: "0.5rem",
              paddingRight: "0.8rem",
              paddingBottom: "0.5rem",
              paddingLeft: "0.8rem",
            }}
          >
            TRUSTED BY 45,000+ BRANDS
          </div>
        </div>

        {/* Mobile Main Content */}
        <div className="space-y-8">
          <h1 className="text-4xl font-bold leading-tight text-gray-900">
            The only <span className="text-blue-500">AI agents</span> for your entire brand.
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed px-4">
            Transform data complexity into profitable growth with Triple Whale, the agent-powered intelligence platform that powers faster, more confident decisions.
          </p>

          {/* Mobile CTA */}
          <div className="max-w-md mx-auto space-y-4 mt-8">
            <div className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-4 border border-gray-300 rounded-lg text-base placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="flex justify-start">
  <button
    type="submit"
    className="cursor-pointer bg-blue-500 text-white transition duration-300 ease-in-out hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md py-2 px-4 text-lg font-medium w-auto"
  >
    Book Demo
  </button>
</div>
            </div>
          </div>

          {/* Mobile Privacy Policy */}
          <p className="text-sm text-gray-500 leading-relaxed px-4 mt-4 mb-8 sm:mb-12 md:mb-16">
            For more information on how we process your personal information and what rights you have in this respect, please see our{" "}
            <a href="#" className="text-blue-500 hover:underline font-medium">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>

      {/* Desktop-only content */}
      <div className="hidden md:flex flex-row mt-3 mx-4 items-start md:space-x-4">
        {/* Left Content (text block) - Left-aligned on desktop */}
        <div className="w-full md:w-2/2 mt-8 md:mt-0 text-left">
          {/* Trust Badge */}
          <div className="flex items-center -mt-10 justify-start mb-8">
            <div
              className="inline-block rounded-lg text-center border border-[#10aee8]/80"
              style={{
                boxSizing: "border-box",
                color: "#10aee8",
                letterSpacing: ".1em",
                textTransform: "uppercase",
                fontFamily: "Inter, sans-serif",
                fontSize: ".875rem",
                fontWeight: 700,
                lineHeight: "1.25rem",
                paddingTop: "0.625rem",
                paddingRight: "1.0625rem",
                paddingBottom: "0.625rem",
                paddingLeft: "1.0625rem",
              }}
            >
              TRUSTED BY 45,000+ BRANDS
            </div>
          </div>
          

          <h1
            style={{
              color: "var(--black-new)",
              letterSpacing: "-.02em",
              marginTop: "0",
              marginBottom: "0",
              fontFamily: "Inter, sans-serif",
              fontSize: "59px",
              fontWeight: 600,
              lineHeight: "1em",
              boxSizing: "border-box",
            }}
          >
            The only{" "}
            <span
              className="font-extrabold"
              style={{
                background: "linear-gradient(90deg, #0a70f1, #04aff7)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              AI agents
            </span>
            <br />
            for your entire <br />
            brand.
          </h1>

         <p
  className="
    max-w-2xl mt-4 mx-auto md:mx-0 
    leading-[120%] sm:leading-[130%] md:leading-[140%] mb-8 
    text-sm sm:text-base md:text-lg lg:text-[20px] 
    font-normal text-[#767676] 
    font-inter
    transition-all duration-300
    px-2 sm:px-0
  "
>
  Transform data complexity into profitable growth with{" "}
  <span className="hidden sm:inline"><br /></span>
  Hexa Whale, the agent-powered intelligence platform{" "}
  <span className="hidden sm:inline"><br /></span>
  that powers faster, more confident decisions.
</p>


          {/* Desktop Email Input */}
          <div className="relative w-full mt-4 max-w-lg">
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                borderColor: "#d1d5db",
                color: "#6b7280",
                borderRadius: ".375rem",
                height: "3.125rem",
                marginBottom: "0",
                fontFamily: "Inter, sans-serif",
                fontSize: "1.125rem",
                lineHeight: "1.5rem",
                padding: "0 0.75rem",
              }}
              className="w-full pr-32 border border-gray-300"
            />
            <button
  type="submit"
  className="
    absolute cursor-pointer 
    bg-[#0c70f2] text-white 
    transition duration-300 ease-in-out 
  
    focus:outline-none focus:ring-2 focus:ring-blue
     border border-gray-300
    rounded-md 
    h-[2.625rem] px-[1.3625rem] py-[0.5725rem] 
    
    font-inter text-[1.125rem] font-semibold leading-6
    top-[4px] right-[6px] bottom-[12px] left-auto
  "
>
  Book Demo
</button>

          </div>

          {/* Privacy Policy */}
          <p
            className="mt-2 text-left"
            style={{
              marginBottom: 0,
              fontFamily: "Inter, sans-serif",
              fontSize: ".875rem",
              lineHeight: "1.125rem",
              color: "#9b9b9b",
            }}
          >
            For more information on how we process your personal information and
            what <br /> rights you have in this respect, please see our
            <a
              href="#"
              className="hover:underline font-medium inline-block ml-2"
              style={{ color: "#04aff7" }}
            >
              Privacy Policy.
            </a>
          </p>
        </div>

        {/* Right Video */}
        <div className="w-full md:w-4/7 -mt-18 relative overflow-hidden">
<video
  src={hexgazeVideo}
  autoPlay
  loop
  muted
  playsInline
  className="w-full h-[600px] object-cover rounded-lg no-outline-on-focus"
/>
        </div>
      </div>
    </section>
  );
};

export default Hero;