import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Outlet } from "react-router-dom";

import Nav from "./components/Nav";
import Header from "./components/Header";
import Home from "./Home/Home";
import Footer from "./Home/Footer";
import ScrollToTop from "./components/ScrollToTop";

const App = () => {
  React.useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <>
      <ScrollToTop />
      <Header />
      <Nav />
      <Outlet />
      <Footer />
    </>
  );
};

export default App;
