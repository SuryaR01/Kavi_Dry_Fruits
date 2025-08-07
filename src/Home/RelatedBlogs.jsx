


import React from "react";
import { MdArrowOutward } from "react-icons/md";
import Slider from "react-slick";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import hoverimg from "../assets/images/images/hero-slider/4.png";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Custom Arrow Components
const PrevArrow = ({ onClick }) => (
  <button
    className="p-2 rounded-full border border-green1 text-green1 hover:bg-green1 hover:text-white transition absolute -left-6 top-1/2 -translate-y-1/2 z-10"
    onClick={onClick}
  >
    <FaChevronLeft />
  </button>
);

const NextArrow = ({ onClick }) => (
  <button
    className="p-2 rounded-full border border-green1 text-green1 hover:bg-green1 hover:text-white transition absolute -right-6 top-1/2 -translate-y-1/2 z-10"
    onClick={onClick}
  >
    <FaChevronRight />
  </button>
);

const RelatedBlogs = () => {
  const newsData = [
    {
      id: 1,
      image: "/src/assets/images/images/hero-slider/1.png",
      date: "Jan 05, 2024",
      title: "Top 8 Amazing health benefits of Dry Fruits",
      description:
        "Nuts like almonds and walnuts are essential expensive as they are a good source beta...",
    },
    {
      id: 2,
      image: "/src/assets/images/images/hero-slider/2.png",
      date: "Jan 05, 2024",
      title: "Top 8 Amazing health benefits of Dry Fruits",
      description:
        "Nuts like almonds and walnuts are essential expensive as they are a good source beta...",
    },
    {
      id: 3,
      image: "/src/assets/images/images/hero-slider/3.png",
      date: "Jan 05, 2024",
      title: "Top 8 Amazing health benefits of Dry Fruits",
      description:
        "Nuts like almonds and walnuts are essential expensive as they are a good source beta...",
    },
    {
      id: 4,
      image: "/src/assets/images/images/hero-slider/5.png",
      date: "Jan 05, 2024",
      title: "Top 8 Amazing health benefits of Dry Fruits",
      description:
        "Nuts like almonds and walnuts are essential expensive as they are a good source beta...",
    },
    {
      id: 5,
      image: "/src/assets/images/images/hero-slider/7.png",
      date: "Jan 05, 2024",
      title: "Top 8 Amazing health benefits of Dry Fruits",
      description:
        "Nuts like almonds and walnuts are essential expensive as they are a good source beta...",
    },
    {
      id: 6,
      image: "/src/assets/images/images/hero-slider/8.png",
      date: "Jan 05, 2024",
      title: "Top 8 Amazing health benefits of Dry Fruits",
      description:
        "Nuts like almonds and walnuts are essential expensive as they are a good source beta...",
    },
  ];

  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 3 } },
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 400, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="bg-green4 pt-10 px-4 sm:px-6 lg:px-8 pb-10">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold mb-2">
          Latest Related <span className="text-green-600">News & Blogs</span>
        </h2>
        <div className="w-40 md:w-80 h-[2px] border-b-2 border-dashed border-green1 mx-auto mb-6" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <Slider {...settings}>
          {newsData.map((data) => (
            <div key={data.id} className="p-2">
              <div className="bg-white rounded-2xl shadow hover:shadow-lg transition group">
                <div className="relative overflow-hidden p-3">
                  <img
                    src={hoverimg}
                    alt="hover"
                    className="w-full h-60 object-cover rounded-2xl absolute top-0.5 left-0 opacity-0 hover:opacity-100 transition-all duration-300 brightness-50 group-hover:scale-95"
                  />
                  <img
                    src={data.image}
                    alt=""
                    className="w-full h-56 object-cover rounded-2xl"
                  />
                  <MdArrowOutward
                    size={50}
                    className="absolute top-8 right-8 text-white opacity-0 group-hover:opacity-90 bg-green1 p-1 rounded-full transition-all duration-500 border-white border-2"
                  />
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center text-sm text-gray-600 mb-2 border-b-2 border-dotted border-green1">
                    <p className="font-semibold">Kavi’s Dry Fruits</p>
                    <p className="flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-green1"></span>
                      {data.date}
                    </p>
                  </div>
                  <h3 className="font-bold text-base line-clamp-2 mb-2">
                    {data.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-2">
                    {data.description}
                  </p>
                  <a href="#" className="text-green1 font-semibold text-sm">
                    Read More
                  </a>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default RelatedBlogs;
