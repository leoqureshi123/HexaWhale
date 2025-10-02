"use client"

import type React from "react"
import { useState } from "react"
import Footer from "../components/Footer.tsx"
import Unlock from "../components/UnlockMore.tsx"
import Convert from "../components/ConvertMore.tsx"
import Aibuilt from "../components/Aibuilt.tsx"

const Bfcm: React.FC = () => {
  const [currentCardSet, setCurrentCardSet] = useState(0)
  const [currentPlanCard, setCurrentPlanCard] = useState(0)
  const [currentRetainCard, setCurrentRetainCard] = useState(0)

  // Cards data for "Improve ad performance" section
  const adPerformanceCards = [
    {
      title: "BFCM Advertising Guide",
      description:
        "Performance dips during BFCM aren't a creative issue — they're a strategy issue. This guide shows how smart brands are scaling with the right mix of data and AI.",
      buttonText: "Read the Blog",
    },
    {
      title: "Meta Ads for BFCM",
      description:
        "Meta remains king of BFCM ad spend. This guide dives into Facebook ad strategies, formats & results brands used to win big.",
      buttonText: "Read the Blog",
    },
    {
      title: "Google Ads for BFCM",
      description:
        "Even as Google takes a smaller share of BFCM spend, it outperforms with higher AOV and conversion rate. This article breaks down Google Ads trends.",
      buttonText: "Read the Blog",
    },
    {
      title: "AI Agents for Creative Analysis",
      description:
        "Automatically spot winning design, copy, and performance patterns and free teams from hours of manual review.",
      buttonText: "Read the Blog",
    },
    {
      title: "Black Friday TikTok Ads",
      description:
        "TikTok has emerged as a key BFCM ad channel. Discover what sets winning brands apart, from creative strategy to ad formats, and how to adapt creative in 2025.",
      buttonText: "Read the Blog",
    },
  ]

  const planSmarterCards = [
    {
      title: "Black Friday Checklist",
      description:
        "Ready to crush BFCM? Learn seven AI‑powered strategies, from dynamic ad creatives and demand forecasting to Moby agent queries that drive profit.",
      buttonText: "Get the checklist",
    },
    {
      title: "How to Win BFCM with AI",
      description:
        "Dominate BFCM with our 10-point ecommerce checklist, from extending campaigns early to optimizing ads, mobile UX, inventory, email & loyalty.",
      buttonText: "Get the checklist",
    },
    {
      title: "Moby Prompting Guide",
      description:
        "Whether you're scaling spend, fixing ROAS, or refreshing creative, there's a Moby prompt for that. Here are 100 of our best Moby prompts to help you turn insights into income, fast.",
      buttonText: "Get the checklist",
      
    },
  ]

  const retainCustomersCards = [
    {
      title: "BFCM Marketing Strategy",
      description:
        "Most brands over-index on acquisition before BFCM. Win in 2025 by balancing retention, timing, zero-party data, and the incentives that actually convert.",
      buttonText: "Read the Blog",
    },
    {
      title: "AI Agents for Email Marketing",
      description:
        "AI agents are reinventing email marketing. Explore automated flow audits, content optimization, and campaign design.",
      buttonText: "Read the Blog",
    },
    {
      title: "Customer Retention Strategy",
      description:
        "Retention is the new acquisition. Learn how top ecommerce brands keep customers coming back with 19 strategies, smart metrics, and real brand examples",
      buttonText: "Read the Blog",
    },
  ]

  const nextCardSet = () => {
    // Always move forward: 0 (3 cards) -> 1 (2 cards) -> 2 (3 cards again) -> 0 (cycle)
    setCurrentCardSet((prev) => (prev + 1) % 3)
  }

  const prevCardSet = () => {
    // Move backward: 2 -> 1 -> 0 -> 2 (reverse cycle)
    setCurrentCardSet((prev) => (prev === 0 ? 2 : prev - 1))
  }

  const nextPlanCard = () => {
    setCurrentPlanCard((prev) => (prev + 1) % planSmarterCards.length)
  }

  const prevPlanCard = () => {
    setCurrentPlanCard((prev) => (prev === 0 ? planSmarterCards.length - 1 : prev - 1))
  }

  const nextRetainCard = () => {
    setCurrentRetainCard((prev) => (prev + 1) % retainCustomersCards.length)
  }

  const prevRetainCard = () => {
    setCurrentRetainCard((prev) => (prev === 0 ? retainCustomersCards.length - 1 : prev - 1))
  }

  return (
    <div className="min-h-screen bg-white">
      {" "}
      {/* Parent ko white rakho */}
      {/* HERO SECTION */}
      <div className="bg-gray-200 py-20 relative">
        {/* Desktop Layout */}
        <div className="hidden lg:block">
          {/* Right-aligned video - Desktop */}
          <div className="absolute right-0 top-32 mr-10 h-[700px] w-[45%] overflow-hidden rounded-3xl">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 h-full w-full rounded-2xl object-cover z-10"
            >
              <source
                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0%2F6890dc320a67a625248ed820_BFCMv13-transcode.webm"
                type="video/webm"
              />
            </video>
          </div>

          {/* Left content - Desktop */}
          <div className="relative z-20 max-w-[50%]">
            <h1
              style={{ fontFamily: "Inter, sans-serif" }}
              className="text-[100px] font-bold tracking-[-4px] leading-[1em] px-9 text-black mt-20"
            >
              Your most <br />
              <span className="text-[#0c70f2] tracking-[-2px]">
                profitable <br /> BFCM
              </span>
              &nbsp;starts <br /> here.
            </h1>
            <p className="mt-6 px-9 text-[40px] leading-[44px] tracking-[-2px] text-[#6b7480] font-inter">
              AI-powered insights, real-time <br /> benchmarks, and tactical planning <br />
              tools — everything you need to move <br /> faster, spend smarter, and win big this <br /> BFCM.
            </p>
          </div>
        </div>

        {/* Mobile & Tablet Layout */}
        <div className="lg:hidden px-6 py-12 space-y-8">
          {/* H1 - Mobile */}
          <h1
            style={{ fontFamily: "Inter, sans-serif" }}
            className="text-[34px] sm:text-[50px] md:text-[60px] font-bold tracking-[-1px] leading-[1.1] text-black text-left"
          >
            Your most <span className="text-[#0c70f2]">profitable BFCM</span> starts here.
          </h1>

          {/* P - Mobile */}
          <p className="text-[16px] sm:text-[18px] md:text-[22px] leading-[1.4] text-[#6b7480] font-inter text-left max-w-none">
            AI-powered insights, real-time benchmarks, and tactical planning tools — everything you need to move faster,
            spend smarter, and win big this BFCM.
          </p>

          {/* Video - Mobile */}
          <div className="w-full h-[280px] sm:h-[320px] md:h-[400px] overflow-hidden rounded-[20px] mt-8">
            <video autoPlay loop muted playsInline className="w-full h-full rounded-[20px] object-cover">
              <source
                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0%2F6890dc320a67a625248ed820_BFCMv13-transcode.webm"
                type="video/webm"
              />
            </video>
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-r from-[#0061e1] to-[#0042ca] leading-[100%] overflow-hidden relative">
        {/* Desktop Layout */}
        <div className="hidden lg:block h-[550px] p-8  items-center justify-between">
          {/* Left Content - Desktop */}
          <div className="z-10 max-w-[50%]">
            <h1
              className="pl-0 text-[64px] text-[#ecf6ff] font-semibold leading-[72.55px]"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Your BFCM <br /> Command Center
            </h1>
            <p
              className="text-white mt-10 pr-20 text-[22px] leading-[120%] mb-6 font-normal"
              style={{ fontFamily: "Graphik, sans-serif" }}
            >
              Pre-built AI agents, live dashboards, automated data <br /> analysis, and AI-powered recommendations — all
              built to <br /> help you set new BFCM records.
            </p>
            <a className="bg-white text-black rounded-[11px] mt-5 pt-[19px] pr-[60px] pb-5 pl-[60px] text-[24px] font-semibold inline-block">
              Get it free
            </a>
          </div>

          {/* Right Image - Desktop */}
          <div className="absolute right-0 top-0 h-full w-1/2 mt-15 overflow-hidden">
            <img
              className="h-full w-full object-contain object-right"
              src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68b877d09b520bd7c1b80b73_Frame.png"
              loading="lazy"
              sizes="(max-width: 792px) 100vw, 792px"
              srcSet="
        https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68b877d09b520bd7c1b80b73_Frame-p-500.png 500w,
        https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68b877d09b520bd7c1b80b73_Frame.png 792w
      "
              alt="Frame"
            />
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden relative px-6 pt-12 pb-0">
          {/* Content - Mobile */}
          <div className="relative z-10 space-y-6">
            {/* H1 - Mobile */}
            <h1
              className="text-[36px] sm:text-[42px] md:text-[48px] text-white font-bold leading-[1.1]"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Your BFCM <br /> Command Center
            </h1>

            {/* P - Mobile */}
            <p
              className="text-white text-[16px] sm:text-[18px] md:text-[20px] leading-[1.4] font-normal"
              style={{ fontFamily: "Graphik, sans-serif" }}
            >
              Pre-built AI agents, live dashboards, automated data analysis, and AI-powered recommendations — all built
              to help you set new BFCM records.
            </p>

            {/* Button - Mobile */}
            <a className="bg-white cursor-pointer text-black rounded-[11px] px-8 py-4 text-[18px] sm:text-[20px] font-semibold inline-block mt-8">
              Get it free
            </a>

            {/* Image - Mobile (Bigger and touching bottom) */}
            <div className="mt-8 -mx-6 -mb-0">
              <img
                className="w-full h-[400px] sm:h-[500px] md:h-[550px] object-cover rounded-t-2xl"
                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68b877d09b520bd7c1b80b73_Frame.png"
                alt="BFCM Dashboard"
              />
            </div>
          </div>
        </div>
      </div>
      {/* TABLE OF CONTENTS */}
      <div className="bg-white p-8">
        {/* Desktop Layout */}
        <div className="hidden lg:flex justify-between items-start mt-10">
          <h1
            className="text-[64px] font-semibold"
            style={{
              color: "black",
              letterSpacing: "-3px",
              lineHeight: "1.1",
              fontFamily: "Inter, sans-serif",
            }}
          >
            Table of <br /> Contents
          </h1>
          <div className="flex flex-col mr-20 gap-9 text-left">
            {/* 01 Plan smarter */}
            <h1 className="text-[48px] font-medium tracking-[-3px] font-inter">
              <span className="text-[25px] font-light text-gray-500" style={{ fontFamily: "Inter, sans-serif" }}>
                0 1
              </span>
              <span className="text-[#0c70f2] ml-6 font-bold">Plan</span>
              <span className="font-semibold ml-3 font-inter">smarter</span>
            </h1>

            {/* 02 Improve ad performance */}
            <h1 className="text-[48px] font-semibold tracking-[-3px] font-inter">
              <span className="text-[25px] font-light text-gray-500" style={{ fontFamily: "Inter, sans-serif" }}>
                0 2
              </span>
              <span className="text-[#0c70f2] ml-6 font-semibold">Improve</span> ad performance
            </h1>

            {/* 03 Retain customers */}
            <h1 className="text-[48px] font-semibold tracking-[-3px] font-inter">
              <span className="text-[25px] font-light text-gray-500" style={{ fontFamily: "Inter, sans-serif" }}>
                0 3
              </span>
              <span className="text-[#0c70f2] ml-6 font-semibold">Retain</span> existing customers
            </h1>

            {/* 04 Convert customers */}
            <h1 className="text-[48px] font-semibold tracking-[-3px] font-inter">
              <span className="text-[25px] font-light text-gray-500" style={{ fontFamily: "Inter, sans-serif" }}>
                0 4
              </span>
              <span className="text-[#0c70f2] ml-6 font-semibold">Convert</span> more customers
            </h1>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden mt-6 space-y-8">
          {/* Main H1 - Mobile */}
          <h1
            className="text-[32px] sm:text-[40px] md:text-[48px] font-semibold text-left"
            style={{
              color: "black",
              letterSpacing: "-2px",
              lineHeight: "1.1",
              fontFamily: "Inter, sans-serif",
            }}
          >
            Table of Contents
          </h1>

          {/* All numbered items - Mobile */}
          <div className="flex flex-col gap-6 text-left">
            {/* 01 Plan smarter */}
            <h1 className="text-[20px] sm:text-[24px] md:text-[28px] font-medium tracking-[-1px] font-inter">
              <span
                className="text-[14px] sm:text-[16px] font-light text-gray-500"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                0 1
              </span>
              <span className="text-[#0c70f2] ml-4 font-bold">Plan</span>
              <span className="font-semibold ml-2 font-inter">smarter</span>
            </h1>

            {/* 02 Improve ad performance */}
            <h1 className="text-[20px] sm:text-[24px] md:text-[28px] font-semibold tracking-[-1px] font-inter">
              <span
                className="text-[14px] sm:text-[16px] font-light text-gray-500"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                0 2
              </span>
              <span className="text-[#0c70f2] ml-4 font-semibold">Improve</span> ad performance
            </h1>

            {/* 03 Retain customers */}
            <h1 className="text-[20px] sm:text-[24px] md:text-[28px] font-semibold tracking-[-1px] font-inter">
              <span
                className="text-[14px] sm:text-[16px] font-light text-gray-500"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                0 3
              </span>
              <span className="text-[#0c70f2] ml-4 font-semibold">Retain</span> existing customers
            </h1>

            {/* 04 Convert customers */}
            <h1 className="text-[20px] sm:text-[24px] md:text-[28px] font-semibold tracking-[-1px] font-inter">
              <span
                className="text-[14px] sm:text-[16px] font-light text-gray-500"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                0 4
              </span>
              <span className="text-[#0c70f2] ml-4 font-semibold">Convert</span> more customers
            </h1>
          </div>
        </div>
      </div>
      {/* PLAN SMARTER SECTION */}
      <section className="bg-gray-100 py-16 px-8">
        {/* Desktop Layout */}
        <div className="hidden lg:block">
          <h1 className="text-[64px] font-semibold tracking-[-3px] font-inter">
            <span className="text-blue-600">Plan</span> smarter
          </h1>
          <p className="text-[20px] font-[400] text-[#6b7480] font-inter mb-8">
            Set goals, predict outcomes, and prepare with data.
          </p>

          <div className=" h-[400px] w-full rounded-2xl bg-cover bg-center bg-[url('http://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/6893a86eda0a3bbfe84e43f1_ultimate-bfcm.png')]">
            {/* Content ya overlay agar chahiye toh yahan dalna */}
          </div>
          <h1
            className="text-[28px] font-inter mt-7"
            style={{
              color: "#171717",
              fontFamily: "Inter, sans-serif",
            }}
          >
            The Ultimate BFCM Prep Guide
          </h1>
          <p
            className="text-[20px] font-[2px] pt-1 text-gray-500 leading-[1.5] mb-8"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Benchmarks, winning strategies, and AI-powered tactics.
          </p>
          <div className="flex items-center gap-2 text-blue-500 cursor-pointer pt-5">
            <span className="text-[22px] font-semibold ">Get the guide</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M15.0021 10.0605L8.54683 16.5157L7.48633 15.4553L13.9408 9H8.25208V7.5H16.5021V15.75H15.0021V10.0605Z" />
            </svg>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden space-y-6">
          {/* H1 - Mobile */}
          <h1 className="text-[40px] sm:text-[48px] md:text-[56px] font-semibold tracking-[-2px] font-inter">
            <span className="text-blue-600">Plan</span> smarter
          </h1>
          {/* P - Mobile */}
          <p className="text-[16px] sm:text-[18px] md:text-[20px] font-[400] text-[#6b7480] font-inter mb-8">
            Set goals, predict outcomes, and prepare with data.
          </p>

          {/* Background Image - Mobile */}
          <div
            className="h-[280px] sm:h-[320px] md:h-[360px] w-full rounded-2xl bg-cover bg-center mt-6"
            style={{
              backgroundImage:
                "url('http://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/6893a86eda0a3bbfe84e43f1_ultimate-bfcm.png')",
            }}
          ></div>

          {/* Title and Description - Mobile */}
          <h1
            className="text-[24px] sm:text-[28px] md:text-[32px] font-inter mt-7"
            style={{
              color: "#171717",
              fontFamily: "Inter, sans-serif",
            }}
          >
            The Ultimate BFCM Prep Guide
          </h1>
          <p
            className="text-[16px] sm:text-[18px] md:text-[20px] font-[2px] pt-1 text-gray-500 leading-[1.5] mb-8"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Benchmarks, winning strategies, and AI-powered tactics.
          </p>

          {/* Span + SVG - Mobile */}
          <div className="flex items-center gap-2 mt-4 text-blue-500 cursor-pointer">
            <span className="text-[18px] sm:text-[20px] md:text-[22px] font-semibold">Get the guide</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M15.0021 10.0605L8.54683 16.5157L7.48633 15.4553L13.9408 9H8.25208V7.5H16.5021V15.75H15.0021V10.0605Z" />
            </svg>
          </div>
        </div>

        {/* DESKTOP - MAIN CONTAINER FOR ALL CHECKLISTS IN ONE ROW */}
        <div className="hidden lg:flex py-10 px-2 -ml-4 flex-row justify-center gap-5">
          {planSmarterCards.map((card, index) => (
            <div
              key={index}
              className="max-w-md rounded-4xl h-[500px] bg-white border border-gray-300 p-8 hover:bg-blue-500 transition-colors duration-300 group flex flex-col"
            >
              <h2
                className="text-[42px] tracking-[-1px] leading-[1.1] text-black mb-6 group-hover:text-white"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 600,
                  fontSize: "50px",
                }}
              >
                {card.title}
              </h2>

              <p
                className="text-[20px] font-normal pt-5 text-gray-500 leading-[1.2] mb-8 group-hover:text-white flex-grow"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {card.description}
              </p>
              <button
                className="bg-blue-600  cursor-pointer text-white rounded-md h-[42px] px-[17px] py-[9px] text-[18px] font-medium leading-6 transition-colors group-hover:bg-white group-hover:text-black self-start mt-auto mb-6"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {card.buttonText}
              </button>
            </div>
          ))}
        </div>

        <div className="lg:hidden relative w-full py-8">
          {/* Cards Container */}
          <div className="overflow-hidden w-full">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${currentPlanCard * 100}%)`,
              }}
            >
              {planSmarterCards.map((card, index) => (
                <div key={index} className="min-w-full px-4">
                  <div className="max-w-sm mx-auto rounded-2xl h-auto bg-white border border-gray-300 p-6 hover:bg-blue-500 transition-colors duration-300 group">
                    <h2
                      className="text-[28px] sm:text-[32px] tracking-[-1px] leading-[1.1] text-black mb-4 group-hover:text-white"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontWeight: 600,
                      }}
                    >
                      {card.title}
                    </h2>

                    <p
                      className="text-[16px] sm:text-[18px] font-normal pt-3 text-gray-500 leading-[1.4] mb-6 group-hover:text-white"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {card.description}
                    </p>
                    <button
                      className="bg-blue-600 cursor-pointer text-white rounded-md px-4 py-2 text-[15px] font-medium transition-colors group-hover:bg-white group-hover:text-black"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {card.buttonText}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center items-center gap-4 mt-6">
            <button
              onClick={prevPlanCard}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{
                backgroundColor: "transparent",
                border: "1px solid rgba(0, 0, 0, 0.5)",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <button
              onClick={nextPlanCard}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{
                backgroundColor: "#007bff",
                border: "none",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-4">
            {planSmarterCards.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPlanCard(index)}
                className={`w-2 h-2 rounded-full transition-colors duration-200 ${currentPlanCard === index ? "bg-blue-600" : "bg-gray-300"
                  }`}
              />
            ))}
          </div>
        </div>

        <hr className="border-t border-gray-600 my-6" />

        <h1 className="text-[40px] sm:text-[48px] lg:text-[64px] font-semibold tracking-[-2px] lg:tracking-[-3px] font-inter">
          <span className="text-blue-600">Improve</span> ad performance
        </h1>
        <p className="text-[18px] sm:text-[20px] lg:text-[25px] font-[300] text-[#6b7480] font-inter mb-8">
          Maximize ROI across every ad platform.
        </p>

        {/* DESKTOP CAROUSEL CONTAINER - Sliding Animation */}
        <div className="hidden lg:block relative w-full py-8 pb-12 right-12">
          {/* CARDS CONTAINER - Overflow hidden for sliding effect */}
          <div className="overflow-hidden w-full ">
            <div
              className="flex  transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${currentCardSet * 100}%)`,
              }}
            >
              {/* First set of 3 cards - ConvertMore styling */}
              <div className="flex gap-8 min-w-full px-8 justify-start ">
                {adPerformanceCards.slice(0, 3).map((card, index) => (
                  <div
                    key={`set1-${index}`}
                    className="w-[430px] rounded-4xl h-[470px] bg-white border border-gray-300 p-8 hover:bg-blue-500 transition-colors duration-300 group flex flex-col"
                  >
                    {/* Card title with ConvertMore styling */}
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

                    {/* Card description with ConvertMore styling */}
                    <p
                      className="text-[20px] -mx-4 font-normal pt-5 text-gray-500 leading-[1.2] mb-8 group-hover:text-white flex-grow"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {card.description}
                    </p>

                    {/* Action button with ConvertMore styling */}
                    <button
                      className="bg-blue-600 -mx-4 hover:bg-blue-700 cursor-pointer text-white rounded-lg px-6 py-3 text-[14px] font-medium transition-colors duration-200 w-fit"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {card.buttonText}
                    </button>
                  </div>
                ))}
              </div>

              {/* Second set of 2 cards - ConvertMore styling */}
              <div className="flex gap-6 min-w-full px-8 justify-start">
                {adPerformanceCards.slice(3, 5).map((card, index) => (
                  <div
                    key={`set2-${index}`}
                    className="w-[430px] rounded-4xl h-[470px] bg-white border border-gray-300 p-8 hover:bg-blue-500 transition-colors duration-300 group flex flex-col"
                  >
                    {/* Card title with ConvertMore styling */}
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

                    {/* Card description with ConvertMore styling */}
                    <p
                      className="text-[20px] -mx-4 font-normal pt-5 text-gray-500 leading-[1.2] mb-8 group-hover:text-white flex-grow"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {card.description}
                    </p>

                    {/* Action button with ConvertMore styling */}
                    <button
                      className="bg-blue-600 -mx-4 hover:bg-blue-700 cursor-pointer text-white rounded-lg px-6 py-3 text-[14px] font-medium transition-colors duration-200 w-fit"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {card.buttonText}
                    </button>
                  </div>
                ))}
                {/* Empty space to maintain 2-card layout consistency */}
                <div className="flex-1"></div>
              </div>

              {/* Third set of 3 cards - ConvertMore styling */}
              <div className="flex gap-6 min-w-full px-8 justify-start">
                {adPerformanceCards.slice(0, 3).map((card, index) => (
                  <div
                    key={`set3-${index}`}
                    className="w-[430px] rounded-4xl h-[470px] bg-white border border-gray-300 p-8 hover:bg-blue-500 transition-colors duration-300 group flex flex-col"
                  >
                    {/* Card title with ConvertMore styling */}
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

                    {/* Card description with ConvertMore styling */}
                    <p
                      className="text-[20px] -mx-4 font-normal pt-5 text-gray-500 leading-[1.2] mb-8 group-hover:text-white flex-grow"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {card.description}
                    </p>

                    {/* Action button with ConvertMore styling */}
                    <button
                      className="bg-blue-600 -mx-4 hover:bg-blue-700 cursor-pointer text-white rounded-lg px-6 py-3 text-[14px] font-medium transition-colors duration-200 w-fit"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {card.buttonText}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Arrows - Styled to match provided images */}
          <div className="relative w-full mt-10">
            <button
              onClick={prevCardSet}
              className="absolute left-7 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 z-10"
              style={{
                backgroundColor: "transparent",
                border: "1px solid rgba(0, 0, 0, 0.5)",
                outline: "none",
              }}
            >
              {/* Left arrow SVG - white/black arrow */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <button
              onClick={nextCardSet}
              className="absolute -right-8 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 z-10"
              style={{
                backgroundColor: "#007bff",
                border: "none",
                outline: "none",
              }}
            >
              {/* Right arrow SVG - white arrow */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <div className="lg:hidden space-y-6 py-8">
          {adPerformanceCards.map((card, index) => (
            <div
              key={index}
              className="max-w-sm mx-auto rounded-2xl bg-white border border-gray-300 p-6 hover:bg-blue-500 transition-colors duration-300 group"
            >
              <h2
                className="text-[24px] sm:text-[28px] tracking-[-1px] leading-[1.1] text-black mb-4 group-hover:text-white"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 600,
                }}
              >
                {card.title}
              </h2>

              <p
                className="text-[16px] sm:text-[18px] font-normal pt-3 text-gray-500 leading-[1.4] mb-6 group-hover:text-white"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {card.description}
              </p>

              <button
                className="bg-blue-600 hover:bg-blue-700 cursor-pointer text-white rounded-lg px-4 py-2 text-[14px] font-medium transition-colors duration-200"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {card.buttonText}
              </button>
            </div>
          ))}
        </div>

        <hr className="border-t border-gray-600 my-6  top-6" />
      </section>
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div
          className="w-[90%] sm:w-[85%] md:w-[80%] lg:w-[95%] py-12 sm:py-16 px-4 sm:px-6 h-auto lg:h-[350px] bg-cover bg-center rounded-2xl sm:rounded-3xl flex flex-col items-center text-center"
          style={{
            backgroundImage:
              "url('https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/68b8666e390cfa992b505e96_Column%20Left.png')",
          }}
        >
          {/* Top Small Heading */}
          <h1 className="text-center tracking-[3px] sm:tracking-[5px] text-[18px] sm:text-[24px] font-bold leading-[130%] font-[Inter] text-[#fff] -mt-4 sm:-mt-9">
            WEBINAR
          </h1>

          {/* Main Heading */}
          <h1 className="text-center tracking-[-2px] sm:tracking-[-3px] mt-2 sm:mt-3 text-[32px] sm:text-[40px] lg:text-[50px] font-semibold leading-[106%] font-[Inter] text-[#fff]">
            BFCM Bootcamp:
          </h1>

          {/* Description */}
          <p className="text-center mt-2 text-[18px] sm:text-[22px] lg:text-[28px] font-[300] leading-[140%] font-[Inter] text-[#fff] max-w-4xl">
            holiday success insights from Google, TikTok, Pinterest, Brez, Portland Leather & more.
          </p>

          <h1
            className="text-center mt-4 sm:mt-5 mb-4 sm:mb-5 text-[20px] sm:text-[24px] lg:text-[28px] font-bold leading-[130%] tracking-[-1px]"
            style={{
              fontFamily: "Inter, sans-serif",
              color: "#fff",
            }}
          >
            September 16th at 1pm ET
          </h1>

          <a
            href="https://events.triplewhale.io/bfcm-bootcamp/"
            target="_blank"
            className="inline-block border-2 text-center  rounded-[15px] sm:rounded-[20px] mt-2 mb-10 sm:mb-5 px-8 sm:px-11 py-2 sm:py-1 text-[16px] sm:text-[20px] font-semibold border-white text-white bg-transparent hover:bg-white hover:text-black transition duration-300"
            style={{
              fontFamily: "Inter, sans-serif",
              WebkitTextStrokeColor: "white",
            }}
            rel="noreferrer"
          >
            Register
          </a>
        </div>
      </div>
      <section className="bg-gray-100 py-16 px-8">
        <h1 className="text-[40px] sm:text-[48px] lg:text-[64px] font-semibold tracking-[-2px] lg:tracking-[-3px] font-inter">
          <span className="text-blue-600">Retain </span>existing customers
        </h1>
        <p className="text-[18px] sm:text-[20px] lg:text-[25px] font-[300] text-[#6b7480] font-inter -mb-5">
          Boost LTV with stronger retention and email flows.
        </p>

        {/* DESKTOP - MAIN CONTAINER FOR ALL CHECKLISTS IN ONE ROW */}
        <div className="hidden lg:flex py-10 px-2 -ml-4 flex-row justify-center gap-5">
          {retainCustomersCards.map((card, index) => (
            <div
              key={index}
              className="max-w-md rounded-4xl h-[470px] bg-white border border-gray-300 p-8 hover:bg-blue-500 transition-colors duration-300 group flex flex-col"
            >
              <h2
                className="text-[42px] tracking-[-1px] leading-[1.0] text-black mb-6 group-hover:text-white"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: index === 1 ? 600 : index === 2 ? 500 : 600,
                  fontSize: index === 1 ? "47px" : "50px",
                }}
              >
                {card.title}
              </h2>

              <p
                className="text-[19px] font-normal pt-1 text-gray-500 leading-[1.5] mb-8 group-hover:text-white flex-grow"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {card.description}
              </p>
              <button
                className="bg-blue-600  cursor-pointer text-white rounded-md h-[35px] px-[14px] py-[3px] text-[14px] font-medium leading-6 transition-colors group-hover:bg-white group-hover:text-black self-start mt-auto"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {card.buttonText}
              </button>
            </div>
          ))}
        </div>

        <div className="lg:hidden relative w-full py-8">
          {/* Cards Container */}
          <div className="overflow-hidden w-full">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${currentRetainCard * 100}%)`,
              }}
            >
              {retainCustomersCards.map((card, index) => (
                <div key={index} className="min-w-full px-4">
                  <div className="max-w-sm mx-auto rounded-2xl h-auto bg-white border border-gray-300 p-6 hover:bg-blue-500 transition-colors duration-300 group">
                    <h2
                      className="text-[28px] sm:text-[32px] tracking-[-1px] leading-[1.1] text-black mb-4 group-hover:text-white"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontWeight: 600,
                      }}
                    >
                      {card.title}
                    </h2>

                    <p
                      className="text-[16px] sm:text-[18px] font-normal pt-3 text-gray-500 leading-[1.4] mb-6 group-hover:text-white"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {card.description}
                    </p>
                    <button
                      className="bg-blue-600 cursor-pointer text-white rounded-md px-4 py-2 text-[16px] font-medium transition-colors group-hover:bg-white group-hover:text-black"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {card.buttonText}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center items-center gap-4 mt-6">
            <button
              onClick={prevRetainCard}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{
                backgroundColor: "transparent",
                border: "1px solid rgba(0, 0, 0, 0.5)",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <button
              onClick={nextRetainCard}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{
                backgroundColor: "#007bff",
                border: "none",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-4">
            {retainCustomersCards.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentRetainCard(index)}
                className={`w-2 h-2 rounded-full transition-colors duration-200 ${currentRetainCard === index ? "bg-blue-600" : "bg-gray-300"
                  }`}
              />
            ))}
          </div>
        </div>
      </section>
      <Unlock />
      <Convert />
      <Aibuilt />
   

      <Footer />
    </div>
  )
}

export default Bfcm
