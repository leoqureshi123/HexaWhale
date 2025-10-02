// File: calltoaction.tsx - React component for call-to-action banner section
// This component displays a blue banner with statistics and company information

// Import React library for creating React components
import React from "react";

// Functional component definition with TypeScript typing
// Component name: CallToActionBanner - displays promotional banner with statistics
// React.FC = React Functional Component type annotation
const CallToActionBanner: React.FC = () => {
  // Return JSX elements that make up the component's UI structure
  return (
    // Main container div with:
    // - bg-blue-600: blue background color (#2563eb)
    // - text-white: white text color
    // - flex: enables flexbox layout
    // - items-center: centers content vertically
    // - justify-center: centers content horizontally
    // - py-12: vertical padding of 48px (top and bottom)
    // - px-12: horizontal padding of 48px (left and right)
    <div className="bg-[#0c70f2] text-white flex items-center justify-center py-12 px-12">
      {/* Inner container with:
          - max-w-5xl: maximum width of 896px
          - w-full: full width within max-width constraint
          - flex: enables flexbox layout
          - flex-col: column layout on mobile (stacked vertically)
          - md:flex-row: row layout on medium screens and up (side by side)
          - items-center: centers items vertically
          - justify-between: distributes space between items */}
      <div className="max-w-5xl w-full flex flex-col md:flex-row items-center justify-between">
        
        {/* Left Number Section - Contains the percentage statistic */}
        {/* Container for the large percentage number with:
            - md:w-1/3: 1/3 width on medium screens and up
            - text-center: center text alignment
            - mx-12: horizontal margin of 48px (left and right)
            - md:text-left: left text alignment on medium screens and up */}
        <div className="md:w-1/3 text-center mx-12 md:text-left">
          {/* Large percentage heading with:
              - text-6xl: font size of 60px
              - font-bold: bold font weight
              - mx-55: horizontal margin of 220px (left and right)
              - md:text-7xl: font size of 72px on medium screens and up */}
          <h2 className="text-6xl font-bold mx-55 md:text-7xl">42%</h2>
        </div>

        {/* Right Content Section - Contains descriptive text */}
        {/* Container for the description text with:
            - md:w-2/1: This appears to be a typo, should probably be md:w-2/3
            - text-center: center text alignment
            - md:text-left: left text alignment on medium screens and up */}
        <div className="md:w-2/1 text-center md:text-left">
          {/* Description paragraph with:
              - text-lg: font size of 18px
              - md:text-xl: font size of 20px on medium screens and up
              - leading-snug: line height of 1.375 (tighter line spacing) */}
          <p className="text-lg md:text-xl leading-snug">
            {/* First line of text with normal styling */}
            average <span className="font-semibold">increase</span> in new customer <br />
            {/* Line break element to force text to next line */}
            {/* Second line with emphasized words using font-semibold (font weight 600) */}
            revenue <span className="font-semibold">90 days after signing up with</span> <br />
            {/* Another line break */}
            {/* Third line with left margin and company name emphasis:
                - ml-8: left margin of 32px on mobile
                - md:ml-16: left margin of 64px on medium screens and up
                - font-semibold: bold font weight for company name */}
            <span className="ml-8 md:ml-16 font-semibold">Triple Whale</span>
          </p>
        </div>

      </div>
    </div>
  );
};

// Export the component as default export for use in other files
// This follows the project specification requirement for React component exports
export default CallToActionBanner;
