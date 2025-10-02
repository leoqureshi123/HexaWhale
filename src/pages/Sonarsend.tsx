import Footer from "../components/Footer.tsx";
import SonarSendTestimonial from "../components/SonarSendTestimonials.tsx";
import { useEffect, useState } from 'react';

// Custom FAQ data for Moby Agents

const Sonarsend: React.FC = () => {
    // State management for the revenue calculator
    // inputValue: Stores the raw input value from the user (without $ or commas)
    // withoutSonar: Revenue without Sonar Send (initial value: $5,000)
    // withSonar: Projected revenue with Sonar Send (initial value: $6,100)
    // incrementalMonthly: Monthly revenue increase with Sonar Send (initial value: $1,100)
    // incrementalAnnual: Annual revenue increase with Sonar Send (initial value: $13,200)
    const [inputValue, setInputValue] = useState<string>('5000');
    const [withoutSonar, setWithoutSonar] = useState<number>(5000);
    const [withSonar, setWithSonar] = useState<number>(6100);
    const [incrementalMonthly, setIncrementalMonthly] = useState<number>(1100);
    const [incrementalAnnual, setIncrementalAnnual] = useState<number>(13200);

    // Utility function to format numbers with commas for better readability
    // Example: 5000 becomes "5,000", 13200 becomes "13,200"
    const formatNumber = (num: number): string => {
        return num.toLocaleString();
    };

    // Event handler for input field changes
    // 1. Removes all non-numeric characters from input
    // 2. Updates the input state
    // 3. Calculates all dependent values using a 22% increase factor
    // 4. Handles empty input case by resetting all values to 0
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Extract only numeric characters from input (removes $, commas, etc.)
        const value = e.target.value.replace(/[^0-9]/g, '');
        setInputValue(value);

        if (value) {
            // Convert string to integer for calculations
            const numericValue = parseInt(value, 10);

            // Update base revenue value
            setWithoutSonar(numericValue);

            // Calculate projected revenue with Sonar Send (22% increase)
            setWithSonar(Math.round(numericValue * 1.22));

            // Calculate incremental monthly revenue (22% of base)
            setIncrementalMonthly(Math.round(numericValue * 0.22));

            // Calculate incremental annual revenue (monthly * 12 months)
            setIncrementalAnnual(Math.round(numericValue * 0.22 * 12));
        } else {
            // Reset all values to 0 when input is empty
            setWithoutSonar(0);
            setWithSonar(0);
            setIncrementalMonthly(0);
            setIncrementalAnnual(0);
        }
    };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="w-full h-screen">
            {/* Empty page - ready for your custom content */}
            <section
                className="h-[1500px] 
                 bg-cover bg-center py-22"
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
                        sonar send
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
                        Turn it on in minutes, see 10x ROI.
                    </span>

                    {/* Desktop view */}
                    <span className="hidden sm:block ">
                        Turn it on in <br /> minutes, see 10x <br /> ROI.
                    </span>
                </h1>

                <p
                    className="text-base md:text-[20px] font-normal pl-8 md:mt-8 text-[#6c6c6c]"
                    style={{ fontFamily: "Inter, sans-serif" }}
                >
                    {/* Mobile version (with manual line breaks) */}
                    <span className="block sm:hidden ml-7">
                        Chat with your data to get instant answers,<br /> build
                        dynamic visualizations, and uncover opportunities that
                        drive profitable growth— <br />faster than ever.
                    </span>

                    {/* Desktop version (single flowing paragraph) */}
                    <span className="hidden sm:block">
                        Identify more customers, trigger more flows, and <br /> capture otherwise lost revenue with data enrichment <br /> that delivers measurable results. <br /> <br />

                        On average, this one feature pays for the entire cost of <br /> Triple Whale 10x over.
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


                <div className="hidden md:block w-[600px] h-[600px] absolute top-105 ml-170 transform -translate-y-1/2">
                    <img
                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67eeba2ff36da6df9855eb9c_Frame%20(4).svg"
                        alt="Product"
                        className="w-full h-full object-cover rounded-lg"
                    />
                </div>


                {/* Mobile Image - visible only on mobile, positioned at bottom */}
                <div className="md:hidden  w-[600px] h-[300px] pr-43  flex justify-center mt-8 px-4">
                    <img
                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67eeba2ff36da6df9855eb9c_Frame%20(4).svg"
                        alt="Product"
                        className="w-full h-full object-cover rounded-lg"
                    />
                </div>
                <div className="font-inter max-w-[800px] w-[90%] sm:w-full mx-auto p-6 sm:p-8 mt-12 bg-white rounded-xl shadow-md">
                    <h2 className="text-[1.5rem] sm:text-[2rem] font-bold text-center mb-4 mt-5 text-black font-inter leading-[1.1em]"
                        style={{
                            fontFamily: "Inter, sans-serif",
                        }}>
                        Enter your monthly email &amp; SMS flow revenue
                    </h2>
                    <div className="relative max-w-md mx-auto sm:ml-59 sm:mx-4">
                        <span
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#333]"
                            style={{
                                fontWeight: "500",
                                fontFamily: "Inter, sans-serif",
                            }}
                        >
                            $
                        </span>

                        <input
                            type="text"
                            placeholder="Enter revenue..."
                            value={inputValue ? `$${formatNumber(parseInt(inputValue, 10))}` : ''}
                            onChange={handleInputChange}
                            className="w-72 pl-12 pr-4 py-2 px-3 text-[1.125rem] text-center border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            style={{
                                fontFamily: "Inter, sans-serif",
                            }}
                        />

                    </div>
                    <p className="text-[0.885rem] font-medium mt-6 text-[#1a1919] text-center mb-6"
                        style={{
                            fontFamily: "Inter, sans-serif",
                        }}>
                        Sonar Send helps drive incremental revenue from popular flows including abandoned cart, browse abandonment, and abandoned checkout.
                    </p>

                    <p className="text-base text-center font-semibold mt-8 mb-5 text-black"
                        style={{
                            fontFamily: "Inter, sans-serif",
                        }}>
                        Without Sonar Send
                    </p>

                    <div className="font-inter text-base flex flex-row justify-between text-[#333]"
                        style={{
                            fontFamily: "Inter, sans-serif",
                        }}>
                        <div>
                            Total monthly revenue:
                        </div>
                        <div className="font-inter text-[18px] font-bold text-black text-center leading-[1.9rem]">
                            ${formatNumber(withoutSonar)}
                        </div>
                    </div>

                    <p className="text-base text-center font-semibold mb-6 mt-6 text-black">
                        Projected ROI with Sonar Send:
                    </p>

                    <div className="font-inter text-base flex flex-row justify-between mb-3 text-[#333]"
                        style={{
                            fontFamily: "Inter, sans-serif",
                        }}>
                        <div>
                            Total monthly revenue:
                        </div>
                        <div className="font-inter text-[18px] font-bold text-blue-600 text-center leading-[1.9rem]">
                            ${formatNumber(withSonar)}
                        </div>
                    </div>

                    <div className="font-inter text-base flex flex-row justify-between mb-3 text-[#333]"
                        style={{
                            fontFamily: "Inter, sans-serif",
                        }}>
                        <div>
                            Incremental monthly revenue:
                        </div>
                        <div className="font-inter text-[18px] font-bold text-blue-600 text-center leading-[1.9rem]"
                            style={{
                                fontFamily: "Inter, sans-serif",
                            }}>
                            ${formatNumber(incrementalMonthly)}
                        </div>
                    </div>

                    <div className="font-inter text-base flex flex-row justify-between text-[#333]"
                        style={{
                            fontFamily: "Inter, sans-serif",
                        }}>
                        <div>
                            Incremental annual revenue:
                        </div>
                        <div className="font-inter text-[18px] font-bold text-blue-600 text-center leading-[1.9rem]"
                            style={{
                                fontFamily: "Inter, sans-serif",
                            }}>
                            ${formatNumber(incrementalAnnual)}
                        </div>
                    </div>

                    <p className="text-[0.75rem] text-[#777] text-center mt-4 mb-6 font-['Graphik',sans-serif] font-normal">
                        *ROI projections are based on the 22% average incremental revenue across Sonar Send users.
                    </p>
                </div>






                {/* -------------------------------------------------------------------------------------------------------------------*/}

                {/* Grey section at the bottom */}

                {/* New section with image on the left side */}
                <div className="w-full bg-gray-100 sm:h-170 h-auto mt-43 mx-auto px-4 py-8 ">
                    <div className="flex flex-col md:flex-row items-center">
                        {/* Image on the left */}
                        <div className="md:w-1/2 sm:mb-6  md:mb-2 md:pr-8">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67f3a8616c4f29c52acbcabb_Sonar%20send%20(1).webp"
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
                                    identify more customers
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
                                Capture more onsite activity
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
                                Most tracking tools let high-intent behavior slip <br /> through the cracks. Sonar Send links anonymous <br /> activity to known contacts, helping you trigger <br /> personalized flows you’d otherwise miss.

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
                                    automate more messages                             </div>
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
                                Trigger more flows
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
                                    Sonar Send automatically activates more of your <br /> existing email & SMS flows—including abandoned <br /> cart, browse abandonment, and custom triggers—with <br /> minimal setup.   </span>
                            </p>


                        </div>

                        {/* Image on the right */}
                        <div className="md:w-1/2  md:-mt-7 md:pl-1 mr-8">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67f3a8b6233c0e332515da62_Sonar%20send%20(3).svg"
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
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67f3a8b6233c0e332515da62_Sonar%20send%20(3).svg"
                                alt="Product"
                                className="w-full h-auto rounded-lg"
                            />
                        </div>

                        {/* Content below image for mobile */}
                        <div className="w-full">
                            {/* Badge Section */}
                            <div className="flex justify-center mb-4 mt-6">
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
                                    automate more messages
                                </div>
                            </div>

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
                                Trigger more flows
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
                                    Sonar Send automatically activates more of <br /> your existing email & SMS flows—including <br /> abandoned cart, browse abandonment, and <br /> custom triggers—with minimal setup.  </span>
                            </p>
                        </div>
                    </div>
                </div>


                {/* New section with image on the left side - DESKTOP VERSION (unchanged) */}
                <div className="w-full bg-gray-100 h-[700px] mx-auto px-6 py-12 mt-12 hidden md:block">
                    <div className="flex flex-col md:flex-row items-center">
                        {/* Image on the left */}
                        <div className="w-240 md:mb-4 -mt-42 h-150 md:pr-10">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67eebb3fa9c530ee68ada92d_Frame%206.svg"
                                alt="Product"
                                className="w-full h-[800px] object-contain rounded-lg md:-mt-8"
                            />
                        </div>

                        {/* Content on the right */}
                        <div className="md:w-1/2 md:pl-3 md:pb-10">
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
                                    make more money
                                </div>
                            </div>

                            <h2
                                className=" 
    text-[1.25rem] sm:text-[1.5rem] ml-1 lg:text-[1.875rem]   /* font-size */
    font-medium sm:font-semibold lg:font-bold        /* font-weight: 700 */
    leading-[1.75rem] sm:leading-[2rem] lg:leading-[2.375rem] /* line-height */
    tracking-[-0.02em] /* letter-spacing */
    mt-8 mb-0 
    font-['Inter',sans-serif]
    text-black
  "
                                style={{ color: "#111314" }}
                            >
                                Increase revenue — by 15% on <br /> average.
                            </h2>
                            <p
                                className="text-sm sm:text-[15px] md:text-[20px] 
             font-normal 
             leading-[1.3rem] sm:leading-[1.5rem] ml-2 md:leading-[1.75rem] 
             pr-2 md:pr-5 md:mt-5 
             text-[#6c6c6c]"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                <span>
                                    By identifying missed opportunities and triggering <br /> more flows, Sonar Send delivers real, measurable <br /> revenue impact—while giving you full visibility into <br /> performance through a dedicated dashboard.  </span>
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
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67eebb3fa9c530ee68ada92d_Frame%206.svg"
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
                                    make more money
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
                                Increase revenue — by 15% <br /> on
                                average.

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
                                    By identifying missed opportunities and <br /> triggering
                                    more flows, Sonar Send delivers <br /> real, measurable
                                    revenue impact—while <br /> giving you full visibility into
                                    performance <br /> through a dedicated dashboard.    </span>
                            </p>


                        </div>
                    </div>
                </div>



                <SonarSendTestimonial />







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

export default Sonarsend;