// File: MarqueeBookDemo.tsx - React component for displaying scrolling logo carousel in BookDemo
// This component creates an infinite horizontal scrolling animation of brand logos with reduced gap

// Import React library for creating React components
import React from "react";

// Functional component definition with TypeScript typing
// Component name: MarqueeBookDemo - displays continuously scrolling brand logos with tight spacing
// React.FC = React Functional Component type annotation
const MarqueeBookDemo: React.FC = () => {
  // Array of logo objects containing src URLs and alt text for brand logos
  // Each object has src (image URL) and alt (accessibility text) properties
  // Contains more brand logos for the BookDemo page
  const logos = [
    // Marine Layer - clothing brand logo with CDN-hosted SVG
    { src: "https://cdn.prod.website-files.com/61bcbae3ae2e8e0565a790d1/67f59e59b414b8fda1370f5e_MarineLayer.svg", alt: "Marine Layer" },
    // Laura Geller - cosmetics brand logo
    { src: "https://cdn.prod.website-files.com/61bcbae3ae2e8e0565a790d1/67f59e66d41d641d18e71829_LauraGeller.svg", alt: "Laura Geller" },
    // Goodr - sunglasses brand logo
    { src: "https://cdn.prod.website-files.com/61bcbae3ae2e8e0565a790d1/67f59e75e40c83c629b790a5_Goodr.svg", alt: "Goodr" },
    // Culture Kings - streetwear brand logo
    { src: "https://cdn.prod.website-files.com/61bcbae3ae2e8e0565a790d1/67f59e83e40c83c629b79a40_CultureKings.svg", alt: "Culture Kings" },
    // OUAI - hair care brand logo
    { src: "https://cdn.prod.website-files.com/61bcbae3ae2e8e0565a790d1/67f59e912cb9f683b651cb2d_OUAI.svg", alt: "OUAI" },
    // Peloton Apparel - fitness apparel brand logo
    { src: "https://cdn.prod.website-files.com/61bcbae3ae2e8e0565a790d1/67f59e9f4a2c7aff580f18bb_Peloton.svg", alt: "Peloton Apparel" },
    // Portland Leather - leather goods brand logo
    { src: "https://cdn.prod.website-files.com/61bcbae3ae2e8e0565a790d1/67f59ebd2c15965bff5288b3_PortlandLeather.svg", alt: "Portland Leather" },
    // True Classic - men's clothing brand logo
    { src: "https://cdn.prod.website-files.com/61bcbae3ae2e8e0565a790d1/67f59ecf4453acb5f4f09d4b_TrueClassic.svg", alt: "True Classic" },
  ];

  // Return JSX elements that make up the marquee component
  return (
    // Main container div with:
    // - w-full: full width (100%)
    // - overflow-hidden: hides content that extends beyond container boundaries
    // - box-border: includes padding and border in element's total width/height
    // - -mt-50: negative top margin of 200px (pulls element up)
    // - py-12: vertical padding of 48px (top and bottom)
    <div className="w-full overflow-hidden box-border -mt-4 sm:-mt-16 md:-mt-24 lg:-mt-32 xl:-mt-50 py-6 sm:py-8 md:py-12">
      {/* Inline CSS styles for marquee animation
          Embedded in JSX using style tag for component-specific animations */}
      <style>{`
        /* CSS class for the scrolling track container */
        .marquee-track {
          display: flex;                    /* Flexbox layout for horizontal alignment */
          width: max-content;               /* Width expands to fit all content */
          animation: marquee-mobile 40s linear infinite;  /* Faster animation for mobile */
        }

        /* Responsive animations for different screen sizes */
        @media (min-width: 640px) {
          .marquee-track {
            animation: marquee-tablet 50s linear infinite;  /* Medium speed for tablet */
          }
        }

        @media (min-width: 1024px) {
          .marquee-track {
            animation: marquee-desktop 60s linear infinite;  /* Slower animation for desktop */
          }
        }

        /* Keyframe animations for different devices */
        @keyframes marquee-mobile {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes marquee-tablet {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes marquee-desktop {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      {/* Marquee container - applies the scrolling animation */}
      {/* Uses the marquee-track CSS class defined above for continuous horizontal scrolling */}
      <div className="marquee-track">
        {/* Create infinite loop by duplicating the logos array
            [...logos, ...logos] spreads the logos array twice, creating seamless continuity
            When animation moves -50%, the second set of logos appears, creating infinite effect */}
        {[...logos, ...logos].map((logo, index) => (
          // Individual logo container with increased padding:
          // - key={index}: React key for list rendering (uses index since logos are duplicated)
          // - flex-none: prevents flex shrinking/growing (maintains fixed size)
          // - px-4: horizontal padding of 16px on all screens (increased from previous value of px-2)
          <div key={index} className="flex-none px-12">
            {/* Logo image element with multiple styling properties */}
            <img
              // src: Image source URL from the logo object
              src={logo.src}
              // alt: Accessibility text from the logo object for screen readers
              alt={logo.alt}
              // Responsive Tailwind classes with reduced sizes:
              // Mobile: h-6 w-16 (24px height, 64px width)
              // Small: h-7 w-20 (28px height, 80px width)
              // Medium: h-8 w-24 (32px height, 96px width)
              // Large: h-9 w-28 (36px height, 112px width)
              // XL: h-10 w-32 (40px height, 128px width)
              // - object-contain: maintains aspect ratio, fits within bounds
              className="h-6 w-16 xs:h-7 xs:w-20 sm:h-8 sm:w-24 md:h-9 md:w-28 lg:h-10 lg:w-32 object-contain transition-all duration-300"
              // Responsive inline styles with CSS custom properties
              style={{
                filter: "invert(1) grayscale(1) brightness(0.1)",
                maxWidth: "100%",
                height: "auto"
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

// Export the component as default export for use in other files
// This follows the project specification requirement for React component exports
export default MarqueeBookDemo;