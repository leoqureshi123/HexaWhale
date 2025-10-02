import React, { useState } from 'react';

// Data structure for the comparison table
const comparisonData = {
    plans: ['Features', 'Free', 'Starter', 'Advanced', 'Professional'],
    features: [
        {
            group: 'Core Features',
            items: [
                { name: 'Commerce Platforms', description: 'Out-of-the-box integrations  to Shopify, BigCommerce, WooCommerce, and Stripe', availability: [true, true, true, true] },
                { name: 'Data-In API', description: 'Connect any source to Triple Whale — ingest ads, orders, subscriptions, products, post-purchase survey data, and more', availability: [true, true, true, true] },
                { name: 'Real-Time Data Refresh', description: 'Updated every 15 minutes', availability: [true, true, true, true] },
                { name: 'Mobile App', description: 'All your business answers, in the palm of your hand', availability: [true, true, true, true] },
                { name: 'Industry Benchmarks', description: 'Access the largest benchmark data set in the market.', availability: [true, true, true, true] },
                { name: 'Moby Chat', description: 'Chat with your data to get instant answers, insights, visualizations, and dashboards', availability: [false, true, true, true] },
                { name: 'Users', description: 'Add stakeholders from across your entire organization', availability: ['10', 'Unlimited', 'Unlimited', 'Unlimited'] },
                { name: 'Lookback Window', description: 'Review historical data to analyze past performance and trends', availability: ['12 Months', 'Unlimited', 'Unlimited', 'Unlimited'] },
                { name: 'Multi-Store Reporting', description: 'Analyze store performance across all your locations', availability: [false, false, true, true] },
                { name: 'Data-Out API', description: 'Sync your data outbound at scale via API', availability: [false, false, true, true] },
            ]
        },
        {
            group: 'Measurement',
            items: [
                {
                    name: "Post-Purchase Survey",
                    description: "Integrate with Triple Whale's native post-purchase survey to get zero-party data",
                    availability: ['Light version', true, true, true],
                },
                {
                    name: 'Multi-touch Attribution',
                    description: 'See every touchpoint across your customers’ entire journey leading to purchase with our Triple Pixel',

                    availability: [false, true, true, true]
                },
                {
                    name: '6 Attribution Models',
                    description: 'Triple Attribution + FB Views, Linear All, Linear Paid, First Click, and Last Click ',
                    availability: ['Light version(first and last-click)', true, true, true]
                },
                {
                    name: "Post-Purchase Survey",
                    description: "Integrate with Triple Whale's native post-purchase survey to get zero-party data",
                    availability: ['Light version', true, true, true],
                },
                {
                    name: 'Multi-touch Attribution',
                    description: 'See every touchpoint across your customers’ entire journey leading to purchase with our Triple Pixel',

                    availability: [false, true, true, true]
                },
                {
                    name: '6 Attribution Models',
                    description: 'Triple Attribution + FB Views, Linear All, Linear Paid, First Click, and Last Click ',
                    availability: ['Light version(first and last-click)', true, true, true]
                },
                {
                    name: "Total Impact Attribution",
                    description: "Comprehensive, cutting-edge marketing attribution model that leverages first-party data and Post-Purchase Survey data, powered by machine learning and AI",
                    availability: [false, true, true, true],
                },
                {
                    name: '5 Lookback Windows',
                    description: '1 day, 7 day, 14 day, 28 Day, and Lifetime',

                    availability: ['Light version(lifetime only)', true, true, true]
                },


                {
                    name: 'All Ad Channels',
                    description: 'Triple Attribution + FB Views, Linear All, Linear Paid, First Click, and Last Click ',
                    availability: ['Light version(channels in black)', true, true, true]
                },

                {
                    name: 'Email & SMS',
                    description: 'Connect with Klaviyo and Yotpo Email + SMS campaigns and flows ',
                    availability: [true, true, true, true]
                },

                {
                    name: 'Ad Budget Management',
                    description: 'Manage Meta ad status and budget from within Triple Whale ',
                    availability: [false, true, true, true]
                },

                {
                    name: 'Influencer & Affiliate Tracking',
                    description: 'Integrate with influencer and affiliate platforms to analyze affluencer data and incorporate within attribution',

                    availability: ['Light version(channels in black)', true, true, true]
                },

                {
                    name: 'Reviews Integrations (Yotpo & Okendo)',
                    description: 'Integrate with Yotpo & Okendo to bring Reviews data directly in Triple Whale ',
                    availability: [false, false, true, true]
                },

                {
                    name: 'Subscription Data',
                    description: 'Integrate with Recharge and Skio to split out subscription data directly in Triple Whale ',
                    availability: [false, true, true, true]
                },

                {
                    name: 'Marketing Mix Modeling (MMM)',
                    description: ' Optimize your marketing budget for maximum performance. Our AI models recommend the best budget allocation by channel and campaign, so you can scale revenue most efficiently',

                    availability: [false, false, false, true]
                },





            ]


        },
        {
            group: 'Business Intelligence',
            items: [
                {
                    name: 'Summary Dashboard',
                    description: 'View a real-time snapshot of your business performance by centralizing key metrics into one dashboard',
                    availability: [true, true, true, true]
                },

                {
                    name: 'Shipping & Fufillment',
                    description: 'Connect with ShipBob or ShipStation to factor in shipping and fulfillment costs',
                    availability: [true, true, true, true]
                },

                {
                    name: 'Basic Website Analytics',
                    description: 'Get access to basic web analytics metrics including Conversion Rate, New Users, Sessions, Pages, and more',
                    availability: [true, true, true, true]
                },

                {
                    name: 'Amazon Marketplace Data',
                    description: 'Pull Amazon sales, ad spend, and performance into Triple Whale',
                    availability: [true, true, true, true]
                },

                {
                    name: 'Automated Reports',
                    description: 'Schedule reports to send automatically to email or Slack',
                    availability: [false, true, true, true]
                },

                {
                    name: 'Custom Metric Builder',
                    description: 'Build and track custom metrics with our no- code metric builder',
                    availability: [false, true, true, true]
                },

                {
                    name: 'Customer Experience',
                    description: 'Pre-configured analysis of your Gorgias metrics',
                    availability: [false, true, true, true]
                },

                {
                    name: 'Advanced Facebook Data',
                    description: 'Dive deeper into your Meta audience performance with additional breakdowns for geography, gender, and device',
                    availability: [false, true, true, true]
                },

                {
                    name: 'No-Code Dashboard Builder',
                    description: 'Drag and drop your key metrics to build out your dashboard',
                    availability: [false, false, true, true]
                },

                {
                    name: 'CSV Export',
                    description: 'Automated or on-demand data export to Google Sheets or CSV',
                    availability: [false, false, true, true]
                },

                {
                    name: 'Shipping & Fufillment',
                    description: 'Connect with ShipBob or ShipStation to factor in shipping and fulfillment costs',
                    availability: [true, true, true, true]
                },

                {
                    name: 'Dashboard Template Library ',
                    description: '(templates are gated on template- level)Choose from 50+ dashboard templates including creative performance, product usage, customer lifetime value, influencer insights, and more',
                    availability: [true, true, true, true]
                },

                {
                    name: 'Segment Builder',
                    description: 'Unlock deep customer analysis through Custom Segments',
                    availability: [false, false, true, true]
                },

                {
                    name: 'Cohort Analysis ',
                    description: 'Track customer retention and LTV over time and filter by segments',
                    availability: [false, false, true, true]
                },


                {
                    name: 'Product Analysis',
                    description: 'Analyze your entire product catalog — by category, item, and SKU-level. Includes product-level ROAS, LTV, and more, so you can make smarter merchandising and inventory decisions',
                    availability: [false, false, true, true]
                },

                {
                    name: 'Creative Analysis ',
                    description: 'Optimize your marketing budget for maximum performance. Our AI models recommend the best budget allocation by channel and campaign, so you can scale revenue most efficiently',
                    availability: [false, false, true, true]
                },


                {
                    name: 'Custom Dashboard Allottment',
                    description: 'Access and query your data directly with a SQL Editor',
                    availability: [false, false, 'unlimited', 'unlimited']
                },

                {
                    name: 'SQL Editor ',
                    description: '(templates are gated on template- level)Choose from 50+ dashboard templates including creative performance, product usage, customer lifetime value, influencer insights, and more',
                    availability: [false, false, false, true]
                },

                {
                    name: 'Data Warehouse Sync ',
                    description: 'Easily export Triple Whale data to BigQuery & Snowflake, through customizable automations',
                    availability: [false, 'Add-on', 'Add-on', 'Add-on']
                },








            ]

        },

        {
            group: 'Data Activation',
            items: [
                { name: 'Sonar Optimize', description: 'Optimize Meta performance with enriched first- party customer and conversion data via conversion API integrations', availability: [false, false, true, true] },

            ]
        },
        {
            group: 'Support',
            items: [
                {
                    name: 'Moby Support Agent',
                    description: 'Access help center answers instantly with chat automation',
                    availability: [true, true, true, true]
                },


                {
                    name: 'Live Chat',
                    description: 'Get live support Monday - Friday from 5am – 5pm EST',
                    availability: [false, true, true, true]
                },

                {
                    name: 'Unlimited Access to Customer Success',
                    description: 'Available for brands with GMV of $1M+',
                    availability: [false, false, true, true]
                },



                {
                    name: 'Dedicated Customer Success Manager',
                    description: 'Available for brands with GMV of $1M+',
                    availability: [false, false, true, true]
                },


                {
                    name: 'Dedicated Implementation Specalists',
                    description: 'Get live support Monday - Friday from 5am – 5pm EST',
                    availability: [false, true, true, true]
                },

                {
                    name: 'White-Glove Data Science',
                    description: 'Want to get in-the-weeds but don\'t have bandwidth? Leverage our team of data scientists to build custom analyses and visualizations across any dataset.',
                    availability: [false, 'Add-on', 'Add-on', 'Add-on']
                },




            ]
        },
    ]
};

