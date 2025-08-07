import React from "react";
import Countup from "react-countup";
import aboutImage from "../assets/images/images/Kavi_logo.png"; // Replace with your image path
// import mascot from "../assets/images/pistachio-mascot.png"; // Replace with your mascot image

const About = () => {
  const stats = [
    { number: 8, suffix: "+", label: "Years of Experience" },
    { number: 3500, suffix: "+", label: "Happy Customers" },
    { number: 100, suffix: "+", label: "Natural & Handpicked" },
  ];
  return (
    <div className="bg-[#FDFCED] py-16 px-6 md:px-20">
      {/* Heading */}
      <h2 className="text-2xl md:text-3xl font-bold text-center uppercase mb-10">
        about <span className="text-green-600">us</span>
        <div className="w-[100px] h-[2px] border-b-2 border-dashed border-green-600 mt-2 mx-auto" />
      </h2>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Section */}
        <div className="md:w-1/2 space-y-6">
          <h3 className="text-green-700 text-2xl font-bold">
            Bringing Nature’s Goodness to Your Home
          </h3>
          <p className="text-gray-700 font-medium leading-relaxed">
            At <span className="font-semibold">DryFruitDelight</span>, we
            handpick premium quality dry fruits directly from farms. With over{" "}
            <strong>8+ years</strong> of experience and{" "}
            <strong>3500+ happy customers</strong>, we deliver freshness,
            quality, and care in every pack.
          </p>

          {/* Stats */}

          <div className="grid grid-cols-1 sm:grid-cols-1 gap-6">
            {stats.map((data, index) => (
              <div key={index} className="flex items-center  gap-5">
                <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-green1 border-4 border-green2 flex items-center justify-center shadow-md">
                  <span className="text-white text-md sm:text-xl font-bold">
                    <Countup
                      end={data.number}
                      suffix={data.suffix}
                      duration={2}
                    />
                  </span>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-primary">
                    {data.label}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* Button */}
          <button className="mt-6 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-md transition">
            Explore Our Story
          </button>
        </div>

        {/* Right Section */}
        <div className="md:w-1/2 relative flex justify-center">
          {/* About Image */}
          <img
            src={aboutImage}
            alt="About Logo"
            className=" object-contain z-10 drop-shadow-2xl"
          />
          {/* Mascot */}
          {/* <img
            src={mascot}
            alt="Mascot"
            className="absolute right-[-30px] bottom-0 w-28 hidden md:block"
          /> */}
        </div>
      </div>
    </div>
  );
};

export default About;
