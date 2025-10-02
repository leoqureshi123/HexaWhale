// Enable client-side rendering for this component
"use client"

// Import React types and hooks
import type React from "react"

// Define the main component as a functional React component
const AttributionTestimonial: React.FC = () => {
    // Array containing data for all testimonial cards
    const testimonialCards = [
        // Card 2 - Running testimonial data
        {
            id: 2, // Unique identifier for the card
            width: "1220px", // Width of the card
            height: "600px", // Height of the card
            bgColor: "#b8e1f0", // Light blue background color
            overlayColor: "#8ce0ff", // Color for the metric overlay
            overlayHeight: "h-25", // Height class for the overlay
            overlayWidth: "w-1/2", // Width class for the overlay (half width)
            image: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed80710aa4dc98b1412563_66d205d026298d524b2d6a50_Shopanova%20case%20study-p-1600.webp", // Testimonial image URL
            imageStyle: "-top-10 left-0 w-1/2 h-[550px]", // Positioning and sizing for the image
            logo: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ef6fa9d782619dd962183c_66d1f278bb744008171de276_Shopanova%20Logo%202022%20(1)%20(1)%201.svg", // Company logo URL
            logoPosition: "top-15 right-95", // Positioning for the company logo
            logoHeight: "h-6", // Height class for the logo
            logoAlt: "LSKD", // Alt text for accessibility
            metric: "98%", // Key performance metric
            metricStyle: "", // Additional styling for the metric (currently empty)
            metricDesc: " forecast accuracy vs. actual revenue", // Description of the metric
            contentStyle: "top-25 right-1 w-[590px]", // Positioning for the content section
            quote: "Our team didn’t have time for a traditional forecasting exercise, so we turned to Moby. It took just five minutes. We just asked, 'Hey Moby, can you forecast our revenue for the next six months?' And guess what? Moby’s forecast was within two percent accuracy.", // Testimonial quote
            name: "Jake Kavanagh", // Name of the person providing the testimonial
            title: "Director of Strategy, Shopanova", // Title and company of the person
            quoteFontSize: "1.800rem", // Font size for the quote text
            quoteFontWeight: 750, // Font weight for the quote text
            quoteLineHeight: "2.5rem", // Line height for the quote text
            quoteMarginTop: "mt-8", // Top margin for the quote
            quoteMarginBottom: "mb-6", // Bottom margin for the quote
            quoteMarginLeft: "ml-4", // Left margin for the quote
            nameFontSize: "1.400rem", // Font size for the name
            nameFontWeight: 650, // Font weight for the name
            nameLineHeight: "1.4rem", // Line height for the name
            nameMarginTop: "mt-5", // Top margin for the name
            nameMarginBottom: "mb-4", // Bottom margin for the name
            nameMarginLeft: "ml-4", // Left margin for the name
            titleFontSize: ".850rem", // Font size for the title
            titleFontWeight: 350, // Font weight for the title
            titleLineHeight: "1.7rem", // Line height for the title
            titleMarginTop: "-mt-3", // Top margin for the title (negative value)
            titleMarginBottom: "mb-2", // Bottom margin for the title
            titleMarginLeft: "ml-4", // Left margin for the title
           
        }
    ]

    // Get the currently active testimonial card data
    const currentTestimonial = testimonialCards[0];

    // Render the component UI
    return (
        // Main container with flex layout, centering, and relative positioning
        <div className="min-h-screen flex flex-col items-center justify-center mt-18 p-8 gap-8 relative">
            {/* Mobile view - stacked layout */}
            <div className="md:hidden w-full max-w-2xl">
                {/* Container with transition effects for card switching */}
                <div
                    className={`transition-all duration-300 ease-in-out opacity-100 scale-100`}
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

                        {/* Overlay - right after image on mobile (content centered in middle) */}
                        <div
                            // Full width overlay with height from current card data
                            className={`w-full ${currentTestimonial.overlayHeight} flex flex-col items-center justify-center`}
                            // Background color from current card data
                            style={{ backgroundColor: currentTestimonial.overlayColor }}
                        >
                            {/* Metric value display */}
                            <div
                                className="text-black font-inter flex-none"
                                style={{
                                    color: "#000",
                                    fontFamily: "Inter, sans-serif",
                                    fontSize: "2.625rem",
                                    fontWeight: 700,
                                    lineHeight: "2.375rem"
                                }}
                            >
                                {currentTestimonial.metric}
                            </div>
                            {/* Metric description */}
                            <p
                                className="text-center"
                                // Hidden from screen readers as this is decorative
                                aria-hidden="true"
                                style={{
                                    color: "#000", // Text color
                                    marginBottom: 0, // No bottom margin
                                    fontFamily: "Inter, sans-serif", // Font family
                                    fontSize: "1.1125rem", // Font size
                                    fontWeight: 400, // Font weight
                                    lineHeight: "1.3", // Line height
                                }}
                            >
                                {currentTestimonial.metricDesc}
                            </p>

                        </div>

                        {/* Logo - below overlay on mobile */}
                        <div className="w-full flex justify-center mt-4 z-40">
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
                                className={`text-black mb-4 whitespace-pre-line`}
                                style={{
                                    fontFamily: "Inter, sans-serif", // Font family
                                    fontSize: currentTestimonial.quoteFontSize || "1.600rem", // Font size from card data or default
                                    fontWeight: currentTestimonial.quoteFontWeight || 800, // Font weight from card data or default
                                    lineHeight: currentTestimonial.quoteLineHeight || "2.4rem", // Line height from card data or default
                                }}
                            >
                                "{currentTestimonial.quote}"
                            </p>
                            {/* Person's name */}
                            <div
                                className={`text-black mb-2`}
                                style={{
                                    fontFamily: "Inter, sans-serif", // Font family
                                    fontSize: currentTestimonial.nameFontSize || "1.4375rem", // Font size from card data or default
                                    fontWeight: currentTestimonial.nameFontWeight || 700, // Font weight from card data or default
                                    lineHeight: currentTestimonial.nameLineHeight || "1.5rem", // Line height from card data or default
                                }}
                            >
                                {currentTestimonial.name}
                            </div>
                            {/* Person's title and company */}
                            <div
                                className={`text-black mb-6`}
                                style={{
                                    fontFamily: "Inter, sans-serif", // Font family
                                    fontSize: currentTestimonial.titleFontSize || ".875rem", // Font size from card data or default
                                    fontWeight: currentTestimonial.titleFontWeight || 400, // Font weight from card data or default
                                    lineHeight: currentTestimonial.titleLineHeight || "1.75rem", // Line height from card data or default
                                }}
                            >
                                {currentTestimonial.title}
                            </div>
                            
                         
                        </div>
                    </div>
                </div>
            </div>

            {/* Desktop view - existing layout */}
            <div className={`hidden md:block transition-all duration-300 ease-in-out opacity-100 scale-100`}
                style={{
                    width: currentTestimonial.width, // Card width from current card data
                    height: currentTestimonial.height, // Card height from current card data
                    transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg)",
                    transformStyle: "preserve-3d",
                }}
            >
                {/* Main card container with rounded corners and flex layout */}
                <div
                    className="rounded-3xl flex items-center justify-center relative overflow-hidden transition-all duration-300"
                    style={{
                        backgroundColor: currentTestimonial.bgColor, // Background color from current card data
                        width: "100%", // Full width
                        height: "100%", // Full height
                        transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg)",
                        transformStyle: "preserve-3d",
                    }}
                >
                    {/* Bottom left color overlay */}
                    <div
                        // Position absolutely at bottom left with width and height from current card data
                        className={`absolute bottom-0 left-0 ${currentTestimonial.overlayWidth || 'w-1/2'} ${currentTestimonial.overlayHeight} z-30 flex items-center justify-center gap-4`}
                        // Background color from current card data
                        style={{ backgroundColor: currentTestimonial.overlayColor }}
                    >
                        {/* Metric value display */}
                        <div
                            className="text-black ml-5 font-inter flex-none"
                            style={{
                                color: "#000",
                                fontFamily: "Inter, sans-serif",
                                fontSize: "2.625rem",
                                fontWeight: 700,
                                lineHeight: "2.375rem"
                            }}
                        >
                            {currentTestimonial.metric}
                        </div>
                        {/* Metric description */}
                        <p
                            className="-pl-223"
                            // Hidden from screen readers as this is decorative
                            aria-hidden="true"
                            style={{
                                color: "#000", // Text color
                                marginBottom: 0, // No bottom margin
                                fontFamily: "Inter, sans-serif", // Font family
                                fontSize: "1.1125rem", // Font size
                                fontWeight: 400, // Font weight
                                lineHeight: "1.3", // Line height
                            }}
                        >
                            {currentTestimonial.metricDesc}
                        </p>
                    </div>

                    {/* Image */}
                    <div className={`absolute ${currentTestimonial.imageStyle} z-10`}>
                        <img
                            // Testimonial image source from current card data
                            src={currentTestimonial.image || "/placeholder.svg"}
                            // Alt text for accessibility
                            alt="Testimonial"
                            // Full width and height image with cover object fit
                            className="w-full h-full object-cover "
                            style={{ fontFamily: "Inter" }}
                        />
                    </div>

                    {/* Logo */}
                    <div className={`absolute ${currentTestimonial.logoPosition} w-auto z-40`}>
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

                    {/* Content */}
                    <div className={`absolute ${currentTestimonial.contentStyle} z-40 flex flex-col`}>
                        {/* Testimonial quote */}
                        <p
                            className={`text-black mb-0 mr-12 ${currentTestimonial.quoteMarginTop || ''} ${currentTestimonial.quoteMarginBottom || ''} ${currentTestimonial.quoteMarginLeft || ''} whitespace-pre-line`}
                            style={{
                                fontFamily: "Inter, sans-serif", // Font family
                                fontSize: currentTestimonial.quoteFontSize || "1.600rem", // Font size from card data or default
                                fontWeight: currentTestimonial.quoteFontWeight || 800, // Font weight from card data or default
                                lineHeight: currentTestimonial.quoteLineHeight || "2.4rem", // Line height from card data or default
                            }}
                        >
                            "{currentTestimonial.quote}"
                        </p>
                        {/* Person's name */}
                        <div
                            className={`text-black ${currentTestimonial.nameMarginTop || ''} ${currentTestimonial.nameMarginBottom || ''} ${currentTestimonial.nameMarginLeft || ''}`}
                            style={{
                                fontFamily: "Inter, sans-serif", // Font family
                                fontSize: currentTestimonial.nameFontSize || "1.4375rem", // Font size from card data or default
                                fontWeight: currentTestimonial.nameFontWeight || 700, // Font weight from card data or default
                                lineHeight: currentTestimonial.nameLineHeight || "1.5rem", // Line height from card data or default
                            }}
                        >
                            {currentTestimonial.name}
                        </div>
                        {/* Person's title and company */}
                        <div
                            className={`text-black ${currentTestimonial.titleMarginTop || ''} ${currentTestimonial.titleMarginBottom || ''} ${currentTestimonial.titleMarginLeft || ''}`}
                            style={{
                                fontFamily: "Inter, sans-serif", // Font family
                                fontSize: currentTestimonial.titleFontSize || ".875rem", // Font size from card data or default
                                fontWeight: currentTestimonial.titleFontWeight || 400, // Font weight from card data or default
                                lineHeight: currentTestimonial.titleLineHeight || "1.75rem", // Line height from card data or default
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

// Export the component for use in other parts of the application
export default AttributionTestimonial