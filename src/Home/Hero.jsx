import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";
import heroImg1 from "../assets/images/images/Home/bg1.png";
import heroImg2 from "../assets/images/images/Home/bg2.png";
import heroImg3 from "../assets/images/images/Home/bg3.png";
import heroImg4 from "../assets/images/images/Home/bg4.png";

const images = [heroImg1, heroImg2, heroImg3, heroImg4];

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);
 
 
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-green3 min-h-screen flex flex-col lg:flex-row items-center justify-between px-6 md:px-12 py-10 md:py-16 gap-8">
      {/* Left Text Section */}
      <div className="w-full lg:w-1/2 text-center lg:text-left flex flex-col  justify-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-green1 leading-snug mb-4">
          Premium Quality Dry Fruits Delivered{" "}
          <br className="hidden lg:block" />
          Fresh To Your Doorstep
        </h1>
        <p className="text-lg md:text-xl text-[#9c6b4d] font-semibold mb-6 ">
          Almonds, Cashews, Walnuts & More – Healthy & Tasty
        </p>
        <div className="w-full flex justify-center lg:justify-start">
          <button className="w-[150px] text-[13px] sm:w-[200px] bg-green-600 text-white px-6 py-3 rounded-md sm:text-lg hover:bg-green-700 transition flex items-center justify-center gap-3">
            Shop Now <FaArrowRight className="text-base" />
          </button>
        </div>
      </div>

      {/* Right Image Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center h-[300px] md:h-[400px] lg:h-[500px]">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImage}
            src={images[currentImage]}
            alt="Dry Fruit Bowl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="h-full w-auto max-w-full object-contain md:object-cover rounded-full"
          />
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Hero;
