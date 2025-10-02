// File: Agent-powered.tsx - React component for displaying agent-powered intelligence section
// This component renders a heading with 4 feature cards in a responsive grid layout

// Functional component definition using arrow function syntax
// Component name: HeadingWithCards - displays heading and card grid
const HeadingWithCards = () => {
  // Return JSX elements that make up the component's UI structure
  return (
    // Main container div with:
    // - bg-white: white background color
    // - py-12: vertical padding of 48px (top and bottom)
    // - px-6: horizontal padding of 24px (left and right)
    // - ml-3: left margin of 12px
    <div className="bg-white py-12 px-6 ml-3 ">
      {/* Heading Section - Container for the main title */}
      {/* Flex container with:
          - flex: enables flexbox layout
          - justify-center: centers content horizontally
          - items-center: centers content vertically
          - mb-12: bottom margin of 48px */}
      <div className="flex justify-center items-center mb-12">
        {/* Main heading element with:
            - text-3xl: font size of 30px (48px)
            - font-bold: bold font weight
            - text-gray-900: very dark gray color (#111827)
            - tracking-tight: tight letter spacing
            - text-center: center text alignment
            - max-w-2xl: maximum width of 672px */}
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight text-center max-w-2xl">
          Agent-powered intelligence that works for you.
        </h2>
      </div>

      {/* Grey Cards Section - Container for the 4 feature cards */}
      {/* CSS Grid container with:
          - grid: enables CSS grid layout
          - grid-cols-1: 1 column on mobile devices
          - sm:grid-cols-2: 2 columns on small screens (640px+)
          - lg:grid-cols-4: 4 columns on large screens (1024px+)
          - gap-[1.125rem]: 18px gap between grid items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1.125rem]">
        {/* Card 1 - First feature card: "Make confident decisions" */}
        {/* Card container with:
            - bg-gray-100: light gray background (#f3f4f6)
            - p-6: padding of 24px on all sides
            - h-100: fixed height of 400px
            - w-80: fixed width of 320px
            - pt-20: top padding of 80px
            - rounded-xl: extra large border radius (12px)
            - shadow-md: medium shadow effect */}
        <div className="bg-gray-100 p-6 h-100 w-80 pt-20 rounded-xl shadow-md">
          {/* Icon image with:
              - src: external CDN URL for the icon SVG
              - loading="lazy": lazy loading for performance
              - width="50": 50px width
              - alt="": empty alt text
              - className="new-icon": custom CSS class */}
          <img src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e327a9dcdaf05e336f75cb_Group%20(10).svg" loading="lazy" width="50" alt="" className="new-icon" />
          {/* Card title with:
              - text-[#232323]: custom dark gray color
              - font-inter: Inter font family
              - text-[1.75rem]: 28px font size
              - mt-7: top margin of 28px
              - font-bold: bold font weight
              - leading-8: line height of 32px */}
          <h3 className="text-[#232323] font-inter text-[1.75rem] mt-7 font-bold leading-8">
            Make confident decisions
          </h3>
          {/* Card description text with:
              - text-[#111314]: custom very dark gray color
              - mb-0: no bottom margin
              - font-inter: Inter font family
              - text-base: 16px font size
              - mt-10: top margin of 40px
              - leading-[1.875em]: line height of 1.875em (30px) */}
          <p style={{
            color: '#111314',
            marginBottom: 0,
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.9rem',
            lineHeight: '1.875em'
          }} className="mt-10">
            See real-time data across your entire business in a single (unbiased) source of truth.
          </p>

        </div>

        {/* Card 2 - Second feature card: "Move faster" */}
        {/* Card container with same styling as Card 1 */}
        <div className="bg-gray-100 p-6 h-100 w-80 pt-20 rounded-xl shadow-md">
          {/* Icon image for second card with different SVG source */}
          <img src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3278be3ebc8147acc3c0d_Group%20(8).svg" loading="lazy" width="50" alt="" className="new-icon" />
          {/* Card title with same styling as Card 1 */}
          <h3 className="text-[#232323] font-inter text-[1.75rem] mt-7 font-bold leading-8">
            Move faster
          </h3>
          {/* Card description with:
              - Same base styling as Card 1
              - mt-18: custom top margin of 72px (different from Card 1) */}
          <p style={{
            color: '#111314',
            marginBottom: 0,
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.9rem',
            lineHeight: '1.875em'
          }} className="mt-20">
            Get instant insights with a self-serve, AI-native platform.
          </p>
        </div>

        {/* Card 3 - Third feature card: "Work smarter" */}
        {/* Card container with:
            - Same styling as other cards except:
            - p-9: padding of 36px (larger than p-6 which is 24px) */}
        <div className="bg-gray-100 p-9 h-100 w-80 pt-20 rounded-xl shadow-md">
          {/* Icon image for third card with different SVG source */}
          <img src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e327996bb8c3e6d77cb941_Group%20(9).svg" loading="lazy" width="50" alt="" className="new-icon" />
          {/* Card title with same styling, but has extra spaces after "smarter" */}
          <h3 className="text-[#232323] font-inter text-[1.75rem] mt-7 font-bold leading-8">
            Work smarter          </h3>
          {/* Card description with:
              - Same base styling
              - mt-17: custom top margin of 68px */}
          <p style={{
            color: '#111314',
            marginBottom: 0,
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.9rem',
            lineHeight: '1.875em'
          }} className="mt-18">
            Let Moby Agents handle the heavy lifting of analyzing and monitoring performance.
          </p>
        </div>

        {/* Card 4 - Fourth feature card: "Drive more revenue" */}
        {/* Card container with same styling as Cards 1 & 2, with extra space in className */}
        <div className="bg-gray-100 p-6 h-100 w-80 pt-20 rounded-xl shadow-md ">
          {/* Icon image for fourth card with different SVG source */}
          <img src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e32799cb1aa188e2dc1a2b_Vector%20(41).svg" loading="lazy" width="50" alt="" className="new-icon" />
          {/* Card title with same styling as other cards */}
          <h3 className="text-[#232323] font-inter text-[1.75rem] mt-7 font-bold leading-8">
            Drive more revenue
          </h3>
          {/* Card description with:
              - Same base styling
              - mt-16: custom top margin of 64px */}
          <p style={{
            color: '#111314',
            marginBottom: 0,
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.9rem',
            lineHeight: '1.875em'
          }} className="mt-16">
            Maximize profit with a single source of truth powering every tool and strategy across your business.F
          </p>
        </div>
      </div>
    </div>
  );
};

// Export the component as default export for use in other files
// This follows the project specification requirement for React component exports
export default HeadingWithCards;
