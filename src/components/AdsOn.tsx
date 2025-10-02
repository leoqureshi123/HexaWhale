
function AddsOn() {
    return (
        <section className="px-6 py-10 bg-white">
            {/* Heading */}
            <h2
                className="text-black tracking-tight mb-10 text-start text-3xl md:text-4xl font-bold"
                style={{ fontFamily: "Inter, sans-serif" }}
            >
                Add-Ons
            </h2>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {/* Card 1 */}
                <div className="flex flex-col bg-[#f4f6f8] rounded-2xl p-6 h-75  items-start">
                    <h3
                        className="text-[26px] font-bold text-[#0c70f2] leading-[22px] mb-0 mt-0 text-left"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        Conversion
                    </h3>


                    <p
                        className="text-[#1f2737] text-[20px] font-normal leading-6 mb-0 mt-7 text-left"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        Turn browsers into buyers, faster.
                    </p>


                    <ul
                        className="list-none text-left text-[15px] mt-5 font-normal text-[#1f2737] space-y-6"
                        style={{ fontFamily: "Inter, sans-serif", lineHeight: "0px", position: "relative" }}
                    >
                        <li className="relative align-baseline">- Custom Events</li>
                        <li className="relative align-baseline">- Path & Funnel Analysis</li>
                        <li className="relative align-baseline">- Site Search Analytics</li>
                        <li className="relative align-baseline">
                            - Page Speed Monitoring{" "}
                            <em className="text-gray-900 italic">(coming soon)</em>
                        </li>
                    </ul>

                    <div className="flex items-center justify-between mt-12">
                        {/* Left - Price */}
                        <p
                            className="text-[#1f2737] text-[50px] font-medium tracking-[-0.025em] leading-[34px]"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            $19
                            <span
                                className="text-[#1f2737] text-[15px] leading-[22px] font-normal"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                /month
                            </span>
                        </p>

                        {/* Right - Button */}
                        <a
                            href="/bookdemo"
                            className="bg-[#0c70f2] text-white ml-29 rounded-[6.39px] px-6 py-2.5 text-[15px] font-medium leading-[1.375rem] shadow-sm hover:opacity-90 transition-colors"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            Talk to Sales
                        </a>
                    </div>




                </div>

                {/* Card 2 */}
                <div className="flex flex-col bg-[#f4f6f8] rounded-2xl p-6 h-75 items-start">
                    <h3
                        className="text-[26px] font-bold text-[#0c70f2] leading-[22px] mb-0 mt-0 text-left"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        Retention
                    </h3>


                    <p
                        className="text-[#1f2737] text-[20px] font-normal leading-6 mb-0 mt-7 text-left"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        Turn richer data into repeat revenue.
                    </p>


                    <ul
                        className="list-none text-left text-[15px] mt-5 font-normal text-[#1f2737] space-y-6"
                        style={{ fontFamily: "Inter, sans-serif", lineHeight: "0px", position: "relative" }}
                    >
                        <li className="relative align-baseline">- Segment Syncing</li>
                        <li className="relative align-baseline">- RFM Segmentation </li>

                    </ul>

                    <div className="flex items-center justify-between mt-25">
                        {/* Left - Price */}
                        <p
                            className="text-[#1f2737] text-[50px] font-medium tracking-[-0.025em] leading-[34px]"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            $79
                            <span
                                className="text-[#1f2737] text-[15px] leading-[22px] font-normal"
                                style={{ fontFamily: "Inter, sans-serif" }}
                            >
                                /month
                            </span>
                        </p>

                        {/* Right - Button */}
                        <a
                            href="/bookdemo"
                            className="bg-[#0c70f2] text-white ml-27 rounded-[6.39px] px-6 py-2.5 text-[15px] font-medium leading-[1.375rem] shadow-sm hover:opacity-90 transition-colors"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            Talk to Sales
                        </a>
                    </div>




                </div>

                {/* Card 3 */}
                <div className="flex flex-col bg-[#f4f6f8] rounded-2xl p-6 h-75 items-start">
                    <h3
                        className="text-[26px] font-bold text-[#0c70f2] leading-[22px] mb-0 mt-0 text-left"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        Operations
                    </h3>


                    <p
                        className="text-[#1f2737] text-[20px] font-normal leading-6 mb-0 mt-7 text-left"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        Smarter operations for smarter growth.
                    </p>



                    <div className="flex items-center justify-between mt-25">
                        {/* Left - Price */}


                        {/* Right - Button */}
                        <a
                            href="/bookdemo"
                            className="ml-[233px] rounded-[6.39px] px-6 py-2.5 mt-10 font-bold text-[15px] leading-[22px] text-[#1f2737]"
                            style={{ fontFamily: "Inter, sans-serif", boxSizing: "border-box" }}
                        >
                            Coming Soon
                        </a>


                    </div>
                </div>

            </div>
        </section>
    );
}

export default AddsOn;