
const ConfidemenceMore = () => {
    return (
        <>
            <div id="get-confidence" className="relative w-full h-screen -mt-200  overflow-hidden">

                {/* Desktop View - Separate layout for medium screens and up */}
                <div className="relative z-10 hidden md:flex flex-col  items-center justify-center h-full text-white">
                </div>
            </div>

            {/* Completely Separate  */}
            <div className="w-full  py-10 ">
                <div className="max-w-6xl mx-auto px-0 sm:px-4"> {/* Changed px-4 to px-0 on mobile, px-4 on sm and up */}
                    <div className="text-center mb-12">
                        <div className="grid grid-cols-2 sm:grid-cols-2 md:flex md:flex-wrap md:justify-center gap-1 md:gap-0">




                        </div>

                        {/* Mobile View - Separate layout for small screens */}
                        <div className="md:hidden w-full bg-[#062940] mt-5 py-12 px-6">
                            <div className="text-left">
                                <h1
                                    className="text-[#ecf6ff] mt-8 mb-10 font-normal text-[34px] leading-[1.3em] tracking-[-0.03em]"
                                    style={{
                                        fontFamily: "Inter, sans-serif",
                                    }}
                                >
                                    Get more <br /> confidence.
                                </h1>

                                <p
                                    className="mb-8 text-[#ecf6ff] text-[14px] font-normal font-['Inconsolata',monospace]"
                                >
                                    <span className="text-span-194"
                                        style={{
                                            fontFamily: "Inconsolata, monospace",
                                            fontWeight: 700,
                                        }}>Clicks & Views Attribution</span>
                                    <br /><br />

                                    Measure what's clicked — and seen — across your channels.
                                    <br /> <br />
                                    Includes views data from TikTok, Pinterest, and others, with more channels coming soon.
                                </p>

                                <div className="flex justify-start mb-10">
                                    <a
                                        href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                        target="_blank"
                                        className="block w-fit bg-white border border-white rounded-[40px] px-[20px] py-[10px] text-[14px] text-black transition-colors duration-300 hover:bg-transparent hover:text-white cursor-pointer"
                                        style={{ fontFamily: "Inter, sans-serif" }}
                                    >
                                        Coming soon
                                    </a>
                                </div>

                                {/* Video content */}
                                <div className="w-full mb-10">
                                    <div className="relative w-full pb-[56.25%] overflow-hidden">
                                        <iframe
                                            className="absolute top-0 left-0 w-full h-full border-0"
                                            src="https://www.youtube.com/embed/0zcXhip2ffk"
                                            title="Moby Deep Dive"
                                            allowFullScreen
                                        ></iframe>
                                    </div>
                                </div>

                                <h1 className="mt-7 mb-8 text-[#ecf6ff] font-inter text-[28px] font-normal leading-[1em]"
                                    style={{
                                        fontFamily: "Inter, sans-serif",
                                    }}
                                >
                                    Spotlight Updates
                                </h1>

                                {/* Mobile Cards Section */}
                                <div className="grid grid-cols-1 gap-8 mt-8">
                                    {/* Card 1 - Enhanced Marketing Mix Modeling */}
                                    <div className="flex flex-col items-start w-full relative p-6 ">
                                        <img
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68cda264eb2fb0fd09d02b72_desktop_3a-2.png"
                                            alt="Enhanced Marketing Mix Modeling"
                                            className="w-full h-auto object-cover object-center rounded-2xl shadow-lg transition-opacity duration-300 ease-in-out"
                                        />
                                        <h1
                                            className="text-[24px] text-[#ecf6ff] mt-4 font-normal tracking-[-0.025em]"
                                            style={{
                                                fontFamily: "Inter, sans-serif",
                                            }}
                                        >
                                            Enhanced Marketing Mix Modeling, now with scenarios
                                        </h1>

                                        <p className="text-[#ecf6ff] mt-2"
                                            style={{
                                                marginBottom: 0,
                                                fontFamily: "Inconsolata, monospace",
                                                fontSize: "16px",
                                                lineHeight: "1.5",
                                                fontWeight: 400,
                                            }}
                                        >
                                            Upgrade from one output to many, transforming MMM into a dynamic, decision-making workspace that gives you the power to create, compare, and perfect your marketing mix.
                                        </p>
                                        <img
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                            alt="Arrow Up Right"
                                            style={{
                                                width: "33px",
                                                height: "33px",
                                                position: "absolute",
                                                top: "316px",
                                                right: "16px",
                                                maxWidth: "100%",
                                                display: "block",
                                            }}
                                        />
                                        <a
                                            href="#"
                                            className="text-[#57cdf8] mt-[20px] text-[16px] block"
                                            style={{ fontFamily: "Inconsolata, monospace" }}
                                        >
                                            See it in action &gt;
                                        </a>
                                        <a
                                            href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                            target="_blank"
                                            className="block w-fit bg-transparent border border-white rounded-[40px] px-[20px] py-[10px] text-[14px] text-white transition-colors duration-300 hover:bg-white hover:text-black cursor-pointer mt-4"
                                            style={{ fontFamily: "Inter, sans-serif" }}
                                        >
                                            Learn more
                                        </a>
                                    </div>

                                    {/* Card 2 - Custom Categories */}
                                    <div className="flex flex-col items-start w-full relative p-6 ">
                                        <img
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68cc2fbae44bb7ea4895b967_desktopa.png"
                                            alt="Custom Categories"
                                            className="w-full h-auto object-cover object-center rounded-2xl shadow-lg transition-opacity duration-300 ease-in-out"
                                        />
                                        <h1
                                            className="text-[24px] text-[#ecf6ff] mt-4 font-normal tracking-[-0.025em]"
                                            style={{
                                                fontFamily: "Inter, sans-serif",
                                            }}
                                        >
                                            Custom Categories
                                        </h1>

                                        <p className="text-[#ecf6ff] mt-2"
                                            style={{
                                                marginBottom: 0,
                                                fontFamily: "Inconsolata, monospace",
                                                fontSize: "16px",
                                                lineHeight: "1.5",
                                                fontWeight: 400,
                                            }}
                                        >
                                            Define campaign groupings your way, and let AI do the heavy lifting — so insights match your strategy, not platform labels.
                                        </p>
                                        <img
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                            alt="Arrow Up Right"
                                            style={{
                                                width: "33px",
                                                height: "33px",
                                                position: "absolute",
                                                top: "320px",
                                                right: "16px",
                                                maxWidth: "100%",
                                                display: "block",
                                            }}
                                        />
                                        <a
                                            href="#"
                                            className="text-[#57cdf8] mt-[20px] text-[16px] block"
                                            style={{ fontFamily: "Inconsolata, monospace" }}
                                        >
                                            See it in action &gt;
                                        </a>
                                        <a
                                            href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                            target="_blank"
                                            className="block w-fit bg-transparent border border-white rounded-[40px] px-[20px] py-[10px] text-[14px] text-white transition-colors duration-300 hover:bg-white hover:text-black cursor-pointer mt-4"
                                            style={{ fontFamily: "Inter, sans-serif" }}
                                        >
                                            Learn more
                                        </a>
                                    </div>
                                </div>
                                {/* End Mobile Cards Section */}

                                {/* Mobile New Integrations Section */}
                                <div className="mt-12">
                                    <h1
                                        className="mt-8 mb-8 text-[#ecf6ff] text-[28px] font-normal text-left"
                                        style={{ fontFamily: "Inter, sans-serif" }}
                                    >
                                        New Integrations
                                    </h1>

                                    {/* Mobile Integration List */}
                                    <div className="grid grid-cols-1 gap-6">
                                        {/* Integration items */}
                                        <div className="flex flex-col space-y-4">
                                            {/* Google Keywords */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[24px] h-[20px] mr-3 mt-1"
                                                />
                                                <p
                                                    className="text-[18px] font-normal leading-[1.5] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Google Keywords</span>
                                                </p>
                                            </div>

                                            {/* Google Analytics */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[24px] h-[20px] mr-3 mt-1"
                                                />
                                                <p
                                                    className="text-[18px] font-normal leading-[1.5] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Google Analytics</span>
                                                </p>
                                            </div>

                                            {/* Amazon Keywords & Search Terms */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[24px] h-[20px] mr-3 mt-1"
                                                />
                                                <p
                                                    className="text-[18px] font-normal leading-[1.5] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="">Amazon Keywords & Search Terms</span>
                                                </p>
                                            </div>

                                            {/* Grin */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[24px] h-[20px] mr-3 mt-1"
                                                />
                                                <p
                                                    className="text-[18px] font-normal leading-[1.5] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Grin</span>
                                                </p>
                                            </div>

                                            {/* Superfiliate */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[24px] h-[20px] mr-3 mt-1"
                                                />
                                                <p
                                                    className="text-[18px] font-normal leading-[1.5] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Superfiliate</span>
                                                </p>
                                            </div>

                                            {/* Rokt */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[24px] h-[20px] mr-3 mt-1"
                                                />
                                                <p
                                                    className="text-[18px] font-normal leading-[1.5] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Rokt</span>
                                                </p>
                                            </div>

                                            {/* Walmart Marketplace */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[24px] h-[20px] mr-3 mt-1"
                                                />
                                                <p
                                                    className="text-[18px] font-normal leading-[1.5] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Walmart Marketplace</span>
                                                </p>
                                            </div>

                                            {/* Awin */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[24px] h-[20px] mr-3 mt-1"
                                                />
                                                <p
                                                    className="text-[18px] font-normal leading-[1.5] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Awin</span>
                                                </p>
                                            </div>

                                            {/* Partnerize */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[24px] h-[20px] mr-3 mt-1"
                                                />
                                                <p
                                                    className="text-[18px] font-normal leading-[1.5] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Partnerize</span>
                                                </p>
                                            </div>

                                            {/* Meta Social */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[24px] h-[20px] mr-3 mt-1"
                                                />
                                                <p
                                                    className="text-[18px] font-normal leading-[1.5] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Meta Social</span>
                                                </p>
                                            </div>

                                            {/* Vibe */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[24px] h-[20px] mr-3 mt-1"
                                                />
                                                <p
                                                    className="text-[18px] font-normal leading-[1.5] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Vibe</span>
                                                </p>
                                            </div>

                                            {/* Shop App */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[24px] h-[20px] mr-3 mt-1"
                                                />
                                                <p
                                                    className="text-[18px] font-normal leading-[1.5] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Shop App</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <p className="mt-8 text-[#57cdf8] font-inter text-[18px] font-medium">
                                        Ready to integrate?{" "}
                                        <a
                                            href="https://app.triplewhale.com/integrations?"
                                            target="_blank"
                                            className="text-[#57cdf8] hover:underline"
                                            style={{color: '#57cdf8' }}
                                        >
                                            Set up now
                                        </a>.
                                    </p>
                                </div>
                                {/* End Mobile New Integrations Section */}
                            </div>
                        </div>

                        {/* Desktop View - Separate layout for medium screens and up */}
                        <div className="hidden md:block w-full py-15 -mt-5">
                            <div className="flex flex-row items-start justify-between gap-10">
                                {/* Left side - Text content */}
                                <div className="w-1/2 mr-10">
                                    <h1
                                        className="text-[#ecf6ff] mt-8 -mx-28 mb-10 text-start font-normal text-[64px] leading-[1em] tracking-[-0.03em] "
                                        style={{
                                            fontFamily: "Inter, sans-serif",
                                        }}
                                    >
                                        Get more <br /> confidence.
                                    </h1>

                                    <p
                                        className="mb-8 text-[#ecf6ff] text-[19px] -mx-28 font-normal font-['Inconsolata',monospace] text-start"
                                    >
                                        <span className="text-span-194"
                                            style={{
                                                fontFamily: "Inconsolata, monospace",
                                                fontWeight: 700,
                                            }}>Clicks & Views Attribution</span>
                                        <br /><br />

                                        Measure what's clicked — and seen — across your channels.
                                        <br /> <br />
                                        Includes views data from TikTok, Pinterest, and  <br /> others, with more channels coming soon.
                                    </p>

                                    <a
                                        href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                        target="_blank"
                                        className="block w-fit bg-white border -mx-28 mt-5 border-white rounded-[40px] px-[35px] py-[15px] text-[16px] text-black transition-colors duration-300 hover:bg-transparent hover:text-white cursor-pointer"
                                        style={{ fontFamily: "Inter, sans-serif" }}
                                    >
                                        Coming soon
                                    </a>
                                </div>

                                {/* Right side - Video content */}
                                <div className="w-full ml-10 mt-12">
                                    <div className="relative w-[120%] pb-[56.25%] -mx-8 h-120 justify-items-end overflow-hidden">
                                        <iframe
                                            className="absolute top-0 left-0 w-full h-full border-0"
                                            src="https://www.youtube.com/embed/0zcXhip2ffk"
                                            title="Moby Deep Dive"
                                            allowFullScreen
                                        ></iframe>


                                    </div>


                                </div>
                            </div>
                            <h1 className="mt-10 mb-2 text-[#ecf6ff] text-start -mx-28 text-[48px] font-normal leading-[1em]"

                                style={{
                                    fontFamily: "Inter, sans-serif",

                                }}
                            >
                                Spotlight Updates
                            </h1>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
                                {/* Card 1 */}
                                <div className="flex flex-col items-start w-[635px] relative">
                                    <img
                                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68cda264eb2fb0fd09d02b72_desktop_3a-2.png"
                                        alt="Spotlight Image"
                                        className="w-full md:w-[1200px] h-[500px] -mx-28 object-cover object-center rounded-2xl shadow-lg transition duration-300 ease-in-out hover:brightness-75"
                                    />
                                    <h1
                                        className="text-[32px] text-[#ecf6ff] -mx-28 mt-4 font-normal tracking-[-0.025em]"
                                        style={{
                                            fontFamily: "Inter, sans-serif",

                                        }}
                                    >
                                        Enhanced Marketing Mix Modeling, now <br /> <span className="mr-94">with scenarios</span>
                                    </h1>

                                    <p className="text-[#ecf6ff] text-start -mx-28"
                                        style={{
                                            marginBottom: 0,
                                            fontFamily: "Inconsolata, monospace",
                                            fontSize: "19px",
                                            lineHeight: "120%",
                                            fontWeight: 400,
                                        }}
                                    >
                                        Upgrade from one output to many, transforming MMM into a <br /> dynamic, decision-making workspace that gives you the power to <br /> create, compare, and perfect your marketing mix.

                                        <img
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                            alt="Arrow Up Right"
                                            style={{
                                                width: "33px",
                                                height: "33px",
                                                position: "absolute",
                                                top: "525px",
                                                right: "115px",
                                                maxWidth: "100%",
                                                display: "block",
                                            }}
                                        />
                                    </p>
                                    <a
                                        href="#"
                                        className="text-[#57cdf8] mt-[30px] -mx-28 mb-[30px] text-[20px] block"
                                        style={{ fontFamily: "Inconsolata, monospace" }}
                                    >
                                        See it in action &gt;
                                    </a>
                                    <a
                                        href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                        target="_blank"
                                        className="block w-fit bg-transparent border -mx-28 -mt-3 border-white rounded-[40px] px-[42px] py-[15px] text-[16px] text-white transition-colors duration-300 hover:bg-white hover:text-black cursor-pointer"
                                        style={{ fontFamily: "Inter, sans-serif" }}
                                    >
                                        Learn more
                                    </a>





                                </div>

                                {/* Card 2 */}
                                <div className="flex flex-col items-start w-[645px]">
                                    <img
                                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68cc2fbae44bb7ea4895b967_desktopa.png"
                                        alt="Spotlight Image"
                                        className="w-full md:w-[1220px] h-[500px] ml-2 object-cover object-center rounded-2xl shadow-lg transition duration-300 ease-in-out hover:brightness-75"
                                    />

                                    <h1
                                        className="text-[32px] text-[#ecf6ff] ml-2 gap-55 mt-4 font-normal tracking-[-0.025em] text-right"
                                        style={{
                                            fontFamily: "Inter, sans-serif",

                                        }}
                                    >
                                        Custom Categories
                                    </h1>

                                    <p className="text-[#ecf6ff] text-start ml-2 "
                                        style={{
                                            marginBottom: 0,
                                            fontFamily: "Inconsolata, monospace",
                                            fontSize: "19px",
                                            lineHeight: "120%",
                                            fontWeight: 400,
                                        }}
                                    >
                                        Define campaign groupings your way, and let AI do the heavy  lifting — so insights match your strategy, not platform labels.
                                        ‍

                                        <img className="inline-block ml-1 align-middle"
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                            alt="Arrow Up Right"
                                            style={{
                                                width: "33px",
                                                height: "30px",
                                                display: "block",
                                                position: "relative",
                                                top: "-110px",
                                                right: "-609px",
                                                maxWidth: "100%",
                                            }}
                                        />
                                    </p>
                                    <a
                                        href="#"
                                        className="text-[#57cdf8] mt-[23px] mx-2 mb-9 text-[20px] block"
                                        style={{ fontFamily: "Inconsolata, monospace" }}
                                    >
                                        See it in action &gt;
                                    </a>
                                    <a
                                        href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                        target="_blank"
                                        className="block w-fit bg-transparent border mx-1 -mt-5 mb-33 border-white rounded-[40px] px-[42px] py-[15px] text-[16px] text-white transition-colors duration-300 hover:bg-white hover:text-black cursor-pointer"
                                        style={{ fontFamily: "Inter, sans-serif" }}
                                    >
                                        Learn more
                                    </a>


                                </div>

                            </div>
                            <div className="flex justify-start  items-start w-full">
                                <div className="flex justify-between items-start w-full">
                                    {/* Left Side - Heading */}
                                    <div>
                                        <h1
                                            className="mt-8 mb-0 text-[#ecf6ff] text-[48px] font-normal text-left -mx-30"
                                            style={{ fontFamily: "Inter, sans-serif" }}
                                        >
                                            New Integrations
                                        </h1>
                                    </div>

                                    {/* Right Side - Content (6 items left, 6 items right) */}
                                    <div className="flex gap-10 mt-10 -mx-20">
                                        {/* Left Column - 6 items */}
                                        <div className="flex flex-col space-y-6 text-right">
                                            {/* Google Keywords Section */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[30px] h-[24px] mr-3"
                                                />
                                                <p
                                                    className="text-[24px] font-normal leading-[120%] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Google Keywords</span>
                                                </p>
                                            </div>

                                            {/* Google Analytics Section */}
                                            <div className="flex items-start mt-5">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[30px] h-[24px] mr-3"
                                                />
                                                <p
                                                    className="text-[24px] font-normal leading-[120%] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Google Analytics</span>
                                                </p>
                                            </div>

                                            {/* Amazon Keywords & Search Terms Section */}
                                            <div className="flex items-start mt-5">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[30px] h-[24px] mr-3"
                                                />
                                                <p
                                                    className="text-[24px] font-normal leading-[120%] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="">Amazon Keywords & Search Terms</span>
                                                </p>
                                            </div>

                                            {/* Grin Section */}
                                            <div className="flex items-start mt-5">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[30px] h-[24px] mr-3"
                                                />
                                                <p
                                                    className="text-[24px] font-normal leading-[120%] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Grin</span>
                                                </p>
                                            </div>

                                            {/* Superfiliate Section */}
                                            <div className="flex items-start mt-5">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[30px] h-[24px] mr-3"
                                                />
                                                <p
                                                    className="text-[24px] font-normal leading-[120%] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Superfiliate</span>
                                                </p>
                                            </div>

                                            {/* Rokt Section */}
                                            <div className="flex items-start mt-5">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[30px] h-[24px] mr-3"
                                                />
                                                <p
                                                    className="text-[24px] font-normal leading-[120%] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Rokt</span>
                                                </p>
                                            </div>
                                        </div>

                                        {/* Right Column - 6 items */}
                                        <div className="flex flex-col space-y-8 text-right">
                                            <div className="flex items-start mt-5">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[30px] h-[24px] mr-3"
                                                />
                                                <p
                                                    className="text-[24px] font-normal leading-[120%] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Walmart Marketplace</span>
                                                </p>
                                            </div>
                                            {/* Awin Section */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[30px] h-[24px] mr-3"
                                                />
                                                <p
                                                    className="text-[24px] font-normal leading-[120%] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Awin</span>
                                                </p>
                                            </div>

                                            {/* Partnerize Section */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[30px] h-[24px] mr-3"
                                                />
                                                <p
                                                    className="text-[24px] font-normal leading-[120%] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Partnerize</span>
                                                </p>
                                            </div>

                                            {/* Meta Social Section */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[30px] h-[24px] mr-3"
                                                />
                                                <p
                                                    className="text-[24px] font-normal leading-[120%] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Meta Social</span>
                                                </p>
                                            </div>

                                            {/* Vibe Section */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[30px] h-[24px] mr-3"
                                                />
                                                <p
                                                    className="text-[24px] font-normal leading-[120%] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Vibe</span>
                                                </p>
                                            </div>

                                            {/* Shop App Section */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[30px] h-[24px] mr-3"
                                                />
                                                <p
                                                    className="text-[24px] font-normal leading-[120%] text-white"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    <span className="underline">Shop App</span>
                                                </p>

                                            </div>
                                            <p className="mb-[100px] text-[#57cdf8] font-inter text-[20px] font-medium">
                                                Ready to integrate?{" "}
                                                <a
                                                    href="https://app.triplewhale.com/integrations?"
                                                    target="_blank"
                                                    className="text-[#57cdf8] hover:underline"
                                                    style={{color: '#57cdf8' }}
                                                >
                                                    Set up now
                                                </a>.
                                            </p>


                                            {/* Empty div to maintain spacing */}
                                            <div className="flex items-start">
                                                <img
                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                    alt="Arrow Up Right"
                                                    className="w-[30px] h-[24px] mr-3 opacity-0"
                                                />
                                                <p
                                                    className="text-[24px] font-normal leading-[120%] text-white opacity-0"
                                                    style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                                >
                                                    Placeholder
                                                </p>
                                            </div>
                                        </div>
                                    </div>


                                </div>


                            </div>
                        </div>
                    </div>







                </div>
                
                {/* Mobile View - Video Section */}
                <div className="md:hidden relative overflow-hidden h-[300px] w-full text-white mt-8">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover"
                    >
                        <source src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0%2F68c32258c8dcf039c0e5ce02_Gen-4-Slow-panning-transcode.webm" type="video/webm" />
                        Your browser does not support the video tag.
                    </video>
                </div>
                
                {/* Desktop View - Video Section */}
                <div className="hidden md:block relative overflow-hidden h-[500px] w-[1422px] text-white -mt-4">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover"
                    >
                        <source src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0%2F68c32258c8dcf039c0e5ce02_Gen-4-Slow-panning-transcode.webm" type="video/webm" />
                        Your browser does not support the video tag.
                    </video>
                </div>













            </div >

        </>
    );
};

export default ConfidemenceMore;