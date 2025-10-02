import { useState } from 'react';

const CombinedSections = () => {
  const [activeSection, setActiveSection] = useState('Acquisition');

  const sections = [
    {
      subtitle: "Acquisition",
      title: "The smarter, faster way to scale advertising",
      text: "Maximize your ad spend with real-time insights, advanced data enrichment, and recommendations from Moby Agents that look across every channel and measurement model.",
      image: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed6ff226f6e6688033d54b_Frame%20(64).webp",
      alt: "Marketing Mix Modeling",
      icon: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e305497193dfc50c20f3fe_Group%201321322846.svg",
    },
    {
      subtitle: "Conversion",
      title: "Turn browsers into buyers, faster",
      text: "Easily optimize your conversion rates with Moby Agents that continuously monitor every site interaction—plus powerful, intuitive web analytics to uncover every detail.",
      image: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed6f4817a29b7ecb1a1f4a_Frame%20(61).webp",
      alt: "User engagement dashboard",
      icon: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e305497f63f8274abfd748_Group%201321322843.svg",
    },
    {
      subtitle: "Retention",
      title: "Turn richer data into repeat revenue",
      text: "Build smarter customer segments, trigger more flows, and let Moby Agents surface the insights that grow customer lifetime value.",
      image: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed6fb288d29d4073811d6d_Frame%20(63).webp",
      alt: "Customer retention metrics",
      icon: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e305494fc8a5d80c58b84c_Group%20(7).svg",
    },
    {
      subtitle: "Operations",
      title: "Smarter operations for smarter growth",
      text: "Maximize sell-through and optimize purchasing with Moby Agents that forecast demand and automate inventory decisions.",
      image: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67eed7781523ae7a9408e3cb_operations.webp",
      alt: "Revenue forecasting and analytics",
      icon: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e30549342410a95914aa87_Group%20(6).svg",
    },
  ];

  const handleSectionClick = (subtitle: string) => {
    setActiveSection(subtitle);
  };

  const activeSectionData = sections.find(
    (section) => section.subtitle === activeSection
  );

  return (
    <div className="flex flex-col lg:flex-row p-4 sm:p-6 md:p-8 lg:p-10 gap-4 sm:gap-6 lg:gap-8 transition-all duration-300">
      {/* Left Column (Main Navigation) */}
      <div className="flex flex-col gap-3 sm:gap-4 md:gap-6 lg:gap-10 w-full lg:min-w-[50%]">
        {sections.map((section, index) => (
          <div
            key={index}
            className="flex flex-col cursor-pointer transition-all duration-300"
            onClick={() => handleSectionClick(section.subtitle)}
          >
            <div className="flex items-center">
              <img
                src={section.icon}
                alt="Abstract futuristic building"
                className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 object-contain flex-shrink-0"
              />
              <div className="flex flex-col ml-2 sm:ml-3 lg:ml-4 flex-grow">
                <div className="uppercase text-[0.75rem] leading-[1] font-semibold text-black tracking-[0.12em]"
                style={{ fontFamily: "Inter, sans-serif" }}>
                  {section.subtitle}
                </div>

                <div className="flex justify-between items-center w-full">
                  <div className="text-sm sm:text-base md:text-lg lg:text-[1.25rem] font-semibold leading-tight sm:leading-relaxed lg:leading-[1.875rem] text-[#232323] pr-2">
                    {section.title}
                  </div>
                  <div className="relative w-4 h-4 sm:w-5 sm:h-5 ml-2 sm:ml-4 flex items-center justify-center flex-shrink-0">
                    <div className="w-3 sm:w-4 h-0.5 bg-blue-500 absolute transition-transform duration-300"></div>
                    <div
                      className={`w-0.5 h-3 sm:h-4 bg-blue-500 absolute transition-transform duration-300 ${activeSection === section.subtitle ? 'rotate-90' : ''
                        }`}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
            {activeSection === section.subtitle && (
              <>
                <p
                  style={{ fontFamily: "Inter, sans-serif" }}
                  className="text-xs sm:text-sm md:text-base lg:text-[22px] font-normal mt-2 sm:mt-3 text-[#767676] ml-6 sm:ml-8 lg:ml-11 leading-relaxed"
                >
                  {section.text}
                </p>
                {/* Mobile Image - Shows below content on mobile */}
                <div className="block lg:hidden mt-4 sm:mt-6 ml-6 sm:ml-8">
                  <div className="w-full max-w-sm mx-auto">
                    <img
                      src={activeSectionData?.image}
                      alt={activeSectionData?.alt}
                      className="w-full h-auto object-contain rounded-lg shadow-sm"
                    />
                  </div>
                </div>
              </>
            )}
            <div className="border-b border-blue-500 mt-3 sm:mt-4 transition-all duration-300"></div>
          </div>
        ))}
      </div>

      {/* Right Column (Expanded Image) - Desktop only */}
      {activeSectionData && (
        <div className="hidden lg:block lg:min-w-[50%] -mt-16 xl:-mt-23 -ml-10 xl:-ml-15 flex-shrink-0">
          <div className="h-[600px] xl:h-[700px] flex items-center justify-center">
            <img
              src={activeSectionData.image}
              alt={activeSectionData.alt}
              className="w-[75%] xl:w-[80%] h-[75%] xl:h-[80%] object-contain transition-all duration-300"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default CombinedSections;