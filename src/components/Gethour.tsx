
const Gethour = () => {
    return (
        <>
            <div className="relative w-full h-screen -mt-200  overflow-hidden">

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
                        <div className="md:hidden w-full bg-[#062940] py-12 px-6 -ml-0 -mr-0">
                            <div className="px-6">
                                <h1
                                    className="text-[#ecf6ff] mt-8 mb-10 font-normal text-[34px] leading-[1.3em] tracking-[-0.03em] text-left"
                                    style={{
                                        fontFamily: "Inter, sans-serif",
                                    }}
                                >
                                    Get hours back.
                                </h1>

                                <p
                                    className="mb-8 text-[#ecf6ff] text-[14px] font-normal font-['Inconsolata',monospace] text-left w-full"
                                >
                                    <span className="text-span-194"
                                        style={{
                                            fontFamily: "Inconsolata, monospace",
                                            fontWeight: 700,
                                        }}>Moby — now everywhere you work.</span>
                                    <br /><br />

                                    Moby is now built into Summary, Attribution, and
                                    <br />
                                    more — delivering AI insights you can trust, <br /> right in the moment you need it.
                                </p>

                                <div className="flex justify-start mb-10">
                                    <a
                                        href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                        target="_blank"
                                        className="block w-fit bg-white border border-white rounded-[40px] px-[20px] py-[10px] text-[14px] text-black transition-colors duration-300 hover:bg-transparent hover:text-white cursor-pointer"
                                        style={{ fontFamily: "Inter, sans-serif" }}
                                    >
                                        Chat in Summary
                                    </a>
                                </div>

                                {/* Right side - Video content */}
                                <div className="w-[410px] mb-10"> {/* Added width constraint for video content */}
                                    <div className="relative w-full pb-[56.25%] -mx-8 overflow-hidden">
                                        <iframe
                                            className="absolute top-5 left-0 w-full h-full border-0"
                                            src="https://www.youtube.com/embed/hHqSkcsPqRk?rel=0"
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
                                    {/* Card 1 - Save Chat as Agent */}
                                    <div className="flex flex-col items-start w-full relative p-6  ">
                                        <img
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68cc3875c65220804b7c781a_desktop_1.png"
                                            alt="Save Chat as Agent"
                                            className="w-full h-auto object-cover object-center rounded-2xl shadow-lg transition-opacity duration-300 ease-in-out"
                                        />
                                        <h1
                                            className="text-[24px] text-[#ecf6ff] mt-4 font-normal tracking-[-0.025em] text-left"
                                            style={{
                                                fontFamily: "Inter, sans-serif",
                                            }}
                                        >
                                            Save Chat as Agent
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
                                            Convert any Moby Chat conversation into a scheduled agent that runs automatically.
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

                                    {/* Card 2 - Voice Dictation */}
                                    <div className="flex flex-col items-start w-full relative p-6 ">
                                        <img
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68cc2fbae44bb7ea4895b967_desktopa.png"
                                            alt="Voice Dictation"
                                            className="w-full h-auto object-cover object-center rounded-2xl shadow-lg transition-opacity duration-300 ease-in-out"
                                        />
                                        <h1
                                            className="text-[24px] text-[#ecf6ff] mt-4 font-normal tracking-[-0.025em] text-left"
                                            style={{
                                                fontFamily: "Inter, sans-serif",
                                            }}
                                        >
                                            Voice Dictation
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
                                            Skip the typing. Just talk to Moby.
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

                        {/* Mobile View - More Updates Section */}
                        <div className="md:hidden w-full bg-[#062940] py-12 px-6 mt-0">
                            <h1 className="mt-8 mb-10 ml-22 text-[#ecf6ff] text-[32px] font-normal text-left"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                More Updates
                            </h1>
                            
                            <div className="flex flex-col space-y-8">
                                {/* Section 1 */}
                                <div className="flex items-start">
                                    <img
                                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                        alt="Arrow Up Right"
                                        className="w-[24px] h-[20px] mr-3 mt-1"
                                    />
                                    <div>
                                        <p className="text-[18px] font-normal leading-[1.5] text-white"
                                            style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                        >
                                            <span className="font-bold">Image & Video Generation</span> - Create images & videos using Moby
                                        </p>
                                        <p className="text-[18px] font-normal leading-[1.5] text-white mt-2"
                                            style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                        >
                                            Chat or Moby Agents by just describing what you want.
                                        </p>
                                    </div>
                                </div>

                                {/* Section 2 */}
                                <div className="flex items-start">
                                    <img
                                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                        alt="Arrow Up Right"
                                        className="w-[24px] h-[20px] mr-3 mt-1"
                                    />
                                    <div>
                                        <p className="text-[18px] font-normal leading-[1.5] text-white"
                                            style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                        >
                                            <span className="font-bold">Two-way Email Conversations</span> - Turn agent outputs into two-way
                                        </p>
                                        <p className="text-[18px] font-normal leading-[1.5] text-white mt-2"
                                            style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                        >
                                            email conversations — follow up, clarify, and get deeper insights right
                                        </p>
                                    </div>
                                </div>

                                {/* Section 3 */}
                                <div className="flex items-start">
                                    <img
                                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                        alt="Arrow Up Right"
                                        className="w-[24px] h-[20px] mr-3 mt-1"
                                    />
                                    <div>
                                        <p className="text-[18px] font-normal leading-[1.5] text-white"
                                            style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                        >
                                            <span className="font-bold">Suggested Agents</span> - Tell Moby your goals, and get instant
                                        </p>
                                        <p className="text-[18px] font-normal leading-[1.5] text-white mt-2"
                                            style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                        >
                                            recommendations on which agents can help.
                                        </p>
                                    </div>
                                </div>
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
                                        Get hours back.
                                    </h1>

                                    <p
                                        className="mb-8 text-[#ecf6ff] text-[19px] -mx-28 font-normal font-['Inconsolata',monospace] text-start"
                                    >
                                        <span className="text-span-194"
                                            style={{
                                                fontFamily: "Inconsolata, monospace",
                                                fontWeight: 700,
                                            }}>Moby — now everywhere you work.</span>
                                        <br /><br />

                                        Moby is now built into Summary, Attribution, and
                                        <br />
                                        more — delivering AI insights you can trust, <br /> right in the moment you need it.
                                    </p>

                                    <a
                                        href="https://triplewhale.registration.goldcast.io/webinar/d96238d6-a82e-4b0c-875b-5cbd5be53a53"
                                        target="_blank"
                                        className="block w-fit bg-white border -mx-28 mt-5 border-white rounded-[40px] px-[35px] py-[15px] text-[16px] text-black transition-colors duration-300 hover:bg-transparent hover:text-white cursor-pointer"
                                        style={{ fontFamily: "Inter, sans-serif" }}
                                    >
                                        Chat in Summary
                                    </a>
                                </div>

                                {/* Right side - Video content */}
                                <div className="w-full ml-10 mt-12">
                                    <div className="relative w-[120%] pb-[56.25%] -mx-8 h-120 justify-items-end overflow-hidden">
                                        <iframe
                                            className="absolute top-0 left-0 w-full h-full border-0"
                                            src="https://www.youtube.com/embed/hHqSkcsPqRk?rel=0"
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
                                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68cc3875c65220804b7c781a_desktop_1.png"
                                        alt="Spotlight Image"
                                        className="w-full md:w-[1200px] h-[500px] -mx-28 object-cover object-center rounded-2xl shadow-lg transition duration-300 ease-in-out hover:brightness-75"
                                    />
                                    <h1
                                        className="text-[32px] text-[#ecf6ff] -mx-28 mt-4 font-normal tracking-[-0.025em]"
                                        style={{
                                            fontFamily: "Inter, sans-serif",

                                        }}
                                    >
                                        Save Chat as Agent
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
                                        Convert any Moby Chat conversation into a scheduled agent <br /> that runs automatically.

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
                                        Voice Dictation
                                    </h1>

                                    <p className="text-[#ecf6ff] text-start ml-2 "
                                        style={{
                                            marginBottom: 0,
                                            fontFamily: "Inconsolata, monospace",
                                            fontSize: "20px",
                                            lineHeight: "120%",
                                            fontWeight: 400,
                                        }}
                                    >
                                        Skip the typing. Just talk to Moby.
                                        ‍

                                        <img className="inline-block ml-1 align-middle"
                                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                            alt="Arrow Up Right"
                                            style={{
                                                width: "33px",
                                                height: "30px",
                                                display: "block",
                                                position: "relative",
                                                top: "-76px",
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
                                        Talk to Moby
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
                                            More Updates
                                        </h1>
                                    </div>

                                    {/* Right Side - Content (4 baar niche niche) */}
                                    <div className="flex flex-col space-y-6 text-right mt-10 -mx-38">
                                        {/* Section 1 */}
                                        <div className="flex items-start mb-6">
                                            <img
                                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                alt="Arrow Up Right"
                                                className="w-[30px] h-[24px] mr-3"
                                            />
                                            <p
                                                className="text-[24px] font-normal leading-[120%] text-white"
                                                style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                            >
                                                <span className="">
                                                    <span className="underline">Image & Video Generation</span>  - Create images & videos using Moby
                                                </span>
                                                <br />
                                                <span className="mr-25">
                                                    Chat or Moby Agents by just describing what you want.
                                                </span>
                                                <br />

                                            </p>
                                        </div>

                                        {/* Section 2 */}
                                        <div className="flex items-start mb-6 ">
                                            <img
                                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68c1cabb924f4594940c4929_ArrowUpRight.png"
                                                alt="Arrow Up Right"
                                                className="w-[30px] h-[24px] mr-3 "
                                            />
                                            <p
                                                className="text-[24px] font-normal leading-[120%] text-white"
                                                style={{ fontFamily: "Inter, sans-serif", textDecoration: "none" }}
                                            >
                                                <span className="mr-12">
                                                    <span className="underline">Two-way Email Conversations</span> - Turn agent outputs into two-way
                                                </span>
                                                <br />
                                                <span className="">
                                                    email conversations — follow up, clarify, and get deeper insights right
                                                </span>

                                            </p>
                                        </div>

                                        {/* Section 3 */}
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
                                                <span className="mr-45">
                                                    Suggested Agents - Tell Moby your goals, and get instant
                                                </span>
                                                <br />
                                                <span className="mr-80">
                                                    recommendations on which agents can help.
                                                </span>
                                                <br />

                                            </p>
                                        </div>



                                    </div>


                                </div>


                            </div>
                        </div>
                    </div>







                </div>
                <div className="relative overflow-hidden h-[300px] sm:h-[400px] md:h-[500px] w-full text-white -mt-5 bg-[#062940]">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover"
                    >
                        <source
                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0%2F68c30f49b5845fabc7552a90_gen-4-slow-transcode.webm"
                            type="video/webm"
                        />
                        Your browser does not support the video tag.
                    </video>
                </div>














            </div >

        </>
    );
};

export default Gethour;