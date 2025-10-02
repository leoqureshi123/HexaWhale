import Footer from "./Footer.tsx";
import Frequent from "../components/FrequentlyAsk.tsx";
import MobyAgentTestimonials from "../components/MobyAgentTestominails.tsx";
import { useEffect } from 'react';

// Custom FAQ data for Moby Agents
const mobyAgentFAQs = [
  {
    title: "What are Moby Agents?",
    text: "Moby Agents are the first intelligence agents designed to accelerate your acquisition, conversion, and retention of customers, and even enhance operations. They save you hours on manual analysis, uncover anomalies before they impact revenue, discover hidden insights that make you money, and free up your focus for more strategic work."
  },
  {
    title: "What is an AI agent?",
    text: "The term \"AI agent\" can be defined in several ways, depending on who you ask. Some see them as fully autonomous systems that work independently over long periods, while others think of them as more specialized tools that follow specific workflows. We think they can do both — either handling an entire job from start to finish (fully autonomous) or executing specific workflows within a job. As AI technology and reliability advances, these agents' autonomous capabilities will continue to grow.\n\nAt its core, an AI agent is like having a smart digital assistant that goes beyond simple automation. It can make decisions, solve problems, and interact with different tools and systems to get things done. It handles everything from managing projects to analyzing complex data, all while learning and adapting to your specific needs."
  },
  {
    title: "What makes Moby Agents different from other AI agents?",
    text: "Moby Agents are the only agents built to understand, analyze, and optimize your business efficiently, and there are 4 key reasons why:\n\n    They have the full context on your entire business. That’s because they sit on top of the Triple Whale Data Platform, which has a universal schema for hyperfast data access that is optimized for LLMs to ingest and undestand.\n    These agents understand the nuances of running a retail business — like seasonal buying patterns and department-specific KPIs – because they’re purpose-built for retail and ecommerce, based on our experience of working with more than 30,000 brands.\n    They have smarter, more contextually relevant recommendations because they’re trained on Triple Whale data from the more than $55B in revenue we track.\n    Moby Agents can quickly triangulate performance because they leverage our industry-leading attribution, MMM, forecasting, and more."
  },
  {
    title: "How much technical expertise do I need to use Moby Agents?",
    text: "Like the rest of Triple Whale, we built Moby Agents to be marketer- and operator-friendly. You don’t need to be a prompt engineer or know SQL — we have you covered."
  },
  {
    title: "Can I customize what my Moby Agent focuses on?",
    text: "Moby Agents come ready out of the box, but can be fully customized in order to meet your exact thought process. This thought process comes to life across three categories: \n\n    Data intelligence: Choose which datasets to analyze, integrate insights from searching the web, leverage our MMM and forecasting models to predict trends, and more.\n\n    Analysis parameters: Set custom thresholds for what constitutes an anomaly in your business, define your critical KPIs, and determine which channels need the closest monitoring\n\n    Delivery & workflow: Configure how often insights are generated, where they're sent, and how they integrate with your existing workflows — whether that's email, Slack, or to a dashboard directly in Triple Whale.\n\nNo matter what (or how) you want your analysis to look like — a Moby Agent can deliver what you need, where you need it."
  },
  {
    title: "How do Moby Agents work?",
    text: "Moby Agents interact with your fully-managed warehouse of business data through customizable analytical workflows, performing a wide range of tasks from data retrieval and analysis to making recommendations. \n\nWhile our prompt engineering team has defined many of these workflows for you based on extensive customer research, users can tweak these workflows in natural language or SQL, and agents can execute tasks in parallel or sequence, with outputs delivered to various destinations like dashboards or email. \n\nWith flexible scheduling and conditional execution, our platform empowers users to leverage pre-built agents, or build nested, specialized agents that automate and optimize analytical tasks."
  },
  {
    title: "I don’t want to have to add new processes to my business, how do Moby Agents plug into existing workflows?",
    text: "Moby Agents are built to expedite your workflows and processes, not add complexity. They run analyses every day, week, or month, and they deliver insights to wherever you prefer — your email, Slack / Microsoft Teams, data warehouse, or any other system via webhook."
  },
  {
    title: "Why would I use a Moby Agent?",
    text: "Moby Agents allow you to offload frequent (and time-consuming) analyses, find anomalies before they impact revenue, and discover insights not previously possible. They allow you to expand your reach so you and your team can accomplish more, without needing to add resources. As a result, you can grow your business faster and more efficiently."
  },
  {
    title: "What size businesses are Moby Agents best suited for?",
    text: "Moby Agents are built for brands of all sizes — from $100K to $100M+ in annual revenue.\nThey're particularly valuable for brands that want to make data-driven decisions faster, without waiting for large data or analytics teams."
  },
  {
    title: "How long does it take to see results with Moby Agents?",
    text: "Moby Agents deliver value as soon as they're implemented (<1 week) . They can compare attribution models and start delivering channel recommendations immediately, which means you can start saving time immediately."
  },
  {
    title: "Do Moby Agents work with my existing commerce platform?",
    text: "Moby Agents work out of the box for Shopify, WooCommerce, BigCommerce, and Stripe customers. And for those using our custom APIs, Moby Agents work for you, too."
  }
];



