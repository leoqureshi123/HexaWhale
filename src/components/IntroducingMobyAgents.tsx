
function IntroducingMobyAgents() {
    return (
        <section
            className="w-full py-16 bg-gradient-to-b from-sky-50 to-white"
            aria-labelledby="introducing-moby-agents"
        >
            <div className="w-full flex flex-col md:flex-row items-start px-0 text-left">
                <div className="md:w-1/2 ml-5">
                    {/* Heading */}
                    <h2
                        id="introducing-moby-agents"
                        className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight font-[Inter]"
                    >
                        Introducing Moby Agents
                    </h2>

                    {/* Subheading */}
                    <p className="mt-4 text-lg md:text-xl text-gray-600 leading-relaxed font-[Inter]">
                        Your 24/7 AI teammates that make your entire <br />
                        business more efficient.
                    </p>

                    {/* Features List */}
                    <ul
                        className="mt-6 space-y-2 text-[#4b5363] font-[Inter] text-base leading-[1.5625rem]"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        <li className="flex items-start gap-2">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e46b48d061d1fa4d0a4c82_Check--Streamline-Core.svg.svg"
                                alt="check"
                                className="w-5 h-5 mt-1"
                            />
                            <span>
                                Automate your toughest <br />
                                analysis
                            </span>
                        </li>

                        <li className="flex items-start gap-2">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e46b48d061d1fa4d0a4c82_Check--Streamline-Core.svg.svg"
                                alt="check"
                                className="w-5 h-5 mt-1"
                            />
                            <span>
                                Uncover smarter insights, <br />
                                faster
                            </span>
                        </li>

                        <li className="flex items-start gap-2">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e46b48d061d1fa4d0a4c82_Check--Streamline-Core.svg.svg"
                                alt="check"
                                className="w-5 h-5 mt-1"
                            />
                            <span>
                                Detect anomalies before it's too <br />
                                late
                            </span>
                        </li>

                        <li className="flex items-start gap-2">
                            <img
                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e46b48d061d1fa4d0a4c82_Check--Streamline-Core.svg.svg"
                                alt="check"
                                className="w-5 h-5 mt-1"
                            />
                            <span>
                                Get insights delivered everywhere you <br />
                                work
                            </span>
                        </li>
                    </ul>
                    <button
                        className="bg-[#0c70f2] text-white mt-2 rounded-[6.39px] px-6 py-2.5 text-[0.9375rem] font-medium leading-[1.375rem] shadow-[0_1.06px_2.13px_rgba(0,0,0,0.05)]"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        Learn More
                    </button>
                </div>

                <div className="md:w-1/2 flex justify-end -mt-12 md:-mt-16">
                    <img
                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ed88d3aa5829c014c889b2_Frame%20(27).svg"
                        alt="Moby Agents"
                        className="h-full w-auto max-w-full"
                        style={{
                            height: "100%",
                            maxWidth: "100%",
                            display: "inline-block",
                            verticalAlign: "middle"
                        }}
                    />
                </div>
           </div>

            
        </section>
    );
}

export default IntroducingMobyAgents;