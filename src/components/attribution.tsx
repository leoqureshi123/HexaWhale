import Footer from "./Footer.tsx";
import Frequent from "../components/FrequentlyAsk.tsx";
import AttributionTestimonial from "../components/Attribution_testimonial.tsx";
import { useEffect } from 'react';



const Attribution: React.FC = () => {

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="w-full h-screen">
            {/* Empty page - ready for your custom content */}
            <section
                className="h-[800px] bg-cover bg-center py-29"
                style={{
                    backgroundImage: "linear-gradient(#b4e2f3,#f4f6f880)",
                }}
            >
                {/* Badge Section */}
                <div className="flex justify-center mt-2 sm:justify-start pl-0 sm:pl-8 pt-10">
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
                        Attribution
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
                    <span className="block sm:hidden -mt-5  mb-3 text-4xl text-center mr-7">
                        Attribution you can trust to drive profitable growth
                    </span>

                    {/* Desktop view */}
                    <span className="hidden sm:block ">
                        Attribution you <br /> can trust to drive <br /> profitable growth
                    </span>
                </h1>

                <p
                    className="text-base md:text-[20px] font-normal pl-8 md:mt-8 text-[#6c6c6c]"
                    style={{ fontFamily: "Inter, sans-serif" }}
                >
                    {/* Mobile version (with manual line breaks) */}
                    <span className="block sm:hidden ml-7">
                        Triple Whale's proprietary pixel technology <br />
                        captures data that other platforms miss, <br />
                        providing the foundation for more accurate <br />
                        analytics and smarter marketing decisions.
                    </span>

                    {/* Desktop version (single flowing paragraph) */}
                    <span className="hidden sm:block">
                        Get full-funnel visibility into your marketing <br /> performance. Triple Whale’s best-in-class multi-touch <br /> attribution models show you the real impact of every <br /> touchpoint—so you can scale profitably.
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
        bg-blue-500 text-white 
        transition duration-300 ease-in-out 
        hover:bg-blue-600 
        focus:outline-none focus:ring-2 focus:ring-blue-400
        rounded-md 

        h-[2.3rem] w-[7rem] text-sm    /* 📱 mobile size */
        sm:h-[2.625rem] sm:w-auto sm:px-[1rem] sm:text-[1rem]  /* 💻 desktop size */

        font-inter font-semibold leading-6
        sm:top-[4px] sm:right-[6px]
      "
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
                <div className="hidden md:block absolute top-110 right-66 transform -translate-y-1/2 w-2/5">
                    <img
                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed4e61a1fc17e3d8dca771_Pixel%20vs%20Platform%20Attribution.webp"
                        alt="Product"
                        className="max-w-[800px] h-auto rounded-lg"
                    />
                </div>

                {/* Mobile Image - visible only on mobile, positioned at bottom */}
                <div className="md:hidden flex justify-center mt-8 px-4">
                    <img
                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed4e61a1fc17e3d8dca771_Pixel%20vs%20Platform%20Attribution.webp"
                        alt="Product"
                        className="max-w-full h-auto rounded-lg"
                    />
                </div>

                {/* Grey section at the bottom */}

                {/* New section with image on the left side */}
                <div className="w-full bg-gray-100 h-170 mx-auto px-4 py-8 mt-10">
                    <div className="flex flex-col md:flex-row items-center">
                        {/* Image on the left */}
                        <div className="md:w-1/2 sm:mb-6  md:mb-2 md:pr-8">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed4e861a4f36f9cc1c7ac5_Frame%20(46).webp"
                                alt="Product"
                                className="md:max-w-[790px] rounded-lg sm:mx-w-[45px] md:-mt-8"
                            />
                        </div>

                        {/* Content on the right */}
                        <div className="md:w-1/2 md:pl-35 md:pb-10">
                            {/* Badge Section */}
                            <div className="flex justify-center  md:justify-start mb-10 mt-6 sm:mt-10">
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
                                    Attribution models
                                </div>
                            </div>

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
                                Models for every marketing <br className="block sm:hidden" /> strategy
                            </h2>
                            <p
                                className="text-sm sm:text-[15px] md:text-[20px] 
             font-normal 
             leading-[1.3rem] sm:leading-[1.5rem] md:leading-[1.75rem] 
             pr-2 md:pr-5 md:mt-5 sm:mt-8
             text-[#6c6c6c]
             text-center sm:text-left"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                <span>
                                    Choose from seven industry-leading attribution <br /> models designed to fit your business goals. Whether you prioritize first-touch, last-touch, or multi-touch attribution, get the clarity you need to optimize performance and scale.
                                </span>
                            </p>


                        </div>
                    </div>
                </div>
                {/* New section with image on the right side and content on the left - DESKTOP VERSION */}
                <div className="w-full bg-gray-100 mx-auto px-4 py-8 mt-20 hidden md:block">
                    <div className="flex flex-col md:flex-row items-center">
                        {/* Content on the left */}
                        <div className="md:w-1/2 md:pr-8 ml-5">
                            {/* Badge Section */}
                            <div className="flex justify-center md:justify-start  mb-4">
                                <div
                                    className="inline-block rounded-lg mb-4 text-center border border-[#10aee8]/80"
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
                                    total impact ATTRIBUTION
                                </div>
                            </div>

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
                                See the complete picture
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
                                    Clicks don’t tell the whole story. Our Total Impact <br /> model blends multi-touch attribution with Post- <br />
                                    Purchase Survey responses to show how every <br /> touchpoint contributes to your bottom line.                                </span>
                            </p>


                        </div>

                        {/* Image on the right */}
                        <div className="md:w-1/ mt-8 md:mt-12 md:pl-1 mr-8">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67f3a7955c867180b4e4c6ba_TIA.svg"
                                alt="Product"
                                className="md:max-w-[840px] rounded-lg sm:mx-w-[45px]"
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
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67f3a7955c867180b4e4c6ba_TIA.svg"
                                alt="Product"
                                className="w-full h-auto rounded-lg"
                            />
                        </div>

                        {/* Content below image for mobile */}
                        <div className="w-full">
                            {/* Badge Section */}
                            <div className="flex justify-center mb-4">
                                <div
                                    className="inline-block rounded-lg mb-4 text-center border border-[#10aee8]/80"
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
                                    total impact ATTRIBUTION
                                </div>
                            </div>

                            <h2
                                className="
    text-[1.25rem] sm:text-[1.5rem] lg:text-[1.875rem]   /* font-size */
    font-medium sm:font-semibold lg:font-bold        /* font-weight: 700 */
    leading-[1.75rem] sm:leading-[2rem] lg:leading-[2.375rem] /* line-height */
    tracking-[-0.02em] /* letter-spacing */
    mt-0 mb-5
    font-['Inter',sans-serif]
    text-black
    text-center
  "
                                style={{ color: "#111314" }}
                            >
                                See the complete picture
                            </h2>
                            <p
                                className="text-sm sm:text-[15px] md:text-[19px] 
             font-normal 
             leading-[1.3rem] sm:leading-[1.5rem] md:leading-[1.55rem] 
             pr-2 md:pr-5 md:mt-4 
             text-[#6c6c6c]
             text-center"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                <span>
                                    Clicks don’t tell the whole story. Our Total Impact <br /> model blends multi-touch attribution with Post- <br />
                                    Purchase Survey responses to show how every <br /> touchpoint contributes to your bottom line.                                </span>
                            </p>
                        </div>
                    </div>
                </div>


                {/* New section with image on the left side - DESKTOP VERSION (unchanged) */}
                <div className="w-full bg-gray-100 h-250 mx-auto px-4 py-8 mt-10 hidden md:block">
                    <div className="flex flex-col md:flex-row items-center">
                        {/* Image on the left */}
                        <div className="md:w-1/2  md:mb-2 md:pr-8">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed4917b423c93557c80875_Product%20-1.webp"
                                alt="Product"
                                className="md:max-w-[790px] rounded-lg sm:mx-w-[45px] md:-mt-8"
                            />
                        </div>

                        {/* Content on the right */}
                        <div className="md:w-1/2 md:pl-35 md:pb-10">
                            {/* Badge Section */}
                            <div className="flex justify-center md:justify-start mb-10">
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
                                    triple pixel
                                </div>
                            </div>

                            <h2
                                className=" 
    text-[1.25rem] sm:text-[1.5rem] lg:text-[1.875rem]   /* font-size */
    font-medium sm:font-semibold lg:font-bold        /* font-weight: 700 */
    leading-[1.75rem] sm:leading-[2rem] lg:leading-[2.375rem] /* line-height */
    tracking-[-0.02em] /* letter-spacing */
    mt-8 mb-0 
    font-['Inter',sans-serif]
    text-black
  "
                                style={{ color: "#111314" }}
                            >
                                Capture the data <br />
                                others miss
                            </h2>
                            <p
                                className="text-sm sm:text-[15px] md:text-[20px] 
             font-normal 
             leading-[1.3rem] sm:leading-[1.5rem] md:leading-[1.75rem] 
             pr-2 md:pr-5 md:mt-5 
             text-[#6c6c6c]"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                <span>
                                    Triple Pixel’s advanced tracking technology captures <br /> more customer behavior data than standard tracking <br /> solutions, giving you a more accurate view of your <br /> marketing performance and ROI.                                </span>
                            </p>


                        </div>
                    </div>
                </div>

                {/* New section with image on the left side - MOBILE VERSION (centered content) */}
                <div className="w-full bg-gray-100 h-250 mx-auto px-4 py-8 mt-10 block md:hidden">
                    <div className="flex flex-col items-center text-center">
                        {/* Image at the top for mobile */}
                        <div className="w-full mb-6">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed4917b423c93557c80875_Product%20-1.webp"
                                alt="Product"
                                className="w-full h-auto rounded-lg"
                            />
                        </div>

                        {/* Content centered for mobile */}
                        <div className="w-full flex flex-col items-center text-center">
                            {/* Badge Section */}
                            <div className="flex justify-center mb-4">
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
                                    triple pixel
                                </div>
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
                                Capture the data <br />
                                others miss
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
                                    Triple Pixel’s advanced tracking technology captures  more customer behavior data than standard tracking <br /> solutions, giving you a more accurate view of your  marketing performance and ROI.                                </span>
                            </p>


                        </div>
                    </div>
                </div>

                {/* New section 2 with image on the right side and content on the left - DESKTOP VERSION */}
                <div className="w-full bg-gray-100 h-160 mx-auto px-4 py-8 mt-20 hidden md:block">
                    <div className="flex flex-col md:flex-row items-center">
                        {/* Content on the left */}
                        <div className="md:w-1/2 md:pr-8 ml-5">
                            {/* Badge Section */}
                            <div className="flex justify-center md:justify-start  mb-4">
                                <div
                                    className="inline-block rounded-lg mb-4 text-center border border-[#10aee8]/80"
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
                                    pre-built analysis
                                </div>
                            </div>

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
                                Move fast with powerful, ready-to-use dashboards
                            </h2>
                            <p
                                className="text-sm sm:text-[15px] md:text-[20px] 
             font-normal 
             leading-[1.3rem] sm:leading-[1.5rem] md:leading-[1.55rem] 
             pr-2 md:pr-5 md:mt-4 
             text-[#6c6c6c]"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                <span>
                                    Get straight to the insights that matter. With pre-built attribution dashboards, you can track performance across channels, ad sets, and creatives—without the complexity. </span>
                            </p>


                        </div>

                        {/* Image on the right */}
                        <div className="md:w-1/  md:-mt-8 md:pl-1 mr-8">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed4ef0d7717512904e3cdb_Frame%20(47).webp"
                                alt="Product"
                                className="md:max-w-[770px] rounded-lg sm:mx-w-[45px]"
                            />
                        </div>
                    </div>
                </div>

                {/* New section with image on the right side and content on the left - MOBILE VERSION */}
                <div className="w-full bg-gray-100  mx-auto px-4 py-8 mt-20 block md:hidden">
                    <div className="flex flex-col items-center text-center">
                        {/* Image at the top for mobile */}
                        <div className="w-full mb-6">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed4ef0d7717512904e3cdb_Frame%20(47).webp"
                                alt="Product"
                                className="w-full h-auto rounded-lg"
                            />
                        </div>

                        {/* Content below image for mobile */}
                        <div className="w-full">
                            {/* Badge Section */}
                            <div className="flex justify-center mb-4">
                                <div
                                    className="inline-block rounded-lg mb-4 text-center border border-[#10aee8]/80"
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
                                    pre-built analysis
                                </div>
                            </div>

                            <h2
                                className="
    text-[1.25rem] sm:text-[1.5rem] lg:text-[1.875rem]   /* font-size */
    font-medium sm:font-semibold lg:font-bold        /* font-weight: 700 */
    leading-[1.75rem] sm:leading-[2rem] lg:leading-[2.375rem] /* line-height */
    tracking-[-0.02em] /* letter-spacing */
    mt-0 mb-5
    font-['Inter',sans-serif]
    text-black
    text-center
  "
                                style={{ color: "#111314" }}
                            >
                                Move fast with powerful, ready-to-use dashboards
                            </h2>
                            <p
                                className="text-sm sm:text-[15px] md:text-[20px] 
             font-normal 
             leading-[1.3rem] sm:leading-[1.5rem] md:leading-[1.55rem] 
             pr-2 md:pr-5 md:mt-4 
             text-[#6c6c6c]
             text-center"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                <span>
                                    Get straight to the insights that matter. With pre-built attribution dashboards, you can track performance across channels, ad sets, and creatives—without the complexity. </span>
                            </p>
                        </div>
                    </div>
                </div>

                <AttributionTestimonial/>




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


                <Frequent title="Frequently Asked Questions" faqType="attribution" />





                <Footer />

            </section >


        </div >



    );
}

export default Attribution;