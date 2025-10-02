import mobile from "../assets/images/bgmobile.png";

const HeroSection = () => {
    return (
        <div className="relative mx-5 rounded-3xl overflow-hidden">
            {/* Center Heading Section */}
            <div className="text-center py-16">
                <h1
                    className="text-center -mb-12 text-[60px] font-semibold tracking-[-0.03em] "
                    style={{ fontFamily: "Inter, sans-serif" }}
                >
                    Unlock more BFCM revenue with Sonar Send
                </h1>
            </div>
            {/* Desktop Layout */}
            <div className="mx-4 hidden lg:block w-[1350px] h-[650px] rounded-3xl bg-cover bg-center"
                style={{
                    backgroundImage: 'url("https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/689a27473e968e0460f61d7e_image_1.png")',
                }}>
                <div className="absolute inset-0"></div>
                <div className="relative z-10 flex items-center h-full px-4 md:px-12">
                    <div className="text-[#fff] max-w-lg">
                        <h1 className="text-[64px] md:text-[90px] ml-4 font-semibold leading-[70%] font-[Inter] tracking-[-0.02em] mb-4">
                            $1.2M in incremental revenue
                        </h1>
                        <p className="text-[22px] font-normal leading-[120%] ml-4 font-[Graphik] mb-6 mt-12">
                            Sonar Send drove $1.2M in incremental <br /> revenue for Triple Whale brands during <br /> BFCM weekend 2024.
                        </p>
                        <div className="absolute ml-15 bottom-24">
                            <a
                                href="/sonar-send"
                                className="inline-block px-12 py-3 -mx-12 rounded-md font-semibold text-[15px] text-black bg-white"
                            >
                                Get Sonar Send
                            </a>
                        </div>
                    </div>
                </div>

            </div>

            {/* Desktop - What people are saying section */}
            <div className="  hidden lg:block py-16">
                <h1
                    className="text-start mb-12 mt-4 text-[64px] mx-6 font-semibold tracking-[-0.03em] text-[#0c70f2]"
                    style={{ fontFamily: "Inter, sans-serif" }}
                >
                    What people are saying
                </h1>

                {/* Content container with image left and content right */}
                <div className="flex items-center gap-12 px-5">
                    {/* Left - Image */}
                    <div className="flex-shrink-0">
                        <img
                            src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/6893c9049faeddbe47516027_Image-3.png"
                            alt="Testimonial"
                            className="w-[490px] h-auto rounded-lg"
                        />
                    </div>

                    {/* Right - Content */}
                    <div className="flex-1">
                        <h1
                            className="text-[#222] text-[40px] font-normal leading-[120%]"
                            style={{
                                fontFamily: "Inter, sans-serif",
                                WebkitTextStrokeColor: "#171717",
                            }}
                        >
                            "Moby Chat and Agents have been a game-changer for how we're approaching BFCM this year. They've helped us stay aligned, move fast, and make decisions that drive both performance and profitability"
                        </h1>
                        <h1
                            className="text-[#171717] mt-10 text-[24px] font-semibold"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            Justin Parker
                        </h1>

                        <h1
                            className="text-[#767676] mt-0 text-[18px] font-normal"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            Director of Ecommerce Origin
                        </h1>
                        <div className="flex items-center -gap-6 mt-4 text-blue-500 cursor-pointer">
                            <span
                                className="text-[20px] font-semibold text-[#0c70f2]"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                Read case study
                            </span>
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M15.0021 10.0605L8.54683 16.5157L7.48633 15.4553L13.9408 9H8.25208V7.5H16.5021V15.75H15.0021V10.0605Z" />
                            </svg>
                        </div>



                    </div>

                </div>
            </div>

            <div className="lg:hidden relative min-h-[600px] rounded-3xl overflow-hidden bg-gradient-to-b from-[#1a5cff] to-[#0040cc]">
                {/* Content */}
                <div className="relative z-10 p-6 flex flex-col h-full">
                    {/* H1 - Mobile */}
                    <h1 className="text-white text-[28px] sm:text-[34px] font-bold leading-[1.1] font-[Inter] tracking-[-0.01em] mb-6 text-left">
                        $1.2M in incremental revenue
                    </h1>

                    {/* P - Mobile */}
                    <p className="text-white text-[16px] sm:text-[18px] font-normal leading-[1.4] font-[Graphik] mb-8 text-left">
                        Sonar Send drove $1.2M in incremental revenue for Triple Whale brands during BFCM 2024.
                    </p>

                    {/* Button - Mobile */}
                    <div className="mb-12">
                        <a
                            href="/sonar-send"
                            className="inline-block px-8 py-3 rounded-md font-semibold text-[14px] text-black bg-white hover:bg-gray-100 transition-colors duration-200"
                        >
                            Get Sonar
                        </a>
                    </div>

                    {/* Phone Image at Bottom - Mobile */}
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-4/6 w-[380px] h-[495px]">
                        <img
                            src={mobile}
                            alt="Sonar Dashboard Phone"
                            className="w-full h-full object-contain object-bottom"
                        />
                    </div>
                </div>



            </div>


        </div>


    );
};

export default HeroSection;