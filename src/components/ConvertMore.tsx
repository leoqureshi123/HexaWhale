"use client"

import type React from "react"
import { useState } from "react"

const ConvertMore: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const cards = [
    {
      title: "AI Agents for Website Conversion",
      description:
        "Pinpoint funnel drop-offs, weak traffic sources, and low-performing pages in real time, then fix them fast with AI agents.",
      buttonText: "See Agent",
    },
    {
      title: "19 Conversion Rate Tactics for BFCM",
      description:
        "Conversion rate optimization is more than tweaking buttons — it's about fine‑tuning your post‑click experience, removing friction, enhancing UX, testing, and growing revenue.",
      buttonText: "Lean More",
    },
    {
      title: "Landing Page Recommendation Agent",
      description:
        "Identify specific landing pages that require testing and optimize the ones with high traffic but low conversion rates or cart abandonment issues.",
      buttonText: "See Agent",
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % cards.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + cards.length) % cards.length)
  }

  return (
    <section className="bg-gray-100 py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-9">
      <div className="max-w-7xl mx-auto">
        <h1
          className="text-3xl sm:text-4xl md:text-5xl lg:text-[64px] text-start font-semibold tracking-[-0.03em] -mx-2 sm:-mx-4 lg:-mx-12"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          <span className="text-[#0c70f2]">Convert</span> more customers
        </h1>
        <p
          className="text-base sm:text-lg lg:text-[20px] text-[#6b7280] mt-2 -mx-2 sm:-mx-4 lg:-mx-11"
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: "300",
          }}
        >
          Improve website performance and reduce drop-off.
        </p>

        <div className="hidden lg:flex py-10 pl-0 pr-8 -mx-12 flex-row justify-start gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="w-[430px] rounded-4xl h-[470px] bg-white border border-gray-300 p-8 hover:bg-blue-500 transition-colors duration-300 group flex flex-col"
            >
              <h2
                className="text-[42px] -mx-4 tracking-[-1px] leading-[1.1] text-black mb-4 group-hover:text-white"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 600,
                  fontSize: "50px",
                }}
              >
                {card.title}
              </h2>
              <p
                className="text-[20px] -mx-4 font-normal pt-5 text-gray-500 leading-[1.2] mb-8 group-hover:text-white flex-grow"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {card.description}
              </p>
              <button
                className="bg-blue-600 -mx-4 hover:bg-blue-700 cursor-pointer text-white rounded-lg px-6 py-3 text-[14px] font-medium transition-colors duration-200 w-fit"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {card.buttonText}
              </button>
            </div>
          ))}
        </div>

        <div className="lg:hidden py-8 relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {cards.map((card, index) => (
                <div key={index} className="w-full flex-shrink-0 px-2">
                  <div className="w-full max-w-md mx-auto rounded-2xl sm:rounded-3xl h-auto min-h-[400px] sm:min-h-[450px] bg-white border border-gray-300 p-6 sm:p-8 hover:bg-blue-500 transition-colors duration-300 group flex flex-col">
                    <h2
                      className="text-2xl sm:text-3xl md:text-4xl tracking-[-1px] leading-[1.1] text-black mb-4 group-hover:text-white"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontWeight: 600,
                      }}
                    >
                      {card.title}
                    </h2>
                    <p
                      className="text-base sm:text-lg font-normal pt-3 sm:pt-5 text-gray-500 leading-[1.2] mb-6 sm:mb-8 group-hover:text-white flex-grow"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {card.description}
                    </p>
                    <button
                      className="bg-blue-600 hover:bg-blue-700 cursor-pointer text-white rounded-lg px-6 py-3 text-sm font-medium transition-colors duration-200 w-fit"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {card.buttonText}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors duration-200 shadow-sm"
            aria-label="Previous slide"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 border border-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-200 shadow-sm"
            aria-label="Next slide"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="flex justify-center mt-6 space-x-2">
            {cards.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors duration-200 ${
                  currentSlide === index ? "bg-blue-600" : "bg-gray-300"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ConvertMore
