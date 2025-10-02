"use client"

import type React from "react"


const MarketingMixTestimonial : React.FC = () => {
    // Keep only card 2 by filtering the testimonialCards array
    const testimonialCards = [
        // Card 1 - Running (keeping only this card)
        {
            id: 2,
            width: "1200px",
            height: "740px",
            bgColor: "#ace9ff",  
            overlayColor: "#a3d5ff",
            overlayHeight: "h-25",
            image: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed55ebd4362006be54efa3_Fiera%20Cosmetics.webp",
            imageStyle: "-top-25 left-0 w-[550px] h-[840px]",
            logo: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ef8553ceb1c099b0d1696c_Fiera%201.svg",
            logoPosition: "top-19 right-100",
            logoHeight: "h-17",
            logoAlt: "LSKD",
            metric: "$100K+",
            metricStyle: "",
            metricDesc: "in fraudulent affiliate commissions detected and prevented by Moby Agents",
            contentStyle: "top-50 right-20 w-[520px] ",
            quote:
                "As we’ve added more channels, MMM has allowed us to get a deep and holistic understanding of which channels are driving true performance. The predictive simulations have changed how we do budget planning, too. As a result we were able to decrease our NC CPA and increase efficiency significantly.",
            name: "Marc Lutz",
            title: "CMO & Co-Founder, Fiera Cosmetics",
            quoteFontSize: "2rem",

            quoteFontWeight: 800,
            quoteLineHeight: "2.3rem",
            nameFontSize: "1.600rem",
            nameFontWeight: 650,
            nameLineHeight: "1.4rem",
            titleFontSize: ".850rem",
            titleFontWeight: 350,
            titleLineHeight: "1.7rem",
           
        }
    ];

    // Since we only have one card, we don't need state for card navigation
    const currentTestimonial = testimonialCards[0];

    return (
        <div className="min-h-screen flex flex-col items-center justify-center mt-18 p-8 gap-8 relative">
            {/* Mobile view - stacked layout */}
            <div className="md:hidden w-full max-w-2xl">
                {/* Container with transition effects for card switching */}
                <div
                    className={`transition-all duration-300 ease-in-out w-full`}
                >
                    {/* Main card container with rounded corners and flex layout */}
                    <div
                        className="rounded-3xl flex flex-col items-center justify-center relative overflow-hidden transition-all duration-300"
                        style={{
                            backgroundColor: currentTestimonial.bgColor, // Card background color
                            width: "100%", // Full width
                            transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg)",
                            transformStyle: "preserve-3d",
                        }}
                    >
                        {/* Image - top of card on mobile */}
                        <div className="w-full z-10">
                            <img
                                // Testimonial image source from current card data
                                src={currentTestimonial.image || "/placeholder.svg"}
                                // Alt text for accessibility
                                alt="Testimonial"
                                // Full width image with auto height and cover object fit
                                className="w-full h-auto object-cover"
                                style={{ fontFamily: "Inter" }}
                            />
                        </div>

                        {/* Logo - below overlay on mobile */}
                        <div className="w-full  flex justify-center mt-4 z-40">
                            <img
                                // Company logo source from current card data
                                src={currentTestimonial.logo || "/placeholder.svg"}
                                // Alt text from current card data for accessibility
                                alt={currentTestimonial.logoAlt}
                                // Auto width with height from current card data
                                className={`w-auto ${currentTestimonial.logoHeight}`}
                                style={{ fontFamily: "Inter" }}
                            />
                        </div>

                        {/* Content - below logo on mobile (centered) */}
                        <div className="w-full p-6 z-40 flex flex-col items-center text-center">
                            {/* Testimonial quote */}
                            <p
                                className={`text-black mb-4`}
                                style={{
                                    color: "#000",
                                    marginBottom: 0,
                                    fontFamily: "Inter,sans-serif",
                                    fontSize: "2.25rem",
                                    fontWeight: 700,
                                    lineHeight: "2.75rem",
                                }}
                            >
                                "{currentTestimonial.quote}"
                            </p>
                            {/* Person's name */}
                            <div
                                className={`text-black mb-2 mt-6`}
                                style={{
                                    fontFamily: "Inter, sans-serif",
                                    fontSize: "1.75rem",
                                    fontWeight: 800,
                                    lineHeight: "2rem",
                                }}
                            >
                                {currentTestimonial.name}
                            </div>
                            {/* Person's title and company */}
                            <div
                                className={`text-black mb-6`}
                                style={{
                                    fontFamily: "Inter, sans-serif",
                                    fontSize: "1.125rem",
                                    fontWeight: 400,
                                    lineHeight: "1.875rem",
                                }}
                            >
                                {currentTestimonial.title}
                            </div>
                            {/* Link */}
                            <div
                                className={`text-[#2281fb] flex items-center gap-2 mb-6`}
                                style={{
                                    fontFamily: "Inter, sans-serif",
                                    fontSize: "1.375rem",
                                    fontWeight: 500,
                                    lineHeight: "2rem",
                                }}
                            >
                                
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Desktop view - existing layout */}
            <div className={`hidden md:block transition-all duration-300 ease-in-out`}
                style={{
                    width: currentTestimonial.width,
                    height: currentTestimonial.height,
                    transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg)",
                    transformStyle: "preserve-3d",
                }}
            >
                {/* Main card container with rounded corners and flex layout */}
                <div
                    className="rounded-3xl flex items-center justify-center relative overflow-hidden transition-all duration-300"
                    style={{
                        backgroundColor: currentTestimonial.bgColor,
                        width: "100%",
                        height: "100%",
                        transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg)",
                        transformStyle: "preserve-3d",
                    }}
                >
                    {/* Image */}
                    <div className={`absolute ${currentTestimonial.imageStyle} z-10`}>
                        <img
                            src={currentTestimonial.image || "/placeholder.svg"}
                            alt="Testimonial"
                            className="w-full h-full object-cover "
                            style={{ fontFamily: "Inter" }}
                        />
                    </div>

                    {/* Logo */}
                    <div className={`absolute ${currentTestimonial.logoPosition} w-auto z-40`}>
                        <img
                            src={currentTestimonial.logo || "/placeholder.svg"}
                            alt={currentTestimonial.logoAlt}
                            className={`w-auto ${currentTestimonial.logoHeight}`}
                            style={{ fontFamily: "Inter" }}
                        />
                    </div>

                    {/* Content */}
                    <div className={`absolute ${currentTestimonial.contentStyle} z-40 flex flex-col`}>
                        <p
                            className="text-black mb-0 "
                            style={{
                                fontFamily: "Inter, sans-serif",
                                fontSize: currentTestimonial.quoteFontSize || "2rem",
                                fontWeight: currentTestimonial.quoteFontWeight || 800,
                                lineHeight: currentTestimonial.quoteLineHeight || "2.4rem",
                            }}
                        >
                            "{currentTestimonial.quote}"
                        </p>
                        <div
                            className="text-black mt-15"
                            style={{
                                fontFamily: "Inter, sans-serif",
                                fontSize: currentTestimonial.nameFontSize || "1.4375rem",
                                fontWeight: currentTestimonial.nameFontWeight || 700,
                                lineHeight: currentTestimonial.nameLineHeight || "1.5rem",
                            }}
                        >
                            {currentTestimonial.name}
                        </div>
                        <div
                            className="text-black mt-2"
                            style={{
                                fontFamily: "Inter, sans-serif",
                                fontSize: currentTestimonial.titleFontSize || ".875rem",
                                fontWeight: currentTestimonial.titleFontWeight || 400,
                                lineHeight: currentTestimonial.titleLineHeight || "1.75rem",
                            }}
                        >
                            {currentTestimonial.title}
                        </div>
                        
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MarketingMixTestimonial 