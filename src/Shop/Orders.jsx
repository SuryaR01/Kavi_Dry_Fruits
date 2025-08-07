

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SpHero from "./SpHero";
import { FaCheckCircle } from "react-icons/fa";
import { FaChevronDown, FaChevronUp } from "react-icons/fa6";

const Orders = () => {
  const navigate = useNavigate();
  const [allOrders, setAllOrders] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    const username = localStorage.getItem("username") || "guest";
    const storedOrders =
      JSON.parse(localStorage.getItem(`${username}_orders`)) || [];
    if (storedOrders.length > 0) {
      setAllOrders(storedOrders.reverse());
    } else {
      navigate("/");
    }
  }, [navigate]);

  const handlePrint = (order) => {
    const printWindow = window.open("", "", "width=800,height=600");
    const content = `
      <html>
        <head>
          <title>Kavis Dry Fruits - Invoice</title>
          <style>
            body { font-family: Arial; padding: 20px; color: #333; }
            .print-container { border: 1px solid #ccc; padding: 20px; max-width: 800px; margin: auto; }
            .product-img { width: 60px; height: 60px; object-fit: cover; border-radius: 4px; margin-right: 10px; }
            .item-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; }
            footer { margin-top: 40px; text-align: center; font-size: 12px; border-top: 1px solid #ccc; padding-top: 10px; }
          </style>
        </head>
        <body>
          <div class="print-container">
            <h2>Invoice - Order ID: ${order.orderId}</h2>
            <p>Date: ${order.date}</p>
            <hr />
            ${order.cartItems
              .map(
                (item) => `
              <div class="item-row">
                <div style="display:flex; align-items:center;">
                  <div>
                    <strong>${item.name}</strong><br/>
                    Qty: ${item.Quantity} | ₹${item.price} each
                  </div>
                </div>
                <div>₹${(item.Quantity * item.price).toFixed(2)}</div>
              </div>
            `
              )
              .join("")}
            <hr />
            <div style="text-align:right; font-weight:bold;">Total: ₹${order.totalAmount.toFixed(
              2
            )}</div>
          </div>
          <footer><p>Printed on: ${new Date().toLocaleString()}</p></footer>
        </body>
      </html>
    `;
    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.focus();
    printWindow.onload = () => {
      printWindow.print();
      printWindow.close();
    };
  };

  if (!allOrders.length) {
    return (
      <div className="text-center text-red-600 mt-10">No orders found.</div>
    );
  }

  return (
    <>
      <SpHero title="Your Orders" curpage="Order Completed" />
      <div className="bg-Beach min-h-screen py-10 px-4">
        {allOrders.map((order, index) => (
          <div
            key={index}
            className="max-w-4xl mx-auto shadow-md mb-6 rounded-lg overflow-hidden border border-yellow-300"
          >
            {/* Order Header - Yellow */}
            <div
              className="bg-yellow-400 cursor-pointer flex justify-between items-center px-6 py-4"
              onClick={() =>
                setSelectedIndex(selectedIndex === index ? null : index)
              }
            >
              <div>
                <h2 className="text-lg font-bold text-black">
                  Order ID: {order.orderId}
                </h2>
                <p className="text-sm text-black">
                  Placed on: {new Date(order.date).toLocaleString()}
                </p>
              </div>
              <div className="text-black text-xl">
                {selectedIndex === index ? <FaChevronUp /> : <FaChevronDown />}
              </div>
            </div>

            {/* Order Body - White */}
            {selectedIndex === index && (
              <div className="bg-white px-6 py-4">
                <div className="divide-y">
                  {order.cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between py-4"
                    >
                      <div className="flex items-center">
                        <img
                          src={item.image || "/placeholder.png"}
                          alt={item.name}
                          className="w-14 h-14 object-cover rounded mr-4"
                        />
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-500">
                            Qty: {item.Quantity}
                          </p>
                        </div>
                      </div>
                      <p className="text-orange-600 font-semibold">
                        ₹{(item.Quantity * item.price).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Totals & Print */}
                <div className="mt-6 text-sm text-gray-700 space-y-2">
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
                    <span>₹00.00</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t pt-3 mt-2">
                    <span>Total</span>
                    <span>₹{order.totalAmount.toFixed(2)}</span>
                  </div>
                </div>

                <div className="text-right mt-6">
                  <button
                    onClick={() => handlePrint(order)}
                    className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded"
                  >
                    Download Invoice
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default Orders;
