
function JoinBrand() {
    return (
        <div className="w-full">
            {/* Heading */}
            <h2
                className="text-start text-[30px] mt-12 ml-10 font-bold leading-[38px] tracking-[-0.6px] text-[#111314] mb-8"
                style={{ fontFamily: "Inter, sans-serif", boxSizing: "border-box" }}
            >
                Join 45,000+ brands maximizing profitability with Triple Whale
            </h2>

            {/* Cards */}
            <div className="flex flex-col md:flex-row gap-8 ml-8 justify-start">
                {/* Card 1 */}
                <div
                    className="w-full md:w-[430px] rounded-[12.78px] h-[23.75rem] flex flex-col justify-end items-stretch p-[1.625rem] bg-[#f4f6f8]"
                    style={{
                        backgroundImage:
                            "url(https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e48605520b5f656ba3ff99_Group%201321322769.webp)",
                        backgroundPosition: "50% 0",
                        backgroundRepeat: "no-repeat",
                        backgroundSize: "cover",
                        boxSizing: "border-box",
                    }}
                >
                    <h3 className="text-white text-start font-inter text-[3.125rem] font-bold leading-none">30%</h3>
                    <p className="text-white text-start font-graphik text-[1.25rem] leading-[1.4rem] font-normal">
                        Improved Meta ROAS with RFM <br /> Segments
                    </p>

                </div>

                {/* Card 2 */}
                <div
                    className="w-full md:w-[430px] rounded-[12.78px] h-[23.75rem] flex flex-col justify-end items-stretch p-[1.625rem] bg-[#f4f6f8]"
                    style={{
                        backgroundImage:
                            "url(https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e48608297ec09b5bac324e_Group%201321322773.webp)",
                        backgroundPosition: "50% 0",
                        backgroundRepeat: "no-repeat",
                        backgroundSize: "cover",
                        boxSizing: "border-box",
                    }}
                >
                    <h3 className="text-white text-start font-inter text-[3.125rem] font-bold leading-none">+14.2%</h3>
                  <p className="text-white text-start font-graphik text-[1.25rem] leading-[1.4rem] font-normal">
                       Increased Klaviyo Flow Revenue with<br /> Sonar Send
                    </p>
                </div>

                {/* Card 3 */}
                <div
                    className="w-full md:w-[430px] rounded-[12.78px] h-[23.75rem] flex flex-col justify-end items-stretch p-[1.625rem] bg-[#f4f6f8]"
                    style={{
                        backgroundImage:
                            "url(https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e48603b69fbca3f80f0602_Group%201321322772.webp)",
                        backgroundPosition: "50% 0",
                        backgroundRepeat: "no-repeat",
                        backgroundSize: "cover",
                        boxSizing: "border-box",
                    }}
                >
                    <h3 className="text-white text-start font-inter text-[3.125rem] font-bold leading-none">+55%</h3>
                  <p className="text-white text-start font-graphik text-[1.25rem] leading-[1.4rem] font-normal">
                      Increased Meta Pixel ROAS with Sonar <br /> Optimize
                    </p>
                </div>
            </div>
        </div>
    );
}

export default JoinBrand;