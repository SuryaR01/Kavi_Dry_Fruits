import React from "react";
import SpHero from "./SpHero";
import { IoClose } from "react-icons/io5";
import { useStore } from "../Context/Context";
import { useNavigate } from "react-router-dom";

const FavItems = () => {
  const { favitem, Addtocart, removeFromFavorites, clearWishlist ,AddAllToCart } = useStore();
  const navigate = useNavigate();

  const handleAddToCart = (item) => {
    Addtocart(item);
    navigate("/addtocart");
  };

const handleAddAllToCart = () => {
  favitem.forEach((item) => {
    AddAllToCart(favitem);
    //  clearWishlist([])
  });

  navigate("/addtocart");
};


  const copyWishlistLink = () => {
    navigator.clipboard.writeText("https://www.example.com");
    alert("Link copied to clipboard!");
  };

  return (
    <>
      <SpHero title="WISHLIST" />
      <div className="bg-green-50 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Wishlist Items */}
          {favitem.length === 0 ? (
            <p className="text-center text-gray-600 py-20 font-semibold">
              Your wishlist is empty.
            </p>
          ) : (
            <div className="overflow-x-auto mt-4 rounded-md">
              <table className="min-w-full table-auto border border-green-300 bg-white text-sm md:text-base">
                <thead className="bg-yellow-400 text-green-900 font-semibold">
                  <tr>
                    <th className="text-left px-4 py-3">Product</th>
                    <th className="text-center px-4 py-3">Price</th>
                    <th className="text-center px-4 py-3">Date Added</th>
                    <th className="text-center px-4 py-3">Action</th>
                    <th className="text-center px-4 py-3">Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {favitem.map((item) => (
                    <tr
                      key={item.id}
                      className="border-t border-green-200 hover:bg-green-50 transition"
                    >
                      {/* Product */}
                      <td className="px-4 py-3 flex items-center gap-3 min-w-[200px]">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-14 h-14 rounded-md object-cover"
                        />
                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-xs text-gray-600">{item.weight}</p>
                        </div>
                      </td>

                      {/* Price */}
                      <td className="text-center px-4 py-3 font-semibold">
                        ₹{item.price}
                      </td>

                      {/* Date */}
                      <td className="text-center px-4 py-3">
                        {item.date || "15 July 2024"}
                      </td>

                      {/* Add to Cart */}
                      <td className="text-center px-4 py-3">
                        <button
                          onClick={() => handleAddToCart(item)}
                          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-semibold"
                        >
                          Add to Cart
                        </button>
                      </td>

                      {/* Remove Button */}
                      <td className="text-center px-4 py-3">
                        <button
                          onClick={() => removeFromFavorites(item.id)}
                          className="text-2xl text-red-500 hover:text-red-700"
                          aria-label="Remove from wishlist"
                        >
                          <IoClose />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Wishlist Footer */}
          {favitem.length > 0 && (
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mt-8 border-t border-green-300 pt-6">
              {/* Share Link */}
              <div className="flex flex-col md:flex-row md:items-center gap-3 w-full md:w-auto">
                <label
                  htmlFor="wishlist-link"
                  className="font-semibold text-green-800"
                >
                  Wishlist link:
                </label>
                <input
                  id="wishlist-link"
                  value="https://www.example.com"
                  readOnly
                  className="border border-green-500 px-4 py-2 rounded-md w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                <button
                  onClick={copyWishlistLink}
                  className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 font-semibold transition"
                >
                  Copy Link
                </button>
              </div>

              {/* Actions */}
              <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
                <button
                  onClick={clearWishlist}
                  className="text-green-800 underline font-semibold hover:text-green-900 transition"
                >
                  Clear Wishlist
                </button>
                <button
                  onClick={handleAddAllToCart}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md font-semibold transition"
                >
                  Add All to Cart
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default FavItems;
