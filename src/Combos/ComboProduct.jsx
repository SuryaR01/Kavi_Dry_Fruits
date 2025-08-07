


import React, { useState, useEffect } from 'react';
import { FaRegHeart, FaHeart } from 'react-icons/fa';
import { CiFilter } from "react-icons/ci";
import { MdOutlineCancel } from "react-icons/md";
import { Link } from 'react-router-dom';
import { useStore } from '../Context/Context';

const ComboProduct = () => {
  const [productData, setProductData] = useState([]);
  const [maxPrice, setMaxPrice] = useState(2999);
  const [selectedType, setSelectedType] = useState(null);
  const [selectedWeight, setSelectedWeight] = useState(null);
  const [showFilter, setShowFilter] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [favorites, setFavorites] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
    const { Addtocart, addToFavorites } = useStore();
  

  useEffect(() => {
    fetch("/ProductData.json")
      .then((res) => res.json())
      .then((data) => setProductData(data))
      .catch((err) => console.error("Error loading ProductData.json", err));
  }, []);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timer);
    };
  }, []);

  const comboTypes = ['Festive', 'Family', 'Diet', 'Premium'];
  const weights = ['100', '250', '500', '1000'];

  const toggleFavorite = (productId) => {
    setFavorites(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const comboProducts = productData.filter(product => {
    if (product.category !== 'Combo') return false;
    if (product.MRP_price > maxPrice) return false;

    if (selectedWeight) {
      const weightNum = parseInt(selectedWeight);
      if (!product.packing_sizes.includes(weightNum)) return false;
    }

    if (selectedType) {
      if (!product.type || product.type.toLowerCase() !== selectedType.toLowerCase()) return false;
    }

    return true;
  });

  const clearFilters = () => {
    setMaxPrice(2999);
    setSelectedType(null);
    setSelectedWeight(null);
  };

  const formatPrice = (price) => new Intl.NumberFormat('en-IN').format(price);

  if (isLoading) {
    return (
      <div className="bg-[#f2fbe0] py-10 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-green-700 font-semibold">Loading combos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f2fbe0] py-10 px-4 sm:px-6 lg:px-8 min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-2">
        Best <span className="text-green-700">Combos</span>
      </h2>
      <div className="w-50 h-[2px] border-b-2 border-dashed border-green1 mx-auto mb-8" />

      {windowWidth < 769 && (
        <div className="bg-green1 p-2 h-10 w-10 rounded-xl text-white mb-3 lg:hidden flex justify-center items-center mx-auto">
          <button onClick={() => setShowFilter(prev => !prev)} aria-label="Toggle filter">
            {showFilter ? <MdOutlineCancel size={25} /> : <CiFilter size={25} />}
          </button>
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-6 max-w-7xl mx-auto">
        {(showFilter || windowWidth >= 769) && (
          <div className="w-full h-fit md:w-64 bg-white p-6 rounded-lg border border-green-300 shadow-lg sticky top-25">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-green-800">Filters</h3>
              {windowWidth < 769 && (
                <button onClick={() => setShowFilter(false)} className="text-green-600 hover:text-green-800">
                  <MdOutlineCancel size={20} />
                </button>
              )}
            </div>

            <div className="mb-4">
              <label className="block font-semibold text-green-700 mb-2">Price Range</label>
              <input
                type="range"
                min="0"
                max="2999"
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                className="w-full accent-green-700 h-1.5"
              />
              <div className="flex justify-between mt-1">
                <span className="text-sm text-green-600">₹0</span>
                <span className="text-sm text-green-600">₹{formatPrice(maxPrice)}</span>
              </div>
            </div>

            <hr className="my-4 border-dashed border-green-400" />

            <div className="mb-4">
              <label className="block font-semibold text-green-700 mb-2">Combo Type</label>
              {comboTypes.map(type => (
                <div key={type} className="flex items-center gap-2 text-sm mb-2">
                  <input
                    type="radio"
                    id={`type-${type}`}
                    name="comboType"
                    checked={selectedType === type}
                    onChange={() => setSelectedType(selectedType === type ? null : type)}
                    className="accent-green-600"
                  />
                  <label htmlFor={`type-${type}`}>{type}</label>
                </div>
              ))}
            </div>

            <hr className="my-4 border-dashed border-green-400" />

            <div className="mb-4">
              <label className="block font-semibold text-green-700 mb-2">Weight</label>
              {weights.map(weight => (
                <div key={weight} className="flex items-center gap-2 text-sm mb-2">
                  <input
                    type="radio"
                    id={`weight-${weight}`}
                    name="weight"
                    checked={selectedWeight === weight}
                    onChange={() => setSelectedWeight(selectedWeight === weight ? null : weight)}
                    className="accent-green-600"
                  />
                  <label htmlFor={`weight-${weight}`}>
                    {weight === '1000' ? '1kg' : `${weight}g`}
                  </label>
                </div>
              ))}
            </div>

            <button
              onClick={clearFilters}
              className="bg-green-600 text-white w-full mt-4 py-2 rounded-md font-semibold hover:bg-green-700 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}

        <div className="flex-1">
          {comboProducts.length === 0 ? (
            <div className="bg-white p-8 rounded-xl shadow text-center">
              <h3 className="text-xl font-semibold text-green-700 mb-2">No combos found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your filters</p>
              <button
                onClick={clearFilters}
                className="bg-green-600 text-white px-6 py-2 rounded-md font-semibold hover:bg-green-700"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {comboProducts.map(product => {
                const discountedPrice = Math.floor(product.MRP_price * 0.84);
                const savings = product.MRP_price - discountedPrice;

                return (
                  <div key={product.id} className="bg-white p-5 rounded-xl shadow border-2 border-green-100 hover:border-green-300 transition-all flex flex-col">
                    <div className="relative mb-4 flex-grow">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-48 object-contain rounded-md border-dotted border-2 border-green-200"
                        loading="lazy"
                      />
                      <button
                        onClick={() => toggleFavorite(product.id)}
                        className="absolute top-2 right-2 bg-white rounded-full p-2 text-green-600 border border-green-400 hover:bg-green-100 transition-colors"
                        aria-label={favorites.includes(product.id) ? "Remove from favorites" : "Add to favorites"}
                      >
                        {favorites.includes(product.id) ? <FaHeart className="text-green-500" /> : <FaRegHeart />}
                      </button>
                    </div>

                    <h4 className="text-lg font-semibold text-center mb-2">{product.name}</h4>

                    {product.combos && (
                      <p className="text-sm text-gray-600 mb-2 font-medium">{product.combos.join(' + ')}</p>
                    )}

                    <div className="text-center mb-3">
                      <span className="line-through text-gray-500 mr-2">₹{formatPrice(product.MRP_price)}</span>
                      <span className="font-bold text-green-700 text-lg">₹{formatPrice(discountedPrice)}</span>
                      <div className="text-xs text-green-600 mt-1">
                        Save ₹{formatPrice(savings)} (16% off)
                      </div>
                    </div>

                    <Link to={`/comboview/${product.id}`} className="mt-auto block mx-auto px-6 py-2 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 transition-colors">
                      View Details
                    </Link>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComboProduct;
