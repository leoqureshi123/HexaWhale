import { useState, Suspense } from "react";
import React from "react";

// Lazy load components - they will only be loaded when needed
const Footer = React.lazy(() => import("../components/Footer.tsx"));
const MarqueeBookDemo = React.lazy(() => import("../components/MarqueeBookDemo.tsx"));

// Main functional component for the Book Demo page
// This component renders a form for users to book a demo, along with marketing content
export default function BookDemo() {
  // State hooks for managing form data
  // selectedOption tracks the user's choice between Brand, Agency, or Other
  const [selectedOption, setSelectedOption] = useState<string>("");
  // ecommerceStores tracks how many stores an agency manages (only shown for agencies)
  const [ecommerceStores, setEcommerceStores] = useState<string>("");
  // timezone tracks the user's timezone selection (relevant for agencies)
  const [timezone, setTimezone] = useState<string>("");
  // revenue tracks the brand's annual revenue (only shown for brands)
  const [revenue, setRevenue] = useState<string>("");
  // platform tracks the ecommerce platform the brand uses (only shown for brands)
  const [platform, setPlatform] = useState<string>("");
  // marketingChecked tracks whether the user opts in to marketing communications
  const [marketingChecked, setMarketingChecked] = useState<boolean>(false);
  // topics tracks which discussion topics the user selects (only shown for brands)
  const [topics, setTopics] = useState<string[]>([]);

  // Event handler for when the user changes the brand/agency selection
  // This function resets dependent fields when the main selection changes
  // to ensure form consistency and prevent invalid state combinations
  const handleDropdownChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    // Update the selected option state with the new dropdown value
    setSelectedOption(event.target.value);
    // Reset all dependent dropdown states to empty when main selection changes
    // This prevents showing irrelevant options from previous selections
    setEcommerceStores("");
    setTimezone("");
    setRevenue("");
    setPlatform("");
  };

  // Event handler for when a topic checkbox is checked or unchecked
  // This function manages the array of selected topics for the brand form section
  const handleTopicChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    // Destructure the value and checked status from the checkbox input element
    const { value, checked } = event.target;
    if (checked) {
      // If the checkbox is being checked, add its value to the topics array
      // This ensures the topic is included in the form submission data
      setTopics([...topics, value]);
    } else {
      // If the checkbox is being unchecked, filter it out of the topics array
      // This removes the topic from the form submission data
      setTopics(topics.filter((topic) => topic !== value));
    }
  };

  // Event handler for form submission
  // This function prevents default browser submission and logs form data
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    // Prevent the browser's default form submission behavior which would cause a page reload
    event.preventDefault();
    // Log a confirmation message to the browser console when form is submitted
    console.log("Form submitted!");
    // Log all form data to the browser console for debugging and verification
    // In a real application, this would typically send data to a server
    console.log({
      selectedOption,      // Brand/Agency selection
      ecommerceStores,     // Number of stores (Agency)
      timezone,            // Timezone preference (Agency)
      revenue,             // Annual revenue (Brand)
      platform,            // Ecommerce platform (Brand)
      topics,              // Selected discussion topics (Brand)
      marketingChecked,    // Marketing opt-in status
    });
  };

  return (
    // Main container for the Book Demo page with responsive padding and margins
    // asal containeer book demo page k liye responsive padding aur margins k sath
    <div className="flex flex-col items-center py-6 mt-18 md:py-12 md:mt-28 pb-0 md:pb-0">
      {/* Desktop: flex row layout, Mobile: flex column (existing behavior) */}
      {/* Dekstop: flex row layout, Mobile: flex column (mojooda behavior) */}
      <div className="flex flex-col md:flex-row max-w-7xl w-full justify-between gap-10 md:gap-20">
        {/* --- Content Section (Left on desktop with -mx-10 only on desktop) --- */}
        {/* --- Mo7tawa ka section (Dekstop per baen -mx-10 sirf desktop per) --- */}
        <div className="flex flex-col items-center md:items-start w-full md:w-1/2 text-center md:text-left mb-10 md:mb-0 md:pr-10">
          {/* Demo badge with blue border and text - Responsive sizing */}
          {/* Demo badge neelay border aur text k sath - Responsive sizing */}
          <div
            className="inline-block rounded-lg px-9 py-2 border border-[#0c70f2] text-[#0c70f2] tracking-[0.1em] uppercase font-bold text-xs leading-5 md:text-sm mb-4 md:mb-6"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Demo Triple Whale today
            {/* Aaj Triple Whale ka demo lain */}
          </div>
          {/* Main heading with responsive font sizes and line heights */}
          {/* Asal sarolikh responsive font sizes aur line heights k sath */}
          <h1
            className="text-4xl md:text-[57px] font-semibold leading-[2.5rem] md:leading-[3.4375rem] tracking-[-0.02em] text-[#000000] mt-0 mb-0"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Grow faster with AI that<br />
            {/* AI k sath tezi se barhein jo */}
            understands your<br />
            {/* Aap ko samajhta hai */}
            brand.
            {/* Brand */}
          </h1>
          {/* Paragraph with responsive text sizes and hidden line breaks on mobile */}
          {/* Paragraph responsive text sizes aur mobile per chhupi hui line breaks k sath */}
          <p
            className="text-base md:text-[20px] font-normal mt-4 md:mt-8 text-[#6c6c6c]"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Triple Whale replaces your stitched-together stack of <br className="hidden md:inline" /> attribution, enrichment, and analytics platforms with one <br className="hidden md:inline" /> unified source of truth — powered by AI agents trained <br className="hidden md:inline" /> specifically for ecommerce.
            {/* Triple Whale aap ke saath sel kiye gaye attribution, enrichment aur analytics platform ka stack ko ek mutafiqa haqiqat ka maqbool se tabdil kar deta hai - AI agents k zarye taqatvar jo khas tor per e-commerce k liye tarbiat yafta hai. */}
          </p>
          
          {/* --- Marquee Section (visible on mobile, hidden on desktop) --- */}
          {/* --- Marquee section (mobile per nazar ata hai, desktop per chhupa hua hai) --- */}
          <div className="w-full mt-10 md:hidden">
            <Suspense fallback={<div>Loading...</div>}>
              <MarqueeBookDemo />
            </Suspense>
            {/* Marquee book demo */}
          </div>
          
          {/* --- 42% Section --- */}
          {/* --- 42% ka section --- */}
          <div className="bg-[#0c70f2] mt-5 md:mt-10 -mx-2 rounded-[20px] py-4 max-w-[590px] w-full text-center md:w-full">
            <div
              className="flex flex-col md:flex-row justify-center items-center gap-2 md:gap-3 text-[#fff] rounded-[12px] px-[1.375rem] py-2 text-[1.125rem] leading-6"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              <div className="text-[40px] md:text-[65px] font-bold text-[#fff]">42%</div>
              <p className="text-[#fff] text-[14px] md:text-[18px] leading-[1.5] font-normal m-0">
                Average increase in new customer revenue <br />
                90 days after signing up with Triple Whale
                {/* Triple Whale se sign up karne ke 90 din bad naye customers ka revenue mein average ziyada */}
              </p>
            </div>
          </div>
          
          {/* --- Marquee Section (hidden on mobile, visible on desktop below 42% section with increased margin to prevent overlap) --- */}
          {/* --- Marquee section (mobile per chhupa hua hai, 42% ka section ke neechay desktop per nazar aata hai aur overlap se rokne k liye zyada margin --- */}
          <div className="w-full mt-10  hidden md:block md:mt-67">
            <Suspense fallback={<div>Loading...</div>}>
              <MarqueeBookDemo />
            </Suspense>
            {/* Marquee book demo */}
          </div>
        </div>

        {/* --- Form Section (Right on desktop) --- */}
        {/* --- Form section (dekstop per right) --- */}
        <div className="md:w-1/2 bg-white p-8 rounded-2xl shadow-md self-start max-w-[550px] md:max-w-none mx-auto border border-[#c0d5ea40] mb-10 md:mb-0" style={{ fontFamily: "Inter, sans-serif" }}>
          <h3
            className="text-[28px] font-semibold leading-[28px] tracking-normal mt-2 mb-3"
            style={{
              fontFamily: " Graphik woff2 Webfont,sans-serif",
            }}
          >
            Tell us about your business
            {/* Aapki business ke baare mein batayein */}
          </h3>
          <p
            className="text-[18px] text-black mt-4 mb-6 tracking-normal font-normal"
            style={{ fontFamily: "Graphik, sans-serif" }}
          >
            Get your zero-commitment demo to see our AI-native platform.
            {/* Zero-commitment demo lain apne AI-native platform dekne k liye. */}
          </p>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="First Name*"
                className="border border-gray-200 rounded px-3 py-2 w-full placeholder:text-[#ABAFB1] placeholder:text-[12px] placeholder:font-normal focus:outline-black focus:outline"
              />
              <input
                type="text"
                placeholder="Last Name*"
                className="border border-gray-200 h-12 rounded-lg px-3 py-2 w-full placeholder:text-[#ABAFB1] placeholder:text-[12px] placeholder:font-normal focus:outline-black focus:outline"
              />
            </div>
            <input
              type="email"
              placeholder="Email*"
              className="border border-gray-200 h-12 rounded pb-3 px-3 py-2 w-full placeholder:text-[#ABAFB1] placeholder:text-[12px] placeholder:font-normal focus:outline-black focus:outline"
            />
            <input
              type="text"
              placeholder="Company Name*"
              className="border border-gray-200  h-12 rounded-lg px-3 py-2 w-full placeholder:text-[#ABAFB1] placeholder:text-[12px] placeholder:font-normal focus:outline-black focus:outline"
            />
            <input
              type="text"
              placeholder="Company Website*"
              className="border border-gray-200 h-12 rounded-lg px-3 py-2 w-full placeholder:text-[#ABAFB1] placeholder:text-[12px] placeholder:font-normal focus:outline-black focus:outline"
            />
            <div>
              <label
                htmlFor="brandAgency"
                className="block mt-3 mb-2 text-[15px] font-medium text-[#111] font-['Inter',sans-serif]"
              >
                Are you looking to sign up as a Brand or an Agency?*
                {/* Aap brand ya agency ke roop mein sign up karne ka dhyan rakhte hain?* */}
              </label>
              <select
                id="brandAgency"
                value={selectedOption}
                onChange={handleDropdownChange}
                className="text-sm border border-gray-200 h-12 rounded-lg px-4  py-3 w-full text-black text-[14px] font-normal focus:outline-none"
                style={{ color: "black" }}
              >
                <option value="" disabled>
                  Please Select
                  {/* Kripya select karein */}
                </option>
                <option value="Agency">Agency</option>
                <option value="Brand">Brand</option>
                <option value="Other">Other</option>
              </select>
            </div>
            {selectedOption === "Agency" && (
              <>
                <div>
                  <label
                    htmlFor="ecommerceStores"
                    className="block mt-3 mb-2 text-[15px] font-medium text-[#111] font-['Inter',sans-serif]"
                  >
                    How many ecommerce stores do you manage?*
                    {/* Aap kitne e-commerce stores manage karte hain?* */}
                  </label>
                  <select
                    id="ecommerceStores"
                    value={ecommerceStores}
                    onChange={(e) => setEcommerceStores(e.target.value)}
                    className="text-sm border border-gray-200 h-12 rounded-lg px-4 py-3 w-full text-black text-[14px] font-normal focus:outline-none"
                    style={{ color: "black" }}
                  >
                    <option value="" disabled>
                      Please Select
                      {/* Kripya select karein */}
                    </option>
                    <option value="0">0</option>
                    <option value="1-5">1-5</option>
                    <option value="6-10">6-10</option>
                    <option value="10+">10+</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="timezone"
                    className="block mt-3 mb-2 text-[15px] font-medium text-[#111] font-['Inter',sans-serif]"
                  >
                    Which timezone are you closest to? We’ll pair you with a specialist near you.*
                    {/* Aap kis timezone se zyada qareeb hain? Hum aapko aapke qareeb wale specialist se pair kar denge.* */}
                  </label>
                  <select
                    id="timezone"
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="text-sm border border-gray-200 h-12 mt-3 rounded-lg px-4 py-3 w-full text-black text-[14px] font-normal overflow-visible focus:outline-none"
                    style={{ color: "black" }}
                  >
                    <option value="" disabled>
                      Please Select
                      {/* Kripya select karein */}
                    </option>
                    <option value="Americas - Central">Americas - Central</option>
                    <option value="Americas - Eastern">Americas - Eastern</option>
                    <option value="Americas - Mountain">Americas - Mountain</option>
                    <option value="Americas - Pacific">Americas - Pacific</option>
                    <option value="APAC">APAC</option>
                    <option value="EMEA">EMEA</option>
                    <option value="United Kingdom">United Kingdom</option>
                  </select>
                </div>
              </>
            )}
            {selectedOption === "Brand" && (
              <>
                <div>
                  <label
                    htmlFor="revenue"
                    className="block mt-3 mb-2 text-[15px] font-medium text-[#111] font-['Inter',sans-serif]"
                  >
                    What is your annual revenue?*
                    {/* Aapki saalane revenue kya hai?* */}
                  </label>
                  <select
                    id="revenue"
                    value={revenue}
                    onChange={(e) => setRevenue(e.target.value)}
                    className="text-sm border border-gray-200 h-12 rounded-lg px-4 py-3 w-full text-black text-[14px] font-normal focus:outline-none"
                    style={{ color: "black" }}
                  >
                    <option value="" disabled>
                      Please Select
                      {/* Kripya select karein */}
                    </option>
                    <option value="$0-$500K">$0-$500K</option>
                    <option value="$500K-$1M">$500K-$1M</option>
                    <option value="$1M-$2.5M">$1M-$2.5M</option>
                    <option value="$5M-$7.5M">$5M-$7.5M</option>
                    <option value="$7.5M-$10M">$7.5M-$10M</option>
                    <option value="$10M-$20M">$10M-$20M</option>
                    <option value="$20M+">$20M+</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="platform"
                    className="block mt-3 mb-2 text-[15px] font-medium text-[#111] font-['Inter',sans-serif]"
                  >
                    What ecommerce platform do you use?*
                    {/* Aap kis e-commerce platform ka istemal karte hain?* */}
                  </label>
                  <select
                    id="platform"
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    className="text-sm border border-gray-200 h-12 mt-3 rounded-lg px-4 py-3 w-full  text-black text-[14px] font-normal overflow-visible focus:outline-none"
                    style={{ color: "black" }}
                  >
                    <option value="" disabled>
                      Please Select
                      {/* Kripya select karein */}
                    </option>
                    <option value="Shopify">Shopify</option>
                    <option value="Woocommerce">Woocommerce</option>
                    <option value="Magento">Magento</option>
                    <option value="BigCommerce">BigCommerce</option>
                    <option value="Salesforce Commerce Cloud">Salesforce Commerce Cloud</option>
                    <option value="Stripe">Stripe</option>
                    <option value="Custom Cart">Custom Cart</option>
                  </select>
                </div>
                {/* START OF NEW CHECKBOX SECTION */}
                <div>
                  <label
                    className="block mt-3 mb-2 text-[15px] font-medium text-[#111] font-['Inter',sans-serif]"
                  >
                    What would you like to discuss?*
                    {/* Aap kis baare mein baat karna chahte hain?* */}
                  </label>
                  <div className="space-y-2">
                    {[
                      "AI Solutions (Moby Chat, Moby Agents, Deep Dive)",
                      "Marketing Measurement (Attribution, MMM, Incrementality)",
                      "Creative Analysis",
                      "Business Intelligence",
                      "Sonar / Data Enrichment",
                      "Conversion Rate Optimization",
                      "Customer Retention",
                      "General Platform Overview",
                    ].map((topic) => (
                      <div key={topic} className="flex items-start space-x-2">
                        <input
                          type="checkbox"
                          id={topic}
                          value={topic}
                          checked={topics.includes(topic)}
                          onChange={handleTopicChange}
                          className="mt-[2px] w-4 h-4 border border-[#ccc] rounded cursor-pointer accent-[#111] checked:shadow-[0_0_3px_1px_#bdfd2e]"
                        />
                        <label htmlFor={topic} className="text-[0.85rem] text-[#444] leading-[1.4] font-['Inter',sans-serif]">
                          {topic}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
                {/* END OF NEW CHECKBOX SECTION */}
              </>
            )}
            <div className="flex items-start space-x-2">
              <input
                type="checkbox"
                id="marketing"
                checked={marketingChecked}
                onChange={(e) => setMarketingChecked(e.target.checked)}
                className="mt-6 w-4 h-4 border border-[#ccc]  rounded cursor-pointer accent-[#111] checked:shadow-[0_0_3px_1px_#bdfd2e]"
              />
              <label
                htmlFor="marketing"
                className="text-[#111] text-[12px] mt-5 leading-5 font-medium"
              >
                Sign up for Triple Whale's marketing communications including newsletters, <br />
                blog posts, product news, webinars, and targeted advertising. You can <br />
                unsubscribe from email marketing via the "Unsubscribe" link in the emails.
                {/* Triple Whale ki marketing communications ke liye sign up karein jisme newsletters, blog posts, product news, webinars aur maqsudiyat se marketing shamil hai. Aap email marketing se unsubscribe kar sakte hain emails mein "Unsubscribe" link ka istemal karke. */}
              </label>
            </div>
            <button
              type="submit"
              className="bg-[#0077ff] hover:bg-[#0066dd] text-white font-semibold text-base py-[0.9rem] px-5 w-full rounded-lg border-0 cursor-pointer transition-colors duration-300 ease-in-out mt-9"
            >
              Book a Demo
              {/* Demo lain */}
            </button>
          </form>
        </div>
      </div>

      {/* Footer always at the bottom */}
      {/* Footer har doonay mein */}
      <div className="w-full mt-5 md:mt-10">
        <Suspense fallback={<div>Loading...</div>}>
          <Footer />
        </Suspense>
      </div>
    </div>
  );
}