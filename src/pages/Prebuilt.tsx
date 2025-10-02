import Footer from "../components/Footer.tsx";
import PrebiultOptimizeTestomonisl from "../components/PrebuiltTestimonisls.tsx";


import { useEffect } from 'react';

// Custom FAQ data for Moby Agents




const Prebuilt: React.FC = () => {

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="w-full h-screen">
            {/* Empty page - ready for your custom content */}
            <section
                className="h-[800px] 
                 bg-cover bg-center py-29"
                style={{
                    backgroundImage: "linear-gradient(#b4e2f3,#f4f6f880)",
                }}
            >
                {/* Badge Section */}
                <div className="flex justify-center mt-10 sm:justify-start pl-0 sm:pl-8 ">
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
                            paddingBottom: "0.525rem",
                            paddingLeft: "1.1310rem",
                        }}
                    >
                        self-serve analytics
                    </div>
                </div>

                <h1
                    style={{
                        color: "#111314",
                        marginBottom: 0,
                        fontFamily: "Inter, sans-serif",
                    }}
                    className="pl-8 mt-9 font-semibold tracking-[-0.02em] text-black 
             text-[32px] leading-[2.5rem] sm:text-[59px] sm:leading-[3.4375rem]"
                >
                    {/* Mobile view */}
                    <span className="block sm:hidden -mt-5  mb-3 text-[42px] text-center mr-7">
                        Powerful analytics out of the box
                    </span>

                    {/* Desktop view */}
                    <span className="hidden sm:block ">
                        Powerful analytics <br /> out of the box
                    </span>
                </h1>

                <p
                    className="text-base md:text-[20px] font-normal pl-8 md:mt-8 text-[#6c6c6c]"
                    style={{ fontFamily: "Inter, sans-serif" }}
                >
                    {/* Mobile version (with manual line breaks) */}
                    <span className="block sm:hidden ml-2">
                        Start uncovering growth opportunities on day one.  Triple Whale’s pre-built analytics deliver actionable  insights across your entire business, with zero <span className="ml-33">ramp-up time.</span>
                    </span>

                    {/* Desktop version (single flowing paragraph) */}
                    <span className="hidden sm:block">
                        Start uncovering growth opportunities on day one. <br /> Triple Whale’s pre-built analytics deliver actionable <br /> insights across your entire business, with zero ramp- <br />  up time.
                    </span>
                </p>


                <div className="w-full mt-8 max-w-[560px] pl-8">
                    <div className="relative w-full flex flex-col sm:flex-row sm:items-center">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            style={{
                                border: "#e0e0e0",
                                color: "#6b7280",
                                borderRadius: ".375rem",
                                height: "3.125rem",
                                marginBottom: "0",
                                fontFamily: "Inter, sans-serif",
                                fontSize: "1.125rem",
                                lineHeight: "1.5rem",
                                padding: "0 0.75rem",
                            }}
                            className="w-[85%] sm:w-full sm:pr-32 bg-white"  // 📱 mobile par choti width
                        />

                        <button
                            type="submit"
                            className="
    mt-2 sm:mt-0 sm:absolute 
    bg-[#0e70f2] text-white 
    rounded-[8px] transition-colors duration-200
    focus:outline-none focus:ring-2 focus:ring-blue-400
    
    h-[2.3rem] w-[10rem] text-base   /* 📱 mobile */
    sm:h-[2.625rem] sm:w-[9rem] sm:text-lg  /* 💻 desktop */

    font-inter font-medium leading-6
    sm:top-[4px] sm:right-[6px]
  "
                            style={{
                                fontFamily: "Inter, sans-serif",
                                fontSize: "1.125rem",   // same as text-lg
                                lineHeight: "1.5rem",
                                fontWeight: "500",
                            }}
                        >
                            Book Demo
                        </button>

                    </div>
                </div>


                <p
                    className="mt-2 text-left pl-8"
                    style={{
                        marginBottom: 0,
                        fontFamily: "Inter, sans-serif",
                        fontSize: ".875rem",
                        lineHeight: "1.125rem",
                        color: "#9b9b99",
                    }}
                >
                    {/* Mobile version with line breaks */}
                    <span className="block sm:hidden mt-7">
                        For more information on how we process your personal <br />
                        information and what rights you have in this respect, <br />
                        <span className="ml-16">please see our</span>
                        <a
                            href="#"
                            className="hover:underline font-medium inline-block ml-1"
                            style={{ color: "#04aff7" }}
                        >
                            Privacy Policy.
                        </a>
                    </span>

                    {/* Desktop version - single paragraph */}
                    <span className="hidden sm:block mb-22">
                        For more information on how we process your personal information and what <br /> rights you
                        have in this respect, please see our
                        <a
                            href="#"
                            className="hover:underline font-medium inline-block ml-2"
                            style={{ color: "#04aff7" }}
                        >
                            Privacy Policy.
                        </a>
                    </span>
                </p>


                {/* Image - hidden on mobile, visible on desktop */}
                <div className="hidden md:block absolute top-105 right-45 transform -translate-y-1/2 w-5/11">
                    <img
                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67eeb6fa913d798a2ba01ffd_Frame.svg"
                        alt="Product"
                        className="max-w-[900px] h-auto rounded-lg"
                    />
                </div>

                {/* Mobile Image - visible only on mobile, positioned at bottom */}
                <div className="md:hidden flex justify-center mt-8 px-4">
                    <img
                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67eeb6fa913d798a2ba01ffd_Frame.svg"
                        alt="Product"
                        className="max-w-full h-auto rounded-lg"
                    />
                </div>


                {/* -------------------------------------------------------------------------------------------------------------------}
 {/* -------------------------------------------------------------------------------------------------------------------}


                {/* Grey section at the bottom */}

                {/* New section with image on the left side */}
                <div className="w-full sm:h-170 h-auto mt-43 mx-auto px-4 py-8 "
                    style={{
                        background: "linear-gradient(to right, #ecfeff, #f4f6f880)"
                    }}
                >
                    <div className="flex flex-col md:flex-row items-center">
                        {/* Content only - image removed as requested */}
                        <div className="w-full md:px-12 md:pb-10">
                            {/* Badge Section */}
                            <div className="flex justify-center md:justify-center mb-10 mt-6 sm:mt-10">
                                <div
                                    className="inline-block sm:mt-5 rounded-lg text-center border border-[#10aee8]/80 mt-4"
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
                                        paddingBottom: "0.525rem",
                                        paddingLeft: "1.1310rem",
                                    }}
                                >
                                    Comprehensive Analytics
                                </div>
                            </div>
                            {/* Desktop Heading */}
                            <h2
                                className="hidden md:block text-[59px] text-center font-medium leading-[3.4375rem] tracking-[-0.02em] text-black mt-0 mb-0"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                Your entire business, all in <br /> one place
                            </h2>

                            {/* Mobile Heading */}
                            <h2
                                className="block md:hidden text-[32px] mb-3 text-center font-medium leading-[2.2rem] tracking-[-0.02em] text-black mt-0 "
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                Your entire <br /> business, <br /> all in one place
                            </h2>


                            <p
                                className="text-sm sm:text-[28px] md:text-[20px] 
             font-normal md:text-center
             leading-[1.3rem] sm:leading-[1.5rem] md:leading-[1.75rem] 
             pr-2 md:pr-5 md:mt-5 sm:mt-8
             text-[#6c6c6c]
             text-center sm:text-left"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                From first click to repeat purchase to inventory replenishment, Triple Whale gives <br /> you robust, real-time analytics across your entire business—all in one place.                            </p>
                        </div>
                    </div>
                </div>


                {/* Grey section at the bottom */}

                {/* New section with image on the left side */}
                <div className="w-full bg-gray-100 sm:h-170 h-auto mt-43 mx-auto px-4 py-8 ">
                    <div className="flex flex-col md:flex-row items-center">
                        {/* Image on the left */}
                        <div className="md:w-1/2 sm:mb-6  md:mb-2 md:pr-8">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed51b5d7acadbd9837827b_Frame%20(53).webp"
                                alt="Product"
                                className="md:max-w-[790px] rounded-sm sm:mx-w-[45px] md:-mt-8"
                            />
                        </div>

                        {/* Content on the right */}
                        <div className="md:w-1/2 md:pl-35 md:pb-10">
                            {/* Badge Section */}


                            <h2
                                className=" 
    text-[1.8rem] sm:text-[25px] lg:text-[1.875rem]   /* font-size - increased mobile size */
    font-bold sm:font-bold lg:font-bold        /* font-weight: 700 */
    leading-[1.75rem] sm:leading-[2rem] lg:leading-[2.375rem] /* line-height */
    tracking-[-0.02em] /* letter-spacing */
    mt-8 mb-2 
    font-['Inter',sans-serif]
    text-black
    text-center sm:text-left
  "
                                style={{ color: "#111314" }}
                            >
                                Marketing Acquisition Analysis
                            </h2>
                            <p
                                className="text-sm sm:text-[28px] md:text-[20px] 
             font-normal 
             leading-[1.3rem] sm:leading-[1.5rem] md:leading-[1.75rem] 
             pr-2 md:pr-5 md:mt-5 sm:mt-8
             text-[#6c6c6c]
             text-center sm:text-left"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                Understand true marketing performance with unified <br /> attribution insights, marketing mix modeling, creative <br /> analysis, and more.
                            </p>


                        </div>
                    </div>
                </div>
                {/* New section with image on the right side and content on the left - DESKTOP VERSION */}
                <div className="w-full bg-gray-100 mx-auto px-4 py-8 mt-20 hidden md:block">
                    <div className="flex flex-col md:flex-row items-center">
                        {/* Content on the left */}
                        <div className="md:w-1/2 md:pr-12 ml-5">
                            {/* Badge Section */}


                            <h2
                                className="
    text-[1.25rem] sm:text-[1.5rem] lg:text-[1.875rem]   /* font-size */
    font-medium sm:font-semibold lg:font-bold        /* font-weight: 700 */
    leading-[1.75rem] sm:leading-[2rem] lg:leading-[2.375rem] /* line-height */
    tracking-[-0.02em] /* letter-spacing */
    mt-0 mb-5
    font-['Inter',sans-serif]
    text-black
  "
                                style={{ color: "#111314" }}
                            >
                                Website Conversion Analysis
                            </h2>
                            <p
                                className="text-sm sm:text-[15px] md:text-[19px] 
             font-normal 
             leading-[1.3rem] sm:leading-[1.5rem] md:leading-[1.55rem] 
             pr-2 md:pr-5 md:mt-4 
             text-[#6c6c6c]"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                <span>
                                    Identify conversion barriers and opportunities with <br /> detailed website analytics, product journey tracking, <br /> conversion funnel analysis, and more. </span>
                            </p>


                        </div>

                        {/* Image on the right */}
                        <div className="md:w-1/2  md:-mt-7 md:pl-1 mr-8">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed3fc7557f748a8b3a55c1_SSA%20website%20conversion.webp"
                                alt="Product"
                                className="md:max-w-[700px] rounded-lg sm:mx-w-[45px]"
                            />
                        </div>
                    </div>
                </div>

                {/* New section with image on the right side and content on the left - MOBILE VERSION */}
                <div className="w-full bg-gray-100 mx-auto px-4 py-8 mt-20 block md:hidden">
                    <div className="flex flex-col items-center text-center">
                        {/* Image at the top for mobile */}
                        <div className="w-full mb-6">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed3fc7557f748a8b3a55c1_SSA%20website%20conversion.webp"
                                alt="Product"
                                className="w-full h-auto rounded-lg"
                            />
                        </div>

                        {/* Content below image for mobile */}
                        <div className="w-full">
                            {/* Badge Section */}


                            <h2
                                className="
    text-[1.59rem] sm:text-[1.5rem] lg:text-[1.875rem]   /* font-size */
     font-bold lg:font-bold        /* font-weight: 700 */
    leading-[1.75rem] sm:leading-[2rem] lg:leading-[2.375rem] /* line-height */
    tracking-[-0.02em] /* letter-spacing */
    mt-0 mb-5
    font-['Inter',sans-serif]
    text-black
    text-center
  "
                                style={{ color: "#111314" }}
                            >
                                Website Conversion Analysis
                            </h2>
                            <p
                                className="text-sm text-[14px] md:text-[19px] 
             font-normal 
             leading-[1.3rem] sm:leading-[1.5rem] md:leading-[1.55rem] 
             pr-2 md:pr-5 md:mt-4 
             text-[#6c6c6c]
             text-center"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                <span>
                                    Identify conversion barriers and opportunities with
                                    detailed website analytics, product journey tracking,
                                    conversion funnel analysis, and more.    </span>
                            </p>
                        </div>
                    </div>
                </div>


                {/* New section with image on the left side - DESKTOP VERSION (unchanged) */}
                <div className="w-full bg-gray-100 h-150 mx-auto px-4 py-8 mt-10 hidden md:block">
                    <div className="flex flex-col md:flex-row items-center">
                        {/* Image on the left */}
                        <div className="md:w-[970px] mr-23 -mt-22">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed4020a9102c2b6e0c2301_SSA%20customer%20retention.webp"
                                alt="Product"
                                className="w-full h-[700px] rounded-lg md:-mt-8"
                            />
                        </div>


                        {/* Content on the right */}
                        <div className="w-210 md:-pl-11 md:-mt-7">
                            {/* Badge Section */}


                            <h2
                                className=" 
    text-[1.25rem] sm:text-[1.5rem] ml-6 lg:text-[1.875rem]   /* font-size */
    font-medium sm:font-semibold lg:font-bold        /* font-weight: 700 */
    leading-[1.75rem] sm:leading-[2rem] lg:leading-[2.375rem] /* line-height */
    tracking-[-0.02em] /* letter-spacing */
    mt-8 mb-0 
    font-['Inter',sans-serif]
    text-black
  "
                                style={{ color: "#111314" }}
                            >
                                Customer Retention Analysis                            </h2>
                            <p
                                className="text-sm sm:text-[15px] md:text-[20px] 
             font-normal 
             leading-[1.3rem] sm:leading-[1.5rem] ml-6 md:leading-[1.75rem] 
             pr-2 md:pr-5 md:mt-5 
             text-[#6c6c6c]"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                <span>
                                    Maximize customer lifetime value with cohort analysis, <br /> retention tracking, and repeat purchase insights.  </span>
                            </p>


                        </div>
                    </div>
                </div>

                {/* New section with image on the left side - MOBILE VERSION (centered content) */}
                <div className="w-full bg-gray-100 h-150 mx-auto px-4 py-8 mt-10 block md:hidden">
                    <div className="flex flex-col items-center text-center">
                        {/* Image at the top for mobile */}
                        <div className="w-full mb-6">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed4020a9102c2b6e0c2301_SSA%20customer%20retention.webp"
                                alt="Product"
                                className="w-full h-auto rounded-lg"
                            />
                        </div>

                        {/* Content centered for mobile */}
                        <div className="w-full flex flex-col items-center text-center">
                            {/* Badge Section */}
                            <div className="flex justify-center mb-4">

                            </div>

                            <h2
                                className=" 
    text-[1.6rem] sm:text-[1.75rem] lg:text-[2.25rem]   /* Increased font-size for mobile */
    font-bold sm:font-semibold lg:font-bold pt-4       /* font-weight: 700 */
    leading-[2rem] sm:leading-[2.25rem] lg:leading-[2.75rem] /* Increased line-height for mobile */
    tracking-[-0.02em] /* letter-spacing */
    mt-2 mb-0 
    font-['Inter',sans-serif]
    text-black
    text-center
  "
                                style={{ color: "#111314" }}
                            >
                                Customer Retention Analysis
                            </h2>
                            <p
                                className="text-base mt-2 text-[15px] 
             font-normal 
             leading-[1.4rem] sm:leading-[1.72rem] md:leading-[1rem] 
             pr-2 md:pr-5 md:mt-5 
             text-[#6c6c6c]
             text-center"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                <span>
                                    Maximize customer lifetime value with cohort analysis, <br /> retention tracking, and repeat purchase insights.     </span>
                            </p>


                        </div>
                    </div>
                </div>
                {/* New section with image on the right side and content on the left - DESKTOP VERSION */}
                <div className="w-full bg-gray-100 mx-auto px-4 py-8 mt-20 hidden md:block">
                    <div className="flex flex-col md:flex-row items-center">
                        {/* Content on the left */}
                        <div className="md:w-1/2 md:pr-12 ml-5">
                            {/* Badge Section */}


                            <h2
                                className="
    text-[1.25rem] sm:text-[1.5rem] lg:text-[1.875rem]   /* font-size */
    font-medium sm:font-semibold lg:font-bold        /* font-weight: 700 */
    leading-[1.75rem] sm:leading-[2rem] lg:leading-[2.375rem] /* line-height */
    tracking-[-0.02em] /* letter-spacing */
    mt-0 mb-5
    font-['Inter',sans-serif]
    text-black
  "
                                style={{ color: "#111314" }}
                            >
                                Business Operations Analysis
                            </h2>
                            <p
                                className="text-sm sm:text-[15px] md:text-[19px] 
             font-normal 
             leading-[1.3rem] sm:leading-[1.5rem] md:leading-[1.55rem] 
             pr-2 md:pr-5 md:mt-4 
             text-[#6c6c6c]"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                <span>
                                    Optimize business performance with profit analysis,<br /> inventory management, and operational efficiency <br /> metrics.
                                </span>
                            </p>


                        </div>

                        {/* Image on the right */}
                        <div className="md:w-1/2  md:-mt-7 md:pl-1 mr-8">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67eeb88a1c4839c7d5a1d2e3_Frame%20(1).svg"
                                alt="Product"
                                className="md:max-w-[700px] rounded-lg sm:mx-w-[45px]"
                            />
                        </div>
                    </div>
                </div>

                {/* New section with image on the left side - DESKTOP VERSION (unchanged) */}
                <div className="w-full bg-gray-100 h-150 mx-auto px-4 py-8 mt-10 hidden md:block">
                    <div className="flex flex-col md:flex-row items-center">
                        {/* Image on the left */}
                        <div className="md:w-[920px] mr-23 -mt-6">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed3ee5b0fde2b6edbb919d_SSA%20product%20analysis.webp"
                                alt="Product"
                                className="w-full h-[600px] rounded-lg md:-mt-2"
                            />
                        </div>


                        {/* Content on the right */}
                        <div className="w-210 md:-pl-11 md:-mt-7">
                            {/* Badge Section */}


                            <h2
                                className=" 
    text-[1.25rem] sm:text-[1.5rem] ml-6 lg:text-[1.875rem]   /* font-size */
    font-medium sm:font-semibold lg:font-bold        /* font-weight: 700 */
    leading-[1.75rem] sm:leading-[2rem] lg:leading-[2.375rem] /* line-height */
    tracking-[-0.02em] /* letter-spacing */
    mt-8 mb-0 
    font-['Inter',sans-serif]
    text-black
  "
                                style={{ color: "#111314" }}
                            >
                                Product Analysis                           </h2>
                            <p
                                className="text-sm sm:text-[15px] md:text-[20px] 
             font-normal 
             leading-[1.3rem] sm:leading-[1.5rem] ml-6 md:leading-[1.75rem] 
             pr-2 md:pr-5 md:mt-5 
             text-[#6c6c6c]"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                <span>
                                    Analyze product-, category-, and SKU-level <br /> performance with journey mapping to quickly identify <br /> merchandising, inventory, and development strategies.  </span>
                            </p>


                        </div>
                    </div>
                </div>

                {/* New section with image on the left side - MOBILE VERSION (centered content) */}
                <div className="w-full bg-gray-100 h-140 mx-auto px-4 py-8 mt-10 block md:hidden">
                    <div className="flex flex-col items-center text-center">
                        {/* Image at the top for mobile */}
                        <div className="w-full mb-6">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed3ee5b0fde2b6edbb919d_SSA%20product%20analysis.webp"
                                alt="Product"
                                className="w-full h-auto rounded-lg"
                            />
                        </div>

                        {/* Content centered for mobile */}
                        <div className="w-full flex flex-col items-center text-center">
                            {/* Badge Section */}
                            <div className="flex justify-center mb-4">

                            </div>

                            <h2
                                className=" 
    text-[1.6rem] sm:text-[1.75rem] lg:text-[2.25rem]   /* Increased font-size for mobile */
    font-bold sm:font-semibold lg:font-bold pt-4       /* font-weight: 700 */
    leading-[2rem] sm:leading-[2.25rem] lg:leading-[2.75rem] /* Increased line-height for mobile */
    tracking-[-0.02em] /* letter-spacing */
    mt-2 mb-0 
    font-['Inter',sans-serif]
    text-black
    text-center
  "
                                style={{ color: "#111314" }}
                            >
                                Product Analysis
                            </h2>
                            <p
                                className="text-base mt-2 text-[15px] 
             font-normal 
             leading-[1.4rem] sm:leading-[1.72rem] md:leading-[1rem] 
             pr-2 md:pr-5 md:mt-5 
             text-[#6c6c6c]
             text-center"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                <span>
                                    Analyze product-, category-, and SKU-level <br />
                                    performance with journey mapping to quickly identify <br />
                                    merchandising, inventory, and development strategies.     </span>
                            </p>


                        </div>
                    </div>
                </div>

                {/* New section with image on the right side and content on the left - DESKTOP VERSION */}
                <div className="w-full bg-gray-100 mx-auto px-4 py-8 mt-20 hidden md:block">
                    <div className="flex flex-col md:flex-row items-center">
                        {/* Content on the left */}
                        <div className="md:w-1/2 md:pr-12 ml-5">
                            {/* Badge Section */}


                            <h2
                                className="
    text-[1.25rem] sm:text-[1.5rem] lg:text-[1.875rem]   /* font-size */
    font-medium sm:font-semibold lg:font-bold        /* font-weight: 700 */
    leading-[1.75rem] sm:leading-[2rem] lg:leading-[2.375rem] /* line-height */
    tracking-[-0.02em] /* letter-spacing */
    mt-0 mb-5
    font-['Inter',sans-serif]
    text-black
  "
                                style={{ color: "#111314" }}
                            >

                                Creative Analysis
                            </h2>
                            <p
                                className="text-sm sm:text-[15px] md:text-[19px] 
             font-normal 
             leading-[1.3rem] sm:leading-[1.5rem] md:leading-[1.55rem] 
             pr-2 md:pr-5 md:mt-4 
             text-[#6c6c6c]"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                <span>
                                    Analyze creatives across platforms to understand what <br /> designs and copy work best across ads, ad sets, and <br /> segments.
                                </span>
                            </p>


                        </div>

                        {/* Image on the right */}
                        <div className="md:w-1/2  md:-mt-7 md:pl-1 mr-8">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed3f4df47e53bf47633fde_SSA%20creative%20analysis.webp"
                                alt="Product"
                                className="md:max-w-[700px] rounded-lg sm:mx-w-[45px]"
                            />
                        </div>
                    </div>
                </div>

                {/* New section with image on the right side and content on the left - MOBILE VERSION */}
                <div className="w-full bg-gray-100 mx-auto px-4 py-8 mt-20 block md:hidden">
                    <div className="flex flex-col items-center text-center">
                        {/* Image at the top for mobile */}
                        <div className="w-full mb-6">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed3f4df47e53bf47633fde_SSA%20creative%20analysis.webp"
                                alt="Product"
                                className="w-full h-auto rounded-lg"
                            />
                        </div>

                        {/* Content below image for mobile */}
                        <div className="w-full">
                            {/* Badge Section */}


                            <h2
                                className="
    text-[1.59rem] sm:text-[1.5rem] lg:text-[1.875rem]   /* font-size */
     font-bold lg:font-bold        /* font-weight: 700 */
    leading-[1.75rem] sm:leading-[2rem] lg:leading-[2.375rem] /* line-height */
    tracking-[-0.02em] /* letter-spacing */
    mt-0 mb-5
    font-['Inter',sans-serif]
    text-black
    text-center
  "
                                style={{ color: "#111314" }}
                            >
                                Creative Analysis
                            </h2>
                            <p
                                className="text-sm text-[14px] md:text-[19px] 
             font-normal 
             leading-[1.3rem] sm:leading-[1.5rem] md:leading-[1.55rem] 
             pr-2 md:pr-5 md:mt-4 
             text-[#6c6c6c]
             text-center"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                <span>
                                    Analyze creatives across platforms to understand what <br /> designs and copy work best across ads, ad sets, and segments.
                                </span>
                            </p>
                        </div>
                    </div>
                </div>


                <PrebiultOptimizeTestomonisl />






                <div
                    className="w-full h-120 text-black mt-25 bg-cover bg-center"
                    style={{
                        backgroundImage:
                            "url('https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e59aa7eb11fac02d36ffe0_Mask%20group.webp'), linear-gradient(#ecfeff, #bad6fb)",
                        backgroundPosition: "0 100%, 0 0",
                        backgroundSize: "cover, auto",
                    }}
                >
                    <div className="max-w-8xl mx-5  grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        {/* LEFT SIDE (Heading) */}

                        {/* MOBILE VIEW */}
                        <h2
                            className="block md:hidden text-[2.25rem] mt-2  leading-[2.2rem] font-bold text-black tracking-[-0.02em] text-center mb-6"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            Ready to make <br />
                            confident, data-driven <br />
                            decisions faster than <br />
                            ever?
                        </h2>

                        {/* TABLET / MID VIEW */}
                        <h2
                            className="hidden sm:block md:hidden text-[2.25rem] leading-[2.8rem] font-bold text-black tracking-[-0.02em] text-center mb-6"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            Ready to make confident, <br />
                            data-driven decisions faster than ever?
                        </h2>

                        {/* DESKTOP VIEW */}
                        <h2
                            className="hidden md:block text-[3rem] mt-26 leading-[3.5rem] font-bold text-black tracking-[-0.02em] mb-6"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            Ready to make confident, data-driven decisions faster than ever?
                        </h2>

                        {/* RIGHT SIDE (Form) */}
                        <div className="w-full md:mt-15 ml-0 md:ml-10">
                            <div className="flex flex-col items-center md:items-start">
                                {/* Input Field */}
                                <input
                                    type="text"
                                    placeholder="Company Email"
                                    required
                                    className="w-full max-w-[550px] mt-6 md:mt-0 sm:-mt-6 leading-6 text-[#0957bd] bg-transparent border-b border-b-[#10aee8] focus:outline-none focus:border-b-[#3898ec] h-12 px-0 mb-4 font-inter text-sm text-center md:text-left"
                                />

                                {/* Checkbox */}
                                <label className="flex items-start cursor-pointer justify-center md:justify-start w-full max-w-md">
                                    <input
                                        type="checkbox"
                                        className="
            mt-1 mr-2 md:w-3 md:h-3 w-4 h-3 appearance-none border border-gray-600 
            bg-[url('https://d3e54v103j8qbb.cloudfront.net/static/custom-checkbox-checkmark.589d534424.svg')] 
            bg-center bg-no-repeat bg-contain
            checked:bg-blue-500 checked:shadow-[0_0_6px_2px_rgba(59,130,246,0.6)]
            transition-all duration-200
           
          "
                                    />
                                    <span className="text-[#5e728d] max-w-[25rem] mb-0 text-xs font-normal leading-[1.125rem] inline-block cursor-pointer font-inter text-center md:text-left">
                                        I agree to the <strong className="font-bold">privacy policy</strong> including to Triple Whale using my contact details for marketing purposes.
                                    </span>
                                </label>

                                {/* Submit Button */}
                                <input
                                    type="submit"
                                    value="Book a Demo"
                                    className="mt-6 bg-[#0c70f2] h-11 text-white rounded-md w-32 px-[1.125rem] py-[0.25rem] font-inter text-[0.875rem] font-medium leading-6 cursor-pointer transition-all duration-200 mx-auto md:mx-0 hover:bg-[#0958c7]"

                                />
                            </div>
                        </div>
                    </div>
                </div>








                <Footer />

            </section >


        </div >



    );
}

export default Prebuilt;