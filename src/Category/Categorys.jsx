

import React, { useState, useMemo, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { FaStar, FaRegHeart } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { useStore } from "../Context/Context";
import SpHero from "../Shop/SpHero";
import OfferBanner from "../Home/OfferBanner";
import FestiveGiftPack from "../Home/FestiveGiftPack";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const weightOptions = [
  { label: "100g", value: 100 },
  { label: "250g", value: 250 },
  { label: "500g", value: 500 },
  { label: "1000g", value: 1000 },
  { label: "Combo / Family Pack", value: 9999 },
];

const ratings = [4, 3, 2, 1];


const Category = () => {
  const [products, setProducts] = useState([]);
  const { categoryName } = useParams();
  const normalizedCategory = categoryName.replace(/\s+/g, "").toLowerCase();
  const { Addtocart, addToFavorites } = useStore();

  const [selectedWeight, setSelectedWeight] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [minRating, setMinRating] = useState(0);
  const [priceRange, setPriceRange] = useState(2999);
  const [onlyDiscounted, setOnlyDiscounted] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  useEffect(() => {
    fetch("/ProductData.json")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error loading ProductData.json", err));
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("selectedCategory");
    if (stored) {
      setSelectedCategory(stored);
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const baseCategoryProducts = useMemo(() => {
    return products.filter(
      (product) =>
        product.category?.replace(/\s+/g, "").toLowerCase() === normalizedCategory
    );
  }, [products, normalizedCategory]);

  const filteredProducts = useMemo(() => {
    return baseCategoryProducts.filter((product) => {
      const underPrice = product.MRP_price <= priceRange;
      const matchWeight =
        !selectedWeight || product.packing_sizes.includes(selectedWeight);
      const hasDiscount =
        !onlyDiscounted ||
        (product.discount_price && product.discount_price < product.MRP_price);
      const matchCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchRating = !product.rating || product.rating >= minRating;

      return underPrice && matchWeight && hasDiscount && matchCategory && matchRating;
    });
  }, [baseCategoryProducts, priceRange, selectedWeight, onlyDiscounted, selectedCategory, minRating]);

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  return (
    <>
      <SpHero title={categoryName.toUpperCase()} />
      <div className="bg-green-50 px-4 py-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* FILTER PANEL */}
          <div className="bg-white p-4 rounded-xl shadow border h-fit border-green-300 sticky top-24">
            <h2 className="text-green-800 font-bold mb-4 text-lg">Filter Options</h2>

            <div className="mb-6">
              <p className="font-semibold text-sm mb-2">Price Range</p>
              <input
                type="range"
                min="0"
                max="2999"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-green-600"
              />
              <div className="text-xs text-gray-600 mt-1">Price: ₹0 - ₹{priceRange}</div>
            </div>

            <div className="mb-6 border-t border-dashed pt-4">
              <p className="font-semibold text-sm mb-2">Weight / Quantity</p>
              {weightOptions.map(({ label, value }) => (
                <div key={label} className="text-sm text-gray-700">
                  <label>
                    <input
                      type="radio"
                      className="mr-2 accent-green-600"
                      checked={selectedWeight === value}
                      onChange={() => setSelectedWeight(value)}
                    />
                    {label}
                  </label>
                </div>
              ))}
            </div>

            <div className="mb-4">
              <p className="font-semibold text-green1 mb-2">Customer Ratings</p>
              {ratings.map((value) => (
                <label key={value} className="flex items-center gap-2 text-sm mb-1">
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

            <div className="border-t border-dashed pt-4">
              <p className="font-semibold text-sm mb-2">Offers & Discounts</p>
              <div className="text-sm text-gray-700">
                <label>
                  <input
                    type="checkbox"
                    className="mr-2 accent-green-600"
                    checked={onlyDiscounted}
                    onChange={() => setOnlyDiscounted(!onlyDiscounted)}
                  />
                  Only Show Discounted
                </label>
              </div>
            </div>
          </div>

          {/* PRODUCT GRID */}
          <div className="lg:col-span-3">
            <h1 className="font-bold text-2xl text-center text-green1 py-2">
              {categoryName.toUpperCase()}
            </h1>
            <div className="w-40 h-[2px] border-b-2 border-dashed border-green1 mx-auto mb-6" />

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {currentProducts.length === 0 ? (
                <p className="text-gray-500 col-span-full text-center font-medium">
                  No products found with selected filters.
                </p>
              ) : (
                currentProducts.map((product) => {
                  const weight = selectedWeight || product.packing_sizes[0] || 250;
                  const baseRate = product.MRP_price / 250;
                  const originalPrice = Math.round(baseRate * weight);
                  const offerPrice = product.discount_price || Math.floor(originalPrice * 0.84);
                  const avgRating = product.rating?.toFixed(1) || "4.0";

                  const simplifiedProduct = {
                    id: product.id,
                    name: product.name,
                    weight: `${weight}g`,
                    price: offerPrice,
                    image: product.images?.[0],
                  };

                  return (
                    <div
                      key={product.id}
                      className="bg-white rounded-2xl p-4 shadow-md hover:ring-2 hover:ring-green-600 transition-all duration-300 relative flex flex-col"
                    >
                      <div className="absolute top-8 left-4 bg-green-500 text-white text-xs px-3 py-1 rounded-r-full">
                        Bestseller
                      </div>
                      <button
                        onClick={() => {addToFavorites(simplifiedProduct) , toast.success("Product Added To Favorite")}}
                        className="absolute top-6 right-6 text-green-600 border border-green-600 p-2 rounded-full text-xl hover:bg-green-600 hover:text-white transition"
                      >
                        <FaRegHeart />
                      </button>
                      <img
                        src={product.images?.[0]}
                        alt={product.name}
                        className="w-full h-58 object-contain border-2 border-dotted border-green-500 rounded-2xl p-4 mb-4"
                      />
                      <Link
                        to={`/shop/${product.id}`}
                        className="font-semibold text-center text-sm mb-2 hover:underline"
                      >
                        {product.name} ({weight}g)
                      </Link>
                      <p className="text-center text-gray-600 text-sm mb-2">
                        MRP: <span className="line-through text-gray-400">₹{originalPrice}</span> ₹{offerPrice}
                      </p>
                      <div className="w-[90%] h-[1px] border-b border-dashed border-green-500 mx-auto mb-3" />
                      <div className="flex justify-between items-center mt-auto px-1">
                        <button
                          onClick={() => {Addtocart(simplifiedProduct) , toast.success("Product Added To AddToCart")}}
                          className="bg-green-600 text-white w-1/2 py-2 rounded-md text-xl flex justify-center items-center hover:bg-green-700 transition"
                        >
                          <IoCartOutline />
                        </button>
                        <div className="bg-green-600 text-white px-3 py-1 rounded-md flex items-center gap-1 text-sm">
                          <FaStar className="text-yellow-400" />
                          {avgRating}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className={`px-1 py-1 border rounded-md ${currentPage === 1 ? "bg-white" : "bg-green-500 text-white"}`}
                >
                  <IoIosArrowBack />
                </button>
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`px-3 py-1 rounded-full ${currentPage === i + 1 ? "bg-green-600 text-white" : "bg-white hover:bg-green-100"}`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className={`px-1 py-1 border rounded-md ${currentPage === totalPages ? "bg-white" : "bg-green-500 text-white"}`}
                >
                  <IoIosArrowForward />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <OfferBanner />
      <FestiveGiftPack />
    </>
  );
};

export default Category;