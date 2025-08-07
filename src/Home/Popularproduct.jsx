


// import productData from "../ProductData.json";
import { FaStar, FaRegHeart } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../Context/Context";
import { useState , useEffect } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const PopularProduct = () => {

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




  const { Addtocart , addToFavorites } = useStore();
  const navigate = useNavigate();

  return (
    <div className="bg-green4 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto text-center mb-12 relative">
        <h2 className="text-3xl font-bold mb-2">
          Top Selling <span className="text-green-600">Products</span>
        </h2>
        <div className="w-80 h-[2px] border-b-2 border-dashed border-green1 mx-auto mb-6" />
        <div className="md:absolute md:top-0 md:right-0">
          <button className="bg-primary text-white font-semibold px-6 py-2 rounded-md hover:bg-green1 transition">
            View More
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {productData
          .filter((item) => item.category !== "Combo") // ✅ Filter added
          .map((product) => {
            const weight = product.packing_sizes?.includes(250) ? 250 : product.packing_sizes[0];
            const mrp = product.MRP_price;
            const offerPrice = Math.floor(mrp * 0.84);
            const avgRating = product.rating.toFixed(1);

            const simplifiedProduct = {
              id: product.id,
              Image: product.images,
              name: product.name,
              weight: `${weight}g`,
              price: offerPrice,
              image: product.images[0],
            };

            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl p-4 shadow-md hover:ring-2 hover:ring-green1 transition-all duration-300 relative"
              >
                <div className="absolute top-8 left-4 bg-green1 text-white text-xs px-3 py-1 rounded-r-full">
                  Bestseller
                </div>
                <button
                  onClick={() => {addToFavorites(simplifiedProduct) ,  toast.success("Product Added To Add To Cart")}}
                  className="absolute top-6 right-6 text-green1 border border-green1 p-2 rounded-full text-xl hover:bg-green1 hover:text-white transition"
                >
                  <FaRegHeart />
                </button>

                <div>
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-56 object-contain border-2 border-dotted border-green1 rounded-2xl p-4 mb-4 transition-all duration-300"
                  />
                </div>

                <Link
                  to={`/shop/${product.id}`}
                  className="font-semibold text-base flex justify-center sm:text-lg text-center mb-2"
                >
                  {product.name} ({weight}g)
                </Link>

                <p className="text-center text-gray-600 text-sm mb-2">
                  MRP: <span className="line-through text-gray-400">₹{mrp}</span> ₹{offerPrice}
                </p>

                <div className="w-[90%] h-[1px] border-b border-dashed border-green1 mx-auto mb-3"></div>

                <div className="flex justify-between items-center mt-auto px-1">
                  <button
                    onClick={() => {
                      Addtocart(simplifiedProduct);
                       toast.success("Product Added To Add To Cart")
                    }}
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
    </div>
  );
};

export default PopularProduct;
