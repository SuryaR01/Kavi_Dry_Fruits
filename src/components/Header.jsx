


import React, { useState, useEffect } from "react";
import { IoIosCall } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { MdEmail } from "react-icons/md";
import { FaWhatsapp, FaFacebook } from "react-icons/fa";
import { FaInstagram, FaYoutube } from "react-icons/fa6";

const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated");
    setIsLoggedIn(auth === "true");
  }, []);

  // const handleLogout = () => {
  //   localStorage.removeItem("isAuthenticated");
  //   localStorage.removeItem("username");
  //   setIsLoggedIn(false);
  //   navigate("/");
  // };

  const logout = () => {
  if (window.confirm("Are you sure you want to logout?")) {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("username");
    setInout(false);
    setUserName("");
    navigate("/");
    // window.location.reload();
  }
};


  return (
    <div className="bg-primary text-white text-sm px-4 py-2 hidden md:block">
      <div className="flex flex-col md:flex-row justify-between items-center gap-2 md:gap-0">
        {/* Left Section - Contact Info */}
        <div className="hidden md:flex flex-col md:flex-row items-center gap-2 md:gap-6">
          <Link to="#" className="flex items-center gap-1 hover:underline">
            <IoIosCall size={18} />
            <span className="text-xs md:text-sm">+91 995646545</span>
          </Link>
          <span>|</span>
          <Link to="#" className="flex items-center gap-1 hover:underline">
            <MdEmail size={18} />
            <span className="text-xs md:text-sm">dryfruits@gmail.com</span>
          </Link>
        </div>

        {/* Right Section - Social Icons and Auth */}
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
          {/* Social Icons */}
          <div className="hidden md:flex items-center gap-2">
            <Link to="https://web.whatsapp.com/" target="blank">
              <FaWhatsapp size={25} className="p-0.5 text-white" />
            </Link>
            <Link to="https://www.facebook.com/" target="blank">
              <FaFacebook size={25} className="p-0.5 text-white" />
            </Link>
            <Link to="https://www.instagram.com/" target="blank">
              <FaInstagram size={25} className="p-0.5 text-white" />
            </Link>
            <Link to="https://www.youtube.com/" target="blank">
              <FaYoutube size={25} className="p-0.5 text-white" />
            </Link>
          </div>

          {/* Auth Section */}
          <div className="flex items-center gap-2">
            <span className="hidden md:inline">|</span>
            {isLoggedIn ? (
              <button
                onClick={logout}
                className="hover:underline text-xs md:text-sm"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hover:underline text-xs md:text-sm"
                >
                  Login
                </Link>
                <span>|</span>
                <Link
                  to="/register"
                  className="hover:underline text-xs md:text-sm"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
