import Gethour from "../components/Gethour.tsx";
import ConfidenceMore from "../components/ConfidenceMore.tsx";
import GetRevenue from "../components/Getrevenue.tsx";
import Footer from "../components/Footer.tsx";
import { useEffect } from 'react';


const WhatsNew = () => {
      useEffect(() => {
            window.scrollTo(0, 0);
        }, []);
    return (
        <>
            {/* Added black background to the entire page */}
            <div className="bg-black">
                <div id="get-smarter" className="relative w-full h-screen mb-10 overflow-hidden">
                    {/* Background Video */}
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute -top-[9rem] left-0 w-full h-[67.5rem] object-cover"
                    >
                        <source
                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0%2F68c863f2dc5c95ff7bae6ca6_hero-video-overlay-transcode.webm"
                            type="video/mp4"
                            data-wf-ignore="true"
                        />
                        Your browser does not support the video tag.
                    </video>

                    {/* Mobile View - Separate layout for small screens */}
                    <div className="relative z-10 flex flex-col md:hidden mt-8 items-center justify-center h-full text-white px-6">
                        <h1
                            style={{
                                fontFamily: "Inter, sans-serif",
                                fontSize: "2.875rem",
                                fontWeight: "700",
                                lineHeight: "1.2",
                                color: "#ecf6ff",
                                marginTop: "1.25rem",
                                marginBottom: "0.625rem",
                                textAlign: "center",
                            }}
                        >
                            Built to break records
                        </h1>

                        <p className="mt-6 mb-10 font-normal text-[1.125rem] leading-[1.5] text-center"
                            style={{
                                fontFamily: "Inconsolata, monospace",
                            }}>
                            BFCM is for breaking records. That's why we're giving you 35+ updates to help you make more money this holiday season.
                        </p>

                        <div className="flex flex-col gap-4 w-[15.625rem] max-w-md">
                            <a
                                href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                target="_blank"
                                className="
        bg-[#171717] 
        text-white 
        rounded-[2.5rem]  
        px-[1.25rem] 
        py-[1.0625rem] 
        cursor-pointer
        transition-colors duration-300 
        hover:bg-white 
        hover:text-black
        text-center
        text-[0.875rem]
        w-full
      "
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                Register for webinar
                            </a>

                            <a
                                href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                target="_blank"
                                className="bg-transparent border border-white rounded-[2.5rem] px-[0.625rem] py-[0.9375rem] text-white transition-colors duration-300 
        hover:bg-white 
        hover:text-black  cursor-pointer
        text-center
        text-[0.875rem]
        w-full"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                Get personalized walkthrough
                            </a>
                        </div>
                    </div>

                    {/* Desktop View - Separate layout for medium screens and up */}
                    <div className="relative z-10 hidden md:flex flex-col mt-4 items-center justify-center h-full text-white">
                        <h1
                            style={{
                                fontFamily: "Inter, sans-serif",
                                fontSize: "6rem",
                                fontWeight: "700",
                                lineHeight: "80%",
                                color: "#ecf6ff",
                                marginTop: "1.25rem",
                                marginBottom: "0.625rem",
                            }}
                        >
                            Built to break <br /> <span className="ml-[8.25rem]">records</span>
                        </h1>

                        <p className="mt-10 mb-20 font-normal text-[1.5rem] leading-[120%] "
                            style={{
                                fontFamily: "Inconsolata, monospace",
                            }}>
                            BFCM is for breaking records. That's why we're giving you <br /> <span className="ml-[2.5rem]"> 35+ updates to help
                                you make more money this holiday <br /></span>  <span className="ml-[18.75rem]">season.</span>
                        </p>
                        <div className="flex justify-between  items-center w-full">
                            <a
                                href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                target="_blank"
                                className="
        bg-[#171717] 
        text-white 
        ml-[26.5rem] 
        rounded-[2.5rem]  
        px-[4.375rem] 
        py-[0.9375rem] 
        cursor-pointer
        transition-colors duration-300 
        hover:bg-white 
        hover:text-black
      "
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                Register for webinar
                            </a>

                            <a
                                href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                target="_blank"
                                className="bg-transparent border mr-[24rem] border-white rounded-[2.5rem] px-[2.1875rem] py-[0.9375rem] text-white transition-colors duration-300 
        hover:bg-white 
        hover:text-black font-inter cursor-pointer"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                Get personalized walkthrough
                            </a>
                        </div>
                    </div>
                </div>

                {/* Completely Separate  */}
                <div className="w-full bg-[#171b26] py-10 -mt-10">
                    {/* Sticky Navigation Section - Only one instance now */}
                    <div className="sticky top-0 z-50 bg-[#171b26] py-4 px-4 shadow-md">
                        <div className="max-w-6xl mx-auto">
                            <div className="text-center mb-0">
                                <div className="grid grid-cols-2 sm:grid-cols-2 md:flex md:flex-wrap md:justify-center gap-1 md:gap-0">
                                    <a
                                        href="#get-smarter"
                                        className="relative text-[0.75rem] sm:text-[1.1875rem] sm:font-normal font-light mr-[0.625rem] text-gray-300 hover:text-[#109ae8] transition-colors text-right sm:text-right nav-link"
                                        style={{ fontFamily: 'Inconsolata, monospace' }}
                                    >
                                        Get smarter answers <span className="mx-1">|</span>
                                    </a>


                                    <a
                                        href="#get-hours"
                                        className="relative text-[0.75rem] sm:text-[1.1875rem] sm:font-normal font-light mr-[0.625rem] text-gray-300 hover:text-[#109ae8] transition-colors text-left sm:text-right nav-link"
                                        style={{ fontFamily: 'Inconsolata, monospace' }}
                                    >

                                        Get hours back
                                        <span className="hidden sm:inline mx-1">|</span>
                                    </a>

                                    <a
                                        href="#get-confidence"
                                        className="relative text-[0.75rem] sm:text-[1.1875rem] sm:font-normal font-light mr-[0.625rem] text-gray-300 hover:text-[#109ae8] transition-colors text-right sm:text-right nav-link"
                                        style={{ fontFamily: 'Inconsolata, monospace' }}
                                    >
                                        Get more confidence <span className="mx-1">|</span>
                                    </a>
                                    <a
                                        href="#get-revenue"
                                        className="relative text-[0.75rem] sm:text-[1.1875rem] sm:font-normal font-light mr-[0.625rem] text-gray-300 hover:text-[#109ae8] transition-colors text-left sm:text-right nav-link"
                                        style={{ fontFamily: 'Inconsolata, monospace' }}
                                    >
                                        Get revenue on autopilot
                                        <span className="hidden sm:inline mx-1"></span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="max-w-6xl mx-auto px-0 sm:px-4">
                        {/* Mobile View - Separate layout for small screens */}
                        <div className="md:hidden w-full bg-[#062940] mt-5 py-12 -ml-0 -mr-0">
                            <div className="px-6">
                                <h1
                                    className="text-[#ecf6ff] mt-8 mb-10 font-normal text-[2.125rem] leading-[1.3em]  tracking-[-0.03em] text-left"
                                    style={{
                                        fontFamily: "Inter, sans-serif",
                                    }}
                                >
                                    Get smarter <br /> answers.
                                </h1>

                                <p
                                    className="mb-8 text-[#ecf6ff] text-[0.875rem] font-normal font-['Inconsolata',monospace] text-left w-full"
                                >
                                    <span className="text-span-194">Deep Dive</span>
                                    <br /><br />
                                    Collective intelligence, working for you.
                                    <br /><br />
                                    Ask in natural language and a team of <br /> agents gets to work — breaking down the <br />
                                    problem, analyzing every angle, and <br /> delivering a clear action plan to grow <br />
                                    your business.
                                </p>

                                <div className="flex justify-starts">
                                    <a
                                        href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                        target="_blank"
                                        className="block w-fit bg-white  border border-white rounded-[2.5rem] px-[1.25rem] py-[0.625rem] text-[0.875rem] text-black transition-colors duration-300 hover:bg-transparent hover:text-white cursor-pointer"
                                        style={{ fontFamily: "Inter, sans-serif" }}
                                    >
                                        Talk to our team
                                    </a>
                                </div>
                                {/* Right side - Video content */}
                                <div className="w-[25.625rem]"> {/* Added width constraint for video content */}
                                    <div className="relative w-full pb-[56.25%] -mx-3 overflow-hidden">
                                        <iframe
                                            className="absolute top-5 left-0 w-full h-full border-0"
                                            src="https://www.youtube.com/embed/MQSi2pSRY78?rel=0"
                                            title="Moby Deep Dive"
                                            allowFullScreen
                                        ></iframe>
                                    </div>
                                </div>
                                <h1 className="mt-7 -mb-4 text-[#ecf6ff] mr-25 font-inter text-[1.75rem] font-normal leading-[1em]"

                                    style={{
                                        fontFamily: "Inter, sans-serif",

                                    }}
                                >
                                    Spotlight Updates
                                </h1>

                                {/* Mobile Cards Section */}
                                <div className="grid grid-cols-1 gap-8 mt-8">
                                    {/* Card 1 - Moby Customization & Memory */}
                                    <div className="flex flex-col items-start w-full relative  p-6 ">
                                        <img
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c533e1786e9601dfeeb27a_Part_1a.png"
                                            alt="Moby Customization & Memory"
                                            className="w-full h-auto object-cover object-center rounded-2xl shadow-lg transition-opacity duration-300 ease-in-out"
                                        />
                                        <h1
                                            className="text-[1.5rem] text-[#ecf6ff] mt-4 font-normal tracking-[-0.025em] text-left"
                                            style={{
                                                fontFamily: "Inter, sans-serif",
                                            }}
                                        >
                                            Moby Customization & <br /> Memory
                                        </h1>

                                        <p className="text-[#ecf6ff] text-left mt-2"
                                            style={{
                                                marginBottom: 0,
                                                fontFamily: "Inconsolata, monospace",
                                                fontSize: "1rem",
                                                lineHeight: "1.5",
                                                fontWeight: 400,
                                            }}
                                        >
                                            The brain behind the brain — combining business rules, memory, and learning so you get AI that actually understands your business and delivers better answers over time.
                                        </p>
                                        <img
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                            alt="Arrow Up Right"
                                            style={{
                                                width: "2.0625rem",
                                                height: "2.0625rem",
                                                position: "absolute",
                                                top: "20.375rem",
                                                right: "1rem",
                                                maxWidth: "100%",
                                                display: "block",
                                            }}
                                        />
                                        <a
                                            href="#"
                                            className="text-[#57cdf8] mt-[1.25rem] text-[1rem] block"
                                            style={{ fontFamily: "Inconsolata, monospace" }}
                                        >
                                            See it in action &gt;
                                        </a>
                                    </div>

                                    {/* Card 2 - Moby Thinking */}
                                    <div className="flex flex-col items-start w-full relative  p-6  ">
                                        <img
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c533fc65713115fb31b6f4_part_1.png"
                                            alt="Moby Thinking"
                                            className="w-full h-auto object-cover object-center rounded-2xl shadow-lg transition-opacity duration-300 ease-in-out"
                                        />
                                        <h1
                                            className="text-[1.5rem] text-[#ecf6ff] mt-4 font-normal tracking-[-0.025em] text-left"
                                            style={{
                                                fontFamily: "Inter, sans-serif",
                                            }}
                                        >
                                            Moby Thinking
                                        </h1>

                                        <p className="text-[#ecf6ff] text-left mt-2"
                                            style={{
                                                marginBottom: 0,
                                                fontFamily: "Inconsolata, monospace",
                                                fontSize: "1rem",
                                                lineHeight: "1.5",
                                                fontWeight: 400,
                                            }}
                                        >
                                            The brain at work — Moby now thinks before answering, showing its process and delivering smarter, more reliable responses.
                                        </p>
                                        <img
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                            alt="Arrow Up Right"
                                            style={{
                                                width: "2.0625rem",
                                                height: "2.0625rem",
                                                position: "absolute",
                                                top: "23.375rem",
                                                right: "1rem",
                                                maxWidth: "100%",
                                                display: "block",
                                            }}
                                        />
                                        <a
                                            href="#"
                                            className="text-[#57cdf8] mt-[1.25rem] text-[1rem] block"
                                            style={{ fontFamily: "Inconsolata, monospace" }}
                                        >
                                            See it in action &gt;
                                        </a>
                                    </div>
                                </div>
                                {/* End Mobile Cards Section */}
                            </div>
                        </div>

                        {/* Desktop View - Separate layout for medium screens and up */}
                        <div className="hidden md:block w-full bg-[#171b26] py-15">
                            <div className="flex flex-row items-start justify-between gap-10">
                                {/* Left side - Text content */}
                                <div className="w-1/2 mr-10">
                                    <h1
                                        className="text-[#ecf6ff] mt-15 -mx-28 mb-10 text-start font-normal text-[4rem] leading-[1em] tracking-[-0.03em] "
                                        style={{
                                            fontFamily: "Inter, sans-serif",
                                        }}
                                    >
                                        Get smarter <br /> answers.
                                    </h1>

                                    <p
                                        className="mb-8 text-[#ecf6ff] text-[1.1875rem] -mx-28 font-normal font-['Inconsolata',monospace] text-start"
                                    >
                                        <span className="text-span-194">Deep Dive</span>
                                        <br /><br />
                                        Collective intelligence, working for you.
                                        <br /><br />
                                        Ask in natural language and a team of agents <br /> gets to work — breaking down the
                                        problem, <br /> analyzing every angle, and delivering a clear <br /> action plan to grow
                                        your business.
                                    </p>

                                    <a
                                        href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                        target="_blank"
                                        className="block w-fit bg-white border -mx-28 -mt-3 border-white rounded-[2.5rem] px-[2.1875rem] py-[0.9375rem] text-[1rem] text-black transition-colors duration-300 hover:bg-transparent hover:text-white cursor-pointer"
                                        style={{ fontFamily: "Inter, sans-serif" }}
                                    >
                                        Talk to our team
                                    </a>
                                </div>

                                {/* Right side - Video content */}
                                <div className="w-full ml-10 mt-12">
                                    <div className="relative w-[120%] pb-[56.25%] -mx-8 h-120 justify-items-end overflow-hidden">
                                        <iframe
                                            className="absolute top-0 left-0 w-full h-full border-0"
                                            src="https://www.youtube.com/embed/MQSi2pSRY78?rel=0"
                                            title="Moby Deep Dive"
                                            allowFullScreen
                                        ></iframe>
                                    </div>
                                </div>
                            </div>
                            <h1 className="mt-42 mb-2 text-[#ecf6ff] text-start -mx-28 text-[3rem] font-normal leading-[1em]"

                                style={{
                                    fontFamily: "Inter, sans-serif",

                                }}
                            >
                                Spotlight Updates
                            </h1>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
                                {/* Card 1 */}
                                <div className="flex flex-col items-start w-[39.6875rem] relative">
                                    <img
                                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c533e1786e9601dfeeb27a_Part_1a.png"
                                        alt="Spotlight Image"
                                        className="w-full md:w-[1200px] h-[31.25rem] -mx-28 object-cover object-center rounded-2xl shadow-lg transition-opacity  duration-300 ease-in-out hover:brightness-75"
                                    />
                                    <h1
                                        className="text-[2rem] text-[#ecf6ff] -mx-28 mt-4 font-normal tracking-[-0.025em]"
                                        style={{
                                            fontFamily: "Inter, sans-serif",

                                        }}
                                    >
                                        Moby Customization &amp; Memory
                                    </h1>

                                    <p className="text-[#ecf6ff] text-start -mx-28"
                                        style={{
                                            marginBottom: 0,
                                            fontFamily: "Inconsolata, monospace",
                                            fontSize: "1.1875rem",
                                            lineHeight: "120%",
                                            fontWeight: 400,
                                        }}
                                    >
                                        The brain behind the brain — combining business rules, memory, <br /> and learning so you get AI that actually understands your <br /> business and  delivers better answers over time.

                                        <img className="mr-24"
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                            alt="Arrow Up Right"
                                            style={{
                                                width: "2.0625rem",
                                                height: "2.0625rem",
                                                position: "absolute",
                                                top: "32.625rem",
                                                right: "1.25rem",
                                                maxWidth: "100%",
                                                display: "block",
                                            }}
                                        />
                                    </p>
                                    <a
                                        href="#"
                                        className="text-[#57cdf8] mt-[1.875rem] -mx-28 mb-[1.875rem] text-[1.25rem] block"
                                        style={{ fontFamily: "Inconsolata, monospace" }}
                                    >
                                        See it in action &gt;
                                    </a>
                                    <a
                                        href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                        target="_blank"
                                        className="block w-fit bg-transparent border -mx-28 -mt-3 border-white rounded-[2.5rem] px-[2.625rem] py-[0.9375rem] text-[1rem] text-white transition-colors duration-300 hover:bg-white hover:text-black cursor-pointer"
                                        style={{ fontFamily: "Inter, sans-serif" }}
                                    >
                                        Learn more
                                    </a>
                                </div>

                                {/* Card 2 */}
                                <div className="flex flex-col items-start w-[40.3125rem]">
                                    <img
                                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c533fc65713115fb31b6f4_part_1.png"
                                        alt="Spotlight Image"
                                        className="w-full md:w-[1220px] h-[31.25rem] ml-2 object-cover object-center rounded-2xl shadow-lg transition-opacity duration-300 ease-in-out hover:brightness-75"
                                    />
                                    <h1
                                        className="text-[2rem] text-[#ecf6ff] ml-2 gap-55 mt-4 font-normal tracking-[-0.025em]"
                                        style={{
                                            fontFamily: "Inter, sans-serif",

                                        }}
                                    >
                                        Moby Thinking
                                    </h1>

                                    <p className="text-[#ecf6ff] text-start ml-2 "
                                        style={{
                                            marginBottom: 0,
                                            fontFamily: "Inconsolata, monospace",
                                            fontSize: "1.25rem",
                                            lineHeight: "120%",
                                            fontWeight: 400,
                                        }}
                                    >
                                        The brain at work — Moby now thinks before answering, showing its process and delivering smarter, more reliable responses.
                                        ‍

                                        <img className="mr-6"
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                            alt="Arrow Up Right"
                                            style={{
                                                width: "2.0625rem",
                                                height: "2.0625rem",
                                                position: "absolute",
                                                top: "139.875rem",
                                                right: "1.25rem",
                                                maxWidth: "100%",
                                                display: "block",
                                            }}
                                        />
                                    </p>
                                    <a
                                        href="#"
                                        className="text-[#57cdf8] mt-[1.875rem] mx-2 mb-[1.875rem] text-[1.25rem] block"
                                        style={{ fontFamily: "Inconsolata, monospace" }}
                                    >
                                        See it in action &gt;
                                    </a>
                                    <a
                                        href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                        target="_blank"
                                        className="block w-fit bg-transparent border mx-1 -mt-3 border-white rounded-[2.5rem] px-[2.625rem] py-[0.9375rem] text-[1rem] text-white transition-colors duration-300 hover:bg-white hover:text-black cursor-pointer"
                                        style={{ fontFamily: "Inter, sans-serif" }}
                                    >
                                        Chat with Moby
                                    </a>
                                </div>
                            </div>
                            <div className="flex justify-start items-start w-full">
                                <div className="flex justify-between items-start w-full">
                                    {/* Mobile View - More Updates Section */}
                                    <div className="md:hidden w-full bg-[#062940] py-12 px-6 -ml-0 -mr-0 mt-10">
                                        <h1 className="mt-8 mb-10 text-[#ecf6ff] text-[2rem] font-normal text-left"
                                            style={{ fontFamily: "Inter, sans-serif" }}
                                        >
                                            More Updates
                                        </h1>

                                        <div className="flex flex-col space-y-8">
                                            {/* Section 1 */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[1.5rem] h-[1.25rem] mr-3 mt-1"
                                                />
                                                <div>
                                                    <p className="text-[1.125rem] font-normal leading-[1.5] text-white"
                                                        style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                    >
                                                        <span className="font-bold">Moby Artifacts</span> - From chat to shareable in seconds—generate
                                                    </p>
                                                    <p className="text-[1.125rem] font-normal leading-[1.5] text-white mt-2"
                                                        style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                    >
                                                        reports, documents, and visualizations that are presentation-ready and easy to refine.
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Section 2 */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[1.5rem] h-[1.25rem] mr-3 mt-1"
                                                />
                                                <div>
                                                    <p className="text-[1.125rem] font-normal leading-[1.5] text-white"
                                                        style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                    >
                                                        <span className="font-bold">Meta Ads Library</span> - See what competitors are running. Agents tap into
                                                    </p>
                                                    <p className="text-[1.125rem] font-normal leading-[1.5] text-white mt-2"
                                                        style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                    >
                                                        the Meta Ads Library for instant creative inspiration.
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Section 3 */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[1.5rem] h-[1.25rem] mr-3 mt-1"
                                                />
                                                <div>
                                                    <p className="text-[1.125rem] font-normal leading-[1.5] text-white"
                                                        style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                    >
                                                        <span className="font-bold">Workspaces</span> - Organize dashboards, agents, and files around specific
                                                    </p>
                                                    <p className="text-[1.125rem] font-normal leading-[1.5] text-white mt-2"
                                                        style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                    >
                                                        jobs—so Moby can deliver sharper, more contextual insights.
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Section 4 */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[1.5rem] h-[1.25rem] mr-3 mt-1"
                                                />
                                                <div>
                                                    <p className="text-[1.125rem] font-normal leading-[1.5] text-white"
                                                        style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                    >
                                                        <span className="font-bold">Fourth Content</span> - From chat to shareable in seconds—generate
                                                    </p>
                                                    <p className="text-[1.125rem] font-normal leading-[1.5] text-white mt-2"
                                                        style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                    >
                                                        reports, documents, and visualizations that are presentation-ready and easy to refine.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Left Side - Heading */}
                                    <div>
                                        <h1
                                            className="mt-18 mb-0 text-[#ecf6ff] text-[3rem] font-normal text-left -mx-30"
                                            style={{ fontFamily: "Inter, sans-serif" }}
                                        >
                                            More Updates
                                        </h1>
                                    </div>

                                    {/* Right Side - Content (4 baar niche niche) */}
                                    <div className="flex flex-col space-y-6 text-right mt-29 -mx-38">
                                    </div>

                                    {/* Right Side - Content (4 baar niche niche) */}
                                    <div className="flex flex-col space-y-6 text-right mt-22 -mx-38">
                                        {/* Section 1 */}
                                        <div className="flex items-start">
                                            <img
                                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                alt="Arrow Up Right"
                                                className="w-[1.875rem] h-[1.5rem] mr-3"
                                            />
                                            <p
                                                className="text-[1.5rem] font-normal leading-[120%] text-white"
                                                style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                            >
                                                <span className="mr-12">
                                                    Moby Artifacts - From chat to shareable in seconds—generate
                                                </span>
                                                <br />
                                                <span>
                                                    reports, documents, and visualizations that are presentation-ready
                                                </span>
                                                <br />
                                                <span className="mr-136">and easy to refine.</span>
                                            </p>
                                        </div>

                                        {/* Section 2 */}
                                        <div className="flex items-start">
                                            <img
                                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                alt="Arrow Up Right"
                                                className="w-[1.875rem] h-[1.5rem] mr-3"
                                            />
                                            <p
                                                className="text-[1.5rem] font-normal leading-[120%] text-white"
                                                style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                            >
                                                <span className="mr-12">
                                                    Meta Ads Library - See what competitors are running. Agents tap into
                                                </span>
                                                <br />
                                                <span className="mr-62">
                                                    the Meta Ads Library for instant creative inspiration.
                                                </span>
                                            </p>
                                        </div>

                                        {/* Section 3 */}
                                        <div className="flex items-start">
                                            <img
                                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                alt="Arrow Up Right"
                                                className="w-[1.875rem] h-[1.5rem] mr-3"
                                            />
                                            <p
                                                className="text-[1.5rem] font-normal leading-[120%] text-white"
                                                style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                            >
                                                <span className="mr-12">
                                                    Workspaces - Organize dashboards, agents, and files around specific
                                                </span>
                                                <br />
                                                <span className="mr-36">
                                                    jobs—so Moby can deliver sharper, more contextual insights.
                                                </span>
                                                <br />
                                            </p>
                                        </div>

                                        {/* Section 4 */}
                                        <div className="flex items-start">
                                            <img
                                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                alt="Arrow Up Right"
                                                className="w-[1.875rem] h-[1.5rem] mr-3"
                                            />
                                            <p
                                                className="text-[1.5rem] font-normal leading-[120%] text-white"
                                                style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                            >
                                                <span className="mr-12">
                                                    Fourth Content - From chat to shareable in seconds—generate
                                                </span>
                                                <br />
                                                <span>
                                                    reports, documents, and visualizations that are presentation-ready
                                                </span>
                                                <br />
                                                <span className="mr-136">and easy to refine.</span>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative overflow-hidden h-[18.75rem] sm:h-[25rem] md:h-[31.25rem] w-full text-white bg-[#062940]">
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover"
                        >
                            <source
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0%2F68c30b71c90df9ef52347221_future-mushroom-vid-transcode.webm"
                                type="video/webm"
                            />
                            Your browser does not support the video tag.
                        </video>
                    </div>

                    <Gethour />
                    <ConfidenceMore />
                    < GetRevenue />
                    <div className="-mt-62 -mb-10">
                        <Footer />
                    </div>
                </div >
            </div>
        </>
    );
};

export default WhatsNew;