const ComparisonPricing = () => {
    const { plans, features } = comparisonData;
    const [expandedGroups, setExpandedGroups] = useState<{ [key: string]: boolean }>({});

    const toggleGroup = (groupName: string) => {
        setExpandedGroups(prev => ({
            ...prev,
            [groupName]: !prev[groupName]
        }));
    };

    return (
        <div className="w-full min-h-screen bg-gray-50 py-12 px-0">
            <div className="w-full max-w-full">
                {/* Heading */}


                {/* Component Start - Main Table Container */}
                <div className="flex flex-col w-full bg-white">

                    {/* --- Header (Plan Names) --- */}
                    {/* Desktop Header */}
                    <div className="hidden sm:flex items-center h-20 px-4 border-b border-gray-300 bg-sky-200">
                        <div className="w-1/5 text-left pl-4">
                            <h3
                                className="heading_h3"
                                style={{
                                    fontSize: "1.5625rem",
                                    fontWeight: 700,
                                    lineHeight: "2.25rem",
                                    color: "#232323",
                                    fontFamily: "Inter, sans-serif",
                                }}
                            >
                                Features
                            </h3>
                        </div>
                        <div className="w-4/5 flex justify-end space-x-10 pr-10">
                            {plans.slice(1).map((plan, index) => (
                                <h3
                                    key={index}
                                    className="heading_h3 min-w-[200px] text-right"
                                    style={{
                                        fontSize: "1.5625rem",
                                        fontWeight: 700,
                                        lineHeight: "2.25rem",
                                        color: "#232323",
                                        fontFamily: "Inter, sans-serif",
                                    }}
                                >
                                    {plan}
                                </h3>
                            ))}
                        </div>
                    </div>

                    {/* Mobile Header */}
                    <div className="sm:hidden flex flex-col border-b border-gray-300 bg-sky-200">
                        <div className="py-4 px-4">
                            <h3
                                className="heading_h3 text-left"
                                style={{
                                    fontSize: "1.5625rem",
                                    fontWeight: 700,
                                    lineHeight: "2.25rem",
                                    color: "#232323",
                                    fontFamily: "Inter, sans-serif",
                                }}
                            >
                                Features
                            </h3>
                        </div>
                        <div className="flex overflow-x-auto px-4 pb-4 -mx-2">
                            {plans.slice(1).map((plan, index) => (
                                <h3
                                    key={index}
                                    className="heading_h3 min-w-[120px] text-center mx-2"
                                    style={{
                                        fontSize: "1.1rem",
                                        fontWeight: 700,
                                        color: "#232323",
                                        fontFamily: "Inter, sans-serif",
                                    }}
                                >
                                    {plan}
                                </h3>
                            ))}
                        </div>
                    </div>

                    {/* --- Feature Groups and Items --- */}
                    {features.map((group, groupIndex) => (
                        <React.Fragment key={groupIndex}>
                            {/* Feature Group Header */}
                            <div className="flex items-center justify-between min-h-[80px] px-6 bg-white border-y border-gray-300 cursor-pointer" onClick={() => toggleGroup(group.group)}>
                                <div
                                    className="font-bold heading_h3 py-4"
                                    style={{
                                        fontSize: "1.5625rem",
                                        fontWeight: 700,
                                        lineHeight: "2.25rem",
                                        color: "#232323",
                                        fontFamily: "Inter, sans-serif",
                                    }}
                                >
                                    {group.group}
                                </div>
                                <img
                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e52d328f9d37ff0b5e55fd_Vector%2051.svg"
                                    alt="Toggle"
                                    className={`w-4 h-4 transition-transform duration-200 ${expandedGroups[group.group] ? 'rotate-90' : ''}`}
                                    style={{
                                        transform: expandedGroups[group.group]
                                            ? 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(90deg) skew(0deg)'
                                            : 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg)',
                                        transformStyle: 'preserve-3d'
                                    }}
                                />
                            </div>

                            {/* Feature Items - Desktop View */}
                            {expandedGroups[group.group] && (
                                <>
                                    <div className="hidden sm:block">
                                        {group.items.map((feature, itemIndex) => (
                                            <div key={itemIndex} className="flex items-center min-h-[80px] px-4 border-b border-gray-200">
                                                <div className="w-1/5 text-left pl-4">
                                                    <div
                                                        className="text-sm text-gray-600"
                                                        style={{
                                                            boxSizing: "border-box",
                                                            color: "rgb(0, 0, 0)",
                                                            fontFamily: "Inter, sans-serif",
                                                            fontSize: "20px",
                                                            fontWeight: 700,
                                                            lineHeight: "40px",
                                                            marginBottom: "1px",
                                                            marginTop: "0px"
                                                        }}
                                                    >
                                                        {feature.name}
                                                    </div>
                                                    <div
                                                        style={{
                                                            boxSizing: "border-box",
                                                            color: "rgb(0, 0, 0)",
                                                            fontFamily: "Inter, sans-serif",
                                                            fontSize: "14px",
                                                            fontWeight: 400,
                                                            lineHeight: "18px",
                                                            marginBottom: "0px",
                                                            marginTop: "0px",
                                                            wordWrap: "break-word",
                                                            overflowWrap: "break-word",
                                                            width: "100%",
                                                            display: "block",
                                                            minHeight: "36px",
                                                            whiteSpace: "normal",
                                                            maxWidth: "none"
                                                        }}
                                                        dangerouslySetInnerHTML={{ __html: feature.description }}
                                                    ></div>
                                                </div>
                                                <div className="w-4/5 flex justify-end space-x-12 pl-24">
                                                    {feature.availability.map((isAvailable, availabilityIndex) => (
                                                        <div key={availabilityIndex} className="min-w-[170px] flex justify-start items-center">
                                                            {isAvailable === true ? (
                                                                <img
                                                                    src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e52e7f1403dac1844c3bfa_Check--Streamline-Core.svg%20(1).svg"
                                                                    loading="lazy"
                                                                    alt=""
                                                                    className="w-6 h-6 ml-7"
                                                                />
                                                            ) : isAvailable === false ? (
                                                                <div className="text-gray-400">-</div>
                                                            ) : (
                                                                <div
                                                                    style={{
                                                                        boxSizing: "border-box",
                                                                        color: "rgb(35, 35, 35)",
                                                                        fontFamily: "Inter, sans-serif",
                                                                        fontSize: "18px",
                                                                        lineHeight: "22px"
                                                                    }}
                                                                >
                                                                    {isAvailable}
                                                                </div>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Feature Items - Mobile View */}
                                    <div className="sm:hidden">
                                        {group.items.map((feature, itemIndex) => (
                                            <div key={itemIndex} className="border-b border-gray-200">
                                                <div className="py-4 px-4">
                                                    <div
                                                        className="text-sm text-gray-600"
                                                        style={{
                                                            boxSizing: "border-box",
                                                            color: "rgb(0, 0, 0)",
                                                            fontFamily: "Inter, sans-serif",
                                                            fontSize: "20px",
                                                            fontWeight: 700,
                                                            lineHeight: "40px",
                                                            marginBottom: "1px",
                                                            marginTop: "0px"
                                                        }}
                                                    >
                                                        {feature.name}
                                                    </div>
                                                    <div
                                                        style={{
                                                            boxSizing: "border-box",
                                                            color: "rgb(0, 0, 0)",
                                                            fontFamily: "Inter, sans-serif",
                                                            fontSize: "14px",
                                                            fontWeight: 400,
                                                            lineHeight: "18px",
                                                            marginBottom: "0px",
                                                            marginTop: "0px",
                                                            wordWrap: "break-word",
                                                            overflowWrap: "break-word",
                                                            width: "100%",
                                                            display: "block",
                                                            minHeight: "36px",
                                                            whiteSpace: "normal",
                                                            maxWidth: "none"
                                                        }}
                                                        dangerouslySetInnerHTML={{ __html: feature.description }}
                                                    ></div>
                                                </div>
                                                <div className="flex overflow-x-auto px-4 pb-4 -mx-2">
                                                    {feature.availability.map((isAvailable, availabilityIndex) => (
                                                        <div key={availabilityIndex} className="min-w-[120px] flex flex-col items-center mx-2">
                                                            <div className="mb-2 text-sm font-medium">
                                                                {plans[availabilityIndex + 1]}
                                                            </div>
                                                            <div className="flex justify-center items-center h-8">
                                                                {isAvailable === true ? (
                                                                    <img
                                                                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e52e7f1403dac1844c3bfa_Check--Streamline-Core.svg%20(1).svg"
                                                                        loading="lazy"
                                                                        alt=""
                                                                        className="w-6 h-6"
                                                                    />
                                                                ) : isAvailable === false ? (
                                                                    <div className="text-gray-400">-</div>
                                                                ) : (
                                                                    <div
                                                                        style={{
                                                                            boxSizing: "border-box",
                                                                            color: "rgb(35, 35, 35)",
                                                                            fontFamily: "Inter, sans-serif",
                                                                            fontSize: "18px",
                                                                            lineHeight: "22px"
                                                                        }}
                                                                    >
                                                                        {isAvailable}
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </React.Fragment>
                    ))}



                </div>

            </div>
            {/* Full Section with one background */}
            <div
                className="w-full px-0 pb-16"
                style={{
                    backgroundImage: "linear-gradient(#ecfeff, #f4f6f880)",
                }}
            >
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left column - "Try Triple Whale For Free" */}
                    <div className="w-full lg:w-1/2 h-full text-start">
                        <h2
                            className="text-[50px] font-bold leading-[56px] -mt-15 tracking-[-1px] text-[#111314] m-0 pt-16 px-6"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            Try Triple Whale For Free
                        </h2>

                        <p
                            className="text-[20px] font-medium leading-[30px] text-[#111314] mt-4 mb-7 px-6"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            Real-time insights into your key business KPIs, <br /> unified across all
                            channels.
                        </p>

                        <a
                            href="#"
                            className="bg-[#0c70f2] text-white rounded-[6.39px] px-6 py-2.5 text-[15px] font-medium shadow-sm hover:opacity-90 transition-colors inline-block mx-6 mb-16"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            Try for free
                        </a>
                    </div>

                    {/* Right column - Checklist with 2 columns */}
                    <div className="w-full lg:w-1/2 h-full pt-16 px-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Left side items */}
                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <img
                                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e46b48d061d1fa4d0a4c82_Check--Streamline-Core.svg.svg"
                                        alt="check"
                                        className="w-5 h-5 mt-0.5 flex-shrink-0"
                                    />
                                    <p className="text-[18px] leading-[25px] text-[#111314] m-0"

                                        style={{ fontFamily: "Inter, sans-serif" }}>
                                        10 users
                                    </p>
                                </div>

                                <div className="flex items-start gap-3">
                                    <img
                                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e46b48d061d1fa4d0a4c82_Check--Streamline-Core.svg.svg"
                                        alt="check"
                                        className="w-5 h-5 mt-0.5 flex-shrink-0"
                                    />
                                    <p className="text-[18px] leading-[25px] text-[#111314] m-0"
                                        style={{ fontFamily: "Inter, sans-serif" }}>
                                        Benchmarks
                                    </p>
                                </div>

                                <div className="flex items-start gap-3">
                                    <img
                                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e46b48d061d1fa4d0a4c82_Check--Streamline-Core.svg.svg"
                                        alt="check"
                                        className="w-5 h-5 mt-0.5 flex-shrink-0"
                                    />
                                    <p className="text-[18px] leading-[25px] text-[#111314] m-0"
                                        style={{ fontFamily: "Inter, sans-serif" }}>
                                        Core paid and owned channels
                                    </p>
                                </div>
                            </div>

                            {/* Right side items */}
                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <img
                                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e46b48d061d1fa4d0a4c82_Check--Streamline-Core.svg.svg"
                                        alt="check"
                                        className="w-5 h-5 mt-0.5 flex-shrink-0"
                                    />
                                    <p className="text-[18px] leading-[25px] text-[#111314] m-0"
                                        style={{ fontFamily: "Inter, sans-serif" }}>
                                        12-month look back
                                    </p>
                                </div>

                                <div className="flex items-start gap-3">
                                    <img
                                        src="https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e46b48d061d1fa4d0a4c82_Check--Streamline-Core.svg.svg"
                                        alt="check"
                                        className="w-5 h-5 mt-0.5 flex-shrink-0"
                                    />
                                    <p className="text-[18px] leading-[25px] text-[#111314] m-0"
                                        style={{ fontFamily: "Inter, sans-serif" }}>
                                        First- and last-click attribution
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ComparisonPricing;