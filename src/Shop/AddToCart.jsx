


import React from "react";
import SpHero from "./SpHero";
import { useNavigate } from "react-router-dom";
import { useStore } from "../Context/Context";

const AddToCart = () => {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const navigate = useNavigate();

  const totalItems = cartItems.reduce((sum, item) => sum + item.Quantity, 0);
  const subTotal = cartItems.reduce((sum, item) => sum + item.price * item.Quantity, 0);
  const couponDiscount = 0;
  const total = subTotal - couponDiscount;

  if (cartItems.length === 0) {
    return (
      <>
        <SpHero title="Add To Cart" />
        <div className="flex flex-col justify-center items-center pt-10 px-4 text-center">
          <h1 className="text-xl font-semibold">Your Cart Is Empty</h1>
          <img
            src="/src/assets/images/images/emptycart.jpeg"
            alt="Empty Cart"
            className="w-60 md:w-80 mt-4"
          />
        </div>
      </>
    );
  }

  return (
    <>
      <SpHero title="Shopping Cart" />
      <div className="flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto p-4">
        {/* Cart Section */}
        <div className="w-full lg:w-3/4">
          {/* Table view for md and above */}
          <div className="hidden md:block overflow-x-auto">
            <table className="min-w-full border border-green-200 text-left">
              <thead>
                <tr className="bg-yellow-400 text-black font-bold text-sm">
                  <th className="p-3">Product</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">Quantity</th>
                  <th className="p-3">Subtotal</th>
                  <th className="p-3">Remove</th>
                </tr>
              </thead>

              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.id} className="bg-[#F5FCEB] border-t border-gray-200">
                    <td className="p-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded  object-cover"
                        />
                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-sm text-gray-600">{item.weight}</p>
                        </div>
                      </div>
                    </td>

                    <td className="p-4 font-medium">₹{item.price}</td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, "dec")}
                          className="px-2 border rounded"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          -
                        </button>
                        <span className="px-2">{item.Quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, "inc")}
                          className="px-2 border rounded"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                      </div>
                    </td>

                    <td className="p-4 font-semibold">
                      ₹{item.price * item.Quantity}
                    </td>

                    <td className="p-4">
                      <button
                        className="text-xl font-bold text-red-500"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        ×
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div
              className="text-green-700 font-semibold text-sm text-right cursor-pointer underline mt-4"
              onClick={clearCart}
            >
              Clear Shopping Cart
            </div>
          </div>

          {/* Mobile view - cards */}
          <div className="md:hidden space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-[#F5FCEB] p-4 rounded-md shadow-sm flex flex-col gap-3"
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20  object-cover"
                    />
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-gray-600">{item.weight}</p>
                    </div>
                  </div>
                  <button
                    className="text-xl font-bold text-red-500"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    ×
                  </button>
                </div>

                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700">Price:</span>
                  <span className="font-semibold">₹{item.price}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700">Quantity:</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, "dec")}
                      className="px-3 py-1 border rounded"
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      -
                    </button>
                    <span className="px-3">{item.Quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, "inc")}
                      className="px-3 py-1 border rounded"
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700">Subtotal:</span>
                  <span className="font-semibold">₹{item.price * item.Quantity}</span>
                </div>
              </div>
            ))}

            <div
              className="text-green-700 font-semibold text-sm text-right cursor-pointer underline mt-2"
              onClick={clearCart}
            >
              Clear Shopping Cart
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-full h-fit lg:w-1/4 bg-white border border-green-400 rounded-md p-4">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          <div className="text-sm text-gray-800 space-y-2">
            <div className="flex justify-between">
              <span>Items</span>
              <span>{totalItems}</span>
            </div>
            <div className="flex justify-between">
              <span>Sub Total</span>
              <span>₹{subTotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>₹00.00</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes</span>
              <span>₹00.00</span>
            </div>
            <div className="flex justify-between">
              <span>Coupon Discount</span>
              <span>-₹{couponDiscount}</span>
            </div>
            <hr className="my-2 border-dashed" />
            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>
          <button
            onClick={() => navigate("/checkout")}
            className="mt-4 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </>
  );
};

export default AddToCart;
