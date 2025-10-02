import { useState } from 'react';

// Define the type for FAQ items
interface FAQItem {
  title: string;
  text: string;
}

// Define props for the component
interface FrequentlyAskProps {
  faqs?: FAQItem[];
  title?: string;
  faqType?: 'default' | 'attribution' | 'data-platform'; // Add 'data-platform' type
}

// Default FAQs for general use
const defaultFAQs: FAQItem[] = [
  {
    title: "What is the Triple Whale Pixel, and how does it work?",
    text: "Triple Pixel is Triple Whale's proprietary identity resolution technology. It's powered by an advanced identity graph and server-side technologies, resulting in rich data collection and enhanced identity tracking.",
  },
  {
    title: "Why do I need Pixel if I already use platform tracking (Meta, Google, etc.)?",
    text: "Because platform tracking has limitations that result in data and signal loss. Using Triple Pixel will allow you to fill the gaps from other platforms and power more accurate customer tracking and downstream attribution and analytics. Note: Triple Pixel is safe to use alongside other platform tracking.",
  },
  {
    title: "How does Pixel improve attribution?",
    text: "Pixel powers more accurate attribution because it captures every customer touchpoint across channels and devices. Thus, you have a more accurate picture of your customer journey and the touchpoints your customer took before making a purchase with your brand.",
  },
  {
    title: "Does Pixel work with non-Shopify platforms?",
    text: "Yes, Pixel works on all commerce platforms.",
  },
  {
    title: "Is this compliant?",
    text: "Triple Pixel is designed with compliance best practices in mind. While the specific technical details of how each identifier is derived are proprietary, the overarching principle is to respect user privacy and security. Depending on your region, you may need to configure consent banners or data-handling settings accordingly (e.g., GDPR, CCPA). Always consult with legal advisors to ensure your implementation meets local and global privacy requirements.",
  },
  {
    title: "What does setup look like?",
    text: "Setup is super streamlined and takes less than 10 minutes across your platforms. See our Help Center for more information.",
  },
];

// Custom FAQs specifically for Attribution page
const attributionFAQs: FAQItem[] = [
  {
    title: "What is Multi-Touch Attribution (MTA)?",
    text: "Multi-Touch Attribution (MTA) distributes conversion credit across multiple touchpoints in a customer's journey before purchase. Unlike models that attribute all credit to one interaction, Triple Whale's MTA acknowledges that customers typically engage with several marketing channels before converting. This provides a more accurate picture of how each marketing effort contributes to your conversions, helping you optimize your marketing investments.",
  },
  {
    title: "How does MTA differ from single-touch attribution models?",
    text: "Single-touch models (first-click or last-click) assign 100% of conversion credit to just one touchpoint. First-click credits the initial interaction, while last-click credits the final touchpoint before purchase. These models oversimplify complex customer journeys. MTA, in contrast, distributes credit across multiple touchpoints, recognizing the contribution of different channels throughout the funnel—from awareness to consideration to conversion.",
  },
  {
    title: "What is Total Impact Attribution, and why is it important?",
    text: "Total Impact Attribution combines multi-touch attribution data with Post-Purchase Survey responses to provide a comprehensive view of what drives conversions. By integrating what customers tell you influenced their purchase with tracked digital touchpoints, it captures influences that traditional tracking might miss, such as word-of-mouth or offline interactions. This holistic approach enables more accurate budget allocation decisions based on true marketing impact.",
  },
  {
    title: "How is Triple Whale's attribution different from platform-reported attribution?",
    text: "Triple Whale's attribution offers advantages over platform-reported data:\n\n• Cross-channel visibility instead of siloed platform views\n• Advanced identity resolution via Triple Pixel that captures more customer behavior\n• Consistent methodology across all channels for fair comparison\n• Customizable models to align with your business goals\n• Integration of customer-reported data through post-purchase surveys\n• Unbiased measurement not incentivized to show any particular platform's value",
  },
  {
    title: "Why do I need Triple Whale if I already use ad platform attribution?",
    text: "Triple Whale provides value beyond platform attribution by:\n\n• Eliminating platform bias and overlapping conversion claims\n• Creating a single source of truth for all marketing channels\n• Capturing more accurate data with Triple Pixel technology\n• Offering flexible attribution modeling to match your business strategy\n• Providing pre-built dashboards for quick insights across your marketing mix\n• Incorporating post purchase survey customer data to validate what actually influenced purchases",
  },
  {
    title: "What attribution models does Triple Whale offer?",
    text: "Triple Whale offers seven attribution models to fit various marketing strategies:\n\n• Total Impact: An AI-powered model that blends first-party and zero-party data, providing the most comprehensive view of marketing performance.\n• Triple Attribution: Gives each channel 100% credit for conversions they touched, similar to how ad platforms report attribution.\n• Triple Attribution + Views: Extends Triple Attribution by also including view-through sales in measurement.\n• Linear All: Divides conversion credit equally among all channels that touched the customer journey.\n• Linear Paid: Divides conversion credit equally, but only among paid channels.\n• First Click: Assigns 100% credit to the first channel a customer clicked, ideal for understanding which channels drive initial awareness.\n• Last Click: Gives 100% credit to the final channel clicked before conversion, useful for identifying which channels close sales.\n\nThese diverse models allow you to select the attribution approach that best aligns with your specific marketing goals and business needs.",
  }
];

