import React, { useState, useEffect } from "react";
// import productData from "../ProductData.json";
import { FaStar, FaRegHeart } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import SpHero from "../Shop/SpHero";
import NewArrivals from "../Home/NewArrivals";
import { CiFilter } from "react-icons/ci";
import { MdOutlineCancel } from "react-icons/md";
import { useStore } from "../Context/Context";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ShopSellingProduct = () => {
  const [productData, setProductData] = useState([]);

  useEffect(() => {
    fetch("/ProductData.json")
      .then((res) => res.json())
      .then((data) => {
        setProductData(data);
      })
      .catch((err) => {
        console.error("Error loading ProductData.json", err);
      });
  }, []);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedWeight, setSelectedWeight] = useState(null);
  const [minRating, setMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(2999);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 9;

  const categories = [
    "Almonds",
    "Cashews",
    "Dates",
    "Pistachios",
    "Walnuts",
    "Raisins",
  ];

  const weights = ["100g", "250g", "500g", "1000g"];
  const ratings = [4, 3, 2];

  // Exclude Combo products
  const filteredProducts = productData
    .filter((product) => product.category !== "Combo")
    .filter((product) => {
      const weightInGrams = selectedWeight
        ? Number(selectedWeight.replace("g", ""))
        : null;
      const weightMatch = weightInGrams
        ? product.packing_sizes.includes(weightInGrams)
        : true;
      const categoryMatch = selectedCategory
        ? product.subcategory === selectedCategory
        : true;
      const ratingMatch = product.rating >= minRating;
      const gramPrice = product.MRP_price / 250;
      const selectedGram = weightInGrams || product.packing_sizes[0];
      const priceForSelected = gramPrice * selectedGram;
      const priceMatch = priceForSelected <= maxPrice;
      return weightMatch && categoryMatch && ratingMatch && priceMatch;
    });

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const [showfilter, setShowfilter] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      if (window.innerWidth >= 768) setShowfilter(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { Addtocart, addToFavorites } = useStore();

  return (
    <>
      <SpHero title="Shop" />
      <div className="bg-green4 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-2">
            Top Selling <span className="text-green-600">Products</span>
          </h2>
          <div className="w-60 h-[2px] border-b-2 border-dashed border-green1 mx-auto mb-6" />

          {windowWidth < 769 && (
            <div className="bg-green1 p-2 h-10 w-10 rounded-xl font-bold text-white mb-3 lg:hidden justify-center items-center flex">
              <button onClick={() => setShowfilter((prev) => !prev)}>
                {showfilter ? (
                  <MdOutlineCancel size={30} />
                ) : (
                  <CiFilter size={30} />
                )}
              </button>
            </div>
          )}

          <div className="flex flex-col lg:flex-row gap-6">
            {(showfilter || windowWidth >= 769) && (
              <div className="w-full lg:w-72 bg-white border border-green1 rounded-xl p-6 sticky top-22 shadow-sm h-fit">
                <h3 className="text-xl font-bold text-green1 mb-4">
                  Filter Options
                </h3>

                <div className="mb-4 relative">
                  <p className="font-semibold text-green1">Price Range</p>
                  <input
                    type="range"
                    min={0}
                    max={2999}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full mt-2 accent-green1 h-1"
                  />
                  <p className="text-sm mt-1">Price: 0 – ₹{maxPrice}</p>
                </div>

                <hr className="border-dashed border-green1 my-4" />

                <div className="mb-4">
                  <p className="font-semibold text-green1 mb-2">Category</p>
                  {categories.map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-2 text-sm mb-1"
                    >
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === item}
                        onChange={() => setSelectedCategory(item)}
                      />
                      {item}
                    </label>
                  ))}
                </div>

                <hr className="border-dashed border-green1 my-4" />

                <div className="mb-4">
                  <p className="font-semibold text-green1 mb-2">
                    Weight / Quantity
                  </p>
                  {weights.map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-2 text-sm mb-1"
                    >
                      <input
                        type="radio"
                        name="weight"
                        checked={selectedWeight === item}
                        onChange={() => setSelectedWeight(item)}
                      />
                      {item}
                    </label>
                  ))}
                </div>

                <hr className="border-dashed border-green1 my-4" />

                <div className="mb-4">
                  <p className="font-semibold text-green1 mb-2">
                    Customer Ratings
                  </p>
                  {ratings.map((value) => (
                    <label
                      key={value}
                      className="flex items-center gap-2 text-sm mb-1"
                    >
                      <input
                        type="radio"
                        name="ratings"
                        onChange={() => setMinRating(value)}
                      />
                      {value}★ & above
                    </label>
                  ))}
                  <label className="flex items-center gap-2 text-sm mb-1">
                    <input
                      type="radio"
                      name="ratings"
                      onChange={() => setMinRating(0)}
                    />
                    All Ratings
                  </label>
                </div>

                <div>
                  <button
                    onClick={() => {
                      setSelectedCategory(null);
                      setSelectedWeight(null);
                      setMinRating(0);
                      setMaxPrice(2999);
                      setCurrentPage(1);
                    }}
                    className="shadow-2xl bg-green1 text-white p-2 px-5 rounded-xl font-bold capitalize"
                  >
                    Clear all
                  </button>
                </div>
              </div>
            )}

            <div className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {currentProducts.map((product) => {
                  const weightInGrams = selectedWeight
                    ? Number(selectedWeight.replace("g", ""))
                    : product.packing_sizes[0];
                  const gramPrice = product.MRP_price / 250;
                  const price = gramPrice * weightInGrams;
                  const offerPrice = Math.floor(price * 0.84);
                  const avgRating = product.rating.toFixed(1);

                  const simplifiedProduct = {
                    id: product.id,
                    Image: product.images,
                    name: product.name,
                    price: offerPrice,
                    weight: `${weightInGrams}g`,
                    image: product.images[0],
                  };

                  return (
                    <div
                      // to={`/shop/${product.id}`}
                      key={product.id}
                      className="bg-white rounded-2xl p-4 shadow-md hover:ring-2 hover:ring-green1 transition-all duration-300 relative"
                    >
                      <div className="absolute top-8 left-4 bg-green1 text-white text-xs px-3 py-1 rounded-r-full">
                        Bestseller
                      </div>
                      <button
                        onClick={() => {addToFavorites(simplifiedProduct) , toast.success("Product Added To Favorites")}}
                        className="absolute top-6 right-6 text-green1 border border-green1 p-2 rounded-full text-xl hover:bg-green1 hover:text-white transition"
                      >
                        <FaRegHeart />
                      </button>
                      <div className="w-full h-56 border-2 border-dotted border-green1 rounded-2xl p-4 mb-4">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-contain transition-transform duration-500"
                        />
                      </div>

                      <Link to={`/shop/${product.id}`} className="font-semibold text-base flex justify-center sm:text-lg text-center mb-2">
                        {product.name} ({weightInGrams}g)
                      </Link>
                      <p className="text-center text-gray-600 text-sm mb-2">
                        MRP:{" "}
                        <span className="line-through text-gray-400">
                          ₹{Math.round(price)}
                        </span>{" "}
                        ₹{offerPrice}
                      </p>
                      <div className="w-[90%] h-[1px] border-b border-dashed border-green1 mx-auto mb-3" />
                      <div className="flex justify-between items-center mt-auto px-1">
                        <button
                          onClick={() => {Addtocart(simplifiedProduct) , toast.success("Product Added To Add To Cart")}}
                          className="bg-green1 text-white w-1/2 py-2 rounded-md text-xl flex justify-center items-center hover:bg-green2 transition"
                        >
                          <IoCartOutline />
                        </button>
                        <div className="bg-green1 text-white px-3 py-1 rounded-md flex items-center gap-1 text-sm">
                          <FaStar className="text-yellow-400" />
                          {avgRating}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <div className="flex justify-center mt-8 gap-2">
                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1
                  ).map((pageNum) => (
                    <button
                      key={pageNum}
                      className={`px-4 py-2 rounded-md border text-sm font-medium ${
                        currentPage === pageNum
                          ? "bg-green1 text-white"
                          : "bg-white text-green1 border-green1"
                      }`}
                      onClick={() => setCurrentPage(pageNum)}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <NewArrivals />
    </>
  );
};

export default ShopSellingProduct;
