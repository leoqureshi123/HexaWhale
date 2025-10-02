import { useState, } from 'react';
import type { ChangeEvent } from 'react';
import IncludePlan from '../components/IncluedPaln';
import IntroducingMoby from '../components/IntroducingMobyAgents.tsx';
import AddsOn from '../components/AdsOn.tsx';
import JoinBrand from '../components/Joinbrands.tsx';
import ComparisonPrice from '../components/ComparisonPrice.tsx';
import PricingCards from '../components/Pricingcards.tsx';
import FrequentlyAsk from '../components/FrequentlyAsk.tsx';
import Footer from "../components/Footer.tsx";
import YourBusiness from '../components/YourBuisness.tsx';
import { useEffect } from 'react';



// Define the plan data structure

const PricingSection = () => {


        useEffect(() => {
                window.scrollTo(0, 0);
            }, []);
    const [selectedGmv, setSelectedGmv] = useState('tier-1');
    const [isAnnual, setIsAnnual] = useState(false);
    const [showCards, setShowCards] = useState(true);
    const [cardsKey, setCardsKey] = useState(0);

    const handleGmvChange = (event: ChangeEvent<HTMLSelectElement>) => {
        setSelectedGmv(event.target.value);
    };

    const toggleBilling = () => {
        // Hide cards first
        setShowCards(false);
        
        // After a short delay, switch to Option 1 if enabling, or back to selected GMV if disabling
        setTimeout(() => {
            setIsAnnual(!isAnnual);
            setShowCards(true);
            setCardsKey(prev => prev + 1); // Force re-render
        }, 300);
    };

    // Override selectedGmv when showing only Option 1 cards (when isAnnual is true)
    const effectiveGmv = isAnnual ? 'tier-1' : selectedGmv;

    // Define pricing FAQs
    const pricingFAQs = [
        {
            title: "What makes Triple Whale different from competitors?",
            text: "Triple Whale is the only platform purpose-built to drive efficient growth for modern brands. Unlike point solutions, it offers a unified, intuitive experience powered by vertical-specific AI — replacing the 10+ tools many brands used before switching. What truly sets Triple Whale apart is its Moby Agents: the only AI agents designed to optimize your entire business, not just isolated tasks. With robust identity resolution, trusted measurement models, and full access to your lifetime of data, Triple Whale delivers insights you can trust. It's powerful enough for your data team and intuitive enough for everyone else — all backed by AI that actually works smarter because it sees everything."
        },
        {
            title: "How does pricing work?",
            text: "All prices are based on a combination of your brand's annual revenue and the package you choose. No matter the size of your business, Triple Whale offers unlimited users and integrates with as many stores as needed for all paid plans."
        },
        {
            title: "Is Triple Whale worth the price?",
            text: "Yes, absolutely. Triple Whale delivers meaningful impact to over 30,000 brands. With Triple Whale, brands make more confident decisions, execute faster, and receive smarter insights — all so they can drive profitable growth. In fact, brands see an average 42% increase in new customer revenue 90 days after signing up with Triple Whale."
        },
        {
            title: "What happens if my revenue grows?",
            text: "As your business grows (as most do using Triple Whale), you will automatically move to a compliant plan, and we'll notify you well in advance. Note: If you're on an annual pre-paid plan, you lock in your tier for the entire year, even as you continue to scale."
        },
        {
            title: "How long does it take to get set up?",
            text: "Most brands are up and running with Triple Whale in 15 minutes, with no engineer required. Follow our simple step-by-step guide, book time with our implementation specialists, and don't hesitate to reach out with any questions."
        },
        {
            title: "Do I need to sign a contract?",
            text: "The pricing displayed on this page is for our 12-month annual contracts, which offer significant discounts and can be paid upfront or monthly. However, we also offer month-to-month pricing with no contract commitment to meet the needs of every business.\n\nAll annual plans come with a 60-day money back guarantee, because we believe that our product should always work for you (and believe us, it does)."
        },
        {
            title: "What are Moby Agents?",
            text: "Moby Agents are the first intelligence agents designed to accelerate your acquisition, conversion, and retention of customers, and even enhance operations. They save you hours on manual analysis, uncover anomalies before they impact revenue, discover hidden insights that make you money, and free up your focus for more strategic work."
        },
        {
            title: "What makes Moby Agents differentiated?",
            text: "Moby Agents are the only agents built to understand, analyze, and optimize your business efficiently, and there are 4 key reasons why:\n\n1. They have the full context on your entire business. That's because they sit on top of the Triple Whale Data Platform, which has a universal schema for hyperfast data access. You'll hear more about that in a minute.\n\n2. These agents understand the nuances of running a retail business — like seasonal buying patterns and department-specific KPIs – because they're purpose-built for retail and ecommerce, based on our experience of working with more than 30,000 brands.\n\n3. They have smarter, more contextually relevant recommendations because they're trained on Triple Whale data from the more than $55B in revenue we track.\n\n4. Moby Agents can quickly triangulate performance because they leverage our industry-leading attribution, MMM, forecasting, and more."
        },
        {
            title: "Can I buy Moby Agents independently?",
            text: "Moby Agents are currently only available for those on a paid Triple Whale plan. That's because they're designed to work hand-in-hand with the measurement, forecasting, and business intelligence models built into the core platform — which is, in part, what makes them so powerful. For agencies: you can use Moby Agents on your full portfolio (all clients must be on a free plan or higher)."
        },
        {
            title: "What kind of support do I receive with Triple Whale?",
            text: "With all paid plans, you have access to Support via live chat and email, and depending on your tier, you have access to our implementation and customer success teams. No matter what, we ensure you are fully supported."
        },
        {
            title: "Do your prices include tax fees?",
            text: "Triple Whale plans are exclusive of tax fees."
        },
        {
            title: "How can I speak to someone from your sales team?",
            text: "Book a demo with our team directly here."
        },
        {
            title: "Have more pricing questions?",
            text: "You can find more information about our pricing in the Help Center."
        }
    ];

    return (
        <div className="w-full">
            <style>
                {`
                    .fade-out {
                        animation: fadeOut 0.3s ease-out forwards;
                    }
                    
                    .fade-in {
                        animation: fadeIn 0.3s ease-in forwards;
                    }
                    
                    @keyframes fadeOut {
                        from { opacity: 1; transform: translateY(0); }
                        to { opacity: 0; transform: translateY(20px); }
                    }
                    
                    @keyframes fadeIn {
                        from { opacity: 0; transform: translateY(20px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                `}
            </style>
            {/* Gradient background section */}
            <div
                className="w-full"
                style={{
                    backgroundImage: "linear-gradient(#bad6fb, #f4f6f880)",
                    paddingTop: "7.5rem",
                    paddingBottom: "8.25rem",
                }}
            >
                {/* Yahan apna content dalen */}
                <h2
                    className="text-[59px] font-semibold text-center leading-[3.4375rem] tracking-[-0.02em] text-[#111314] mt-5 mb-0"
                    style={{ fontFamily: "Inter, sans-serif" }}
                >
                    Faster, more profitable growth starts here.
                </h2>
                <p
                    className="text-[20px] text-center font-normal leading-[120%] text-[#767676] mt-3"
                    style={{ fontFamily: "Inter, sans-serif" }}
                >
                    Choose the plan that's right for you. Select your revenue tier below to get started.
                </p>

                <div
                    className="bg-white rounded-[1.25rem] max-w-[63.75rem] h-75 mt-15 mx-auto px-[4rem] pt-[3.875rem] pb-[2.375rem]"
                >
                    {/* Yahan apna content dalen */}
                    <h3
                        className="text-[#232323] uppercase text-[1.125rem] font-medium leading-[1.25rem]"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        Pricing
                    </h3>

                    <div
                        className="text-[2rem] font-bold leading-[2.25rem] mt-3 text-[#232323]"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        <span data-gmv-display="true" className="selected-price-gmv--new">
                            {selectedGmv === 'tier-1' ? '<250k' :
                                selectedGmv === 'tier-2' ? '$250K-$500K' :
                                    selectedGmv === 'tier-3' ? '$500K-$1M' :
                                        selectedGmv === 'tier-4' ? '$1M-$2.5M' :
                                            selectedGmv === 'tier-5' ? '$2.5M-$5M' :
                                                selectedGmv === 'tier-6' ? '$5M-$7.5M' :
                                                    selectedGmv === 'tier-7' ? '$7.5M-$10M' :
                                                        selectedGmv === 'tier-8' ? '$10M-$15M' :
                                                            selectedGmv === 'tier-9' ? '$15M-$20M' :
                                                                selectedGmv === 'tier-10' ? '$20M-$30M' :
                                                                    selectedGmv === 'tier-11' ? '$30M-$40M' :
                                                                        selectedGmv === 'tier-12' ? '$40M-$50M' :
                                                                            selectedGmv === 'tier-13' ? '$50M-$60M' :
                                                                                selectedGmv === 'tier-14' ? '$60M-$75M' :
                                                                                    selectedGmv === 'tier-15' ? '$75M-$100M' :
                                                                                        selectedGmv === 'tier-16' ? '$100M-$125M' :
                                                                                            selectedGmv === 'tier-17' ? '$125M-$150M' :
                                                                                                selectedGmv === 'tier-18' ? '$150M-$175M' :
                                                                                                    selectedGmv === 'tier-19' ? '$175M-$200M' :
                                                                                                        selectedGmv === 'tier-20' ? '$200M-$250M' :
                                                                                                            selectedGmv === 'tier-21' ? '$250M-$300M' :
                                                                                                                selectedGmv === 'tier-22' ? '$300M-$350M' : '$350M+'}
                        </span>
                        &nbsp;GMV in the last 12 months
                    </div>

                    <select
                        id="gmv-dropdown"
                        name="field"
                        className="w-full h-[38px] text-[14px] mt-22 leading-[1.42857] text-[#070505] border border-[#858697] rounded-md bg-white px-3 pr-10 mb-0 block"
                        style={{
                            appearance: "none",
                            MozAppearance: "none",
                            backgroundImage:
                                "url('https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ec9f7a0cf7c8296860f6b6_Vector%2045.svg')",
                            backgroundRepeat: "no-repeat",
                            backgroundPosition: "right 26px center",
                            backgroundSize: "12px",
                        }}
                        onChange={handleGmvChange}
                    >
                        <option value="tier-1">&lt;250k</option>
                        <option value="tier-2">$250K-$500K</option>
                        <option value="tier-3">$500K-$1M</option>
                        <option value="tier-4">$1M-$2.5M</option>
                        <option value="tier-5">$2.5M-$5M</option>
                        <option value="tier-6">$5M-$7.5M</option>
                        <option value="tier-7">$7.5M-$10M</option>
                        <option value="tier-8">$10M-$15M</option>
                        <option value="tier-9">$15M-$20M</option>
                        <option value="tier-10">$20M-$30M</option>
                        <option value="tier-11">$30M-$40M</option>
                        <option value="tier-12">$40M-$50M</option>
                        <option value="tier-13">$50M-$60M</option>
                        <option value="tier-14">$60M-$75M</option>
                        <option value="tier-15">$75M-$100M</option>
                        <option value="tier-16">$100M-$125M</option>
                        <option value="tier-17">$125M-$150M</option>
                        <option value="tier-18">$150M-$175M</option>
                        <option value="tier-19">$175M-$200M</option>
                        <option value="tier-20">$200M-$250M</option>
                        <option value="tier-21">$250M-$300M</option>
                        <option value="tier-22">$300M-$350M</option>
                        <option value="tier-23">$350M+</option>
                    </select>
                </div>
            </div>

            {/* New toggle section with white background */}
            <div className="bg-white pb-16">
                {/* Desktop View */}
                <div className="hidden sm:block">
                    <h2
                        className="text-[1.875rem] text-center mt-16 font-bold leading-[2.375rem] tracking-[-0.02em] text-[#111314] mb-0"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        Select your base plan
                    </h2>
                    <div className="flex justify-center items-center mt-8">
                        <div className="w-full justify-center flex flex-row items-center">
                            <div className="flex flex-row items-center ml-42 gap-12">
                                <span className="text-[19px] font-[sans-serif] leading-[1.5em] text-[#000]">
                                    Pay Monthly
                                </span>
                                <label htmlFor="billing-toggle" className="flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        id="billing-toggle"
                                        className="hidden"
                                        checked={isAnnual}
                                        onChange={toggleBilling}
                                    />
                                    <div className="relative">
                                        <div className="block border-[1px] border-gray-500 w-12 h-6 rounded-full bg-white"></div>
                                        <div className={`absolute top-0.5 w-5 h-5 rounded-full transition-all duration-300 ease-in-out ${isAnnual ? 'bg-blue-600 transform translate-x-6' : 'bg-blue-600 transform translate-x-0.5'}`}></div>
                                    </div>
                                </label>
                                <span className="text-[19px] font-[sans-serif] leading-[1.5em] text-[#000]">
                                    Pay annually <span className="text-blue-600 font-[sans-serif]">(get two months free)</span>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Mobile View */}
                <div className="sm:hidden">
                    <h2
                        className="text-[1.5rem] text-center mt-12 font-bold leading-[2rem] tracking-[-0.02em] text-[#111314] mb-0"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        Select your base plan
                    </h2>
                    <div className="flex justify-center items-center mt-6">
                        <div className="w-full justify-center flex flex-col items-center gap-4">
                            <div className="flex flex-col items-center gap-2">
                                <span className="text-[16px] font-[sans-serif] leading-[1.5em] text-[#000] text-center">
                                    Pay Monthly
                                </span>
                                <label htmlFor="billing-toggle-mobile" className="flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        id="billing-toggle-mobile"
                                        className="hidden"
                                        checked={isAnnual}
                                        onChange={toggleBilling}
                                    />
                                    <div className="relative">
                                        <div className="block border-[1px] border-gray-500 w-10 h-5 rounded-full bg-white"></div>
                                        <div className={`absolute top-0.5 w-4 h-4 rounded-full transition-all duration-300 ease-in-out ${isAnnual ? 'bg-blue-600 transform translate-x-5' : 'bg-blue-600 transform translate-x-0.5'}`}></div>
                                    </div>
                                </label>
                                <span className="text-[16px] font-[sans-serif] leading-[1.5em] text-[#000] text-center">
                                    Pay annually <span className="text-blue-600 font-[sans-serif] block">(get two months free)</span>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* All Pricing Cards Section */}
            <div className={showCards ? "fade-in" : "fade-out"}>
                <PricingCards key={cardsKey} selectedGmv={effectiveGmv} />
            </div>

            <a
                href="#features"
                className="inline-block text-white font-medium mx-145 rounded-md text-[15px] leading-[22px] shadow-sm"
                style={{
                    backgroundColor: "#0c70fc",
                    borderRadius: "6.39px",
                    padding: ".625rem 4.5rem", // left-right padding 4.5rem
                    fontFamily: "Inter, sans-serif",
                    boxShadow: "0 1.06px 2.13px #0000000d",
                }}
            >
                See all features
            </a>
            {/* Mobile View */}
            <div className="sm:hidden flex justify-center mt-8">
                <a
                    href="#features"
                    className="block text-white font-medium rounded-md text-[14px] leading-[20px] shadow-sm w-[90%] max-w-[300px]"
                    style={{
                        backgroundColor: "#0c70fc",
                        borderRadius: "6.39px",
                        padding: "0.5rem 1.25rem", // reduced padding for mobile
                        fontFamily: "Inter, sans-serif",
                        boxShadow: "0 1.06px 2.13px #0000000d",
                        textAlign: "center",
                    }}
                >
                    See all features
                </a>
            </div>
            {/* IncludePlan component at the end */}
            <div className="max-w-[1455px] mx-auto mt-16 px-4 pb-12 text-center">
           
                <IncludePlan />

                <IntroducingMoby />
                <AddsOn />
                <JoinBrand />
                <ComparisonPrice />
            </div>

            {/* Pricing FAQ Section */}
            <div className="max-w-[1455px] mx-auto mt-16 px-4 pb-12">
                <FrequentlyAsk faqs={pricingFAQs} title="Frequently asked questions" />
            </div>
            <YourBusiness />
            <div className="-mt-20 -mb-6">
                <Footer />
            </div>
        </div>
    );
};

export default PricingSection;