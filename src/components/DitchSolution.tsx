import React from 'react';
import { useNavigate } from 'react-router-dom';

// Define a type for the marketing link data
interface MarketingLink {
    href: string;
    imgSrc: string;
    title: string;
}

const UnifiedPlatformSection: React.FC = () => {
    const navigate = useNavigate();
    
    // Define the array of marketing links using the MarketingLink type
    const marketingLinks: MarketingLink[] = [
        {
            href: "/advance-identity",
            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e557a57e1eb732ba0a1492_Vector%20(46).svg",
            title: "Advanced Identity Resolution",
        },
        {
            href: "/attribution",
            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3315ff3b14d1d9d9139e3_Group%201321322933.svg",
            title: "Attribution",
        },
        {
            href: "/MarketingMixModeling",
            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e557f3b951960b3f68411a_Group%20(13).svg",
            title: "Marketing Mix Modeling (MMM)",
        },
        {
            href: "Flow_Enrichment",
            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3315ff3b14d1d9d9139e3_Group%201321322933.svg",
            title: "Email/SMS Flow Enrichment",
        },
        {
            href: "/Sonar-optimize",

            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3315ff3b14d1d9d9139e3_Group%201321322933.svg",
            title: "Advertising Enrichment",
        },
        {
            href: "/triple-pixel",
            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e331ac86214ea484444547_Group%201321322779.svg",
            title: "Incrementality Testing",
        },
        {
            href: "/data-platform",
            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e33269d1234c05b24d45e9_Vector%20(43).svg",
            title: "Data Platform",
        },
        {
            href: "/triple-pixel",
            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e331fa566642c88763d548_Group%20(11).svg",
            title: "REVERSE ETL",
        },
        {
            href: "/pre-built-analytics",
            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3322572e7a801d474a916_Group%201321322936.svg",
            title: "PRE-BUILT ANALYTICS",
        },
        {
            href: "/triple-pixel",
            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3319486214ea484442c75_Group%201321322935.svg",
            title: "Custom Business Intelligence",
        },
    ];

    const handleCardClick = (href: string) => {
        navigate(href);
    };

    return (
        <section className="w-full bg-white py-8 md:py-12 px-4 md:px-6 flex flex-col items-center">
            <div className="max-w-4xl text-center px-4">
                <h2 className="text-black tracking-[-0.02em] mt-0 mb-6 md:mb-8 font-sans text-[1.5rem] md:text-[1.875rem] font-bold leading-[2rem] md:leading-[2.375rem]">
                    Ditch the point solutions. Get one unified platform.
                </h2>
            </div>



            {/* Blue Cards Section - Moved Below Gray Cards for Mobile */}
            <div className="w-full max-w-[1680px] py-6 md:py-12 px-4 md:px-6 lg:px-8 order-first md:order-none">
                <div className="mx-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:gap-10">
                        {/* MOBY AGENTS Card */}
                        <div 
                            onClick={() => handleCardClick('/moby-agents')}
                            className="bg-[#0d70f2] rounded-2xl p-6 md:p-8 text-white transition-all duration-300 flex items-start space-x-3 md:space-x-4 cursor-pointer"
                        >
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center">
                                    <img src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e32fc8585c6fbc209dcef0_Group%201321322932.svg" loading="lazy" alt="" className="w-6 h-6 md:w-8 md:h-8" />
                                </div>
                            </div>
                            <div className="flex-1">
                                <h3 className="uppercase text-white mt-0 mb-2 md:mb-3 text-[0.75rem] md:text-[0.875rem] font-bold leading-[1rem] md:leading-[1.125rem] font-sans">
                                    MOBY AGENTS
                                </h3>
                                <p className="text-white mb-0 font-[Inter] text-[0.75rem] md:text-[0.875rem] leading-[1rem] md:leading-[1.125rem]">
                                    24/7 AI agents that automate complex analyses & detect potential issues across your entire business.
                                </p>
                            </div>
                        </div>

                        {/* MOBY CHAT Card */}
                        <div  onClick={() => handleCardClick('/moby-chats')}
                        className="bg-[#0d70f2] rounded-2xl p-6 md:p-8 text-white transition-all duration-300 flex items-start space-x-3 md:space-x-4 cursor-pointer">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex mt-1 md:mt-2 items-center justify-center">
                                    <img src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e32fc7d9abe4277c8cce38_Vector%20(42).svg" alt="" className="w-6 h-6 md:w-8 md:h-8" />
                                </div>
                            </div>
                            <div className="flex-1">
                                <h3 className="uppercase text-white mt-0 mb-2 md:mb-3 text-[0.75rem] md:text-[0.875rem] font-bold leading-[1rem] md:leading-[1.125rem] font-sans">
                                    MOBY CHAT
                                </h3>
                                <p className="text-white mb-0 font-[Inter] text-[0.75rem] md:text-[0.875rem] leading-[1rem] md:leading-[1.125rem]">
                                    Your AI data scientist to answer any question, create reports, build forecasts, and more.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Gray Cards Section */}
            <div className="w-full max-w-[1680px] mx-auto -mt-4 md:-mt-17 py-6 md:py-12 px-4 md:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6 lg:gap-10 justify-items-center">
                    {marketingLinks.map((link: MarketingLink, index: number) => (
                        <div
                            key={index}
                            onClick={() => handleCardClick(link.href)}
                            className="bg-gray-100 rounded-2xl p-5 flex items-center space-x-4 transition-all duration-300 w-full cursor-pointer"
                        >
                            <img
                                src={link.imgSrc}
                                loading="lazy"
                                alt=""
                                className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0"
                            />
                            <h4 className="text-[#3586f0] m-0 uppercase text-[13px] md:text-[.91-5rem] leading-[1.25rem] font-bold"
                                style={{
                                    fontFamily: "Inter, sans-serif",
                                }}>
                                {link.title}
                            </h4>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
};

export default UnifiedPlatformSection;