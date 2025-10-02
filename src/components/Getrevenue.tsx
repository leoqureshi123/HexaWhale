
const Getrevenue = () => {
    return (
        <>
            <div id="get-revenue" className="relative w-full h-screen -mt-200  overflow-hidden">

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
                        <div className="md:hidden w-full bg-[#062940] mt-5 py-12 -ml-0 -mr-0">
                            <div className="px-6">
                                <h1
                                    className="text-[#ecf6ff] mt-8 mb-10 font-normal text-[34px] leading-[1.3em] tracking-[-0.03em] text-left"
                                    style={{
                                        fontFamily: "Inter, sans-serif",
                                    }}
                                >
                                    Get revenue on <br /> autopilot.
                                </h1>

                                <p
                                    className="mb-8 text-[#ecf6ff] text-[14px] font-normal font-['Inconsolata',monospace] text-left w-full"
                                >
                                    <span className="text-span-194"
                                        style={{
                                            fontFamily: "Inconsolata, monospace",
                                            fontWeight: 700,
                                        }}>Sonar Send Quickstart</span>
                                    <br /><br />

                                    10x ROI, minutes to launch. Now with 3-click onboarding and automatic flow configuration.
                                    <br /> <br />
                                    Currently available for Klaviyo, with Attentive coming soon.
                                </p>

                                <div className="flex justify-start mb-10">
                                    <a
                                        href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                        target="_blank"
                                        className="block w-fit bg-white border border-white rounded-[40px] px-[20px] py-[10px] text-[14px] text-black transition-colors duration-300 hover:bg-transparent hover:text-white cursor-pointer"
                                        style={{ fontFamily: "Inter, sans-serif" }}
                                    >
                                        Set up Sonar Send
                                    </a>
                                </div>

                                {/* Video content */}
                                <div className="w-[410px] mb-10">
                                    <div className="relative w-full pb-[56.25%] -mx-3 overflow-hidden">
                                        <iframe
                                            className="absolute top-5 left-0 w-full h-full border-0"
                                            src="https://www.youtube.com/embed/hHqSkcsPqRk"
                                            title="Moby Deep Dive"
                                            allowFullScreen
                                        ></iframe>
                                    </div>
                                </div>

                                <h1 className="mt-7 -mb-4 text-[#ecf6ff] mr-25 font-inter text-[28px] font-normal leading-[1em]"
                                    style={{
                                        fontFamily: "Inter, sans-serif",
                                    }}
                                >
                                    Spotlight Updates
                                </h1>

                                {/* Mobile Cards Section */}
                                <div className="grid grid-cols-1 gap-8 mt-8">
                                    {/* Card 1 - Sonar Optimize */}
                                    <div className="flex flex-col items-start w-full relative p-6 ">
                                        <img
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c535488a596f31bd626624_Part_4a.png"
                                            alt="Sonar Optimize with more platforms"
                                            className="w-full h-auto object-cover object-center rounded-2xl shadow-lg transition-opacity duration-300 ease-in-out"
                                        />
                                        <h1
                                            className="text-[24px] text-[#ecf6ff] mt-4 font-normal tracking-[-0.025em] text-left"
                                            style={{
                                                fontFamily: "Inter, sans-serif",
                                            }}
                                        >
                                            Sonar Optimize with more platforms
                                        </h1>

                                        <p className="text-[#ecf6ff] text-left mt-2"
                                            style={{
                                                marginBottom: 0,
                                                fontFamily: "Inconsolata, monospace",
                                                fontSize: "16px",
                                                lineHeight: "1.5",
                                                fontWeight: 400,
                                            }}
                                        >
                                            The easiest way to increase your ROAS — by 17% on average — without lifting a finger. Now available for Meta, Google, TikTok, and AppLovin, with Pinterest and Snapchat coming soon.
                                        </p>
                                        <img
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                            alt="Arrow Up Right"
                                            style={{
                                                width: "33px",
                                                height: "33px",
                                                position: "absolute",
                                                top: "326px",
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
                                    </div>

                                    {/* Card 2 - Expanded Segment Syncing */}
                                    <div className="flex flex-col items-start w-full relative p-6 ">
                                        <img
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c5356365eb10a40569eece_Part_4.png"
                                            alt="Expanded Segment Syncing"
                                            className="w-full h-auto object-cover object-center rounded-2xl shadow-lg transition-opacity duration-300 ease-in-out"
                                        />
                                        <h1
                                            className="text-[24px] text-[#ecf6ff] mt-4 font-normal tracking-[-0.025em] text-left"
                                            style={{
                                                fontFamily: "Inter, sans-serif",
                                            }}
                                        >
                                            Expanded Segment Syncing
                                        </h1>

                                        <p className="text-[#ecf6ff] text-left mt-2"
                                            style={{
                                                marginBottom: 0,
                                                fontFamily: "Inconsolata, monospace",
                                                fontSize: "16px",
                                                lineHeight: "1.5",
                                                fontWeight: 400,
                                            }}
                                        >
                                            Stronger lookalike, exclusion, retargeting, and retention audiences — made smarter by advanced identity resolution. Currently available to sync with Tiktok, Meta, Klaviyo, and Yotpo. More coming soon.
                                        </p>
                                        <img
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                            alt="Arrow Up Right"
                                            style={{
                                                width: "33px",
                                                height: "33px",
                                                position: "absolute",
                                                top: "326px",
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
                                    </div>
                                </div>
                                {/* End Mobile Cards Section */}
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
                                        Get revenue on <br /> autopilot.
                                    </h1>

                                    <p
                                        className="mb-8 text-[#ecf6ff] text-[19px] -mx-28 font-normal font-['Inconsolata',monospace] text-start"
                                    >
                                        <span className="text-span-194"
                                            style={{
                                                fontFamily: "Inconsolata, monospace",
                                                fontWeight: 700,
                                            }}>Sonar Send Quickstart</span>
                                        <br /><br />


                                        10x ROI, minutes to launch. Now with 3-click <br /> onboarding and automatic flow configuration.
                                        <br /> <br />
                                        Currently available for Klaviyo, with Attentive <br /> coming soon.                                    </p>

                                    <a
                                        href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                        target="_blank"
                                        className="block w-fit bg-white border -mx-28 mt-5 border-white rounded-[40px] px-[35px] py-[15px] text-[16px] text-black transition-colors duration-300 hover:bg-transparent hover:text-white cursor-pointer"
                                        style={{ fontFamily: "Inter, sans-serif" }}
                                    >
                                        Set up Sonar Send
                                    </a>
                                </div>

                                {/* Right side - Video content */}
                                <div className="w-full ml-10 mt-12">
                                    <div className="relative w-[120%] pb-[56.25%] -mx-8 h-120 justify-items-end overflow-hidden">
                                        <iframe
                                            className="absolute top-0 left-0 w-full h-full border-0"
                                            src="https://www.youtube.com/embed/hHqSkcsPqRk"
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
                                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c535488a596f31bd626624_Part_4a.png"
                                        alt="Spotlight Image"
                                        className="w-full md:w-[1200px] h-[500px] -mx-28 object-cover object-center rounded-2xl shadow-lg transition duration-300 ease-in-out hover:brightness-75"
                                    />
                                    <h1
                                        className="text-[32px] text-[#ecf6ff] -mx-28 mt-4 font-normal tracking-[-0.025em]"
                                        style={{
                                            fontFamily: "Inter, sans-serif",

                                        }}
                                    >
                                        Sonar Optimize with more platforms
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
                                        The easiest way to increase your ROAS — by 17% on average — <br /> without lifting a finger. <br /> <br />
                                        Now available for Meta, Google, TikTok, and AppLovin, with <br /> Pinterest and Snapchat coming soon.

                                        <img
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                            alt="Arrow Up Right"
                                            style={{
                                                width: "33px",
                                                height: "33px",
                                                position: "absolute",
                                                top: "510px",
                                                right: "123px",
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
                                        className="block w-fit bg-transparent border -mx-31 -mt-3 border-white rounded-[40px] px-[42px] py-[15px] text-[16px] text-white transition-colors duration-300 hover:bg-white hover:text-black cursor-pointer"
                                        style={{ fontFamily: "Inter, sans-serif" }}
                                    >
                                        Set up Sonar Optimize
                                    </a>





                                </div>

                                {/* Card 2 */}
                                <div className="flex flex-col items-start w-[645px]">
                                    <img
                                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c5356365eb10a40569eece_Part_4.png"
                                        alt="Spotlight Image"
                                        className="w-full md:w-[1220px] h-[500px] ml-2 object-cover object-center rounded-2xl shadow-lg transition duration-300 ease-in-out hover:brightness-75"
                                    />

                                    <h1
                                        className="text-[32px] text-[#ecf6ff] ml-2 gap-55 mt-4 font-normal tracking-[-0.025em] text-right"
                                        style={{
                                            fontFamily: "Inter, sans-serif",

                                        }}
                                    >
                                        Expanded Segment Syncing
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
                                        Stronger lookalike, exclusion, retargeting, and retention <br /> audiences — made smarter by advanced identity resolution. <br /> <br />

                                        Currently available to sync with Tiktok, Meta, Klaviyo, and Yotpo. More coming soon.                                     ‍

                                        <img className="inline-block ml-1 align-middle"
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                            alt="Arrow Up Right"
                                            style={{
                                                width: "33px",
                                                height: "30px",
                                                display: "block",
                                                position: "relative",
                                                top: "-168px",
                                                right: "-599px",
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
                                        className="block w-fit bg-transparent border mx-1 -mt-5 mb-12 border-white rounded-[40px] px-[42px] py-[15px] text-[16px] text-white transition-colors duration-300 hover:bg-white hover:text-black cursor-pointer"
                                        style={{ fontFamily: "Inter, sans-serif" }}
                                    >
                                        Learn more
                                    </a>












                                </div>


                            </div>
                        </div>

                    </div>





                </div>

                {/* Mobile View - Ready to see it section */}
                <div className="md:hidden relative overflow-hidden h-[600px] w-full text-white bg-cover bg-center" 
                    style={{ backgroundImage: "url('https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0%2F68c863f2dc5c95ff7bae6ca6_hero-video-overlay-poster-00001.jpg')" }}>
                    <div className="absolute inset-0 bg-[#171b26] bg-opacity-70"></div>
                    <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
                        <h1
                            className="text-[32px] font-normal text-white tracking-[-0.03em] mb-4"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            Ready to see it <br /> all in action?
                        </h1>
                        <p
                            className="mt-4 mb-8 text-[16px] font-normal text-white"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            Join our product launch webinar on October 9th for more information,
                            live demos, and Q&amp;A.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 w-full max-w-md">
                            <a
                                href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                target="_blank"
                                className="w-[360px] bg-transparent border border-white rounded-[40px] px-6 py-3 text-[14px] text-white transition-colors duration-300 hover:bg-white hover:text-black cursor-pointer text-center"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                Register for webinar
                            </a>
                            <a
                                href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                target="_blank"
                                className="w-[360px] bg-transparent border border-white rounded-[40px] px-8 py-3 text-[15px] text-white transition-colors duration-300 hover:bg-white hover:text-black cursor-pointer text-center"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                Get personalized walkthrough
                            </a>
                        </div>
                    </div>
                </div>

                {/* Desktop View - Ready to see it section */}
                <div className="hidden md:block relative overflow-hidden h-[800px] w-full text-white ">
                    {/* Background Image */}
                    <img
                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0%2F68c863f2dc5c95ff7bae6ca6_hero-video-overlay-poster-00001.jpg"
                        alt="Hero Poster"
                        className="absolute inset-0 w-full mt-12 h-full object-cover"
                    />

                    {/* Black Overlay Section */}
                    <div className="absolute top-40 left-10 text-start bg-[#171b26] bg-opacity-70 rounded-4xl px-12 py-8 w-[1340px] h-[500px] ">
                        <h1
                            className="text-[65px] font-normal text-white tracking-[-0.03em]"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            Ready to see it <br /> all in action?
                        </h1>
                        <p
                            className="mt-5 mb-6 text-[20px] font-normal text-white"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            Join our product launch webinar on October 9th for more information,
                            live demos, and Q&amp;A.
                        </p>

                        <div className="flex justify-start items-start gap-4 mt-20 mb-12">
                            <a
                                href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                target="_blank"
                                className="w-fit bg-transparent border border-white rounded-[40px] px-[42px] py-[15px] text-[16px] text-white transition-colors duration-300 hover:bg-white hover:text-black cursor-pointer"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                Register for webinar
                            </a>
                            <a
                                href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                target="_blank"
                                className="w-fit bg-transparent border border-white rounded-[40px] px-[42px] py-[15px] text-[16px] text-white transition-colors duration-300 hover:bg-white hover:text-black cursor-pointer"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                Get personalized walkthrough
                            </a>
                        </div>
                    </div>
                </div>
                <div className="relative overflow-hidden h-[470px] w-full text-white bg-[#171b26] flex flex-col md:flex-row items-center justify-between px-4 md:px-10 text-center md:text-left">
                    {/* Left Content */}
                    <div>
                        <h1
                            className="text-[32px] sm:text-[45px] md:text-[65px] font-normal mb-10 md:mb-25 mt-2 text-white tracking-[-0.03em] leading-[2.5rem] sm:leading-[3.5rem] md:leading-[4rem]"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            Want to stay on top of <br className="hidden md:block" /> all future product <br className="hidden md:block" /> updates?
                        </h1>
                        <a
                            href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                            target="_blank"
                            className="w-fit bg-white border border-white rounded-[40px] px-[28px] sm:px-[36px] md:px-[42px] py-[14px] sm:py-[16px] md:py-[18px] text-[14px] sm:text-[15px] md:text-[16px] text-black transition-colors duration-300 hover:bg-black hover:text-white cursor-pointer"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            See more updates
                        </a>
                    </div>

                    {/* Right Image */}
                    <div className="max-w-[400px] sm:max-w-[500px] md:max-w-[600px] mb-12 md:mt-25">
                        <img
                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c807fdeb70995575156ec5_futurist-car.png"
                            alt="Futurist Car"
                            className="w-full h-auto object-contain"
                        />
                    </div>
                </div>




                {/* Black Overlay Section */}


                <div className="flex justify-start items-start gap-4 mt-20 mb-12">


                </div>









            </div >

        </>
    );
};

export default Getrevenue;