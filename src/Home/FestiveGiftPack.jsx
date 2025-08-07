


// import productData from "../ProductData.json";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaStar, FaRegHeart } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import { useStore } from "../Context/Context";
import { useState , useEffect } from "react";


const FestiveGiftPack = () => {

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

  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 3 } },
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 400, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className=" py-10 px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="max-w-6xl mx-auto text-center mb-12 relative">
        <h2 className="text-3xl font-bold mb-2">
          Festive <span className="text-green-600">Gifting Packs</span>
        </h2>
        <div className="w-80 h-[2px] border-b-2 border-dashed border-green1 mx-auto mb-6" />
      </div>

      {/* Slider Section */}
      <div className="max-w-7xl mx-auto">
        <Slider {...settings}>
          {productData.slice(0, 6).map((product) => {
            const weight = product.packing_sizes?.includes(250) ? 250 : product.packing_sizes[0];
            const mrp = product.MRP_price;
            const offerPrice = Math.floor(mrp * 0.84);
            const avgRating = product.rating.toFixed(1);


               const simplifiedProduct = {
                    id: product.id,
                    Image: product.images,
                    name: product.name,
                    price: offerPrice,
                    image: product.images[0],
                  };

            return (
              <Link to={`/shop/${product.id}`} key={product.id} className="px-2 py-5">
                <div className="bg-white rounded-2xl p-4 shadow-md hover:ring-2  hover:ring-green1 transition-all duration-300 relative h-full flex flex-col">
                  {/* Bestseller badge */}
                  <div className="absolute top-7 left-4 bg-green1 text-white text-xs px-3 py-1 rounded-r-full">
                    Bestseller
                  </div>

                  {/* Heart icon */}
                  <div className="absolute top-7 right-4 bg-green1 text-white text-xs px-3 py-1 rounded-l-full">
                    <h1>today offer</h1>
                  </div>

                  {/* offer % */}
                  <div className=" absolute bottom-40 right-4 text-white bg-green1 rounded-l-full p-1 text-sm">
                    <h1>20% Offer</h1>
                  </div>

                  {/* Product image */}
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-58 object-contain border-2 border-dotted border-green1 rounded-2xl p-4 mb-4 hover:rotate-y-180 transition-all duration-500"
                  />

                  {/* Product name */}
                  <h3 className="font-semibold text-sm sm:text-base text-center mb-2 line-clamp-2">
                    {product.name} ({weight}g)
                  </h3>

                  {/* Pricing */}
                  <p className="text-center text-gray-600 text-sm mb-2">
                    MRP: <span className="line-through text-gray-400">₹{mrp}</span> ₹{offerPrice}
                  </p>

                  <div className="w-[90%] h-[1px] border-b border-dashed border-green1 mx-auto mb-3"></div>

                  {/* Cart and rating */}
                  <div className="flex justify-between items-center mt-auto px-1">
                    <button onClick={() => Addtocart(simplifiedProduct)} className="bg-green1 text-white w-1/2 py-2 rounded-md text-xl flex justify-center items-center hover:bg-green2 transition">
                      <IoCartOutline />
                    </button>
                    <div className="bg-green1 text-white px-3 py-1 rounded-md flex items-center gap-1 text-sm">
                      <FaStar className="text-yellow-400" />
                      {avgRating}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </Slider>
      </div>
    </div>
  );
};

export default FestiveGiftPack;