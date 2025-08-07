



import React, { useState, useEffect } from "react";
import { useParams , useNavigate } from "react-router-dom";
import { FaStar, FaRegStar } from "react-icons/fa";
import { CiHeart as Heart } from "react-icons/ci";
import { FaMinus as Minus, FaPlus as Plus } from "react-icons/fa6";
import SpHero from "./SpHero";
import Testimonials from "./Teatimonials";
import NewArrivals from "../Home/NewArrivals";
import { useStore } from "../Context/Context";
import PrivateRouter from "../PrivateRouter/PrivateRouter";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SingleProductView = () => {
  const [Productjson, setProductjson] = useState([]);
  const [selectedWeight, setSelectedWeight] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(null);

  const { productId } = useParams();
  const { Addtocart, addToFavorites } = useStore();
  const navigate = useNavigate();


  // Fetch JSON data
  useEffect(() => {
    fetch("/ProductData.json")
      .then((res) => res.json())
      .then((data) => {
        setProductjson(data);
      })
      .catch((err) => {
        console.error("Error loading ProductData.json", err);
      });
  }, []);

  const product = Productjson.find((p) => p.id === parseInt(productId));

  // Set state after product is loaded
  useEffect(() => {
    if (product) {
      setSelectedWeight(product.packing_sizes[0]);
      setSelectedImage(product.images[0]);
    }
  }, [product]);

  if (!product || selectedWeight === null || selectedImage === null) {
    return (
      <div className="p-8 text-center text-gray-500">Loading product...</div>
    );
  }

  const averageRating = product.rating.toFixed(1);
  const fullStars = Math.floor(product.rating);
  const hasHalfStar = product.rating - fullStars >= 0.5;

  const gramPrice = product.MRP_price / 250;
  const price = gramPrice * selectedWeight;
  const originalPrice = Math.round(price + 100);
  const discountedPrice = Math.round(price);

  const simplifiedProduct = {
    id: product.id,
    Image: product.images,
    name: product.name,
    price: discountedPrice,
    image: product.images[0],
    Quantity:quantity
  };


  return (
    <>
      <div className="bg-green4 pb-2">
        <SpHero title="Product Details" />

        <div className="max-w-6xl mx-auto text-center mb-0 mt-10 px-4">
          <h2 className="text-3xl font-bold mb-2">
            Product <span className="text-green-600">Details</span>
          </h2>
          <div className="w-60 h-[2px] border-b-2 border-dashed border-green1 mx-auto mb-6" />
        </div>

        <div className="sm:border-3 rounded-4xl sm:m-5 sm:p-5 md:m-25 bg-white border-green1">
          <div className="max-w-6xl mt-5 mx-auto px-4 mb-10 grid grid-cols-1 lg:grid-cols-2 gap-8 border-2 border-dashed border-green1 rounded-xl p-4">
            <div className="flex flex-col items-center w-full">
              <div className="w-full max-w-md sm:max-w-lg md:max-w-xl h-[300px] sm:h-[400px] flex justify-center">
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="w-full h-full object-contain rounded"
                />
              </div>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {product.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`thumb-${i}`}
                    className={`w-16 h-16 sm:w-20 sm:h-20 object-cover border rounded-md cursor-pointer transition-all duration-200 ${
                      selectedImage === img ? "border-none" : ""
                    }`}
                    onClick={() => setSelectedImage(img)}
                  />
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col gap-4 text-sm sm:text-base">
              <h2 className="text-2xl sm:text-3xl font-bold">
                {product.name} - {selectedWeight}g
              </h2>

              <div className="flex flex-wrap items-center gap-2">
                {[...Array(fullStars)].map((_, i) => (
                  <FaStar key={i} className="text-green-600" />
                ))}
                {hasHalfStar && <FaRegStar className="text-green-600" />}
                {[...Array(5 - fullStars - (hasHalfStar ? 1 : 0))].map(
                  (_, i) => (
                    <FaRegStar key={`empty-${i}`} className="text-green-600" />
                  )
                )}
                <span className="text-sm text-gray-600">
                  ({averageRating}/5) - {product.reviews.length} Reviews
                </span>
              </div>

              <div className="text-lg font-bold">
                <span className="text-gray-400 line-through mr-2">
                  ₹{originalPrice}
                </span>
                <span className="text-green-600">₹{discountedPrice}</span>
                <span className="text-gray-600 text-sm ml-2">
                  (You save ₹{originalPrice - discountedPrice})
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select
                  className="border rounded px-3 py-1 text-sm"
                  value={selectedWeight}
                  onChange={(e) => setSelectedWeight(Number(e.target.value))}
                >
                  {product.packing_sizes.map((weight) => (
                    <option key={weight} value={weight}>
                      {weight}g
                    </option>
                  ))}
                </select>

                <div className="flex items-center border rounded overflow-hidden">
                  <button
                    onClick={() => setQuantity((q) => Math.max(q - 1, 1))}
                    className="p-2"
                  >
                    <Minus />
                  </button>
                  <span className="px-4 w-8 text-center">
                    {String(quantity).padStart(2)}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-2"
                  >
                    <Plus />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <PrivateRouter>
                  <button
                    onClick={() => {Addtocart(simplifiedProduct) ,   toast.success("Product Added To Add To Cart")}}
                    className="bg-green-600 text-white px-6 py-2 rounded font-semibold"
                  >
                    Add to Cart
                  </button>
                </PrivateRouter>
                 <button
                  onClick={() => {
                    const checkoutProduct = {...simplifiedProduct};
                    navigate("/checkout" , {state: {checkoutProduct}});
                  }}
                  className="border border-green-600 text-green-600 px-6 py-2 rounded font-semibold"
                >
                  Buy Now
                </button>
                <button
                  onClick={() => {addToFavorites(simplifiedProduct),   toast.success("Product Added To favorites")}}
                  className="border rounded-full p-3 text-green-600"
                >
                  <Heart size={20} />
                </button>
              </div>

              <hr />

              <ul className="text-sm sm:text-base font-semibold space-y-1 border-b-2 border-dashed border-green1 pb-4">
                <li>🚚 Free Shipping on orders above ₹399</li>
                <li>🌿 100% Premium Quality ~ No Preservatives</li>
              </ul>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 text-center text-xs sm:text-sm text-green-700">
                {[
                  { label: "Healthy Heart", icon: "gluten-free.png" },
                  { label: "High Nutrition", icon: "healthy-heart.png" },
                  { label: "Gluten Free", icon: "sugar-free.png" },
                  { label: "Cholesterol Free", icon: "vitamins.png" },
                ].map(({ label, icon }, i) => (
                  <div key={i}>
                    <img
                      src={`/src/assets/images/images/view/${icon}`}
                      alt={label}
                      className="mx-auto w-16 sm:w-20 h-16 sm:h-20 border-dotted border p-2 rounded-full mb-2"
                    />
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Description and Health Benefits */}
          <div className="max-w-6xl mx-auto mt-10 mb-10 px-4 border-2 border-dashed border-primary rounded-xl p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-bold text-black mb-2">
                Product Description
              </h3>
              <p className="text-gray-700 mb-3">{product.description}</p>
              <ul className="list-disc pl-5 space-y-1 text-gray-700 text-sm sm:text-base">
                <li>
                  <strong>Weight:</strong> {selectedWeight}
                </li>
                <li>
                  <strong>Packaging:</strong> Airtight Resealable pouch
                </li>
                <li>
                  <strong>Shelf Life:</strong> 6 months
                </li>
                <li>
                  <strong>Ideal for:</strong> Snacking, Cooking, Gifting
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold text-black mb-2">
                Health Benefits
              </h3>
              <ul className="list-decimal pl-5 space-y-2 text-gray-700 text-sm sm:text-base">
                {product.health_benefits.map((benefit, idx) => (
                  <li key={idx}>{benefit}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Testimonials reviews={product.reviews} />
      <NewArrivals />
    </>
  );
};

export default SingleProductView;
