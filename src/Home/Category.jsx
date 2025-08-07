


import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa";
import background from "../assets/images/images/offer-side-bg1.png";
import almonds from "../assets/images/images/Category/p1.png";
import cashews from "../assets/images/images/Category/p8.png";
import dates from "../assets/images/images/Category/p3.png";
import raisins from "../assets/images/images/Category/p4.png";
import pistachios from "../assets/images/images/Category/p5.png";
import mixed from "../assets/images/images/Category/p6.png";

const PrevArrow = (props) => {
  const { className, onClick, style } = props;
  return (
    <div
      className={`${className} !flex !items-center !justify-center !rounded-full !w-10 !h-10 !z-10 !left-[-20px]`}
      onClick={onClick}
      style={{ ...style }}
    >
      <FaChevronLeft className="text-green-600 text-xl" />
    </div>
  );
};

const NextArrow = (props) => {
  const { className, onClick, style } = props;
  return (
    <div
      className={`${className} !flex !items-center !justify-center !rounded-full !w-10 !h-10 !z-10 !right-[-20px]`}
      onClick={onClick}
      style={{ ...style }}
    >
      <FaChevronRight className="text-green-600 text-xl" />
    </div>
  );
};

const categories = [
  { name: "Almonds", image: dates, hoverImg: raisins },
  { name: "Cashews", image: dates, hoverImg: raisins },
  { name: "Dates", image: dates, hoverImg: raisins },
  { name: "Raisins", image: dates, hoverImg: raisins },
  { name: "Pistachios", image: dates, hoverImg: raisins },
  { name: "Mixed Dry Fruits", image: dates, hoverImg: raisins },
];

const Category = () => {
  const [hoverIndex, setHoverIndex] = useState(null);

  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    speed: 600,
    slidesToShow: 6,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 4 } },
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="relative bg-white py-12 overflow-hidden">
      <img src={background} alt="img" className="absolute w-[40%] top-0 -left-90" />

      <div
        className="absolute left-0 top-0 bottom-0 w-24 bg-no-repeat bg-contain bg-left z-0"
        style={{
          backgroundImage: "url('/src/assets/images/Category/left-decor.png')",
        }}
      />

      <h2 className="text-2xl font-bold text-center mb-10 relative z-10">
        Our <span className="text-green-600">Category</span>
        <div className="w-[16%] h-[2px] border-b-2 border-dashed border-green-600 mt-5 mx-auto"></div>
      </h2>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <Slider {...settings}>
          {categories.map((item, index) => (
            <div
              key={index}
              className="px-4 group"
              onMouseEnter={() => setHoverIndex(index)}
              onMouseLeave={() => setHoverIndex(null)}
            >
              <div className="flex flex-col items-center text-center">
                <div>
                  <img
                    src={hoverIndex === index ? item.hoverImg : item.image}
                    alt={item.name}
                    className="w-[110px] h-[110px] object-contain mb-0 transition-all hover:-translate-y-2 duration-300"
                  />
                </div>

                <div className="relative h-24 w-36 flex items-start justify-center -mt-6">
                  <svg
                    width="100%"
                    height="100%"
                    viewBox="0 0 200 100"
                    className="absolute -top-8 left-0 rotate-180"
                  >
                    <path
                      d="M0,100 A100,100 0 0,1 200,100"
                      stroke="#3DA35D"
                      strokeWidth="3"
                      fill="none"
                    />
                    <circle
                      cx="0"
                      cy="100"
                      r="6"
                      fill="#3DA35D"
                      stroke="white"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="200"
                      cy="100"
                      r="6"
                      fill="#3DA35D"
                      stroke="white"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>

                <p className="font-semibold text-black text-lg -mt-3">{item.name}</p>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Category;
