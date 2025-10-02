import React from 'react';

interface LinkItemProps {
  href: string;
  text: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const Footer = () => {
  const SvgIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className="text-blue-500 flex-shrink-0"
    >
      <path d="M15.0021 10.0605L8.54683 16.5157L7.48633 15.4553L13.9408 9H8.25208V7.5H16.5021V15.75H15.0021V10.0605Z" />
    </svg>
  );

  const LinkItem = ({ href, text, className, style }: LinkItemProps) => (
    <li className="flex items-center group py-0.5 gap-1">
      <a
        href={href}
        className={`${className || "text-[#4a5568]"} hover:text-blue-600 transition-colors duration-200 text-sm leading-tight`}
        style={style}
      >
        {text}
      </a>
      <div className="transform transition-transform duration-200 group-hover:-translate-y-1 opacity-0 group-hover:opacity-100">
        <SvgIcon />
      </div>
    </li>
  );

  return (
    <footer className="bg-[#f0f2f5] text-gray-700 pt-16 mt-20 pr-32 font-['Inter',sans-serif] relative min-h-[600px] flex flex-col items-center md:items-start md:block">
      {/* Container for main content */}
      <div className="flex flex-col md:flex-row items-center md:items-start justify-between h-full w-full max-w-7xl mx-auto px-4 md:px-0">

        {/* Mobile Layout: Logo at top center */}
        <div className="md:hidden w-full flex flex-col items-center mb-8">
          <div className="w-[420px] h-[350px] ml-35 mb-8">
            <img
              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3c7b0162e6313d4bdc706_Logo%20Icon.webp"
              alt="Moby Logo"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Desktop Layout: Logo and Loved & Trusted Section */}
        <div className="hidden md:flex mb-8 flex-col items-center md:items-start md:mr-25 flex-shrink-0 md:pl-0 md:ml-7 md:flex-col justify-between -mt-5 md:h-full">
          <div className="w-[150px] h-[150px] md:w-[350px] md:h-[300px] mb-8 md:mb-0">
            <img
              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3c7b0162e6313d4bdc706_Logo%20Icon.webp"
              alt="Moby Logo"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Loved & Trusted Section - Desktop Only */}
          <div className="space-y-4 mx-4 md:mt-170 text-center md:text-left">
            <h3
              className="text-[#232323] text-[1.125rem] font-semibold leading-[1.8rem]"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Loved & Trusted
            </h3>
            <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start">
              <img
                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3cdcce13e97c3b30a5a0a_Attribution_Leader_Leader.webp"
                alt="Attribution Leader Award"
                className="h-20 w-auto object-contain"
              />
              <img
                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3cdcc79ce3f2a47d555f2_E-CommerceDataIntegration_MostImplementable_Total.webp"
                alt="E-Commerce Data Integration Award"
                className="h-20 w-auto object-contain"
              />
              <img
                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3cdccc51f7de61fdac821_E-CommerceDataIntegration_MomentumLeader_Leader%20(1).webp"
                alt="Momentum Leader Award"
                className="h-20 w-auto object-contain"
              />
            </div>
            <p
              className="text-[#232323] text-[0.75rem] font-medium leading-4 mb-0"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              © Triple Whale Inc. 266 N 5th Street, Columbus OH 43215
            </p>
          </div>
        </div>

        {/* Mobile Links Layout */}
        <div className="md:hidden w-full space-y-6">
          {/* Row 1: Platform & Product+Features */}
          <div className="grid grid-cols-2 gap-x-4">
            {/* Platform */}
            <div className="space-y-4">
              <div
                className="text-[#232323] text-[0.875rem] font-semibold leading-[1.25rem]"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Platform
              </div>
              <ul className="space-y-1">
                <LinkItem href="#" text="Pixel" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Integrations" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Moby AI" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Data Platform" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
              </ul>
            </div>
            {/* Product+Features */}
            <div className="space-y-4">
              <div
                className="text-[#232323] text-[0.875rem] font-semibold leading-[1.25rem]"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Product+features
              </div>
              <ul className="space-y-1">
                <LinkItem href="#" text="Free" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text={<>Moby Agents for<br />brands</>} className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text={<>Moby Agents for<br />Agencies</>} className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Moby Chat" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Attribution" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Sonar" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Sonar Send" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Sonar Optimize" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text={<>Marketing Mix<br />Modeling (MMM)</>} className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Self-Serve Analytics" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Custom BI" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
              </ul>
            </div>
          </div>

          {/* Row 2: Roles (Mobile Only) */}
          <div className="w-full">
            <div className="space-y-4">
              <div
                className="text-[#232323] text-[0.875rem] font-semibold leading-[1.25rem]"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Roles
              </div>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
                <LinkItem href="#" text="Founder" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Marketing Leader" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Performance Marketer" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Ops Marketer" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Data Analyst" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Agency" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Tech Partner" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
              </ul>
            </div>
          </div>

          {/* Row 3: Company & Use Cases */}
          <div className="grid grid-cols-2 gap-x-4">
            {/* Company */}
            <div className="space-y-4">
              <div
                className="text-[#232323] text-[0.875rem] font-semibold leading-[1.25rem]"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Company
              </div>
              <ul className="space-y-1">
                <LinkItem href="#" text="About us" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Careers" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Trust Center" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
              </ul>
            </div>
            {/* Use Cases */}
            <div className="space-y-4">
              <h3 className="text-[#2d3748] font-semibold tracking-wide text-base">
                Use Cases
              </h3>
              <ul className="space-y-2">
                <LinkItem href="#" text="Acquire Shoppers" className="text-[#232323] text-[0.875rem] leading-[1.4rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Retain Customers" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Convert Visitors" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Scale Operations" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text={<>Moby Agents for<br />Creative Analysis</>} className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text={<>Moby Agents for<br />Customer Retention</>} className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text={<>Moby Agents for<br />Customer Acquisition</>} className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text={<>Moby Agents for<br />Website Conversion</>} className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
              </ul>
            </div>
          </div>

          {/* Row 4: Learn & Support+Social */}
          <div className="grid grid-cols-2 gap-x-4">
            {/* Learn */}
            <div className="space-y-4">
              <h3 className="text-[#2d3748] font-semibold tracking-wide text-base">
                Learn
              </h3>
              <ul className="space-y-1">
                <LinkItem href="#" text="Product Updates" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Case Studies" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Blog" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="TW vs Competition" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Guides + Reports" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Industry Newsletter" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
              </ul>
            </div>
            {/* Support & Social */}
            <div className="space-y-6">
              {/* Support */}
              <div className="space-y-4">
                <div
                  className="text-[#232323] text-[0.875rem] font-semibold leading-[1.25rem]"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  Support
                </div>
                <ul className="space-y-1">
                  <LinkItem href="#" text="Help Center" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                  <LinkItem href="#" text="Developer docs" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                  <LinkItem href="#" text="Find an agency" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                  <LinkItem href="#" text="Find a tech partner" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                </ul>
              </div>
              {/* Social */}
              <div className="space-y-4">
                <div
                  className="text-[#232323] text-[0.875rem] font-semibold leading-[1.25rem]"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  Social
                </div>
                <ul className="space-y-1">
                  <LinkItem href="#" text="LinkedIn" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                  <LinkItem href="#" text="Twitter" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                </ul>
              </div>
            </div>
          </div>

          {/* Mobile: Loved & Trusted Section */}
          <div className="space-y-4 text-center mr-20">
            <h3
              className="text-[#232323] text-[1.125rem] mr-6 font-semibold leading-[1.8rem]"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Loved & Trusted
            </h3>
            <div className="flex flex-wrap gap-4 items-center justify-center">
              <img
                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3cdcce13e97c3b30a5a0a_Attribution_Leader_Leader.webp"
                alt="Attribution Leader Award"
                className="h-16 w-auto object-contain"
              />
              <img
                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3cdcc79ce3f2a47d555f2_E-CommerceDataIntegration_MostImplementable_Total.webp"
                alt="E-Commerce Data Integration Award"
                className="h-16 w-auto object-contain"
              />
              <img
                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3cdccc51f7de61fdac821_E-CommerceDataIntegration_MomentumLeader_Leader%20(1).webp"
                alt="Momentum Leader Award"
                className="h-16 w-auto object-contain"
              />
            </div>
          </div>

          {/* Mobile: App Store Images */}
          <div className="flex ml-15 flex-nowrap gap-2 items-center justify-center">
            <img src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3ced8bab134b9844ff95f_image%2053.webp" alt="Google Play Store" className="h-8 w-auto object-contain" />
            <img src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3ceb56e314a12dcb9cbb3_image%2052%20(1).webp" alt="App Store" className="h-8 w-auto object-contain" />
            <img src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3ceed8d9f87bdbb30062a_Frame%201321322893.webp" alt="Shopify App Store" className="h-8 w-auto object-contain" />
          </div>

          {/* Mobile: Legal Links */}
          <div className="flex flex-col gap-4 mr-40 items-center justify-center text-center overflow-x-auto">
            <a href="#" className="flex items-center gap-1 text-[#232323] text-sm font-medium hover:text-blue-600 transition-colors duration-200 flex-shrink-0" style={{ fontFamily: "Inter, sans-serif" }} >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="text-blue-500 flex-shrink-0">
                <path d="M15.0021 10.0605L8.54683 16.5157L7.48633 15.4553L13.9408 9H8.25208V7.5H16.5021V15.75H15.0021V10.0605Z" />
              </svg>
              <div
                className="text-[#232323] text-[1.1rem] font-semibold leading-[1]"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Terms
              </div>
            </a>
            <a href="#" className="flex items-center gap-1 text-[#232323] text-sm font-medium hover:text-blue-600 transition-colors duration-200 flex-shrink-0" style={{ fontFamily: "Inter, sans-serif" }} >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="text-blue-500 flex-shrink-0">
                <path d="M15.0021 10.0605L8.54683 16.5157L7.48633 15.4553L13.9408 9H8.25208V7.5H16.5021V15.75H15.0021V10.0605Z" />
              </svg>
              <div
                className="text-[#232323] text-[1.1rem] font-medium leading-[1]"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Privacy
              </div>
            </a>
            <a href="#" className="flex items-center gap-1 text-[#232323] text-sm font-medium hover:text-blue-600 transition-colors duration-200 flex-shrink-0" style={{ fontFamily: "Inter, sans-serif" }} >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="text-blue-500 flex-shrink-0">
                <path d="M15.0021 10.0605L8.54683 16.5157L7.48633 15.4553L13.9408 9H8.25208V7.5H16.5021V15.75H15.0021V10.0605Z" />
              </svg>
              <div
                className="text-[#232323] text-[1.1rem] font-medium leading-[1]"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Support
              </div>
            </a>
          </div>

          {/* Mobile: Copyright - At the very end */}
          <div className="text-center">
            <p
              className="text-[#232323] text-[0.75rem] font-medium leading-4 mb-0"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              © Triple Whale Inc. 266 N 5th Street, Columbus OH 43215
            </p>
          </div>
        </div>

        {/* Desktop Links Section - Responsive grid */}
        <div className="hidden md:grid flex-grow grid-cols-1 md:grid-cols-4 gap-y-12 gap-x-20 text-sm justify-start w-full mt-8 md:mt-0">
          {/* Platform & Roles Columns */}
          <div className="flex flex-col gap-y-12 min-w-[220px]">
            <div className="space-y-4">
              <div
                className="text-[#232323] text-[0.875rem] font-semibold leading-[1.25rem]"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Platform
              </div>
              <ul className="space-y-1">
                <LinkItem href="#" text="Pixel" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Integrations" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Moby AI" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Data Platform" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
              </ul>
            </div>
            <div className="space-y-4">
              <div
                className="text-[#232323] text-[0.875rem] font-semibold leading-[1.25rem]"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Roles
              </div>
              <ul className="space-y-1">
                <LinkItem href="#" text="Founder" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Marketing Leader" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Performance Marketer" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Ops Marketer" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Data Analyst" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Agency" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Tech Partner" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
              </ul>
            </div>
          </div>

          {/* Products + Features & Use Cases Columns */}
          <div className="flex flex-col gap-y-12 min-w-[280px]">
            <div className="space-y-4">
              <div
                className="text-[#232323] text-[0.875rem] font-semibold leading-[1.25rem]"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Product+features
              </div>
              <ul className="space-y-1">
                <LinkItem href="#" text="Free" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text={<>Moby Agents for<br />brands</>} className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text={<>Moby Agents for<br />Agencies</>} className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Moby Chat" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Attribution" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Sonar" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Sonar Send" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Sonar Optimize" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text={<>Marketing Mix<br />Modeling (MMM)</>} className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Self-Serve Analytics" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Custom BI" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
              </ul>
            </div>
            <div className="space-y-5">
              <h3 className="text-[#2d3748] font-semibold tracking-wide text-base">
                Use Cases
              </h3>
              <ul className="space-y-2">
                <LinkItem href="#" text="Acquire Shoppers" className="text-[#232323] text-[0.875rem] leading-[1.4rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Retain Customers" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Convert Visitors" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Scale Operations" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text={<>Moby Agents for<br />Creative Analysis</>} className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text={<>Moby Agents for<br />Customer Retention</>} className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text={<>Moby Agents for<br />Customer Acquisition</>} className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text={<>Moby Agents for<br />Website Conversion</>} className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
              </ul>
            </div>
          </div>

          {/* Company & Learn Columns */}
          <div className="space-y-12 min-w-[220px]">
            <div className="space-y-4">
              <div
                className="text-[#232323] text-[0.875rem] font-semibold leading-[1.25rem]"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Company
              </div>
              <ul className="space-y-1">
                <LinkItem href="#" text="About us" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Careers" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Trust Center" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-[#2d3748] font-semibold tracking-wide text-base">
                Learn
              </h3>
              <ul className="space-y-1">
                <LinkItem href="#" text="Product Updates" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Case Studies" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Blog" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="TW vs Competition" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Guides + Reports" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Industry Newsletter" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
              </ul>
            </div>
          </div>

          {/* Support & Social Columns */}
          <div className="flex flex-col gap-y-12 min-w-0">
            <div className="space-y-4">
              <div
                className="text-[#232323] text-[0.875rem] font-semibold leading-[1.25rem]"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Support
              </div>
              <ul className="space-y-1">
                <LinkItem href="#" text="Help Center" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Developer docs" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Find an agency" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Find a tech partner" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
              </ul>
            </div>
            <div className="space-y-4">
              <div
                className="text-[#232323] text-[0.875rem] font-semibold leading-[1.25rem]"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Social
              </div>
              <ul className="space-y-1">
                <LinkItem href="#" text="LinkedIn" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
                <LinkItem href="#" text="Twitter" className="text-[#232323] text-[0.875rem] leading-[1.25rem]" style={{ fontFamily: "Inter, sans-serif" }} />
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* App Store & Legal Links Section - Desktop Only */}
      <div className="hidden md:flex mt-8 md:mt-0 w-full flex-col md:absolute md:bottom-8 md:right-8 items-center md:items-end space-y-4 px-4 md:px-0">
        {/* App Store Images */}
        <div className="flex flex-wrap gap-2 items-center justify-center md:justify-end">
          <img src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3ced8bab134b9844ff95f_image%2053.webp" alt="Google Play Store" className="h-8 w-auto object-contain" />
          <img src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3ceb56e314a12dcb9cbb3_image%2052%20(1).webp" alt="App Store" className="h-8 w-auto object-contain" />
          <img src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3ceed8d9f87bdbb30062a_Frame%201321322893.webp" alt="Shopify App Store" className="h-8 w-auto object-contain" />
        </div>

        {/* Legal Links */}
        <div className="flex flex-nowrap gap-4 md:gap-8 items-center text-center md:text-right overflow-x-auto">
          <a
            href="#"
            className="flex items-center gap-1 text-[#232323] text-sm font-medium hover:text-blue-600 transition-colors duration-200 font-[Inter]"
          >
            <svg
              width="30"
              height="28"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
              className="text-blue-500 flex-shrink-0"
            >
              <path d="M15.0021 10.0605L8.54683 16.5157L7.48633 15.4553L13.9408 9H8.25208V7.5H16.5021V15.75H15.0021V10.0605Z" />
            </svg>
            <span className="text-[#232323] text-[0.75rem] font-medium leading-[1] font-[Inter]">
              Terms and Conditions
            </span>
          </a>

          <a
            href="#"
            className="flex items-center gap-1 text-[#232323] text-sm font-medium hover:text-blue-600 transition-colors duration-200 font-[Inter]"
          >
            <svg
              width="30"
              height="28"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
              className="text-blue-500 flex-shrink-0"
            >
              <path d="M15.0021 10.0605L8.54683 16.5157L7.48633 15.4553L13.9408 9H8.25208V7.5H16.5021V15.75H15.0021V10.0605Z" />
            </svg>
            <span className="text-[#232323] text-[0.75rem] font-medium leading-[1] font-[Inter]">
              Privacy
            </span>
          </a>

          <a
            href="#"
            className="flex items-center gap-1 text-[#232323] text-sm font-medium hover:text-blue-600 transition-colors duration-200 font-[Inter]"
          >
            <svg
              width="30"
              height="28"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
              className="text-blue-500 flex-shrink-0"
            >
              <path d="M15.0021 10.0605L8.54683 16.5157L7.48633 15.4553L13.9408 9H8.25208V7.5H16.5021V15.75H15.0021V10.0605Z" />
            </svg>
            <span className="text-[#232323] text-[0.75rem] font-medium leading-[1] font-[Inter]">
              Help and Support
            </span>
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;