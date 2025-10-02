// Enable client-side rendering for this component
"use client"

// Import React types and hooks
import type React from "react"

// Define the main component as a functional React component
const DataPlatformTestimonisl: React.FC = () => {
    // Array containing data for all testimonial cards
    const testimonialCards = [
        // Card 2 - Running testimonial data
        {
            id: 2, // Unique identifier for the card
            width: "1170px", // Width of the card
            height: "855px", // Height of the card
            bgColor: "#B8E1F0", // Light blue background color
            overlayColor: "#8ce0ff", // Color for the metric overlay
            overlayHeight: "h-30", // Height class for the overlay
            overlayWidth: "w-[520px]", // Width class for the overlay (half width)
            image: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ebf682cee073dc64797082_66d1fcce45ad287498938f70_DSC08299.webp", // Testimonial image URL
            imageStyle: "top-0 left-0 w-[520px] h-[790px]", // Positioning and sizing for the image
            logo: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ef235f2c22159b18d722a4_Origin%201.svg", // Company logo URL
            logoPosition: "top-30 right-98", // Positioning for the company logo
            logoHeight: "h-17", // Height class for the logo
            logoAlt: "LSKD", // Alt text for accessibility
            metric: "40%", // Key performance metric
            metricStyle: " ", // Additional styling for the metric (currently empty)
            metricDesc: "efficiency improvement for BI team", // Description of the metric
            contentStyle: "top-52 left-139 w-[610px]", // Positioning for the content section
            quote: "The direction Triple Whale is going—integrating all of the major touchpoints in the customer journey like Klaviyo and Okendo, bringing all of that data into one place, and then adding AI and reporting—is going to be incredibly valuable. I'm not sure how much the ecommerce community understands how much of a game changer this is going to be.", // Testimonial quote
            
            quoteFontSize: "1.920rem", // Font size for the quote text
            quoteFontWeight: 750, // Font weight for the quote text
            quoteLineHeight: "2.5rem", // Line height for the quote text
            quoteMarginTop: "mt-8", // Top margin for the quote
            quoteMarginBottom: "mb-6", // Bottom margin for the quote
            quoteMarginLeft: "ml-4", // Left margin for the quote
            name: "Veronica Nelson", // Person's name
            nameFontSize: "1.400rem", // Font size for the name
            nameFontWeight: 650, // Font weight for the name
            nameLineHeight: "1.4rem", // Line height for the name
            nameMarginTop: "mt-4", // Top margin for the name
            nameMarginBottom: "mb-4", // Bottom margin for the name
            nameMarginLeft: "ml-4", // Left margin for the name
            title: "Media Manager, Ampersand Agency", // Person's title
            titleFontSize: ".850rem", // Font size for the title
            titleFontWeight: 350, // Font weight for the title
            titleLineHeight: "1.7rem", // Line height for the title
            titleMarginTop: "-mt-2", // Top margin for the title (negative value)
            titleMarginBottom: "mb-2", // Bottom margin for the title
            titleMarginLeft: "ml-4", // Left margin for the title
            linkFontSize: "1.125rem", // Font size for the link
            linkFontWeight: 500, // Font weight for the link
            linkLineHeight: "1.5rem", // Line height for the link
            linkLabel: "Read the full case study", // Label for the link
            linkMarginTop: "mt-2", // Top margin for the link
            linkMarginBottom: "mb-1", // Bottom margin for the link
            linkMarginLeft: "ml-4" // Left margin for the link
           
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
                                className="text-center "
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
                                {currentTestimonial.quote}
                            </p>

                            {/* Link */}
                            <div
                                className={`text-[#2281fb] flex items-center gap-2`}
                                style={{
                                    fontFamily: "Inter, sans-serif", // Font family
                                    fontSize: currentTestimonial.linkFontSize || "1.125rem", // Font size from card data or default
                                    fontWeight: currentTestimonial.linkFontWeight || 500, // Font weight from card data or default
                                    lineHeight: currentTestimonial.linkLineHeight || "1.5rem", // Line height from card data or default
                                }}
                            >
                                {currentTestimonial.linkLabel || "Read the full case study"}
                                <svg
                                    width="11"
                                    height="auto"
                                    viewBox="0 0 11 8"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M0 4.16667H10M10 4.16667L6.5625 0.5M10 4.16667L6.875 7.5"
                                        stroke="currentcolor"
                                        aria-hidden="true"
                                    ></path>
                                </svg>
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
                            {currentTestimonial.quote}
                        </p>
                       
                       {/* Person's name */}
                        <p
                            className={`text-black ${currentTestimonial.nameMarginTop || ''} ${currentTestimonial.nameMarginBottom || ''} ${currentTestimonial.nameMarginLeft || ''}`}
                            style={{
                                fontFamily: "Inter, sans-serif", // Font family
                                fontSize: currentTestimonial.nameFontSize || "1.400rem", // Font size from card data or default
                                fontWeight: currentTestimonial.nameFontWeight || 650, // Font weight from card data or default
                                lineHeight: currentTestimonial.nameLineHeight || "1.4rem", // Line height from card data or default
                            }}
                        >
                            {currentTestimonial.name}
                        </p>

                        {/* Person's title */}
                        <p
                            className={`text-gray-600 ${currentTestimonial.titleMarginTop || ''} ${currentTestimonial.titleMarginBottom || ''} ${currentTestimonial.titleMarginLeft || ''}`}
                            style={{
                                fontFamily: "Inter, sans-serif", // Font family
                                fontSize: currentTestimonial.titleFontSize || ".850rem", // Font size from card data or default
                                fontWeight: currentTestimonial.titleFontWeight || 350, // Font weight from card data or default
                                lineHeight: currentTestimonial.titleLineHeight || "1.7rem", // Line height from card data or default
                            }}
                        >
                            {currentTestimonial.title}
                        </p>

                       {/* Link */}
                        <div
                            className={`text-[#2281fb] flex items-center gap-2 ${currentTestimonial.linkMarginTop || ''} ${currentTestimonial.linkMarginBottom || ''} ${currentTestimonial.linkMarginLeft || ''}`}
                            style={{
                                fontFamily: "Inter, sans-serif", // Font family
                                fontSize: currentTestimonial.linkFontSize || "1.125rem", // Font size from card data or default
                                fontWeight: currentTestimonial.linkFontWeight || 500, // Font weight from card data or default
                                lineHeight: currentTestimonial.linkLineHeight || "1.5rem", // Line height from card data or default
                            }}
                        >
                            {currentTestimonial.linkLabel || "Read the full case study"}
                            <svg
                                width="11"
                                height="auto"
                                viewBox="0 0 11 8"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                            >
                                <path
                                    d="M0 4.16667H10M10 4.16667L6.5625 0.5M10 4.16667L6.875 7.5"
                                    stroke="currentcolor"
                                    aria-hidden="true"
                                ></path>
                            </svg>
                        </div>
                        
                        </div>
                    </div>
                </div>
            
        </div>
    )
}

// Export the component for use in other parts of the application
export default DataPlatformTestimonisl