



import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaStar, FaRegStar } from "react-icons/fa";
import { FaMinus as Minus, FaPlus as Plus } from "react-icons/fa6";
import { CiHeart as Heart } from "react-icons/ci";
import { useStore } from "../Context/Context";
import SpHero from "../Shop/SpHero";
import Testimonials from "../Shop/Teatimonials";
import NewArrivals from "../Home/NewArrivals";
import PrivateRouter from "../PrivateRouter/PrivateRouter";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ComboViewProduct = () => {
  const { productId } = useParams();
  const { Addtocart, addToFavorites } = useStore();
  const navigate = useNavigate();

  const [productData, setProductData] = useState([]);
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedWeight, setSelectedWeight] = useState(500);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetch("/ProductData.json")
      .then((res) => res.json())
      .then((data) => {
        setProductData(data);
        const found = data.find(
          (item) => item.category === "Combo" && item.id === parseInt(productId)
        );
        setProduct(found);
        if (found) setSelectedImage(found.images[0]);
      })
      .catch((err) => {
        console.error("Error loading ProductData.json", err);
      });
  }, [productId]);

  if (!product) {
    return <div className="text-center text-red-600 py-10">Combo not found.</div>;
  }

  const avgRating = product.rating.toFixed(1);
  const fullStars = Math.floor(product.rating);
  const hasHalfStar = product.rating - fullStars >= 0.5;

  const pricePerGram = product.MRP_price / 500;
  const totalPrice = Math.round(pricePerGram * selectedWeight);
  const discountedPrice = Math.floor(totalPrice * 0.84);
  const originalPrice = totalPrice + 63;

  const simplifiedProduct = {
    id: product.id,
    Image: product.images,
    name: product.name,
    price: discountedPrice,
    image: product.images[0],
    Quantity : quantity
  };

  return (
    <>
      <div className="bg-green4 pb-2">
        <SpHero title="Combo Details" />

        <div className="max-w-6xl mx-auto text-center mt-10 px-4">
          <h2 className="text-3xl font-bold mb-2">
            Combo <span className="text-green-600">Details</span>
          </h2>
          <div className="w-60 h-[2px] border-b-2 border-dashed border-green1 mx-auto mb-6" />
        </div>

        <div className="sm:m-5 sm:p-5 bg-white border-green1 rounded-4xl">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 border-2 border-dashed border-green1 rounded-xl p-4">
            {/* Image Section */}
            <div className="flex flex-col items-center border-r-2 border-dashed border-green1 rounded-2xl">
              <div className="w-full max-w-md h-[300px] flex justify-center">
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="w-full h-full object-contain rounded"
                />
              </div>
              <div className="mt-10 flex flex-wrap justify-center gap-2">
                {product.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    className={`w-16 h-16 object-cover rounded-md cursor-pointer ${
                      selectedImage === img ? "ring-2 ring-green-500" : ""
                    }`}
                    onClick={() => setSelectedImage(img)}
                  />
                ))}
              </div>
            </div>

            {/* Product Info Section */}
            <div className="flex flex-col gap-4 text-sm sm:text-base">
              <h2 className="text-2xl sm:text-3xl font-bold">{product.name}</h2>

              <div className="flex flex-wrap items-center gap-2">
                {[...Array(fullStars)].map((_, i) => (
                  <FaStar key={i} className="text-green-600" />
                ))}
                {hasHalfStar && <FaRegStar className="text-green-600" />}
                <span className="text-sm text-gray-600">
                  ({avgRating}/5) - {product.reviews.length} Reviews
                </span>
              </div>

              <div className="text-lg font-bold">
                <span className="line-through text-gray-400 mr-2">₹{originalPrice}</span>
                <span className="text-green-600">₹{discountedPrice}</span>
                <span className="text-gray-600 text-sm ml-2">
                  (You save ₹{originalPrice - discountedPrice})
                </span>
              </div>

              <div className="flex gap-3 flex-wrap">
                <div className="flex items-center border rounded">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-2">
                    <Minus />
                  </button>
                  <span className="px-4">{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)} className="p-2">
                    <Plus />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mt-3 mb-3">
                <PrivateRouter>
                  <button
                    onClick={() =>{ Addtocart(simplifiedProduct) ,   toast.success("Product Added To Add To Cart")}}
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
                  onClick={() =>{ addToFavorites(simplifiedProduct) ,   toast.success("Product Added To Favorites")}}
                  className="border rounded-full p-3 text-green-600"
                >
                  <Heart size={20} />
                </button>
              </div>

              <ul className="text-sm font-semibold space-y-1 border-b-2 border-dashed border-green1 pb-4">
                <li>🚚 Free Shipping on orders above ₹399</li>
                <li>🌿 100% Premium Quality ~ No Preservatives</li>
              </ul>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 text-center text-green-700 text-xs sm:text-sm">
                {[
                  { label: "Healthy Heart", icon: "healthy-heart.png" },
                  { label: "High Nutrition", icon: "vitamins.png" },
                  { label: "Gluten Free", icon: "gluten-free.png" },
                  { label: "Cholesterol Free", icon: "sugar-free.png" },
                ].map(({ label, icon }, i) => (
                  <div key={i}>
                    <img
                      src={`/src/assets/images/images/view/${icon}`}
                      alt={label}
                      className="mx-auto w-16 h-16 border-dotted border p-2 rounded-full mb-2"
                    />
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Description and Health Benefits */}
          <div className="max-w-6xl mx-auto mt-10 mb-10 grid grid-cols-1 md:grid-cols-2 gap-6 border-2 border-dashed border-green1 rounded-xl p-6">
            <div>
              <h3 className="text-lg font-bold mb-2">What's Inside The Combo</h3>
              <ul className="list-disc pl-5 text-gray-700 text-sm space-y-1">
                {product.combos.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <div className="mt-2">
                <h1 className="font-bold text-xl mb-2">Description</h1>
                <p className="text-gray-500 text-sm">{product.description}</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-2">Health Benefits</h3>
              <ul className="list-decimal pl-5 text-gray-700 text-sm space-y-2">
                {product.health_benefits.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Testimonials reviews={product.reviews} />
        <NewArrivals />
      </div>
    </>
  );
};

export default ComboViewProduct;
