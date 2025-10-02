import React from 'react';
import { pricingData } from './pricedata';

interface FeatureSection {
    heading: string | null;
    Heading2?: string | null;
    features: string[];
    customClass?: string;
}

interface PricingCard {
    title: string;
    price: string;
    description?: string;
    sections: FeatureSection[];
    customClass?: string;
}

interface PricingOption {
    [key: string]: PricingCard[];
}

interface PricingCardsProps {
    selectedGmv: string;
}

const PricingCards: React.FC<PricingCardsProps> = ({ selectedGmv }) => {
    // Map GMV tier to option key
    const gmvToOptionMap: { [key: string]: string } = {
        'tier-1': 'Option 1',
        'tier-2': 'Option 2',
        'tier-3': 'Option 3',
        'tier-4': 'Option 4',
        'tier-5': 'Option 5',
        'tier-6': 'Option 6',
        'tier-7': 'Option 7',
        'tier-8': 'Option 8',
        'tier-9': 'Option 9',
        'tier-10': 'Option 10',
        'tier-11': 'Option 11',
        'tier-12': 'Option 12',
        'tier-13': 'Option 13',


    };

    // Get the selected option based on GMV tier
    const selectedOptionKey = gmvToOptionMap[selectedGmv] || 'Option 1';
    const pricingOptions = pricingData as PricingOption;
    const cards: PricingCard[] = pricingOptions[selectedOptionKey] || [];

    return (
        <div className="mx-auto px-4 py-12">
            {selectedOptionKey === 'Option 1' ? (
                // For Option 1, keep the original grid layout
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {cards.map((card: PricingCard, index: number) => (
                        <div
                            key={index}
                            className="border border-gray-200 rounded-t-[20px] overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-gray-100"
                        >
                            {/* Card header with specified styling */}
                            <div className="card-content-wrap-free-card">
                                <div className="flex flex-col items-start  p-6 relative" style={{ minHeight: '400px' }}>
                                    {/* Special handling for Free card with vertical text */}
                                    {card.customClass === 'free-card-vertical' ? (
                                        <div className="flex items-center justify-center w-full h-full">
                                            <h3
                                                className="text-[27px] ml-27 font-bold text-[#0c70f2] leading-[30px] tracking-[-0.5px]"
                                                style={{ 
                                                    fontFamily: 'Inter, sans-serif', 
                                                    boxSizing: 'border-box',
                                                    writingMode: 'vertical-lr',
                                                    transform: 'rotate(180deg)'
                                                }}
                                            >
                                                {card.title}
                                            </h3>
                                        </div>
                                    ) : (
                                        <>
                                            {/* Title and Description Container */}
                                            <div className="w-full">
                                                <h3
                                                    className="text-[27px] font-bold text-[#0c70f2] leading-[30px] tracking-[-0.5px] mt-0 mb-0"
                                                    style={{ fontFamily: 'Inter, sans-serif', boxSizing: 'border-box' }}
                                                >
                                                    {card.title}
                                                </h3>

                                                {card.description && (
                                                    <p
                                                        className="text-[17px] font-normal leading-[20px] text-[#4b5363] mt-4"
                                                        style={{ fontFamily: 'Inter, sans-serif', boxSizing: 'border-box' }}
                                                    >
                                                        {card.description}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Price Container - Kept as absolute */}
                                            <div className="flex items-end absolute" style={{ top: '190px' }}>
                                                <div
                                                    className="text-[50px] font-bold leading-[50px] text-black"
                                                    style={{ fontFamily: 'Inter, sans-serif' }}
                                                >
                                                    {card.price}
                                                </div>
                                                <span
                                                    className="text-[15px] font-medium leading-[22px] text-[#1f2737] ml-1 self-end mb-1"
                                                    style={{ fontFamily: 'Inter, sans-serif', boxSizing: 'border-box' }}
                                                >
                                                    /month
                                                </span>
                                            </div>

                                            {/* Button Container - Kept as absolute */}
                                            <div className="absolute" style={{ top: '250px' }}>
                                                <button className="w-[290px] bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors">
                                                    Get Started
                                                </button>
                                            </div>

                                            {/* Features Container - Changed to relative positioning to avoid overlap */}
                                            <div className="w-full mt-48">
                                                {card.sections.map((section: FeatureSection, sectionIndex: number) => (
                                                    // Only render sections that have features or a heading
                                                    (section.heading || section.Heading2 || section.features.length > 0) && (
                                                        <div key={sectionIndex} className={`w-full mb-2 ${section.customClass || ''}`}>
                                                            {section.heading && (
                                                                <h4
                                                                    className={`text-[17px] leading-[25px] font-medium mt-3 mb-2 font-inter ${section.heading === "Marketing Mix Modeling" ? 'text-[#0c70f2]' : 'text-[#1f2737]'}`}
                                                                    style={{ fontFamily: 'Inter, sans-serif'} }
                                                                >
                                                                    {section.heading}
                                                                </h4>
                                                            )}
                                                            {section.Heading2 && (
                                                                <h2
                                                                    className="text-[17px] leading-[25px] font-medium text-[#1f2737] mt-3 mb-2 font-inter"
                                                                    style={{ fontFamily: 'Inter, sans-serif'} }
                                                                >
                                                                    {section.Heading2}
                                                                </h2>
                                                            )}
                                                            {section.features.length > 0 && (
                                                                <ul className="space-y-2">
                                                                    {section.features.map((feature: string, featureIndex: number) => (
                                                                        <li key={featureIndex} className="flex items-start">
                                                                            <img
                                                                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e52e7f1403dac1844c3bfa_Check--Streamline-Core.svg%20(1).svg"
                                                                                alt="Included feature"
                                                                                className="h-5 w-5 mr-2 mt-0.5"
                                                                            />
                                                                            <span
                                                                                className="text-[17px] font-normal leading-[25px] text-[#4b5363]"
                                                                                style={{ fontFamily: 'Inter, sans-serif' }}
                                                                            >
                                                                                {feature}
                                                                            </span>
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            )}
                                                        </div>
                                                    )
                                                ))}
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                // For Options 2-12, display all cards in one row with gaps
                <div className="flex gap-4">
                    {cards.map((card: PricingCard, index: number) => (
                        <div
                            key={index}
                            className={`border border-gray-200 rounded-t-[20px] overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-gray-100 ${card.customClass === 'free-card-vertical' ? 'w-1/5' : 'w-3/5'}`}
                        >
                            {/* Card header with specified styling */}
                            <div className="card-content-wrap-free-card">
                                <div className="flex flex-col items-start  p-6 relative" style={{ minHeight: '400px' }}>
                                    {/* Special handling for Free card with vertical text */}
                                    {card.customClass === 'free-card-vertical' ? (
                                        <div className="flex items-center justify-center w-full h-full">
                                            <h3
                                                className="text-[27px] font-bold ml-5 text-[#0c70f2] leading-[30px] tracking-[-0.5px]"
                                                style={{ 
                                                    fontFamily: 'Inter, sans-serif', 
                                                    boxSizing: 'border-box',
                                                    writingMode: 'vertical-lr',
                                                    transform: 'rotate(180deg)'
                                                }}
                                            >
                                                {card.title}
                                            </h3>
                                        </div>
                                    ) : (
                                        <>
                                            {/* Title and Description Container */}
                                            <div className="w-full">
                                                <h3
                                                    className="text-[27px] font-bold text-[#0c70f2] leading-[30px] tracking-[-0.5px] mt-0 mb-0"
                                                    style={{ fontFamily: 'Inter, sans-serif', boxSizing: 'border-box' }}
                                                >
                                                    {card.title}
                                                </h3>

                                                {card.description && (
                                                    <p
                                                        className="text-[17px] font-normal leading-[20px] text-[#4b5363] mt-4"
                                                        style={{ fontFamily: 'Inter, sans-serif', boxSizing: 'border-box' }}
                                                    >
                                                        {card.description}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Price Container - Kept as absolute */}
                                            <div className="flex items-end absolute" style={{ top: '190px' }}>
                                                <div
                                                    className="text-[50px] font-bold leading-[50px] text-black"
                                                    style={{ fontFamily: 'Inter, sans-serif' }}
                                                >
                                                    {card.price}
                                                </div>
                                                <span
                                                    className="text-[15px] font-medium leading-[22px] text-[#1f2737] ml-1 self-end mb-1"
                                                    style={{ fontFamily: 'Inter, sans-serif', boxSizing: 'border-box' }}
                                                >
                                                    /month
                                                </span>
                                            </div>

                                            {/* Button Container - Kept as absolute */}
                                            <div className="absolute" style={{ top: '250px' }}>
                                                <button className="w-[290px] bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors">
                                                    Get Started
                                                </button>
                                            </div>

                                            {/* Features Container - Changed to relative positioning to avoid overlap */}
                                            <div className="w-full mt-48">
                                                {card.sections.map((section: FeatureSection, sectionIndex: number) => (
                                                    // Only render sections that have features or a heading
                                                    (section.heading || section.Heading2 || section.features.length > 0) && (
                                                        <div key={sectionIndex} className={`w-full mb-2 ${section.customClass || ''}`}>
                                                            {section.heading && (
                                                                <h4
                                                                    className={`text-[17px] leading-[25px] font-medium mt-3 mb-2 font-inter ${section.heading === "Marketing Mix Modeling" ? 'text-[#0c70f2]' : 'text-[#1f2737]'}`}
                                                                    style={{ fontFamily: 'Inter, sans-serif'} }
                                                                >
                                                                    {section.heading}
                                                                </h4>
                                                            )}
                                                            {section.Heading2 && (
                                                                <h2
                                                                    className="text-[17px] leading-[25px] font-medium text-[#1f2737] mt-3 mb-2 font-inter"
                                                                    style={{ fontFamily: 'Inter, sans-serif'} }
                                                                >
                                                                    {section.Heading2}
                                                                </h2>
                                                            )}
                                                            {section.features.length > 0 && (
                                                                <ul className="space-y-2">
                                                                    {section.features.map((feature: string, featureIndex: number) => (
                                                                        <li key={featureIndex} className="flex items-start">
                                                                            <img
                                                                                src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e52e7f1403dac1844c3bfa_Check--Streamline-Core.svg%20(1).svg"
                                                                                alt="Included feature"
                                                                                className="h-5 w-5 mr-2 mt-0.5"
                                                                            />
                                                                            <span
                                                                                className="text-[17px] font-normal leading-[25px] text-[#4b5363]"
                                                                                style={{ fontFamily: 'Inter, sans-serif' }}
                                                                            >
                                                                                {feature}
                                                                            </span>
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            )}
                                                        </div>
                                                    )
                                                ))}
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default PricingCards;