import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import Home from "./Home/Home.jsx";
import ShopSellingProduct from "./Shop/ShopSellingProduct.jsx";
import SingleProductView from "./Shop/SingleProductView.jsx";
import Login from "./components/Lolgin.jsx";
import Register from "./components/Register.jsx";
import AddToCart from "./Shop/AddToCart.jsx";
import { Contentprovider } from "./Context/Context.jsx";
import FavItems from "./Shop/FavItems.jsx";
import CheckOut from "./Shop/CheckOut.jsx";
import Orders from "./Shop/Orders.jsx";
import Error from "./components/Error.jsx";
import Contact from "./Pages/Contact.jsx";
import Categorys from "./Category/Categorys.jsx";
import Account from "./MyAccount/Account.jsx";
import AboutUs from "./Pages/AboutUs.jsx";
import PrivateRouter from "./PrivateRouter/PrivateRouter.jsx";
import Offer from "./OfferPage/Offer.jsx";
import ComboPackBanner from "./Combos/ComboPackBanner.jsx";
import ComboViewProduct from "./Combos/ComboViewProduct.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Error />,
    children: [
      { path: "/", element: <Home /> },
      {
        path: "/Shop",
        element: <ShopSellingProduct />,
      },
      {
        path: "/shop/:productId",
        element: (
          <PrivateRouter>
            <SingleProductView />
          </PrivateRouter>
        ),
      },
      {
        path: "/addtocart",
        element: (
          <PrivateRouter>
            <AddToCart />
          </PrivateRouter>
        ),
      },
      {
        path: "/favitems",
        element: (
          <PrivateRouter>
            <FavItems />
          </PrivateRouter>
        ),
      },
      {
        path: "/checkout",
        element: (
          <PrivateRouter>
            <CheckOut />
          </PrivateRouter>
        ),
      },
      {
        path: "/orders",
        element: (
          <PrivateRouter>
            <Orders />
          </PrivateRouter>
        ),
      },
      { path: "/contactus", element: <Contact /> },
      { path: "/categorys/:categoryName", element: <Categorys /> },
      { path: "/account", element: <Account /> },
      { path: "/aboutus", element: <AboutUs /> },
      { path: "/offer", element: <Offer /> },
      { path: "/combo", element: <ComboPackBanner /> },
      { path: "/comboview/:productId", element: <ComboViewProduct /> },
    ],
  },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  // { path: "/error", element: <Error /> },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <Contentprovider>
    <RouterProvider router={router} />
    <ToastContainer
      position="top-right"
      autoClose={1000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="dark"
    />
  </Contentprovider>
);
