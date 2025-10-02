import Footer from "./Footer.tsx";
import Frequent from "../components/FrequentlyAsk.tsx";
import { useEffect } from 'react';



interface MarketingLink {
    href: string;
    imgSrc: string;
    title: string;
    imgWidth?: string;
    imgHeight?: string;
}





const IdentitySection: React.FC = () => {
     useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

    const marketingLinks: MarketingLink[] = [

        {
            href: "/triple-pixel",
            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3315ff3b14d1d9d9139e3_Group%201321322933.svg",
            title: "Attribution",
            imgWidth: "w-7",
            imgHeight: "h-7",
        },

        {
            href: "/triple-pixel",
            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3322572e7a801d474a916_Group%201321322936.svg",
            title: "Website analytics",
            imgWidth: "w-8",
            imgHeight: "h-8",
        },

        {
            href: "/triple-pixel",

            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e557f3b951960b3f68411a_Group%20(13).svg",
            title: "Sonar Send",
            imgWidth: "w-8",
            imgHeight: "h-8",
        },

        {
            href: "/triple-pixel",

            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3315ff3b14d1d9d9139e3_Group%201321322933.svg",
            title: "Sonar Optimize",
            imgWidth: "w-7",
            imgHeight: "h-7",
        },

        {
            href: "/triple-pixel",

            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3319486214ea484442c75_Group%201321322935.svg",
            title: "Custom Business Intelligence",
            imgWidth: "w-7",
            imgHeight: "h-7",
        },

        {
            href: "/triple-pixel",

            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e33269d1234c05b24d45e9_Vector%20(43).svg",
            title: "customer segmentation",
            imgWidth: "w-10",
            imgHeight: "h-10",
        },


    ];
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
                <div className="flex justify-center mt-12 sm:justify-start pl-0 sm:pl-8 pt-10">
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
                        ADVANCED IDENTITY RESOLUTION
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
                        Data you can actually <br /> trust
                    </span>

                    {/* Desktop view */}
                    <span className="hidden sm:block ">
                        Data you can <br /> actually trust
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
                        Triple Whale's proprietary pixel technology captures <br /> data that other platforms miss,
                        providing the <br /> foundation for more accurate analytics and smarter <br /> marketing decisions.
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
                    <span className="hidden sm:block">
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
                <div className="hidden md:block absolute top-3/5 right-20 transform -translate-y-1/2 w-2/5">
                    <img
                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed4917b423c93557c80875_Product%20-1.webp"
                        alt="Product"
                        className="max-w-[490px] h-auto rounded-lg"
                    />
                </div>

                {/* Mobile Image - visible only on mobile, positioned at bottom */}
                <div className="md:hidden flex justify-center mt-8 px-4">
                    <img
                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed4917b423c93557c80875_Product%20-1.webp"
                        alt="Product"
                        className="max-w-full h-auto rounded-lg"
                    />
                </div>

                {/* Grey section at the bottom */}

                {/* New section with image on the left side */}
                <div className="w-full bg-gray-100 mx-auto px-4 py-8 mt-20">
                    <div className="flex flex-col md:flex-row items-center">
                        {/* Image on the left */}
                        <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed56e13703df62d42eac33_Product-3.webp"
                                alt="Product"
                                className="md:max-w-[790px] rounded-lg sm:mx-w-[45px]"
                            />
                        </div>

                        {/* Content on the right */}
                        <div className="md:w-1/2 md:pl-35 md:pb-5">
                            {/* Badge Section */}
                            <div className="flex justify-center md:justify-start mb-4">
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
                                    What it is
                                </div>
                            </div>

                            <h2
                                className="
    text-[1.25rem] sm:text-[1.5rem] lg:text-[1.875rem]   /* font-size */
    font-medium sm:font-semibold lg:font-bold        /* font-weight: 700 */
    leading-[1.75rem] sm:leading-[2rem] lg:leading-[2.375rem] /* line-height */
    tracking-[-0.02em] /* letter-spacing */
    mt-0 mb-0 
    font-['Inter',sans-serif]
    text-black
  "
                                style={{ color: "#111314" }}
                            >
                                Advanced identity graph + robust <br /> server-side tech—fully compliant.
                            </h2>
                            <p
                                className="text-sm sm:text-[15px] md:text-[20px] 
             font-normal 
             leading-[1.3rem] sm:leading-[1.5rem] md:leading-[1.75rem] 
             pr-2 md:pr-5 md:mt-4 
             text-[#6c6c6c]"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                <span>
                                    Create a complete picture of how your customers <br />
                                    discover, engage, and purchase from your brand— <br />
                                    across every device and customer touchpoint—even <br />
                                    as browser restrictions and privacy regulations get <br />
                                    tighter.
                                </span>
                            </p>


                        </div>
                    </div>
                </div>
                {/* New section with image on the right side and content on the left */}
                <div className="w-full bg-gray-100 mx-auto px-4 py-8 mt-20">
                    <div className="flex flex-col md:flex-row items-center">
                        {/* Content on the left */}
                        <div className="md:w-1/2 md:pr-8 ml-5">
                            {/* Badge Section */}
                            <div className="flex justify-center md:justify-start  mb-4">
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
                                    How it works
                                </div>
                            </div>

                            <h2
                                className="
    text-[1.25rem] sm:text-[1.5rem] lg:text-[1.875rem]   /* font-size */
    font-medium sm:font-semibold lg:font-bold        /* font-weight: 700 */
    leading-[1.75rem] sm:leading-[2rem] lg:leading-[2.375rem] /* line-height */
    tracking-[-0.02em] /* letter-spacing */
    mt-0 mb-0 
    font-['Inter',sans-serif]
    text-black
  "
                                style={{ color: "#111314" }}
                            >
                                End-to-end customer journey <br /> tracking
                            </h2>
                            <p
                                className="text-sm sm:text-[15px] md:text-[20px] 
             font-normal 
             leading-[1.3rem] sm:leading-[1.5rem] md:leading-[1.75rem] 
             pr-2 md:pr-5 md:mt-4 
             text-[#6c6c6c]"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                <span>
                                    Capture every customer interaction—from first <br /> touchpoint to repeat purchase—so you always have a <br /> real-time view of their buying journey.
                                </span>
                            </p>


                        </div>

                        {/* Image on the right */}
                        <div className="md:w-1/2 mt-8 md:mt-0 md:pl-1 mr-8">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed49c4f47e53bf476b2c33_Product-2.webp"
                                alt="Product"
                                className="md:max-w-[740px] rounded-lg sm:mx-w-[45px]"
                            />
                        </div>
                    </div>
                </div>
                {/* Badge Section */}
                <div className="flex flex-col items-center mt-12">
                    {/* Badge */}
                    <div
                        className="inline-block rounded-lg border border-[#10aee8]/80"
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
                        What IT POWERS
                    </div>

                    {/* Heading */}
                    <h2
                        className="text-black tracking-[-0.02em] mt-6 mb-0 font-[Inter] text-[1.5rem] sm:text-[1.875rem] font-bold leading-[2.2rem] sm:leading-[2.375rem] text-center"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        Better Data. Better
                        <span className="block sm:inline"> Outcomes.</span>
                    </h2>

                    {/* Desktop version (single flowing paragraph) */}
                    {/* Paragraph Section */}
                    <p
                        className="hidden md:block text-[20px] font-normal mt-3 text-[#6c6c6c] leading-[1.6] whitespace-pre-line"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        <span className="ml-7">Higher-quality data powers deeper analysis, precise</span> <br />
                        <span className="ml-3">attribution, and sharper audience segmentation—fueling</span> <br />
                        <span className="ml-10">every insight across Triple Whale’s entire platform.</span>
                    </p>

                    {/* Mobile (sm) version */}
                    <p
                        className="block md:hidden text-[18px] font-normal mt-3 text-[#6c6c6c] leading-[1.6] text-center"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        Higher-quality data powers deeper analysis, precise attribution, and sharper
                        audience segmentation—fueling every insight across <br /> Triple Whale’s entire platform.
                    </p>




                </div>

                {/* Gray Cards Section */}
                <div className="w-full max-w-[1680px] mx-auto  md:mt-2 py-6 md:py-12 px-4 md:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {marketingLinks.slice(0, 6).map((link: MarketingLink, index: number) => (
                            <a
                                key={index}
                                href={link.href}
                                className="bg-gray-100 rounded-2xl p-6 flex items-center space-x-7 transition-all duration-300 w-full min-h-[6.15rem] shadow-sm"
                                style={{
                                    justifyContent: "flex-start",
                                    alignItems: "center",
                                }}
                            >
                                <img
                                    src={link.imgSrc}
                                    loading="lazy"
                                    alt=""
                                    className={`${link.imgWidth || "w-10"} ${link.imgHeight || "h-10"} flex-shrink-0`}
                                />
                                <h4
                                    className="text-[#0c70f2] m-0 uppercase text-[14px] leading-[1.25rem]"
                                    style={{
                                        fontFamily: "Inter, sans-serif",
                                        fontWeight: "700",
                                    }}
                                >
                                    {link.title}
                                </h4>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="px-0 md:px-4">
                    <div
                        className="w-full max-w-[1200px] mx-auto bg-[#b8e1f0] rounded-3xl flex flex-col md:flex-row overflow-hidden"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        {/* Mobile Layout */}
                        <div className="md:hidden w-full">
                            {/* Image - full width on mobile */}
                            <div className="relative w-3/3 h-full flex items-center justify-center">
                                <img
                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ec9cc2684668c300f134e2_aef10ed54c1a28f636e40e27bff92bc8_64be92aa6205d0a0f56a4fbb_Screenshot%202023-07-24%20at%2011.02.55%20AM.png"
                                    alt="Milk Bar pastries and cookies"
                                    className="w-full h-full object-contain"
                                />
                            </div>

                            {/* 1 source of truth - below image on mobile */}
                            <div className="w-full h-20 bg-[#8CE0FF] px-0 py-4 text-center">
                                <div className="flex items-center justify-center gap-3">
                                    <p className="text-[2.25rem]  font-bold leading-[2.375rem]">1</p>
                                    <p className="text-[1.1125rem] font-normal leading-[1.3] whitespace-nowrap">
                                        source of truth
                                    </p>
                                </div>
                            </div>

                            {/* Logo */}
                            <div className="w-full p-6 flex justify-center">
                                <img
                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67efd773f2d716b53b0d84d6_milkbar.svg"
                                    alt="Milk Bar Logo"
                                    className="w-40 h-auto"
                                />
                            </div>

                            {/* Testimonial Text */}
                            <div className="w-full pl-21">
                                <p
                                    className="text-black text-lg"
                                    style={{
                                        fontFamily: "Inter, sans-serif",
                                        fontWeight: 700,
                                        lineHeight: "1.5",
                                    }}
                                >
                                    "It's our book of truth when it <br /> comes to what's performing and <br />  what's
                                    not. From a performance <br /> standpoint, we're at the point <br /> where we live
                                    and die by what's in <br /> <span className="ml-20">Triple Whale.</span>"
                                </p>

                                {/* Author Information */}
                                <div className="mt-6 flex flex-col mr-19 items-center">
                                    <p className="text-black text-[1.4375rem] mr-45 font-bold">Greg Dalby</p>
                                    <p className="text-black text-sm font-normal mt-2">
                                       
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Desktop Layout */}
                        <div className="hidden md:flex w-full h-[550px]">
                            {/* Left Column (Image) */}
                            <div className="relative w-full md:w-2/4 -top-18 h-140 flex items-center justify-center">
                                {/* Image - milki bar image full contain */}
                                <img
                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ec9cc2684668c300f134e2_aef10ed54c1a28f636e40e27bff92bc8_64be92aa6205d0a0f56a4fbb_Screenshot%202023-07-24%20at%2011.02.55%20AM.png"
                                    alt="Milk Bar pastries and cookies"
                                    className="w-full h-full object-contain"
                                />

                                {/* Bottom Overlay 1 and source of truth (full width) */}
                                <div className="absolute -bottom-22 left-0 w-full h-40 bg-[#8CE0FF] px-6 py-6 text-center">
                                    <div className="flex items-center justify-center gap-3">
                                        <p className="text-[2.25rem] mt-10  font-bold leading-[2.375rem]">1</p>
                                        <p className="text-[1.1125rem] mt-10 font-normal leading-[1.3] whitespace-nowrap">
                                            source of truth
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column (Content) */}
                            <div className="w-full md:w-3/5 p-8 md:p-12 relative flex flex-col justify-center">
                                <img
                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67efd773f2d716b53b0d84d6_milkbar.svg"
                                    alt="Milk Bar Logo"
                                    className="absolute top-20  w-48 h-auto"
                                />
                                <p
                                    className="text-black mt-16 md:mt-40"
                                    style={{
                                        fontFamily: "Inter, sans-serif",
                                        fontSize: "1.865rem",
                                        fontWeight: 700,
                                        lineHeight: "2.2rem",
                                    }}
                                >
                                    "It's our book of truth when it comes to what's performing and what's
                                    not. From a performance standpoint, we're at the point where we live
                                    and die by what's in Triple Whale."
                                </p>

                                <div>
                                    <p className="text-black text-[1.4375rem] font-bold mt-8">Greg Dalby</p>
                                    <p className="text-black text-sm font-normal mt-2">
                                        SVP Omnichannel, Milk Bar
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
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
                                    className="w-full max-w-[550px] mt-6 md:mt-0 sm:-mt-6 leading-6 text-[#5e728d] bg-transparent border-b border-b-[#10aee8] focus:outline-none focus:border-b-[#3898ec] h-12 px-0 mb-4 font-inter text-sm text-center md:text-left"
                                />

                                {/* Checkbox */}
                                <label className="flex items-start  cursor-pointer justify-center md:justify-start">
                                    <input
                                        type="checkbox"
                                        className="
            mt-1 mr-2 w-4 h-4 appearance-none border border-gray-600 rounded 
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


                <Frequent/>


                <Footer />

            </section >


        </div >



    );
}

export default IdentitySection;