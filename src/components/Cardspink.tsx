import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import 'swiper/swiper-bundle.css';

const customNavigationStyles = `
  .custom-swiper-navigation {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 20px;
    padding: 0 10px;
  }
  
  .custom-swiper-navigation .slider_arrow {
    width: 60px;
    height: 60px;
    cursor: pointer;
    transition: transform 0.3s ease;
  }
  
  .custom-swiper-navigation .slider_arrow:hover {
    transform: scale(1.1);
  }
`;

const ShoeShelves = () => {
  const shoes = [
    {
      title: "Creative Analysis",
      description:
        "Agents that identify winning patterns, fix under performers, and generate scroll-stopping creative — automatically.",
      image:
        "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/6870036175fa2942fcd1afa0_img1.png",
      bgSize: "80%",
    },
    {
      title: " Customer Retention",
      description:
        "Agents that analyze what keeps customers coming back and create targeted campaigns that drive repeat purchases.",
      image:
        "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/687005eb9beabc61815bfd22_img2.png",
      bgSize: "75%",
    },
    {
      title: "Customer Acquisition",
      description:
        "Agents that analyze performance across every marketing touchpoint and tell you precisely how much to invest — and where — for maximum return.",
      image:
        "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/687006fe9a2799daf7dc8e84_img3.png",
      bgSize: "85%",
    },
    {
      title: "Website Conversion",
      description:
        "Agents that crawl every page, spotlight friction, and serve up precise fixes — so you can turn visitors into buyers, fast..",
      image:
        "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/6870070133a1c773c42b3874_img4.png",
      bgSize: "85%",
    },
  ];

  const leftArrowUrl = "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e3374653f9aa10d284eb12_Group%201321322937.svg";
  const rightArrowUrl = "https://cdn.prod.website-files.com/61bcbae3ae2e8ee49aa790b0/67e33745d4d09aeebc54ba8d_Group%201321322938.svg";

  return (
    <div className="w-full hidden lg:block px-6 py-12">
      <style>{customNavigationStyles}</style>
      <Swiper
        modules={[Navigation]}
        spaceBetween={30}
        slidesPerView={2}
        slidesPerGroup={2}
        loop={true}
        navigation={{
          prevEl: ".custom-swiper-prev",
          nextEl: ".custom-swiper-next",
        }}
        className="pb-14"
      >
        {shoes.map((shoe, index) => (
          <SwiperSlide key={index}>
            <div
              className="w-full min-h-[400px] rounded-[20px] px-10 py-16 bg-[#f3f8fe] bg-no-repeat bg-right-bottom shadow-md"
              style={{
                backgroundImage: `url('${shoe.image}')`,
                backgroundSize: shoe.bgSize,
              }}
            >
              <h3 className="font-inter text-4xl font-semibold mb-6">
                {shoe.title}
              </h3>
            <p className="text-gray-600 text-[1.125rem] font-semibold mb-6 leading-relaxed">
                {shoe.description}
              </p>
              <a
                href="#"
                className="font-graphik text-lg font-medium leading-[1.5em] text-blue-600"
              >
                Read More &rarr;
              </a>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="custom-swiper-navigation">
        <div className="custom-swiper-prev">
          <img
            src={leftArrowUrl}
            alt="Previous"
            className="slider_arrow"
          />
        </div>
        <div className="custom-swiper-next">
          <img src={rightArrowUrl} alt="Next" className="slider_arrow" />
        </div>
      </div>
    </div>
  );
};

export default ShoeShelves;