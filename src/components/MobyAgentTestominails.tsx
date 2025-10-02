// Enable client-side rendering for this component
"use client"

// Import React types and hooks
import type React from "react"
import { useState } from "react"

// Define the main component as a functional React component
const AttributionTestimonial: React.FC = () => {
    // State to track the currently displayed testimonial card index
    const [currentCard, setCurrentCard] = useState(0)
    // State to track if a transition between cards is in progress
    const [isTransitioning, setIsTransitioning] = useState(false)

    // Array containing data for all testimonial cards
    const testimonialCards = [
        // Card 1 - Original testimonial data
        {
            id: 1, // Unique identifier for the card
            width: "1210px", // Width of the card
            height: "670px", // Height of the card
            bgColor: "#b8e1f0", // Light blue background color
            overlayColor: "#8ce0ff", // Color for the metric overlay
            overlayHeight: "h-25", // Height class for the overlay
            overlayWidth: "w-[550px]", // Width class for the overlay

            image: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ebceaa91525d2b09860b24_935bd37ae6996d83ae004a683ec8377d_Dixxon%20Flannel%20Co.webp", // Testimonial image URL
            imageStyle: " top-0 left-0 w-[550px] h-[580px]", // Positioning and sizing for the image
            logo: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ef6efc78becf3627723b8f_image.svg", // Company logo URL
            logoPosition: "top-15 bottom:12 right-96", // Positioning for the company logo
            logoHeight: "h-15", // Height class for the logo
            logoAlt: "ORIGIN", // Alt text for accessibi metric: "60%", // Key performance metric
            metricDesc: "5 hours of weekly analysis to 10 minutes", // Description of the metric
            contentStyle: "top-36  bottom-7 left-100 w-[790px]", // Positioning for the content section
            quote: "Moby Agents help me identify  " + "\n" + " underperforming and " + "\n" + " overperforming ads from the roughly 600 variations we run " + "\n" + " simultaneously. Agents have been a significant breakthrough that has greatly improved our operational efficiency", // Testimonial quote
            name: "MacCoy Merkley", // Name of the person providing the testimonial
            title: "CMO, Portland Leather Goods", // Title and company of the person
            quoteFontSize: "1.795rem", // Font size for the quote text
            quoteFontWeight: 850, // Font weight for the quote text
            quoteLineHeight: "2.5rem", // Line height for the quote text
            quoteMarginTop: "mt-8", // Top margin for the quote
            quoteMarginBottom: "mb-6", // Bottom margin for the quote
            quoteMarginLeft: "ml-50", // Left margin for the quote
            nameFontSize: "1.400rem", // Font size for the name
            nameFontWeight: 650, // Font weight for the name
            nameLineHeight: "1.4rem", // Line height for the name
            nameMarginTop: "mt-3", // Top margin for the name
            nameMarginBottom: "mb-4", // Bottom margin for the name
            nameMarginLeft: "ml-49", // Left margin for the name
            titleFontSize: ".850rem", // Font size for the title
            titleFontWeight: 350, // Font weight for the title
            titleLineHeight: "1.7rem", // Line height for the title
            titleMarginTop: "-mb-5", // Top margin for the title
            titleMarginBottom: "mb-2", // Bottom margin for the title
            titleMarginLeft: "ml-49", // Left margin for the title
            linkFontSize: "1.100rem", // Font size for the link
            linkFontWeight: 450, // Font weight for the link
            linkLineHeight: "1.4rem", // Line height for the link
            linkLabel: "Read the full case study", // Text for the link
            linkMarginTop: "ml-49", 
            linkMarginBottom: "", // Removed margin bottom for centering
            linkMarginLeft: "" // Removed margin left for centering
        },
        // Card 2 - Running testimonial data
        {
            id: 2, // Unique identifier for the card
            width: "1220px", // Width of the card
            height: "600px", // Height of the card
            bgColor: "#b8e1f0", // Light blue background color
            overlayColor: "#8ce0ff", // Color for the metric overlay
            overlayHeight: "h-25", // Height class for the overlay
            overlayWidth: "w-1/2", // Width class for the overlay (half width)
            image: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/680a9164cae9d4ce7f6d1cd3_680930405e1bd6e71a928322_Underoutfit%20case%20study%20header.jpg", // Testimonial image URL
            imageStyle: "-top-10 left-0 w-1/2 h-[550px]", // Positioning and sizing for the image
            logo: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/680a918f0ebfe64c9b644663_Logo-Transparent.png", // Company logo URL
            logoPosition: "top-15 right-87", // Positioning for the company logo
            logoHeight: "h-6", // Height class for the logo
            logoAlt: "LSKD", // Alt text for accessibility
            metric: "5", // Key performance metric
            metricStyle: "", // Additional styling for the metric (currently empty)
            metricDesc: " open roles filled by Moby Agents", // Description of the metric
            contentStyle: "top-35 right-1 w-[590px]", // Positioning for the content section
            quote: "We were about to start hiring a few analysts. Then I spoke with AJ and we started testing Moby Agents. I said, 'There's no way we need to hire these people.' It's mind-blowing, really.", // Testimonial quote
            name: "Felix Leshno ", // Name of the person providing the testimonial
            title: "Co-Founder & CXO at Underoutfit", // Title and company of the person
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
            linkFontSize: "1.100rem", // Font size for the link
            linkFontWeight: 450, // Font weight for the link
            linkLineHeight: "1.4rem", // Line height for the link
            linkLabel: "Read the full case study", // Text for the link
            linkMarginTop: "mt-4", // Removed margin top for centering
            linkMarginBottom: "", // Removed margin bottom for centering
            linkMarginLeft: "ml-4" // Removed margin left for centering
        }
    ]

    // Function to navigate to the previous testimonial card
    const goToPrevious = () => {
        // First, hide the current card to trigger transition animation
        setIsTransitioning(true);
        setTimeout(() => {
            // Update the current card index (wrap to last card if at first)
            setCurrentCard((prev) => (prev === 0 ? testimonialCards.length - 1 : prev - 1));
            // Reveal the new card after transition
            setIsTransitioning(false);
        }, 300); // Match this with the transition duration
    };

    // Function to navigate to the next testimonial card
    const goToNext = () => {
        // First, hide the current card to trigger transition animation
        setIsTransitioning(true);
        setTimeout(() => {
            // Update the current card index (wrap to first card if at last)
            setCurrentCard((prev) => (prev === testimonialCards.length - 1 ? 0 : prev + 1));
            // Reveal the new card after transition
            setIsTransitioning(false);
        }, 300); // Match this with the transition duration
    };

    // Get the currently active testimonial card data
    const currentTestimonial = testimonialCards[currentCard];

    // Render the component UI
    return (
        // Main container with flex layout, centering, and relative positioning
        <div className="min-h-screen flex flex-col items-center justify-center mt-18 p-8 gap-8 relative">
            {/* Left Arrow (moves right on hover) - Hidden on mobile, only visible on desktop */}
            <button
                // Handle click to go to previous testimonial
                onClick={goToPrevious}
                // Position absolutely on the right side, vertically centered
                // Hidden on mobile (md:flex makes it visible only on medium screens and up)
                className="absolute right-1 top-1/2 cursor-pointer transform -translate-y-1/2 z-50 w-24 h-24 rounded-full group hidden md:flex items-center justify-center"
                // Accessible label for screen readers
                aria-label="Previous testimonial"
            >
                <img
                    // Load image lazily for performance
                    loading="lazy"
                    // Arrow image from CDN
                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e33745d4d09aeebc54ba8d_Group%201321322938.svg"
                    // Empty alt text as this is decorative
                    alt=""
                    // Arrow styling with hover animation
                    className="slider_arrow w-20 h-20 transition-transform duration-300 group-hover:translate-x-2"
                />
            </button>

            {/* Right Arrow (moves left on hover) - Hidden on mobile, only visible on desktop */}
            <button
                // Handle click to go to next testimonial
                onClick={goToNext}
                // Position absolutely on the left side, vertically centered
                // Hidden on mobile (md:flex makes it visible only on medium screens and up)
                className="absolute left-1 top-1/2 cursor-pointer transform -translate-y-1/2 z-50 w-24 h-24 rounded-full group hidden md:flex items-center justify-center"
                // Accessible label for screen readers
                aria-label="Next testimonial"
            >
                <img
                    // Load image lazily for performance
                    loading="lazy"
                    // Arrow image from CDN (same as left arrow)
                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e33745d4d09aeebc54ba8d_Group%201321322938.svg"
                    // Empty alt text as this is decorative
                    alt=""
                    // Arrow styling with rotation and hover animation
                    className="slider_arrow w-20 h-20 rotate-180 transition-transform duration-300 group-hover:-translate-x-2"
                />
            </button>

            {/* Mobile view - stacked layout */}
            <div className="md:hidden w-full max-w-2xl">
                {/* Container with transition effects for card switching */}
                <div
                    className={`transition-all duration-300 ease-in-out ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}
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
                            <div className="text-black font-inter text-[2.225rem] font-bold leading-[2.375rem] flex-none">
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

                {/* Mobile navigation arrows - below the card (swapped positions) */}
                <div className="flex justify-between mt-6 w-full">
                    {/* Next button (visually on the left) */}
                    <button
                        // Handle click to go to next testimonial
                        onClick={goToNext}
                        // Styling for the arrow button
                        className="cursor-pointer w-10 h-10 rounded-full flex items-center justify-center group"
                        // Accessible label for screen readers
                        aria-label="Next testimonial"
                    >
                        <img
                            // Load image lazily for performance
                            loading="lazy"
                            // Arrow image from CDN
                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e33745d4d09aeebc54ba8d_Group%201321322938.svg"
                            // Empty alt text as this is decorative
                            alt=""
                            // Arrow styling with rotation and hover animation
                            className="slider_arrow w-12 h-12 rotate-180 transition-transform duration-300 group-hover:-translate-x-1"
                        />
                    </button>
                    {/* Previous button (visually on the right) */}
                    <button
                        // Handle click to go to previous testimonial
                        onClick={goToPrevious}
                        // Styling for the arrow button
                        className="cursor-pointer w-10 h-10 rounded-full flex items-center justify-center group"
                        // Accessible label for screen readers
                        aria-label="Previous testimonial"
                    >
                        <img
                            // Load image lazily for performance
                            loading="lazy"
                            // Arrow image from CDN (same as next button)
                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e33745d4d09aeebc54ba8d_Group%201321322938.svg"
                            // Empty alt text as this is decorative
                            alt=""
                            // Arrow styling with hover animation
                            className="slider_arrow w-12 h-12 transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </button>
                </div>
            </div>

            {/* Desktop view - existing layout */}
            <div className={`hidden md:block transition-all duration-300 ease-in-out ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}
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
                        <div className="text-black ml-5 font-inter text-[2.225rem] font-bold leading-[2.375rem] flex-none">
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
                        {/* Link (currently empty) */}
                        <div
                            className={`text-[#2281fb] flex items-center  gap-2 ${currentTestimonial.linkMarginTop || ''} ${currentTestimonial.linkMarginBottom || ''} ${currentTestimonial.linkMarginLeft || ''}`}
                            style={{
                                fontFamily: "Inter, sans-serif", // Font family
                                fontSize: currentTestimonial.linkFontSize || "1.125rem", // Font size from card data or default
                                fontWeight: currentTestimonial.linkFontWeight || 500, // Font weight from card data or default
                                lineHeight: currentTestimonial.linkLineHeight || "1.5rem", 
                                // Line height from card data or default
                            }}
                        >
                            {currentTestimonial.linkLabel || "Read the full case study"}
                            <svg
                                width="18"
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

            {/* Desktop navigation dots - hidden on mobile, visible on desktop */}
            <div className="hidden md:flex gap-2 mt-6">
                {/* Map through all testimonial cards to create navigation dots */}
                {testimonialCards.map((_, index) => (
                    <button
                        // Unique key for each dot
                        key={index}
                        // Handle click to navigate to specific testimonial
                        onClick={() => setCurrentCard(index)}
                        // Styling for the dot with active state scaling
                        className={`w-3 h-3 rounded-full transition-all duration-200 ${index === currentCard ? " scale-110" : ""
                            }`}
                        // Accessible label for screen readers
                        aria-label={`Go to testimonial ${index + 1}`}
                    />
                ))}
            </div>

        </div>
    )
}

// Export the component for use in other parts of the application
export default AttributionTestimonial
