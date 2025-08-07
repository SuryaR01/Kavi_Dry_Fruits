


import React from "react";
import bgImage from "../assets/images/images/contact.jpg";
import nutTopRight from "../assets/images/images/offer-side-bg2.png";
import ChooseUs from "../Home/ChooseUs";
import SpHero from "../Shop/SpHero";

const Contact = () => {
  return (
    <>
    <SpHero title={"CONTACT US"}/>
     <div className=" py-10 px-4 relative overflow-hidden bg-green4">
     <h2 className="text-center text-2xl md:text-3xl font-bold text-green-700 mb-2">
           Get in Touch
         </h2>
         <p className="text-center text-lg md:text-xl font-semibold text-green-700 mb-10">
           Have questions about our products, or gifting option? We’re here to
           help you!
         </p>
   
      {/* Decorative Top-Right Image */}
      <img
        src={nutTopRight}
        alt="nut decoration"
        className="hidden md:block absolute right-10 top-10 w-32"
      />

      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center pb-10">
          <h2 className="text-2xl font-bold mb-4">
            {/* Contact <span className="text-primary">Us</span> */}
          </h2>
          {/* <div className="md:w-[17%] w-[80%] h-[2px] border-b-2 border-dashed border-primary mx-auto"></div> */}
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Left - Contact Info with background overlay */}
          <div className="relative rounded-2xl min-h-[400px] overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${bgImage}) `}}
            ></div>
            <div className="absolute inset-0 bg-black opacity-60"></div>

            <div className="relative p-8 text-white z-10 h-full flex flex-col justify-center">
              <h3 className="text-xl font-bold mb-15">OUR INFORMATION</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                <div>
                  <p className="mb-10">
                    <span className="font-semibold">Office Address</span>
                    <br />
                    501/B 5th Floor, Anna Street,
                    <br />
                    Chennai, Tamil Nadu, 600 001.
                  </p>
                  <p className="mb-4">
                    <span className="font-semibold">Call Us</span>
                    <br />
                    +91 9876438433
                  </p>
                </div>
                <div>
                  <p className="mb-10">
                    <span className="font-semibold">General Enquiry</span>
                    <br />
                    dryfruits@gmail.com
                  </p>
                  <p>
                    <span className="font-semibold">Our Timing</span>
                    <br />
                    Mon – Sun : 10:00 AM – 07:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Enquiry Form */}
          <div>
            <h3 className="text-xl font-bold text-primary mb-6">
              ENQUIRY FORM
            </h3>
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name*"
                  className="border border-green1 rounded-md px-4 py-2 w-full focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Contact No*"
                  className="border border-green1 rounded-md px-4 py-2 w-full focus:outline-none"
                />
              </div>
              <input
                type="email"
                placeholder="Email Id"
                className="border border-green1 rounded-md px-4 py-2 w-full focus:outline-none"
              />
              <textarea
                placeholder="Your Message*"
                className="border border-green1 rounded-md px-4 py-2 w-full h-32 resize-none focus:outline-none"
              ></textarea>
              <button
                type="submit"
                className="bg-primary text-white font-semibold px-8 py-2 rounded-md hover:bg-green-700 transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>

     <div className=" bg-green4 flex justify-center">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15581.592080772407!2d78.56104284637405!3d12.48975660452729!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bac5553a9ae4243%3A0xd877e8dc97cafac9!2sQ-Techx%20Solutions!5e0!3m2!1sen!2sin!4v1749124600436!5m2!1sen!2sin"
          width="600"
          height="450"
         className=" w-2/3 m-10 shadow-4x rounded-4xl h-[50vh] border-2 border-green1"
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
      <ChooseUs />
    </>
  );
};

export default Contact;
