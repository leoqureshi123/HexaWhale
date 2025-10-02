
function YourBusiness() {
  return (
    <div
      className="w-full h-[300px] flex flex-row  items-center justify-between px-8"
      style={{
        backgroundImage: "linear-gradient(#c7f0ff,#f4f6f8)",
      }}
    >
      {/* Heading on the left */}
      <div className="w-1/2">
        <h2
          className="text-[50px] text-start font-bold leading-[56px] tracking-[-1px] text-[#111314] mt-0 mb-0"
          style={{ fontFamily: "Inter, sans-serif", boxSizing: "border-box" }}
        >
          Get the data your business <br /> deserves
        </h2>
      </div>

      {/* Input + Buttons Wrapper on the right */}
      <div className="relative w-[500px]">
        {/* Input Field */}
        <input
          type="text"
          placeholder="Enter your email"
          className="w-[550px] border border-gray-300 -mx-10 rounded-md h-[3.125rem] pl-4 pr-48 text-[1.125rem] leading-[1.5rem]"
          style={{ fontFamily: "Inter, sans-serif", color: "var(--form_input_text)" }}
        />

        {/* Right Button */}
        <button
          className="absolute top-1 right-1 -mx-3 bg-[#0c70f2] text-white rounded-md px-4 h-[2.625rem] text-[1.125rem] font-medium leading-[1.5rem]"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Book demo
        </button>

        {/* "Try free" Button */}
        <button
          className="absolute rounded-md -mx-5 text-[#10aee8] border border-[#10aee8] text-[1.125rem] font-medium leading-[1.5rem]"
          style={{
            fontFamily: "Inter, sans-serif",
            padding: ".5625rem 1.0625rem",
            inset: "4px 156px 4px auto",
          }}
        >
          Try free
        </button>
      </div>
    </div>
  );
}

export default YourBusiness;