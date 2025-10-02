// File: Marquee.tsx - React component for displaying scrolling logo carousel
// This component creates an infinite horizontal scrolling animation of brand logos

// Import React library for creating React components
import React from "react";

// Functional component definition with TypeScript typing
// Component name: Marquee - displays continuously scrolling brand logos
// React.FC = React Functional Component type annotation
const Marquee: React.FC = () => {
  // Array of logo objects containing src URLs and alt text for brand logos
  // Each object has src (image URL) and alt (accessibility text) properties
  // Contains 14 different brand logos from various companies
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
    // OGEE - skincare brand logo
    { src: "https://cdn.prod.website-files.com/61bcbae3ae2e8e0565a790d1/67f59eecd41d641d18e787f2_OGEE.svg", alt: "OGEE" },
    // LSKD - athletic apparel brand logo
    { src: "https://cdn.prod.website-files.com/61bcbae3ae2e8e0565a790d1/67f59efde71bceaa5512e49b_LSKD.svg", alt: "LSKD" },
    // OLIPOP - beverage brand logo
    { src: "https://cdn.prod.website-files.com/61bcbae3ae2e8e0565a790d1/67f59f3bda94617925857542_Olipop.svg", alt: "OLIPOP" },
    // DIXXEN - clothing brand logo
    { src: "https://cdn.prod.website-files.com/61bcbae3ae2e8e0565a790d1/67f59f1694b78fa451178cff_Dixxon.svg", alt: "DIXXEN" },
    // SIMBA - mattress brand logo
    { src: "https://cdn.prod.website-files.com/61bcbae3ae2e8e0565a790d1/67f59eaf5fa26ed343c13b65_Simba.svg", alt: "SIMBA" },
    // ORIGIN - fitness equipment brand logo
    { src: "https://cdn.prod.website-files.com/61bcbae3ae2e8e0565a790d1/67f5a75f6bf452ec988837e7_Origin.svg", alt: "ORIGIN" },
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
            animation: marquee-desktop 90s linear infinite;  /* Slower animation for desktop */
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
          // Individual logo container with:
          // - key={index}: React key for list rendering (uses index since logos are duplicated)
          // - flex-none: prevents flex shrinking/growing (maintains fixed size)
          // - px-12: horizontal padding of 48px on mobile
          // - md:px-20: horizontal padding of 80px on medium screens and up
          <div key={index} className="flex-none px-4 xs:px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20">
            {/* Logo image element with multiple styling properties */}
            <img
              // src: Image source URL from the logo object
              src={logo.src}
              // alt: Accessibility text from the logo object for screen readers
              alt={logo.alt}
              // Responsive Tailwind classes:
              // Mobile: h-8 w-20 (32px height, 80px width)
              // Small: h-9 w-24 (36px height, 96px width)
              // Medium: h-10 w-28 (40px height, 112px width)
              // Large: h-12 w-32 (48px height, 128px width)
              // XL: h-14 w-36 (56px height, 144px width)
              // - object-contain: maintains aspect ratio, fits within bounds
              className="h-8 w-20 xs:h-9 xs:w-24 sm:h-10 sm:w-28 md:h-12 md:w-32 lg:h-14 lg:w-36 xl:h-16 xl:w-40 object-contain transition-all duration-300"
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
export default Marquee;