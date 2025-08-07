


import React from "react";
import serviceimg1 from "../assets/images/images/Services/s1.png";
import serviceimg2 from "../assets/images/images/Services/s2.png";
import serviceimg3 from "../assets/images/images/Services/s3.png";
import serviceimg4 from "../assets/images/images/Services/s4.png";


const ChooseUs = () => {
  const services = [
    { img: serviceimg1, title: "100% CLEAN & FRESH" },
    { img: serviceimg2, title: "NO PESTICIDES" },
    { img: serviceimg3, title: "RICH IN NUTRIENTS" },
    { img: serviceimg4, title: "CHEAPEST PRICE ON MARKET" },
  ];

  return (
    <>
      <div className="bg-white py-10 px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-6xl mx-auto text-center mb-12 relative">
          <h2 className="text-3xl font-bold mb-2">
            Why <span className="text-green-600">Choose Us</span>
          </h2>
          <div className="w-80 h-[2px] border-b-2 border-dashed border-green1 mx-auto mb-6" />
        </div>

        {/* Features Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {services.map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-4">
              <div className="w-32 h-32 rounded-full border-2 border-dashed border-green-700 flex items-center justify-center">
                <div className="w-28 h-28 bg-green-500 rounded-full flex items-center justify-center">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-12 h-12 object-contain"
                  />
                </div>
              </div>
              <p className="text-lg font-semibold">{item.title}</p>
            </div>
          ))}
        </div>
      </div>


  

    </>
  );
};

export default ChooseUs;