const MobyAgent: React.FC = () => {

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
                <div className="flex justify-center -mt-6 sm:justify-start pl-0 sm:pl-8 pt-10">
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
                        Moby Agents for Brands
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
                        The only agents built for intelligence on your entire brand.
                    </span>

                    {/* Desktop view */}
                    <span className="hidden sm:block ">
                        The only agents <br /> built for <br /> intelligence on <br /> your entire <br />  brand.
                    </span>
                </h1>

                <p
                    className="text-base md:text-[20px] font-normal pl-8 md:mt-8 text-[#6c6c6c]"
                    style={{ fontFamily: "Inter, sans-serif" }}
                >
                    {/* Mobile version (with manual line breaks) */}
                    <span className="block sm:hidden ml-7">
                        Meet Moby Agents, the first AI agents purpose-built to boost your brand’s customer acquisition, conversion, retention, and business operations.
                    </span>

                    {/* Desktop version (single flowing paragraph) */}
                    <span className="hidden sm:block">
                        Meet Moby Agents, the first AI agents purpose-built to <br /> boost your brand’s customer acquisition, conversion,<br /> retention, and business operations.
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
                <div className="hidden md:block absolute top-110 right-66 transform -translate-y-1/2 w-2/5">
                    <img
                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed3f533cfb34d52b417092_Frame%20(16).webp"
                        alt="Product"
                        className="max-w-[800px] h-auto rounded-lg"
                    />
                </div>

                {/* Mobile Image - visible only on mobile, positioned at bottom */}
                <div className="md:hidden flex justify-center mt-8 px-4">
                    <img
                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed3f533cfb34d52b417092_Frame%20(16).webp"
                        alt="Product"
                        className="max-w-full h-auto rounded-lg"
                    />
                </div>

                {/* Grey section at the bottom */}

                {/* New section with image on the left side */}
                <div className="w-full bg-gray-100 sm:h-170 h-auto mx-auto px-4 py-8 mt-10">
                    <div className="flex flex-col md:flex-row items-center">
                        {/* Image on the left */}
                        <div className="md:w-1/2 sm:mb-6  md:mb-2 md:pr-8">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed576b329ee744b6c7e42d_Frame%20(58).webp"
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
                                    save time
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
                                Get hours back every day by <br className="block sm:hidden" />eliminating manual analysis.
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
                                    Save time (and clicks) with Moby Agents. Insights that <br />
                                    once took hours now take minutes.
                                    <br /> <br />

                                    These agents work around the clock to uncover what’s <br />
                                    working, what’s not, and what to do next. <br />

                                    {/* Mobile version - single column */}
                                    <ul className="grid grid-cols-2 sm:grid-cols-2 gap-4 pl-6 mb-40 list-disc  sm:mb-3 md:hidden">
                                        <li className="text-[#767676] text-[16px] sm:text-[17px] font-normal leading-[120%] font-inter">
                                            Spot which copy and creative are driving performance across every paid and owned channel
                                        </li>
                                        <li className="text-[#767676] text-[16px] sm:text-[17px] font-normal leading-[120%] font-inter">
                                            Reveal which conversion paths need testing across your site
                                        </li>
                                        <li className="text-[#767676] text-[16px] sm:text-[17px] font-normal leading-[120%] font-inter">
                                            Surface optimal send times, pricing strategies, and messaging for each email and SMS audience
                                        </li>
                                        <li className="text-[#767676] text-[16px] sm:text-[17px] font-normal leading-[120%] font-inter">
                                            Identify high-impact merchandising tactics and how they affect your bottom line
                                        </li>
                                    </ul>

                                    {/* Desktop version - two columns */}
                                    <ul className="hidden md:grid grid-cols-1 gap-x-4 gap-y-3 pl-6 mt-3 list-disc mb-8 md:mb-12">
                                        <li className="text-[#767676] text-[20px] font-normal leading-[120%] font-inter">
                                            Spot which copy and creative are driving performance across every paid and owned channel
                                        </li>
                                        <li className="text-[#767676] text-[20px] -mt-3 font-normal leading-[120%] font-inter">
                                            Reveal which conversion paths need testing across your site
                                        </li>
                                        <li className="text-[#767676] text-[20px] -mt-3 font-normal leading-[120%] font-inter">
                                            Surface optimal send times, pricing strategies, and messaging for each email and SMS audience
                                        </li>
                                        <li className="text-[#767676] text-[20px] -mt-3 font-normal leading-[120%] font-inter">
                                            Identify high-impact merchandising tactics and how they affect your bottom line
                                        </li>
                                    </ul>
                                </span>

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
                                    drive more revenue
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
                                Turn hidden insights into profit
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
                                    Moby Agents uncover what others miss—analyzing <br /> data across your entire stack to surface high-impact <br /> insights and personalized recommendations that drive <br /> revenue, reduce waste, and keep your strategy sharp.                   </span>
                            </p>


                        </div>

                        {/* Image on the right */}
                        <div className="md:w-1/2 mt-8 md:mt-12 md:pl-1 mr-8">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed47d72d9ca3226afa0bb7_Frame%20(34).webp"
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
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed47d72d9ca3226afa0bb7_Frame%20(34).webp"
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
                                    drive more revenue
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
                                Turn hidden insights into profit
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
                                    Never miss a red flag again. Moby Agents catch <br /> anomalies across spend, performance, and site <br /> behavior—then guide you with smart, real-time <br /> recommendations to avoid losses and stay ahead.             </span>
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
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67eed5d3d9d36012e951a29a_Frame%201321322956.webp"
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
                                    detect anomalies instantly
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
                                Uncover issues before they impact  <br />
                                revenue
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
                                    Never miss a red flag again. Moby Agents catch <br /> anomalies across spend, performance, and site <br /> behavior—then guide you with smart, real-time <br /> recommendations to avoid losses and stay ahead.             </span>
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
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67eed5d3d9d36012e951a29a_Frame%201321322956.webp"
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
                                    Everywhere you work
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
                                No learning curve <br /> needed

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
                                    Moby Agents work where you already do — inside your Attribution table, Summary page, and more. Get actionable summaries and recommendations delivered directly to Slack, email, or mobile so your team never misses a beat, no matter where they work.              </span>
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
                                    Everywhere you work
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
                                No learning curve needed
                            </h2>
                            <p
                                className="text-sm sm:text-[15px] md:text-[20px] 
             font-normal 
             leading-[1.2rem] sm:leading-[1.5rem] md:leading-[1.37rem] 
             pr-2 md:pr-4 md:mt-4 
             text-[#6c6c6c]"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                <span>
                                    Moby Agents work where you already do — inside <br /> your Attribution table, Summary page, and more. Get <br /> actionable summaries and recommendations delivered <br /> directly to Slack, email, or mobile so your team never misses a beat, no matter where they work. </span>
                            </p>


                        </div>

                        {/* Image on the right */}
                        <div className="md:w-1/  md:-mt-8 md:pl-1 mr-8">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed61329dae136bce7622cc_Everywhere%20you%20work%20(1).webp"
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
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed61329dae136bce7622cc_Everywhere%20you%20work%20(1).webp"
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
                                    Everywhere you work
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
                                No learning curve needed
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
                                    Moby Agents work where you already do — inside
                                    your Attribution table, Summary page, and more. Get
                                    actionable summaries and recommendations delivered
                                    directly to Slack, email, or mobile so your team never misses a beat, no matter where they work. . </span>
                            </p>
                        </div>
                    </div>
                </div>

                <MobyAgentTestimonials />


                <div className="bg-white py-15 px-3 ml-3">
                    {/* Heading Section - Container for the main title */}
                    <div className="flex justify-center items-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 tracking-tight text-center max-w-2xl">
                            Meet the Agents
                        </h2>
                    </div>

                    {/* Grey Cards Section - Desktop Version */}
                    <div className="hidden md:flex justify-start items-start pt-12 gap-[1.125rem]">
                        {/* Card 1 - First feature card: "Creative Strategy Agent" */}
                        <div className="bg-gray-100 h-120 data_card flex-1 rounded-2xl">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5957631123f8257f9d262_Vector%20(48).svg"
                                className="h-[2.375rem] inline-block mt-22 ml-6 max-w-full"
                            />

                            <h3 className="text-[#232323] text-[1.78rem] mt-12 ml-6 font-semibold leading-8">
                                Creative Strategy Agent
                            </h3>
                            <p className="text-[#111314] mb-0 ml-6 text-[0.9rem] leading-[1.875em] font-normal mt-18"
                                style={{
                                    fontFamily: 'Inter, sans-serif',
                                }}>
                                Detect creative fatigue before it kills your campaign <br /> ROAS.
                            </p>

                            <a
                                href="#"
                                className="text-[#0c70f2] text-[1.125rem] leading-6 font-medium ml-6 mt-12 flex items-center"
                                style={{
                                    fontFamily: 'Inter, sans-serif',
                                }}
                            >
                                Learn more
                                <svg
                                    width="11"
                                    height="auto"
                                    viewBox="0 0 11 8"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="ml-2"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M0 4.16667H10M10 4.16667L6.5625 0.5M10 4.16667L6.875 7.5"
                                        stroke="currentColor"
                                        aria-hidden="true"
                                    ></path>
                                </svg>
                            </a>
                        </div>

                        {/* Card 2 - Second feature card: "Order & Revenue Pacing Agent" */}
                        <div className="bg-gray-100 h-120 data_card flex-1 rounded-2xl">
                            <img src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e59576284b08cdd6e2cb85_Group%201321322963.svg"
                                className="h-[2.375rem] inline-block mt-22 ml-6 max-w-full" />
                            <h3 className="text-[#232323] ml-6 font-semibold text-[1.78rem] mt-12 leading-8">
                                Order & Revenue Pacing Agent
                            </h3>
                            <p className="text-[#111314] mb-0 ml-6 text-[0.9rem] leading-[1.875em] font-normal mt-18"
                                style={{
                                    fontFamily: 'Inter, sans-serif',
                                }}>
                                Performance tracker for ensuring daily progress on your orders and revenue.
                            </p>
                            <a
                                href="#"
                                className="text-[#0c70f2] text-[1.125rem] leading-6 font-medium ml-6 mt-12 flex items-center"
                                style={{
                                    fontFamily: 'Inter, sans-serif',
                                }}
                            >
                                Learn more
                                <svg
                                    width="11"
                                    height="auto"
                                    viewBox="0 0 11 8"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="ml-2"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M0 4.16667H10M10 4.16667L6.5625 0.5M10 4.16667L6.875 7.5"
                                        stroke="currentColor"
                                        aria-hidden="true"
                                    ></path>
                                </svg>
                            </a>
                        </div>

                        {/* Card 3 - Third feature card: "Revenue Anomaly Agent" */}
                        <div className="bg-gray-100 h-120 data_card flex-1 rounded-2xl">
                            <img src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e595768cb049e41f9cea3e_Group%201321322962.svg"
                                className="h-[2.375rem] inline-block mt-22 ml-6 max-w-full" />
                            <h3 className="text-[#232323] text-[1.78rem] mt-12 ml-6 font-semibold leading-8">
                                Revenue Anomaly Agent
                            </h3>
                            <p className="text-[#111314] mb-0 ml-6 text-[0.9rem] leading-[1.875em] font-normal mt-18"
                                style={{
                                    fontFamily: 'Inter, sans-serif',
                                }}>
                                Detect revenue fluctuations before they become <br /> costly surprises.
                            </p>
                            <a
                                href="#"
                                className="text-[#0c70f2] text-[1.125rem] leading-6 font-medium ml-6 mt-12 flex items-center"
                                style={{
                                    fontFamily: 'Inter, sans-serif',
                                }}
                            >
                                Learn more
                                <svg
                                    width="11"
                                    height="auto"
                                    viewBox="0 0 11 8"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="ml-2"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M0 4.16667H10M10 4.16667L6.5625 0.5M10 4.16667L6.875 7.5"
                                        stroke="currentColor"
                                        aria-hidden="true"
                                    ></path>
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Grey Cards Section - Mobile Version */}
                    <div className="md:hidden pt-12 flex flex-col gap-6">
                        {/* Card 1 - First feature card: "Creative Strategy Agent" */}
                        <div className="bg-gray-100 h-100 rounded-2xl p-6">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5957631123f8257f9d262_Vector%20(48).svg"
                                className="h-[2.375rem] max-w-full mb-6 ml-2 mx-auto"
                            />

                            <h3 className="text-[#232323] text-[1.78rem] mr-10 font-semibold leading-8 mb-4 text-center">
                                Creative Strategy Agent
                            </h3>
                            <p className="text-[#111314] text-[0.9rem] mr-15  leading-[1.875em] font-normal mt-10 text-center"
                                style={{
                                    fontFamily: 'Inter, sans-serif',
                                }}>
                                Detect creative fatigue before it kills your <span className="mr-42">campaign ROAS.</span> 
                            </p>

                            <div className="flex justify-center">
                                <a
                                    href="#"
                                    className="text-[#0c70f2] text-[1.125rem] mt-15 mr-54 leading-6 font-medium flex items-center"
                                    style={{
                                        fontFamily: 'Inter, sans-serif',
                                    }}
                                >
                                    Learn more
                                    <svg
                                        width="11"
                                        height="auto"
                                        viewBox="0 0 11 8"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="ml-2"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M0 4.16667H10M10 4.16667L6.5625 0.5M10 4.16667L6.875 7.5"
                                            stroke="currentColor"
                                            aria-hidden="true"
                                        ></path>
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* Card 2 - Second feature card: "Order & Revenue Pacing Agent" */}
                        <div className="bg-gray-100 h-100 rounded-2xl p-6">
                            <img 
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e59576284b08cdd6e2cb85_Group%201321322963.svg"
                                className="h-[2.375rem] max-w-full mb-6 ml-2   mx-auto" 
                            />
                            <h3 className="text-[#232323] font-semibold mr-12 items-start text-[1.65rem] leading-8 mb-4 text-center">
                                Order & Revenue Pacing <span className="mr-54">Agent</span>
                            </h3>
                            <p className="text-[#111314] text-[0.92rem] mr-20 leading-[1.875em] font-normal mt-10 mb-6 text-center"
                                style={{
                                    fontFamily: 'Inter, sans-serif',
                                }}>
                                Performance tracker for ensuring daily <br /> progress on your orders and revenue.
                            </p>
                            <div className="flex justify-center">
                                <a
                                    href="#"
                                    className="text-[#0c70f2] text-[1.125rem] mr-58 mt-10 leading-6 font-medium flex items-center"
                                    style={{
                                        fontFamily: 'Inter, sans-serif',
                                    }}
                                >
                                    Learn more
                                    <svg
                                        width="11"
                                        height="auto"
                                        viewBox="0 0 11 8"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="ml-2"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M0 4.16667H10M10 4.16667L6.5625 0.5M10 4.16667L6.875 7.5"
                                            stroke="currentColor"
                                            aria-hidden="true"
                                        ></path>
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* Card 3 - Third feature card: "Revenue Anomaly Agent" */}
                        <div className="bg-gray-100 h-100 rounded-2xl p-6">
                            <img 
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e595768cb049e41f9cea3e_Group%201321322962.svg"
                                className="h-[2.375rem] max-w-full mb-6 ml-2 mt-5 mx-auto" 
                            />
                            <h3 className="text-[#232323] text-[1.72rem] mr-4 font-semibold leading-8 mb-4 text-center">
                                Revenue Anomaly Agent
                            </h3>
                            <p className="text-[#111314] text-[0.9rem] mt-10 leading-[1.875em] mr-12 font-normal mb-6 text-center"
                                style={{
                                    fontFamily: 'Inter, sans-serif',
                                }}>
                                Detect revenue fluctuations before they <br /> <span className="mr-25">become costly surprises.</span> 
                            </p>
                            <div className="flex justify-center">
                                <a
                                    href="#"
                                    className="text-[#0c70f2] text-[1.125rem] mt-5 mr-50 leading-6 font-medium flex items-center"
                                    style={{
                                        fontFamily: 'Inter, sans-serif',
                                    }}
                                >
                                    Learn more
                                    <svg
                                        width="11"
                                        height="auto"
                                        viewBox="0 0 11 8"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="ml-2"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M0 4.16667H10M10 4.16667L6.5625 0.5M10 4.16667L6.875 7.5"
                                            stroke="currentColor"
                                            aria-hidden="true"
                                        ></path>
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex justify-center mb-12">
                    <a
                        href="/agentsdemo-old"
                        className="bg-[#0c70f2] text-white rounded-[6.39px] px-6 py-2.5 text-[0.9375rem] leading-[1.375rem] font-medium shadow-[0_1.06px_2.13px_#0000000d] inline-block"
                        style={{
                            fontFamily: 'Inter, sans-serif',
                        }}
                    >
                        See all agents
                    </a>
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



                <Frequent title="Frequently Asked Questions" faqs={mobyAgentFAQs} />





                <Footer />

            </section >


        </div >



    );
}

export default MobyAgent;