import React from "react";

const Aibuilt: React.FC = () => {
    return (
        <section className="bg-[#0c70f2]  py-16 px-8 h-[500px]">
            {/* Removed 'mx-auto' to move content to the left */}
            <div className="max-w-7xl flex items-start gap-12 relative">
                {/* Left Content */}
                <div className="flex-1">
                    <h1
                        className="text-[64px] text-white text-left font-semibold tracking-[-0.03em] mb-8"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        AI built for BFCM
                    </h1>

                    <p
                        className="text-[20px] text-white text-left max-w-4xl mb-6"
                        style={{
                            fontFamily: "Inter, sans-serif",
                            fontWeight: "300",
                            lineHeight: "1.4"
                        }}
                    >
                        Moby turns your real-time data into tangible actions —<br />
                        where to spend, what to discount, and when to pivot<br />
                        — so you scale profitably during
                        peak season.
                    </p>

                    <p
                        className="text-[20px] text-white text-left max-w-4xl mb-8"
                        style={{
                            fontFamily: "Inter, sans-serif",
                            fontWeight: "300",
                        }}
                    >
                        Hear about Moby's impact directly from users.
                    </p>

                    <a
                        href="/sonar-send"
                        className="inline-block px-6 py-3 -mr-5 rounded-md font-semibold text-[14px] text-black bg-white"
                    >
                        Get started with Moby
                    </a>
                </div>

                {/* Right Video Container */}
                <div className="w-[760px] h-[425px]  sm:w-2xl  absolute -bottom-14 -right-18  rounded-3xl overflow-hidden">
                    <div
                        className="video-container w-full h-full relative"
                        style={{
                            position: "relative",
                            width: "100%",
                            height: "100%"
                        }}
                    >
                        <iframe
                            src="https://www.youtube.com/embed/xuZA_912zd8?rel=0&controls=1&autoplay=0&mute=0&start=0"
                            title="AI built for BFCM Video"
                            style={{
                                position: "absolute",
                                left: 0,
                                top: 0,
                                width: "100%",
                                height: "100%",
                                pointerEvents: "auto",
                                border: "none",
                                display: "block"
                            }}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Aibuilt;