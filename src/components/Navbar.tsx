import type React from "react"
import { Link, useLocation } from "react-router-dom"
import { useState } from "react"
import ChevronDownIcon from "./ChevronDown"



const Navbar = () => {
  const location = useLocation()
  const [platformOpen, setPlatformOpen] = useState(false)
  const [solutionsOpen, setSolutionsOpen] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobilePlatformOpen, setMobilePlatformOpen] = useState(false)
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false)
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false)

  const handleMouseEnter = (setter: React.Dispatch<React.SetStateAction<boolean>>) => {
    setter(true)
  }

  const handleMouseLeave = (setter: React.Dispatch<React.SetStateAction<boolean>>) => {
    setter(false)
  }

  const toggleDropdown = (setter: React.Dispatch<React.SetStateAction<boolean>>) => {
    setter((prevState) => !prevState)
  }

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const toggleMobileDropdown = (setter: React.Dispatch<React.SetStateAction<boolean>>) => (event: React.MouseEvent) => {
    event.preventDefault();
    setter((prevState) => !prevState);
  };

  const dropdownButtonClasses =
    "flex items-center text-[#232323] text-xs font-medium uppercase tracking-[.1em] no-underline"
  const desktopNavLinkClasses =
    "flex items-center h-10 px-3 text-[12px] font-medium tracking-[.1em] uppercase rounded-[10px]"
  const desktopButtonClasses = "text-xs font-medium uppercase tracking-[0.12em] transition-colors duration-200"

  // New classes for mobile mega menu

  // Removed unused constant mobileMegaMenuContainer

  const SvgIcon = ({ className = "" }: { className?: string }) => (
    <svg
      width="23"
      height="23"
      viewBox="0 0 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-gray-600 group-hover:text-blue-500 group-hover:-translate-y-1 transition-all duration-300 opacity-0 group-hover:opacity-100 ${className}`}
    >
      <path d="M15.0021 10.0605L8.54683 16.5157L7.48633 15.4553L13.9408 9H8.25208V7.5H16.5021V15.75H15.0021V10.0605Z" />
    </svg>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md h-[70px]">
      <nav className="max-w-[1700px] mx-auto flex justify-between items-center py-3 px-8 h-[70px]">
        {/* First div: Logo only */}
        <div className="flex-shrink-0 pl-0 mt-0">
          <Link to="/" className="flex items-center">
            <img
              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/669f2fb6427a6e98c9b68ecd_32Logo.svg"
              alt="Triple Whale Logo"
              loading="lazy"
              className="h-[20px] w-[150px]"
            />
          </Link>
        </div>

        {/* Second div: Menus + BFCM + Whats New */}
        <div className="hidden md:flex flex-grow justify-center items-center h-[70px] flex-nowrap" style={{ minWidth: 'fit-content' }}>
          {/* Platform Dropdown - Updated to Mega Menu */}
          <div
            className="relative mr-12"
            onMouseEnter={() => handleMouseEnter(setPlatformOpen)}
            onMouseLeave={() => handleMouseLeave(setPlatformOpen)}
          >
            <button
              className={`${dropdownButtonClasses} cursor-pointer h-[70.4px] w-auto`}
              style={{ fontFamily: "Inter, sans-serif" }}
              onClick={() => toggleDropdown(setPlatformOpen)}
            >
              <span className="inline-block h-[24px] w-auto mt-1">Platform</span>
              <ChevronDownIcon
                className={`ml-1 h-3 w-3 -mt-2 transform transition-transform cursor-pointer duration-200 ${platformOpen ? "rotate-180" : ""
                  }`}
              />
            </button>
            {platformOpen && (
              <div className="absolute left-66 -translate-x-1/2 top-full -mt-4 z-50" style={{ minWidth: 'fit-content' }}>
                {/* Platform Mega Menu Content */}
                <div className="flex flex-row p-4 rounded-lg w-[1000px] h-[500px] box-border max-w-[90vw]">
                  {/* Left Column: Platform Section */}
                  <div className="bg-[#fcf7ff] p-6 rounded-2xl flex-1 min-h-[100px] min-w-[300px] z-10">
                    <div className="flex items-center gap-2 mb-8">
                      <img
                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3d30cc6c4514057097d9f_Frame%201321322837.svg"
                        alt="Platform"
                        loading="lazy"
                        className="h-10 w-auto -mx-3 -mb-6"
                      />
                    </div>
                    <div className="space-y-6">

                      <a href="#" className="block p-2 rounded-lg transition-colors group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Moby Ai
                            </h3>
                            <SvgIcon />
                          </div>
                          <p className="text-gray-600 text-[.625rem]">
                            The smarter Ai for ecommerce
                          </p>
                        </div>
                      </a>


                      <a href="#" className="block p-2 rounded-lg transition-colors group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Pixel
                            </h3>
                            <SvgIcon />
                          </div>
                          <p className="text-gray-600 text-[.625rem]">

                            Advanced identity resolution that <br /> captures data others miss
                          </p>
                        </div>
                      </a>


                      <a href="#" className="block p-2 rounded-lg transition-colors group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Data Platform
                            </h3>
                            <SvgIcon />
                          </div>
                          <p className="text-gray-600 text-[.625rem]">
                            A fully-managed, AI-optimized data <br /> warehouse at your fingertips
                          </p>
                        </div>
                      </a>
                      <a href="#" className="block p-2 rounded-lg transition-colors group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Integrations
                            </h3>
                            <SvgIcon />
                          </div>
                          <p className="text-gray-600 text-[.625rem]">
                            50+ one-click connections to your <br /> tech stack
                          </p>
                        </div>
                      </a>
                    </div>
                  </div>
                  {/* Middle Column: Products & Features Section */}
                  <div className="bg-[#ecfeff] p-6 rounded-2xl min-w-[600px] flex-1 min-h-[480px] -ml-4 z-20">
                    <div className="flex items-center gap-2 mb-8">
                      <img
                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3d5b4d31a5757352cd595_Frame%201321322838.svg"
                        alt="Products & Features"
                        loading="lazy"
                        className="h-10 w-auto -mb-6"
                      />
                    </div>
                    {/* Two-column grid layout */}
                    <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                      <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h3 className="text-gray-900 font-semibold text-[0.875rem]">
                              Moby Agents for brands
                            </h3>
                            <SvgIcon /> {/* yaha icon chipak ke h3 ke sath right par hoga */}
                          </div>
                          <p className="text-gray-600 text-[0.75rem] mt-1">
                            The first AI agents for ecommerce intelligence
                          </p>

                        </div>

                      </a>
                      <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h3 className="text-gray-900 font-semibold text-[.875rem]">Sonar</h3>
                            <SvgIcon />
                          </div>
                          <p className="text-gray-600 text-[.625rem]">Enrich your data for higher ROI</p>
                        </div>
                      </a>

                      <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h3 className="text-gray-900 font-semibold text-[.875rem]">Marketing Mix Modeling (MMM)</h3>
                            <SvgIcon />
                          </div>
                          <p className="text-gray-600 text-[.625rem]">Optimize budgets across every channel</p>
                        </div>
                      </a>

                      <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h3 className="text-gray-900 font-semibold text-[.875rem]">Moby Agents for agencies</h3>
                            <SvgIcon />
                          </div>
                          <p className="text-gray-600 text-[.625rem]">
                            24/7 AI agents to transform how your agency delivers results
                          </p>
                        </div>

                      </a>
                      <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h3 className="text-gray-900 font-semibold text-[.875rem]">Self-Serve Analytics</h3>
                            <SvgIcon />
                          </div>
                          <p className="text-gray-600 text-[.625rem]">
                            Ready-to-use dashboards for rapid insights across your business
                          </p>
                        </div>

                      </a>
                      <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h3 className="text-gray-900 font-semibold text-[.875rem]">Moby Chat</h3>
                            <SvgIcon />
                          </div>


                          <p className="text-gray-600 text-[.625rem]">
                            Your AI data analyst for real-time insights, forecasting, and visualization
                          </p>
                        </div>

                      </a>
                      <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h3 className="text-gray-900 font-semibold text-[.875rem]">Custom Business Intelligence</h3>
                            <SvgIcon />
                          </div>
                          <p className="text-gray-600 text-[.625rem]">Build analytics exactly how you need them</p>
                        </div>

                      </a>
                      <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h3 className="text-gray-900 font-semibold text-[.875rem]">Attribution</h3>
                            <SvgIcon />
                          </div>
                          <p className="text-gray-600 text-[.625rem]">
                            Best-in-class multi-touch models you can trust
                          </p>
                        </div>

                      </a>
                    </div>
                  </div>
                  {/* Right Column: Get Started Section */}
                  <div className="bg-[#b9e6f1] p-8 min-w-[700px] rounded-2xl flex-1 min-h-[480px] flex flex-row items-center justify-between -ml-4 z-30">
                    {/* Left Content */}
                    <div className="flex flex-col items-start space-y-3 max-w-md">
                      <h2 className="text-black uppercase font-bold text-2xl leading-tight">
                        GET STARTED FOR <br /> FREE
                      </h2>
                      <p className="text-gray-800 text-[.875rem] ">
                        Learn more about the real-time <br /> command center for ecommerce brands
                      </p>
                      <button className="flex items-center justify-center gap-2 border border-[#111314] cursor-pointer rounded-lg font-inter text-sm font-bold px-4 py-2 text-[#111314]">
                        Learn more
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                    {/* Right Image */}
                    <img
                      src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67f045e914cd9f0d6d7413ac_5db6f838b80b0190ede7974f216e0a70_Summary%20Dashboard%20Blended%20Metrics.webp"
                      alt="Dashboard Preview"
                      className="w-[400px] h-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
          {/* Solutions Dropdown */}
          <div
            className="relative mr-12"
            onMouseEnter={() => handleMouseEnter(setSolutionsOpen)}
            onMouseLeave={() => handleMouseLeave(setSolutionsOpen)}
          >
            <button
              className={`${dropdownButtonClasses} cursor-pointer h-[70.4px] w-auto`}
              style={{ fontFamily: "Inter, sans-serif" }}
              onClick={() => toggleDropdown(setSolutionsOpen)}
            >
              <span className="inline-block h-[24px] w-auto mt-1">Solutions</span>
              <ChevronDownIcon
                className={`ml-2 h-3 w-3 -mt-2 transform transition-transform duration-200 ${solutionsOpen ? "rotate-180" : ""
                  } cursor-pointer`}
              />
            </button>
            {solutionsOpen && (
              <div className="absolute left-6/6 -translate-x-1/2 top-full -mt-5" style={{ minWidth: 'fit-content' }}>
                <div className="flex flex-row p-4 rounded-lg w-[1000px] h-[500px] box-border max-w-[90vw]">
                  {/* Left Column: Solutions Section */}
                  <div className="bg-white p-6 rounded-2xl flex-1 min-h-[100px] min-w-[300px] z-10">
                    <div className="flex items-center -gap-5 mb-8">
                      <img
                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3def2755be91a78dce1ce_Frame%201321322839.svg"
                        alt="Solutions"
                        loading="lazy"
                        className="h-10 w-auto -mx-1 -mb-6"
                      />
                    </div>
                    <div className="space-y-6">
                      <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">

                            <h3 className="text-gray-900 font-semibold text-[.875rem]">Acquire shoppers</h3>
                            <SvgIcon />
                          </div>

                          <p className="text-gray-600 text-[.625rem]">
                            Turn ad spend into profitable customer growth
                          </p>

                        </div>



                      </a>

                      <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">

                            <h3 className="text-gray-900 font-semibold text-[.875rem]">Retain customers</h3>
                            <SvgIcon />
                          </div>

                          <p className="text-gray-600 text-[.625rem]">
                            Grow lifetime value through smarter segmentation
                          </p>

                        </div>



                      </a>


                      <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">

                            <h3 className="text-gray-900 font-semibold text-[.875rem]">Convert visitors</h3>
                            <SvgIcon />
                          </div>

                          <p className="text-gray-600 text-[.625rem]">
                            Optimize site experience to boost conversions
                          </p>

                        </div>



                      </a>


                      <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">

                            <h3 className="text-gray-900 font-semibold text-[.875rem]">Scale operations</h3>
                            <SvgIcon />
                          </div>

                          <p className="text-gray-600 text-[.625rem]">
                            Automate operation decisions for better cash flow                          </p>

                        </div>



                      </a>


                    </div>
                  </div>
                  {/* Middle Column: Products & Features Section */}
                  <div className="bg-[#ecfeff] p-6 rounded-2xl min-w-[520px] flex-1 min-h-[480px] -ml-4 z-20">
                    <div className="flex items-center gap-2 mb-8">
                      <img
                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3dfc8ff25e402f7ae4732_Frame%201321322840.svg"
                        alt="Products & Features"
                        loading="lazy"
                        className="h-10 w-auto -mb-6"
                      />
                    </div>
                    {/* Two-column grid layout */}
                    <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                      <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">

                            <h3 className="text-gray-900 font-semibold text-[.875rem]">Founder</h3>
                            <SvgIcon />
                          </div>

                          <p className="text-gray-600 text-[.625rem]">
                            Drive sustainable growth with real-time insights
                          </p>

                        </div>



                      </a>
                      <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h3 className="text-gray-900 font-semibold text-[.875rem]">Data Analyst</h3>
                            <SvgIcon />
                          </div>

                          <p className="text-gray-600 text-[.625rem]">Access all your data without complex queries</p>
                        </div>

                      </a>
                      <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h3 className="text-gray-900 font-semibold text-[.875rem]">Marketing Leader</h3>
                            <SvgIcon />
                          </div>

                          <p className="text-gray-600 text-[.625rem]">Unify teams with trusted, actionable data</p>
                        </div>

                      </a>


                      <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h3 className="text-gray-900 font-semibold text-[.875rem]">Agency</h3>
                            <SvgIcon />
                          </div>

                          <p className="text-gray-600 text-[.625rem]">
                            Deliver better results to more clients
                          </p>

                        </div>

                      </a>
                      <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h3 className="text-gray-900 font-semibold text-[.875rem]">Tech Partner</h3>
                            <SvgIcon />
                          </div>

                          <p className="text-gray-600 text-[.625rem]">
                            Integrate your solutions with world-class ecommerce intelligence
                          </p>
                        </div>

                      </a>
                      <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h3 className="text-gray-900 font-semibold text-[.875rem]">Performance Marketer</h3>
                            <SvgIcon />
                          </div>

                          <p className="text-gray-600 text-[.625rem]">
                            Maximize ad ROI with precise targeting and attribution
                          </p>
                        </div>

                      </a>
                      <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <h3 className="text-gray-900 font-semibold text-[.875rem]">Ops Manager</h3>
                            <SvgIcon />
                          </div>

                          <p className="text-gray-600 text-[.625rem]">
                            Streamline workflows with automated reporting
                          </p>
                        </div>

                      </a>
                    </div>
                  </div>
                  {/* Right Column: Get Started Section */}
                  <div className="bg-[#b9e6f1] p-8 min-w-[700px] rounded-2xl flex-1 min-h-[480px] flex flex-row items-center justify-between -ml-4 z-30">
                    {/* Left Content */}
                    <div className="flex flex-col items-start space-y-3 max-w-md">
                      <h2 className="text-black uppercase font-bold text-2xl leading-tight">
                        CHECK OUT <br /> WHAT'S NEW IN <br /> TRIPLE WHALE
                      </h2>
                      <p className="text-gray-800 text-[.875rem] ">
                        Explore how our platform can help you achieve your goals.
                      </p>
                      <button className="flex items-center justify-center gap-2 border border-[#111314] cursor-pointer rounded-lg font-inter text-sm font-bold px-4 py-2 text-[#111314]">
                        See recent update
                      </button>
                    </div>
                    {/* Right Image */}
                    <img
                      src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67eedc96f1614fcd37fb4961_Product%20Updates.svg"
                      alt="Dashboard Preview"
                      className="w-[400px] h-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
          {/* Resources Dropdown */}
          <div
            className="relative mr-12"
            onMouseEnter={() => handleMouseEnter(setResourcesOpen)}
            onMouseLeave={() => handleMouseLeave(setResourcesOpen)}
          >
            {" "}
            <button
              className={`${dropdownButtonClasses} cursor-pointer h-[70.4px] w-auto`}
              style={{ fontFamily: "Inter, sans-serif" }}
              onClick={() => toggleDropdown(setResourcesOpen)}
            >
              <span className="inline-block h-[24px] w-auto mt-1">Resources</span>{" "}
              <ChevronDownIcon
                className={`ml-2 h-3 w-3 -mt-2 transform transition-transform duration-200 ${resourcesOpen ? "rotate-180" : ""
                  }`}
              />{" "}
            </button>
            {resourcesOpen && (
              <div className="absolute left-54 -translate-x-1/2 top-full -mt-5" style={{ minWidth: 'fit-content' }}>
                <div className="flex flex-row p-4 rounded-lg box-border max-w-[90vw]">
                  {/* Left Column: Resources Section */}
                  <div className="bg-white p-8 rounded-2xl w-[400px] h-[450px] z-10">
                    <div className="flex items-center gap-2 mb-8">
                      <img
                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3e769ffe10a9a62bfd91a_Frame%201321322835.svg"
                        alt="Resources"
                        loading="lazy"
                        className="h-10 w-auto -mx-3 -mb-6"
                      />
                    </div>
                    <div className="space-y-2">
                      <a
                        href="#"
                        className="flex items-center justify-between p-2 rounded-lg transition-colors group z-20"
                      >
                        <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold line-height-[1.25rem]">
                          Product updates
                        </h3>
                        <img
                          src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                          alt="Resources"
                          loading="lazy"
                          className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                        />
                      </a>
                      <a
                        href="#"
                        className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                      >
                        <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                          Case Studies
                        </h3>
                        <img
                          src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                          alt="Resources"
                          loading="lazy"
                          className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                        />
                      </a>
                      <a
                        href="#"
                        className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                      >
                        <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                          Blogs
                        </h3>
                        <img
                          src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                          alt="Resources"
                          loading="lazy"
                          className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                        />
                      </a>
                      <a
                        href="#"
                        className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                      >
                        <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                          TW vs Competitors
                        </h3>
                        <img
                          src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                          alt="Resources"
                          loading="lazy"
                          className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                        />
                      </a>
                      <a
                        href="#"
                        className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                      >
                        <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                          Guides + reports
                        </h3>
                        <img
                          src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                          alt="Resources"
                          loading="lazy"
                          className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                        />
                      </a>
                      <a
                        href="#"
                        className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                      >
                        <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                          Industry newsletter
                        </h3>
                        <img
                          src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                          alt="Resources"
                          loading="lazy"
                          className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                        />
                      </a>
                      <a
                        href="#"
                        className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                      >
                        <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                          Events
                        </h3>
                        <img
                          src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                          alt="Resources"
                          loading="lazy"
                          className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                        />
                      </a>
                    </div>
                  </div>

                  {/* Middle Column: Support & Community Section */}
                  <div className="bg-[#eff6ff] p-6 rounded-2xl w-[520px] h-[450px]  z-20">
                    <div className="flex items-center gap-1 mb-8">
                      <img
                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3e767b72d50b38aaf2cc6_Frame%201321322841.svg"
                        alt="Support"
                        loading="lazy"
                        className="h-10 w-auto -mx-3 -mb-6"
                      />
                    </div>
                    <div className="space-y-2">
                      <a
                        href="#"
                        className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                      >
                        <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                          Help Center
                        </h3>
                        <img
                          src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                          alt="Resources"
                          loading="lazy"
                          className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                        />
                      </a>
                      <a
                        href="#"
                        className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                      >
                        <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                          Developer docs
                        </h3>
                        <img
                          src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                          alt="Resources"
                          loading="lazy"
                          className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                        />
                      </a>
                      <a
                        href="#"
                        className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                      >
                        <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                          Find an agency
                        </h3>
                        <img
                          src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                          alt="Resources"
                          loading="lazy"
                          className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                        />
                      </a>
                      <a
                        href="#"
                        className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                      >
                        <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                          Find a tech partner
                        </h3>
                        <img
                          src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                          alt="Resources"
                          loading="lazy"
                          className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                        />
                      </a>
                    </div>
                  </div>
                  {/* Right Column: Featured Resource Section */}
                  <div className="bg-[#c0d5f1] p-6 rounded-2xl w-[450px] h-[450px] -ml-4 z-30">
                    <div className="flex items-center gap-1 mb-8">
                      <img
                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3e767b4be1cbd0eb981fd_Frame%201321322836.svg"
                        alt="Support"
                        loading="lazy"
                        className="h-10 w-auto -mx-3 -mb-6"
                      />
                    </div>
                    <div className="space-y-3">
                      <a
                        href="#"
                        className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                      >
                        <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                          About Us
                        </h3>
                        <img
                          src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                          alt="Resources"
                          loading="lazy"
                          className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                        />
                      </a>
                      <a
                        href="#"
                        className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                      >
                        <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                          Career
                        </h3>
                        <img
                          src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                          alt="Resources"
                          loading="lazy"
                          className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                        />
                      </a>
                      <a
                        href="#"
                        className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                      >
                        <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                          Trust Center
                        </h3>
                        <img
                          src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                          alt="Resources"
                          loading="lazy"
                          className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                        />
                      </a>
                      <a
                        href="#"
                        className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                      >
                        <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                          Video Tutorials
                        </h3>
                        <img
                          src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                          alt="Resources"
                          loading="lazy"
                          className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                        />
                      </a>
                    </div>
                  </div>
                  <div className="bg-[#66acee] rounded-2xl w-[590px] h-[450px] flex flex-col justify-start items-start p-5 pt-23 -ml-4 z-40">
                    <h2 className="text-black uppercase font-bold text-2xl leading-tight mb-2">
                      FEATURED RESOURCE
                    </h2>
                    <div className="bg-[#ffffffb3] rounded-sm shadow-md p-4 w-full max-w-sm">
                      <div className="mb-4">
                        <img
                          src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68a3999e8df6d582e7e57adf_bfcm-guide.png"
                          alt="The Ultimate BFCM 2025 Prep Guide for Ecommerce Brands cover"
                          className="w-full h-auto rounded-lg object-cover"
                        />
                      </div>
                      <div className="text-sm text-black font-semibold mb-1">REPORT</div>
                      <h3 className="text-sm font-[13px] text-black mb-2 line-height-0.5">
                        The Ultimate BFCM 2025 Prep Guide for Ecommerce Brands
                      </h3>
                      <a href="#" className="text-[#1877f2] font-light flex items-center">
                        Read More
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 ml-1"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Other Links */}
          

          <Link to="/pricing" className={`${desktopNavLinkClasses} ${location.pathname === '/pricing' ? 'text-[#0c70f2]' : 'text-[#232323]'} text-[12px] mr-4`} style={{ fontFamily: "Inter, sans-serif" }}>
            <span className="inline-block h-[24px] w-[92.2px] mt-1">Pricing</span>
          </Link>

          <Link to="/bfcm" className={`${desktopNavLinkClasses} ${location.pathname === '/bfcm' ? 'text-[#0c70f2]' : 'text-[#232323]'} text-[12px] mr-4`} style={{ fontFamily: "Inter, sans-serif" }}>
            <span className="inline-block h-[24px] w-[92.2px] mt-1">BFCM HUB</span>
          </Link>
          <Link to="/whatsnew" className={`${desktopNavLinkClasses} bg-[#d4ebff] ${location.pathname === '/whatsnew' ? 'text-[#0c70f2]' : 'text-[#232323]'} text-[12px] whitespace-nowrap`} style={{ fontFamily: "Inter, sans-serif", width: "121.317px", height: "40px" }}>
            <span className="inline-block h-[24px] w-[88.9167px] mt-1">what's news</span>
          </Link>
        </div>

        {/* Third div: Login + Book Now button */}
        <div className="hidden md:flex items-center pr-5 gap-4">
          <button
            className={`${desktopButtonClasses} text-[#232323]`}
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            LOG IN
          </button>

          <Link
            to="/bookdemo"
            className="py-[.56rem] px-[1.06rem] text-lg font-medium text-white bg-[#0e70f2] rounded-[8px] transition-colors duration-200"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "1.125rem",
              lineHeight: "1.5rem",
              fontWeight: "500",
            }}
          >
            Book Demo
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={toggleMobileMenu}
            className="p-2 text-gray-600 hover:text-gray-900 focus:outline-none"
          >
            <div
              className={`w-6 h-6 flex flex-col justify-around transition-all duration-300 ${mobileMenuOpen ? "rotate-90" : ""
                }`}
            >
              <div
                className="w-6 h-0.5 bg-gray-600 transition-all duration-300"
                style={{
                  transform: mobileMenuOpen ? "translateY(8px) rotate(45deg)" : "none",
                }}
              />
              <div
                className="w-6 h-0.5 bg-gray-600 transition-all duration-300"
                style={{ opacity: mobileMenuOpen ? 0 : 1 }}
              />
              <div
                className="w-6 h-0.5 bg-gray-600 transition-all duration-300"
                style={{
                  transform: mobileMenuOpen ? "translateY(-8px) rotate(-45deg)" : "none",
                }}
              />
            </div>
          </button>
        </div>
        {/* Mobile Menu Content */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg max-h-[80vh] overflow-y-auto">
            <div className="flex flex-col">
              {/* Platform Dropdown for Mobile */}
              <div className="border-b border-gray-200">
                <button
                  onClick={toggleMobileDropdown(setMobilePlatformOpen)}
                  className="flex items-center justify-between w-full py-4 px-6 text-base font-medium uppercase tracking-[.1em] text-[#232323] hover:bg-gray-50"
                >
                  Platform
                  <ChevronDownIcon
                    className={`h-4 w-4 transform transition-transform duration-200 ${mobilePlatformOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>
                {mobilePlatformOpen && (
                  <div className="flex flex-col pl-4 mt-2 space-y-2">
                    <div className="flex flex-col p-4 rounded-lg box-border">
                      {/* Left Column: Platform Section */}
                      <div className="bg-[#fcf7ff] p-6 rounded-2xl flex-1 mb-4">
                        <div className="flex items-center gap-2 mb-8">
                          <img
                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3d30cc6c4514057097d9f_Frame%201321322837.svg"
                            alt="Platform"
                            loading="lazy"
                            className="h-10 w-auto -mx-3 -mb-6"
                          />
                        </div>
                        <div className="space-y-6">
                          <a href="#" className="block p-2 rounded-lg transition-colors">
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Moby AI
                            </h3>
                            <p className="text-gray-600 text-[.625rem]">The smartest AI for ecommerce</p>
                          </a>
                          <a href="#" className="block p-2 rounded-lg transition-colors">
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Pixel
                            </h3>
                            <p className="text-gray-600 text-[.625rem]">
                              Advanced identity resolution that captures data others miss
                            </p>
                          </a>
                          <a href="#" className="block p-2 rounded-lg transition-colors">
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Data Platform
                            </h3>
                            <p className="text-gray-600 text-[.625rem]">
                              A fully-managed, AI-optimized data warehouse at your fingertips
                            </p>
                          </a>
                          <a href="#" className="block p-2 rounded-lg transition-colors">
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Integrations
                            </h3>
                            <p className="text-gray-600 text-[.625rem]">
                              50+ one-click connections to your tech stack
                            </p>
                          </a>
                        </div>
                      </div>
                      {/* Middle Column: Products & Features Section */}
                      <div className="bg-[#ecfeff] p-6 rounded-2xl mb-4">
                        <div className="flex items-center gap-2 mb-8">
                          <img
                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3d5b4d31a5757352cd595_Frame%201321322838.svg"
                            alt="Products & Features"
                            loading="lazy"
                            className="h-10 w-auto -mb-6"
                          />
                        </div>
                        <div className="grid grid-cols-1 gap-y-4">
                          <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                            <div>
                              <h3 className="text-gray-900 font-semibold text-[.875rem]">Moby Agents for brands</h3>
                              <p className="text-gray-600 text-[.625rem]">The first AI agents for ecommerce intelligence</p>
                            </div>
                            <SvgIcon />
                          </a>
                          <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                            <div>
                              <h3 className="text-gray-900 font-semibold text-[.875rem]">Sonar</h3>
                              <p className="text-gray-600 text-[.625rem]">Enrich your data for higher ROI</p>
                            </div>
                            <SvgIcon />
                          </a>
                          <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                            <div>
                              <h3 className="text-gray-900 font-semibold text-[.875rem]">Marketing Mix Modeling (MMM)</h3>
                              <p className="text-gray-600 text-[.625rem]">Optimize budgets across every channel</p>
                            </div>
                            <SvgIcon />
                          </a>
                          <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                            <div>
                              <h3 className="text-gray-900 font-semibold text-[.875rem]">Moby Agents for agencies</h3>
                              <p className="text-gray-600 text-[.625rem]">24/7 AI agents to transform how your agency delivers results</p>
                            </div>
                            <SvgIcon />
                          </a>
                          <a href="#" className="block p-2 rounded-lg transition-colors items-center justify-between">
                            <div>
                              <h3 className="text-gray-900 font-semibold text-[.875rem]">Self-Serve Analytics</h3>
                              <p className="text-gray-600 text-[.625rem]">Ready-to-use dashboards for rapid insights across your business</p>
                            </div>
                            <SvgIcon />
                          </a>
                          <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                            <div>
                              <h3 className="text-gray-900 font-semibold text-[.875rem]">Moby Chat</h3>
                              <p className="text-gray-600 text-[.625rem]">Your AI data analyst for real-time insights, forecasting, and visualization</p>
                            </div>
                            <SvgIcon />
                          </a>
                          <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                            <div>
                              <h3 className="text-gray-900 font-semibold text-[.875rem]">Custom Business Intelligence</h3>
                              <p className="text-gray-600 text-[.875rem]">Build analytics exactly how you need them</p>
                            </div>
                            <SvgIcon />
                          </a>
                          <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                            <div>
                              <h3 className="text-gray-900 font-semibold text-[.875rem]">Attribution</h3>
                              <p className="text-gray-600 text-[.625rem]">Best-in-class multi-touch models you can trust</p>
                            </div>
                            <SvgIcon />
                          </a>
                        </div>
                      </div>
                      {/* Right Column: Get Started Section */}
                      <div className="bg-[#b9e6f1] p-8 rounded-2xl flex flex-col items-start space-y-3">
                        <h2 className="text-black uppercase font-bold text-xl leading-tight">
                          GET STARTED FOR FREE
                        </h2>
                        <p className="text-gray-800 text-[.875rem] ">
                          Learn more about the real-time command center for ecommerce brands
                        </p>
                        <button className="flex items-center justify-center gap-2 border border-[#111314] cursor-pointer rounded-lg font-inter text-sm font-bold px-4 py-2 text-[#111314]">
                          Learn more
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                        <img
                          src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67f045e914cd9f0d6d7413ac_5db6f838b80b0190ede7974f216e0a70_Summary%20Dashboard%20Blended%20Metrics.webp"
                          alt="Dashboard Preview"
                          className="w-full h-auto object-contain mt-4"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Solutions Dropdown for Mobile */}
              <div className="border-b border-gray-200">
                <button
                  onClick={toggleMobileDropdown(setMobileSolutionsOpen)}
                  className="flex items-center justify-between w-full py-4 px-6 text-base font-medium uppercase tracking-[.1em] text-[#232323] hover:bg-gray-50"
                >
                  Solutions
                  <ChevronDownIcon
                    className={`h-4 w-4 transform transition-transform duration-200 ${mobileSolutionsOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>
                {mobileSolutionsOpen && (
                  <div className="flex flex-col pl-4 mt-2 space-y-2">
                    <div className="flex flex-col p-4 rounded-lg box-border">
                      {/* Left Column: Solutions Section */}
                      <div className="bg-white p-6 rounded-2xl flex-1 min-h-[100px] mb-4">
                        <div className="flex items-center -gap-5 mb-8">
                          <img
                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3def2755be91a78dce1ce_Frame%201321322839.svg"
                            alt="Solutions"
                            loading="lazy"
                            className="h-10 w-auto -mx-1 -mb-6"
                          />
                        </div>
                        <div className="space-y-6">
                          <a href="#" className="block p-2 rounded-lg transition-colors">
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Acquire shoppers
                            </h3>
                            <p className="text-gray-600 text-[.625rem]">
                              Turn ad spend into profitable customer growth
                            </p>
                          </a>
                          <a href="#" className="block p-2 rounded-lg transition-colors">
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Retain customers
                            </h3>
                            <p className="text-gray-600 text-[.625rem]">
                              Grow lifetime value through smarter segmentation
                            </p>
                          </a>
                          <a href="#" className="block p-2 rounded-lg transition-colors">
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Convert visitors
                            </h3>
                            <p className="text-gray-600 text-[.625rem]">
                              Gain a clear view of portfolio performance
                            </p>
                          </a>
                          <a href="#" className="block p-2 rounded-lg transition-colors">
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Scale operations
                            </h3>
                            <p className="text-gray-600 text-[.625rem]">
                              Automate operation decisions for better cash flow
                            </p>
                          </a>
                        </div>
                      </div>
                      {/* Middle Column: Products & Features Section */}
                      <div className="bg-[#ecfeff] p-6 rounded-2xl min-w-[520px] flex-1 min-h-[480px] mb-4">
                        <div className="flex items-center gap-2 mb-8">
                          <img
                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3dfc8ff25e402f7ae4732_Frame%201321322840.svg"
                            alt="Products & Features"
                            loading="lazy"
                            className="h-10 w-auto -mb-6"
                          />
                        </div>
                        {/* Two-column grid layout */}
                        <div className="grid grid-cols-1 gap-y-4">
                          <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                            <div>
                              <h3 className="text-gray-900 font-semibold text-[.875rem]">Founder</h3>
                              <p className="text-gray-600 text-[.625rem]">
                                Drive sustainable growth with real-time insights
                              </p>
                            </div>
                            <SvgIcon />
                          </a>
                          <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                            <div>
                              <h3 className="text-gray-900 font-semibold text-[.875rem]">Data Analyst</h3>
                              <p className="text-gray-600 text-[.625rem]">Access all your data without complex queries</p>
                            </div>
                            <SvgIcon />
                          </a>
                          <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                            <div>
                              <h3 className="text-gray-900 font-semibold text-[.875rem]">Marketing Leader</h3>
                              <p className="text-gray-600 text-[.625rem]">Unify teams with trusted, actionable data</p>
                            </div>
                            <SvgIcon />
                          </a>
                          <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                            <div>
                              <h3 className="text-gray-900 font-semibold text-[.875rem]">Agency</h3>
                              <p className="text-gray-600 text-[.625rem]">
                                Deliver better results to more clients
                              </p>
                            </div>
                            <SvgIcon />
                          </a>
                          <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                            <div>
                              <h3 className="text-gray-900 font-semibold text-[.875rem]">Tech Partner</h3>
                              <p className="text-gray-600 text-[.625rem]">
                                Integrate your solutions with world-class ecommerce intelligence
                              </p>
                            </div>
                            <SvgIcon />
                          </a>
                          <a href="#" className="block p-2 rounded-lg transition-colors items-center justify-between">
                            <div>
                              <h3 className="text-gray-900 font-semibold text-[.875rem]">Performance Marketer</h3>
                              <p className="text-gray-600 text-[.625rem]">
                                Maximize ad ROI with precise targeting and attribution
                              </p>
                            </div>
                            <SvgIcon />
                          </a>
                          <a href="#" className="flex p-2 rounded-lg transition-colors items-center justify-between group">
                            <div>
                              <h3 className="text-gray-900 font-semibold text-[.875rem]">Ops Manager</h3>
                              <p className="text-gray-600 text-[.625rem]">
                                Streamline workflows with automated reporting
                              </p>
                            </div>
                            <SvgIcon />
                          </a>
                        </div>
                      </div>
                      {/* Right Column: Get Started Section */}
                      <div className="bg-[#b9e6f1] p-8 rounded-2xl flex flex-col items-start space-y-3">
                        <h2 className="text-black uppercase font-bold text-xl leading-tight">
                          CHECK OUT WHAT'S NEW IN TRIPLE WHALE
                        </h2>
                        <p className="text-gray-800 text-[.875rem] ">
                          Explore how our platform can help you achieve your goals.
                        </p>
                        <button className="flex items-center justify-center gap-2 border border-[#111314] cursor-pointer rounded-lg font-inter text-sm font-bold px-4 py-2 text-[#111314]">
                          See recent update
                        </button>
                        <img
                          src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67eedc96f1614fcd37fb4961_Product%20Updates.svg"
                          alt="Dashboard Preview"
                          className="w-full h-auto object-contain mt-4"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Resources Dropdown for Mobile */}
              <div className="border-b border-gray-200">
                <button
                  onClick={toggleMobileDropdown(setMobileResourcesOpen)}
                  className="flex items-center justify-between w-full py-4 px-6 text-base font-medium uppercase tracking-[.1em] text-[#232323] hover:bg-gray-50"
                >
                  Resources
                  <ChevronDownIcon
                    className={`h-4 w-4 transform transition-transform duration-200 ${mobileResourcesOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>
                {mobileResourcesOpen && (
                  <div className="flex flex-col pl-4 mt-2 space-y-2">
                    <div className="flex flex-col p-4 rounded-lg box-border">
                      {/* Left Column: Resources Section */}
                      <div className="bg-white p-8 rounded-2xl mb-4">
                        <div className="flex items-center gap-2 mb-8">
                          <img
                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3e769ffe10a9a62bfd91a_Frame%201321322835.svg"
                            alt="Resources"
                            loading="lazy"
                            className="h-10 w-auto -mx-3 -mb-6"
                          />
                        </div>
                        <div className="space-y-2">
                          <a
                            href="#"
                            className="flex items-center justify-between p-2 rounded-lg transition-colors group z-20"
                          >
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold line-height-[1.25rem]">
                              Product updates
                            </h3>
                            <img
                              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                              alt="Resources"
                              loading="lazy"
                              className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                            />
                          </a>
                          <a
                            href="#"
                            className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                          >
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Case Studies
                            </h3>
                            <img
                              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                              alt="Resources"
                              loading="lazy"
                              className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                            />
                          </a>
                          <a
                            href="#"
                            className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                          >
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Blogs
                            </h3>
                            <img
                              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                              alt="Resources"
                              loading="lazy"
                              className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                            />
                          </a>
                          <a
                            href="#"
                            className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                          >
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              TW vs Competitors
                            </h3>
                            <img
                              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                              alt="Resources"
                              loading="lazy"
                              className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                            />
                          </a>
                          <a
                            href="#"
                            className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                          >
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Guides + reports
                            </h3>
                            <img
                              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                              alt="Resources"
                              loading="lazy"
                              className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                            />
                          </a>
                          <a
                            href="#"
                            className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                          >
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Industry newsletter
                            </h3>
                            <img
                              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                              alt="Resources"
                              loading="lazy"
                              className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                            />
                          </a>
                          <a
                            href="#"
                            className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                          >
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Events
                            </h3>
                            <img
                              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                              alt="Resources"
                              loading="lazy"
                              className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                            />
                          </a>
                        </div>
                      </div>
                      {/* Middle Column: Support & Community Section */}
                      <div className="bg-[#eff6ff] p-6 rounded-2xl mb-4">
                        <div className="flex items-center gap-1 mb-8">
                          <img
                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3e767b72d50b38aaf2cc6_Frame%201321322841.svg"
                            alt="Support"
                            loading="lazy"
                            className="h-10 w-auto -mx-3 -mb-6"
                          />
                        </div>
                        <div className="space-y-2">
                          <a
                            href="#"
                            className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                          >
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Help Center
                            </h3>
                            <img
                              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                              alt="Resources"
                              className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                            />
                          </a>
                          <a
                            href="#"
                            className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                          >
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Developer docs
                            </h3>
                            <img
                              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                              alt="Resources"
                              className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                            />
                          </a>
                          <a
                            href="#"
                            className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                          >
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Find an agency
                            </h3>
                            <img
                              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                              alt="Resources"
                              className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                            />
                          </a>
                          <a
                            href="#"
                            className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                          >
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Find a tech partner
                            </h3>
                            <img
                              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                              alt="Resources"
                              className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                            />
                          </a>
                        </div>
                      </div>
                      {/* Right Column: Featured Resource Section */}
                      <div className="bg-[#c0d5f1] p-6 rounded-2xl mb-4">
                        <div className="flex items-center gap-1 mb-8">
                          <img
                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3e767b4be1cbd0eb981fd_Frame%201321322836.svg"
                            alt="Support"
                            loading="lazy"
                            className="h-10 w-auto -mx-3 -mb-6"
                          />
                        </div>
                        <div className="space-y-3">
                          <a
                            href="#"
                            className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                          >
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              About Us
                            </h3>
                            <img
                              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                              alt="Resources"
                              loading="lazy"
                              className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                            />
                          </a>
                          <a
                            href="#"
                            className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                          >
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Career
                            </h3>
                            <img
                              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                              alt="Resources"
                              loading="lazy"
                              className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                            />
                          </a>
                          <a
                            href="#"
                            className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                          >
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Trust Center
                            </h3>
                            <img
                              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                              alt="Resources"
                              loading="lazy"
                              className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                            />
                          </a>
                          <a
                            href="#"
                            className="flex items-center justify-between p-2 rounded-lg transition-colors group"
                          >
                            <h3 className="text-[#232323] font-inter text-[.875rem] font-semibold leading-5">
                              Video Tutorials
                            </h3>
                            <img
                              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e5a8b30708d80ec87975f8_Vector%204%20(1).svg"
                              alt="Resources"
                              loading="lazy"
                              className="h-2 w-auto transform transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-115"
                            />
                          </a>
                        </div>
                      </div>
                      <div className="bg-[#66acee] rounded-2xl p-5 pt-23 flex flex-col justify-start items-start">
                        <h2 className="text-black uppercase font-bold text-xl leading-tight mb-2">
                          FEATURED RESOURCE
                        </h2>
                        <div className="bg-[#ffffffb3] rounded-sm shadow-md p-4 w-full">
                          <div className="mb-4">
                            <img
                              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68a3999e8df6d582e7e57adf_bfcm-guide.png"
                              alt="The Ultimate BFCM 2025 Prep Guide for Ecommerce Brands cover"
                              className="w-full h-auto rounded-lg object-cover"
                            />
                          </div>
                          <div className="text-sm text-black font-semibold mb-1">REPORT</div>
                          <h3 className="text-sm font-[13px] text-[#080a0c] mb-2 line-height-0.5">
                            The Ultimate BFCM 2025 Prep Guide for Ecommerce Brands
                          </h3>
                          <a href="#" className="text-[#1877f2] font-light flex items-center">
                            Read More
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-4 w-4 ml-1"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M14 5l7 7m0 0l-7 7m7-7H3"
                              />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Other Mobile Links */}
              <div className="border-b border-gray-200">
                <a
                  href="#"
                  className="block w-full py-4 px-6 text-base font-medium uppercase tracking-[.1em] text-[#232323] hover:bg-gray-50"
                >
                  Pricing
                </a>
              </div>
              <div className="border-b border-gray-200">
                <Link
                  to="/bfcm"
                  className={`block w-full py-4 px-6 bg-[#d4ebff] ${location.pathname === '/bfcm' ? 'text-[#0c70f2]' : 'text-[#232323]'} text-base font-medium uppercase tracking-[.1em] hover:bg-[#c4dbef]`}
                >
                  BFCM HUB
                </Link>
              </div>
            </div>
            {/* Mobile Buttons */}
            <div className="flex flex-row p-6 space-x-3 justify-center items-center mt-8">
              <button className="py-3 h-10  w-40 px-6 text-sm font-semibold uppercase tracking-[0.12em] text-[#232323] border border-[#232323] rounded-[8px] transition-colors duration-200 hover:bg-gray-50">
                LOG IN
              </button>
              <button className="py-3 h-11  w-40 px-6 text-sm font-semibold bg-blue-600 uppercase tracking-[0.12em] text-white border border-[#232323] rounded-[8px] cursor-pointer  transition-colors duration-200">
                Book Demo
              </button>

            </div>
            <div className="flex flex-row p-6 justify-center items-center mt-4 space-x-0">
              <button className="py-3 h-10 w-40 px-6 text-sm font-semibold uppercase tracking-[0.12em] text-gray-600 hover:text-blue-600 transition-colors duration-200">
                Try Now
              </button>

              <div className="h-10 w-px bg-gray-300"></div>

              <button className="py-3 h-10 w-40 px-6 text-sm font-semibold uppercase tracking-[0.12em] text-gray-600 hover:text-blue-600 transition-colors duration-200">
                Get a Demo
              </button>

            </div>


          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar