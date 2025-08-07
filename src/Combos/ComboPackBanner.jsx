
import React from 'react';
import { Link } from 'react-router-dom';
import comboLeft from '../assets/images/images/Combo/various-dried-fruits-dates-plums-raisins-figs.png';
import comboRight from '../assets/images/images/Combo/box-nuts-spices-wooden-table.png'; 
import SpHero from '../Shop/SpHero';
import ComboProduct from './ComboProduct';

const ComboPackBanner = () => {
  return (
    <>
      <SpHero title={"Combos"} curpage={"Combos"} />
      <div className="relative bg-green3 h-[60vh] py-10 px-4 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden rounded-2xl shadow-lg">

        {/* Left Side Image */}
        <img
          src={comboLeft}
          alt="Combo Left"
          className="w-32 sm:w-44 md:w-52 lg:w-100 h-auto object-contain absolute top-0 left-0 rotate-y-180 z-0"
        />

        {/* Content */}
        <div className="relative z-10 text-center max-w-md sm:max-w-lg md:max-w-xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-700 mb-4">
            Combo Packs for Gifting <br className="hidden sm:block" /> & Health
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#9c6b4d] mb-6">
            Curated packs for gifting, festivals, and family wellness.
          </p>
          <Link to="/shop">
            <button className="bg-green-600 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-lg shadow hover:bg-green-700 transition duration-300">
              Shop Now
            </button>
          </Link>
        </div>

        {/* Right Side Image */}
        <img
          src={comboRight}
          alt="Combo Right"
          className="w-36 sm:w-52 md:w-64 lg:w-100 h-auto object-contain absolute bottom-0 right-0  z-0"
        />
      </div>

      <ComboProduct />
    </>
  );
};

export default ComboPackBanner;