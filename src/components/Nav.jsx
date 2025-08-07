  import React, { useState, useEffect } from "react";
  import logo from "../assets/images/images/Kavi_logo.png";
  import { Link, useNavigate } from "react-router-dom";
  import { IoIosSearch } from "react-icons/io";
  import { FaHeart } from "react-icons/fa";
  import { FaCartShopping } from "react-icons/fa6";
  import { FaUserLarge } from "react-icons/fa6";
  import { FaBars } from "react-icons/fa";
  import { FaTimes } from "react-icons/fa";
  import { FaChevronDown } from "react-icons/fa";
  import { useStore } from "../Context/Context";
  // import productData from "../ProductData.json";
  import { FaArrowUp } from "react-icons/fa6";

  const Nav = () => {

  const [ productData , setProductData ] = useState([])

  useEffect(() => {
      fetch("/ProductData.json")
        .then((res) => res.json())
        .then((data) => {
          setProductData(data);
        })
        .catch((err) => {
          console.error("Error loading ProductData.json", err);
       });
    }, []);


    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mobileCategoryOpen, setMobileCategoryOpen] = useState(false);
    const [mobilePagesOpen, setMobilePagesOpen] = useState(false);
    const [inout, setInout] = useState(false);
    const [userName, setUserName] = useState("");
    const navigate = useNavigate();

    const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
    const toggleCategory = () => setMobileCategoryOpen(!mobileCategoryOpen);
    const togglePages = () => setMobilePagesOpen(!mobilePagesOpen);

    const { cartItems, favitem } = useStore();

    useEffect(() => {
      const auth = localStorage.getItem("isAuthenticated");
      const user = localStorage.getItem("username");
      if (auth === "true" && user) {
        setInout(true);
        setUserName(user);
      }
    }, []);

    const logout = () => {
      localStorage.removeItem("isAuthenticated");
      localStorage.removeItem("username");
      setInout(false);
      setUserName("");
      navigate("/");
      window.location.reload();
    };

    const uniqueCategories = [
      ...new Set(productData.map((item) => item.category)),
    ];

    uniqueCategories.sort((a,b) => a.length - b.length)

    
    const [isVisible, setIsVisible] = useState(false);

    // Show button when scrolled more than 200px
    useEffect(() => {
      const toggleVisibility = () => {
        if (window.scrollY > 200) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      };

      window.addEventListener("scroll", toggleVisibility);
      return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const handleScrollToTop = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    };


    return (
      <div className="w-full shadow-md sticky top-0 bg-white z-50">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <img src={logo} alt="logo" className="h-12 w-auto" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6 text-lg items-center">
            <Link className="hover:text-primary" to="/">
              Home
            </Link>
            <Link className="hover:text-primary" to="/Shop">
              Shop
            </Link>

            <div className="relative group">
              <span className="cursor-pointer hover:text-primary">Category</span>
              <div className="absolute top-full left-0 hidden group-hover:block bg-white shadow-xl mt-0 w-40 z-50">
                <ul >
                  {uniqueCategories.map((category, index) => (
                    <li key={index} className="px-4 py-2 hover:bg-gray-100">
                      <Link
                        to={`/categorys/${category
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                        className="hover:text-primary text-[16px] capitalize w-full "
                      >
                        {category}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Link className="hover:text-primary" to="/combo">
              Combos
            </Link>
            <Link className="hover:text-primary" to="/offer">
              Offers
            </Link>

            {/* Pages Dropdown */}
            <div className="relative group">
              <span className="cursor-pointer hover:text-primary">Pages</span>
              <div className="absolute top-full left-0 hidden group-hover:block bg-white shadow-xl mt-0 w-40 z-50">
                <ul className=" w-full cursor-pointer">
                  {["About Us", "Contact Us","Orders"].map((item, index) => (
                    <li key={index} className="px-4 py-2 hover:bg-gray-100">
                      <Link
                        to={`/${item.toLowerCase().replace(/\s+/g, "")}`}
                        className="hover:text-primary text-[16px]"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="hidden lg:block relative">
            <input
              type="search"
              placeholder="Search dry fruits..."
              className="border-2 rounded-md border-primary py-1 px-6 pr-10 outline-none h-10"
            />
            <IoIosSearch className="absolute top-3 right-4 text-gray-600" />
          </div>

          {/* Icons */}
          <div className="hidden md:flex space-x-3 items-center text-xl relative">
            <Link
              to="/favitems"
              className="relative border rounded-full p-2 border-primary hover:bg-primary group transition-all duration-300"
            >
              <FaHeart className="text-primary group-hover:text-white" />
              <span className="absolute -top-2 h-5 w-5 flex justify-center items-center -right-2 bg-green-600 text-white text-xs rounded-full px-1">
                {favitem.length}
              </span>
            </Link>

            <Link
              to="/addtocart"
              className="relative border rounded-full p-2 border-primary hover:bg-primary group transition-all duration-500"
            >
              <FaCartShopping className="text-primary group-hover:text-white" />
              <span className="absolute -top-2 -right-2 h-5 w-5 flex justify-center items-center bg-green-600 text-white text-xs rounded-full px-1">
                {cartItems.length}
              </span>
            </Link>

            {/* Profile with Logout */}
            <div className="relative group">
              <div className="border rounded-full p-2 w-10 h-10 flex items-center justify-center border-primary bg-primary text-white font-bold uppercase cursor-pointer">
                {userName ? (
                  userName[0]
                ) : (
                  <div className=" relative group">
                    <FaUserLarge className="text-white" />
                    <div className=" absolute -bottom-13 hidden group-hover:block -right-5 bg-green1 p-2 rounded-2xl hover:bg-green-700">
                      <Link
                        to="/login"
                        className=" text-sm text-w tracking-[1px]"
                      >
                        login
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {userName && (
                <div className="absolute top-10 right-0 hidden group-hover:block bg-white shadow-lg rounded-md w-40 z-50">
                  <ul className="text-sm text-center">
                    <li className="px-4 py-2 hover:bg-gray-100">
                      <Link to="/account">My Account</Link>
                    </li>
                    <li
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={logout}
                    >
                      Logout
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Hamburger */}
          <button className="md:hidden text-2xl" onClick={toggleMobileMenu}>
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden px-6 pb-4 bg-white space-y-4 text-lg">
            <Link to="/" className="block hover:text-primary">
              Home
            </Link>
            <Link to="/shop" className="block hover:text-primary">
              Shop
            </Link>

            {/* Mobile Category Toggle */}
            <div>
              <button
                onClick={toggleCategory}
                className="flex items-center justify-between w-full hover:text-primary"
              >
                <span>Category</span>
                <FaChevronDown
                  className={`transition-transform ${
                    mobileCategoryOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileCategoryOpen && (
                <ul className="pl-4 mt-2 space-y-2">
                  {[...new Set(productData.map((item) => item.category))].map(
                    (category, index) => (
                      <li key={index}>
                        <Link
                          to={`/category/${category
                            .toLowerCase()
                            .replace(/\s+/g, "-")}`}
                          className="block hover:text-primary text-sm capitalize"
                        >
                          {category}
                        </Link>
                      </li>
                    )
                  )}
                </ul>
              )}
            </div>

            <Link to="/combos" className="block hover:text-primary">
              Combos
            </Link>
            <Link to="/offers" className="block hover:text-primary">
              Offers
            </Link>

            {/* Mobile Pages Toggle */}
            <div>
              <button
                onClick={togglePages}
                className="flex items-center justify-between w-full hover:text-primary"
              >
                <span>Pages</span>
                <FaChevronDown
                  className={`transition-transform ${
                    mobilePagesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobilePagesOpen && (
                <ul className="pl-4 mt-2 space-y-2">
                  {["About Us", "Contact Us", "Blog"].map((item, index) => (
                    <li key={index}>
                      <Link
                        to={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                        className="block hover:text-primary text-sm"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Mobile Search */}
            <div className="flex items-center space-x-4 mt-4">
              <input
                type="search"
                placeholder="Search dry fruits..."
                className="w-full border rounded-xl border-primary py-1 px-4 pr-10 outline-none"
              />
              <IoIosSearch className="text-2xl text-gray-600" />
            </div>

            {/* Mobile Icons */}
            <div className="flex space-x-6 items-center text-xl pt-4">
              <Link
                to="/wishlist"
                className="relative border rounded-full p-2 border-primary hover:bg-primary group transition-all duration-300"
              >
                <FaHeart className="text-primary group-hover:text-white" />
              </Link>
              <Link
                to="/cart"
                className="relative border rounded-full p-2 border-primary hover:bg-primary group transition-all duration-500"
              >
                <FaCartShopping className="text-primary group-hover:text-white" />
              </Link>

              {/* Mobile Profile + Logout */}
              <div className="relative group">
                <div className="border rounded-full p-2 w-10 h-10 flex items-center justify-center cursor-pointer border-primary bg-primary text-white font-bold uppercase">
                  {userName ? (
                    userName[0]
                  ) : (
                    <div className=" relative group">
                      <FaUserLarge className="text-white" />
                      <div className=" absolute -bottom-13 hidden group-hover:block -right-5 bg-green1 p-2 rounded-2xl hover:bg-green-700">
                        <Link
                          to="/login"
                          className=" text-sm text-w tracking-[1px]"
                        >
                          login
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
                {userName && (
                  <div className="mt-0 hidden group-hover:block bg-white shadow-lg rounded-md w-40 absolute right-0 z-50">
                    <ul className="text-sm">
                      <li className="px-4 py-2 hover:bg-gray-100">
                        <Link to="/account">My Profile</Link>
                      </li>
                      <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                        <Link to={"/orders"}>My Orders</Link>
                      </li>
                      <li
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                        onClick={logout}
                      >
                        Logout
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

      {isVisible && (
          <div
            onClick={handleScrollToTop}
            className="fixed bottom-10 right-10 p-3 border-2 border-white  rounded-full bg-green1 cursor-pointer hover:bg-green2 shadow-md transition duration-300 z-50"
          >
            <FaArrowUp size={30} />
          </div>
        )}
      </div>
    );
  };

  export default Nav;