// Custom FAQs specifically for Data Platform page
const dataPlatformFAQs: FAQItem[] = [
  {
    title: "What is the Triple Whale Data Platform?",
    text: "The Triple Whale Data Platform is an AI-optimized, fully managed data warehouse that sits at the foundation of Triple Whale. It allows you to store all of your data, from any source, across your business, from any length of time.",
  },
  {
    title: "Is there a limit on how much historical data I can store?",
    text: "There are no limits on data storage or retention. Triple Whale's agent-powered intelligence works smarter when it has more data on your business — so we encourage you to bring it all in.",
  },
  {
    title: "How fast is data retrieval and processing?",
    text: "We architected the Data Platform with universal schema for seamless data integration and normalization to ensure hyperfast (and hyper-accurate) reporting and attribution. In fact, every day, over 11T rows are scanned and 9.2B updates are posted to our Data Platform.",
  },
  {
    title: "What integrations does the Triple Whale Data Platform support?",
    text: "The Data Platform has over 50 pre-built integrations, see more on our Integrations page here. And for everything, there are flexible APIs to bring your data in (or send it out).",
  },
  {
    title: "Can I use Triple Whale to replace my existing ETL and data warehouse setup?",
    text: "Yes, Triple Whale has all the core capabilities of a data warehouse and a reverse ELT solution, in one unified platform. You can bring in your lifetime of structured and unstructured data, retain it forever, and get raw access to query it directly, just as you would your data warehouse. And we have reverse ETL pipelines with quality control settings to sync your data outbound at scale, with the ability to customize how it's sent.",
  },
  {
    title: "Can I sync my data to external platforms?",
    text: "Yes, we have many ways to sync data outbound for activation. We have data warehouse syncing, segment syncing, a Data Out API, and more.",
  }
];

// Main FrequentlyAsk component that displays expandable FAQ sections
const FrequentlyAsk = ({ faqs = [], title = "Frequently asked questions", faqType }: FrequentlyAskProps) => {
  // State to track which FAQ section is currently active/expanded
  const [activeSection, setActiveSection] = useState<string | null>(null);

  // Determine which FAQ data to use based on props
  // Priority: 1. faqs prop (if provided), 2. faqType prop, 3. title-based logic, 4. default FAQs
  const sections = faqs.length > 0 
    ? faqs 
    : faqType === 'attribution' 
      ? attributionFAQs 
      : faqType === 'data-platform' // Add data-platform condition
        ? dataPlatformFAQs 
        : faqType === 'default' 
          ? defaultFAQs 
          : title.includes("Attribution") 
            ? attributionFAQs 
            : defaultFAQs;

  // Toggle function to expand/collapse FAQ sections
  const handleSectionClick = (sectionTitle: string) => {
    // If the clicked section is already active, close it; otherwise, open the clicked section
    setActiveSection(activeSection === sectionTitle ? null : sectionTitle);
  };

  return (
    <div className="flex flex-col p-4 sm:p-6 md:p-8 mt-4 lg:p-10 gap-4 sm:gap-6 lg:gap-8 transition-all duration-300">
      {/* FAQ Heading */}
      <h2
        className="text-black tracking-[-0.02em] mt-6 mb-17 font-[Inter] text-[1.5rem] sm:text-[1.875rem] font-bold leading-[2.2rem] sm:leading-[2.375rem] text-center"
        style={{ fontFamily: "Inter, sans-serif" }}
      >
        {title}
        <span className="block sm:inline"> </span>
      </h2>

      {/* FAQ Items Container */}
      <div className="flex flex-col gap-3 sm:gap-4 md:gap-2 lg:gap-10 w-full">
        {/* Map through each FAQ item to create expandable sections */}
        {sections.map((section, index) => (
          <div
            key={index}
            className="flex flex-col cursor-pointer transition-all duration-300"
            onClick={() => handleSectionClick(section.title)}
          >
            {/* FAQ Item Header */}
            <div className="flex items-start">
              <div className="flex flex-col ml-2 sm:ml-3 lg:ml-4 flex-grow">
                <div className="flex justify-between items-center w-full">
                  {/* FAQ Question Title */}
                  <div
                    style={{
                      color: "#111314",
                      fontSize: "1.125rem",
                      fontWeight: 400,
                      lineHeight: "2rem",
                      letterSpacing: "normal",
                      marginTop: 0,
                      marginBottom: 0,
                      fontFamily: "Inter, sans-serif"
                    }}
                    className="pr-2"
                  >
                    {section.title}
                  </div>
                  {/* Expand/Collapse Icon */}
                  <div className="relative w-3 h-3 sm:w-4 sm:h-4  sm:ml-4 flex items-center justify-center flex-shrink-0">
                    {/* Horizontal line of plus icon */}
                    <div className="w-2 sm:w-3 h-0.5 bg-blue-500 absolute transition-transform duration-300"></div>
                    {/* Vertical line of plus icon (rotates to become horizontal when active) */}
                    <div
                      className={`w-0.5 h-2 sm:h-3 bg-blue-500 absolute transition-transform duration-300 ${activeSection === section.title ? 'rotate-90' : ''
                        }`}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
            {/* FAQ Answer Content (shown when section is active) */}
            {activeSection === section.title && (
              <>
                <p
                  style={{
                    color: "#111314",
                    fontSize: "1.115rem",
                    fontWeight: 400,
                    lineHeight: "2rem",
                    letterSpacing: "normal",
                    marginTop: 10,
                    marginBottom: 10,
                    fontFamily: "Graphik,sans-serif"
                  }}
                  className="mt-2 sm:mt-3 ml-2 sm:ml-3 lg:ml-4 whitespace-pre-line"
                >
                  {section.text}
                </p>
              </>
            )}
            {/* Divider line between FAQ items */}
            <div className="border-b border-blue-500 mt-3 sm:mt-4 transition-all duration-300"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FrequentlyAsk;