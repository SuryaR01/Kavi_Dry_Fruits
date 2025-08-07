import React from "react";
import bgimageleft from "../assets/images/images/Combo/copy-space-snacks-ramadan-day-celebration-removebg-preview (1).png";
import bgimageright from "../assets/images/images/Combo/top-view-food-assortment-with-copy-space-removebg-preview.png";
import SpHero from "../Shop/SpHero";
import OfferProducts from "./OfferProducts";

const Offer = () => {
  return (
    <>
      <SpHero title={"OFFERS"} />
      <div className=" flex justify-between bg-green3 relative h-">
        <div>
          <img src={bgimageleft} className="h-[150px] lg:h-[400px] w-auto  md:h-[350px] sm:h-[280px]" />
        </div>

        <div className="top-5 text-center z-10 max-w-xl absolute lg:top-[35%] lg:right-[32%] md:right-[25%] sm:top-[20%] sm:right-[34%] right-[3%] ">
          <h2 className="text-sm sm:text-2xl md:text-5xl font-bold text-green-700 md:mb-4 w-full">
            Limited Time Offers
          </h2>
          <p className="text-sm md:text-xl text-[#9d6e44] font-semibold sm:mb-6 ms:mt-5 mt-1 mb-1 ">
            Ends in 2 days!
          </p>
          <button className="text-sm px-2 py-1 bg-green-600 hover:bg-green-700 text-white md:text-lg: font-semibold sm:py-2 sm:px-6 rounded-md transition-all ">
            Shop Now
          </button>
        </div>

        <div className=" rotate-y-180">
          <img src={bgimageright} className="hidden sm:block lg:h-[400px] w-full md:h-[350px] pt-5" />
        </div>
      </div>
      <OfferProducts />
    </>
  );
};

export default Offer;
