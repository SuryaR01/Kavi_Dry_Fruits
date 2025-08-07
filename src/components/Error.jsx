

import React from "react";
import { useNavigate } from "react-router-dom";

const Error = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-50 px-4 text-center">
      <h1 className="text-[120px] md:text-[150px] font-bold text-green-700">404</h1>
      <h2 className="text-2xl md:text-3xl font-semibold text-brown-800 mb-4">
        Oops! Page not Found
      </h2>
      <p className="text-md md:text-lg text-brown-700 max-w-md mb-6">
        The page you are looking for cannot be found. Take a break before trying again.
      </p>
      <button
        onClick={() => navigate("/")}
        className="bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-3 rounded-lg transition duration-300"
      >
        Go To Home Page
      </button>
    </div>
  );
};

export default Error;
