import { useEffect } from 'react';

interface MarketingLink {
    href: string;
    imgSrc: string;
    title: string;
    imgWidth?: string;
    imgHeight?: string;
    description?: string;
}

const IdentitySection: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const marketingLinks: MarketingLink[] = [
        {
            href: "/triple-pixel",
            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e66fc4f8a519e54811758d_noun-real-time-4603638%201%20(1).svg",
            title: "Real-time data",
            imgWidth: "w-10",
            imgHeight: "h-10",
            description: "Synced every 15 minutes (or less)."
        },
        {
            href: "/triple-pixel",
            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e66f43d33f23ccd886b6ac_Vector%20(49).svg",
            title: "Industry benchmarks",
            imgWidth: "w-10",
            imgHeight: "h-10",
            description: "Access the largest benchmark data set in the market."
        },
        {
            href: "/triple-pixel",
            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e66f42748edbc78e9e8406_Group%201321322870%20(1).svg",
            title: "One-click integrations",
            imgWidth: "w-10",
            imgHeight: "h-10",
            description: "Integrations with your ecommerce store and top platforms across your entire tech stack."
        },
        {
            href: "/triple-pixel",
            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e66f432754ae34aa2f2055_Group%20(15).svg",
            title: "On-the-go access",
            imgWidth: "w-10",
            imgHeight: "h-10",
            description: "Insights in your pocket with the Triple Whale mobile app."
        },
        {
            href: "/triple-pixel",
            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67ebfc1b0ba2aa1151e74b7b_Group%201321322871.webp",
            title: "Fully-managed data warehouse",
            imgWidth: "w-10",
            imgHeight: "h-10",
            description: "Personalize experiences to boost engagement."
        },
        {
            href: "/triple-pixel",
            imgSrc: "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e66f42ec2228c421c2ea15_Group%201321322872%20(1).svg",
            title: "Moby Chat, your AI analyst",
            imgWidth: "w-10",
            imgHeight: "h-10",
            description: "Let Moby do the digging—get insights, dashboards, visualizations, and support, depending on your plan."
        },
    ];

    return (
        <div className="w-full">
            <div className="max-w-[1680px] mx-auto py-6 md:py-12 px-4 md:px-6 lg:px-8">
                <h1 
                    className="heading_h2"
                    style={{
                        color: "#111314",
                        letterSpacing: "-0.02em",
                        marginTop: 0,
                        marginBottom: 0,
                        fontFamily: "Inter, sans-serif",
                        fontSize: "1.875rem",
                        fontWeight: 700
                    }}
                >
                    Included in every plan
                </h1>
                
                {/* Cards Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                    {marketingLinks.slice(0, 6).map((link: MarketingLink, index: number) => (
                        <a
                            key={index}
                            href={link.href}
                            className="bg-gray-100 rounded transition-all duration-300 w-full min-h-[7.15rem] "
                            style={{
                                display: "grid",
                                gridTemplateColumns: ".25fr 1.75fr",
                                gridAutoColumns: "1fr",
                                justifyContent: "flex-start",
                                alignItems: "center",
                                gridColumnGap: "5rem",
                                gridRowGap: "5rem",
                                gridTemplateRows: "auto",
                                minHeight: "140px",
                                padding: "1.875rem 3rem 1.875rem 4rem"
                            }}
                        >
                            <img
                                src={link.imgSrc}
                                loading="lazy"
                                alt={link.title}
                                className={`${link.imgWidth || "w-10"} ${link.imgHeight || "h-10"} flex-shrink-0`}
                            />
                            <div style={{ textAlign: "left" }}>
                                <h4
                                    style={{
                                        color: "#1f2737",
                                        fontSize: "1.5625rem",
                                        lineHeight: "2.125rem",
                                        fontWeight: 700,
                                        margin: 0,
                                        fontFamily: "Inter, sans-serif",
                                        letterSpacing: "-0.02em"
                                    }}
                                >
                                    {link.title}
                                </h4>
                                <p
                                    style={{
                                        color: "#000",
                                        fontFamily: "Inter, sans-serif",
                                        fontSize: "1rem",
                                        lineHeight: "1.5rem",
                                        
                                    }}
                                >
                                    {link.description}
                                </p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default IdentitySection;