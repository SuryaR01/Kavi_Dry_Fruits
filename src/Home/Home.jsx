

import React from 'react'
import Hero from './Hero';
import Category from './Category';
import Popularproduct from './Popularproduct';
import About from './About';
import NewArrivals from './NewArrivals';
import ClientAbout from './ClientAbout';
import ChooseUs from './ChooseUs';
import OfferBanner from './OfferBanner';
import FestiveGiftPack from './FestiveGiftPack';
import RelatedBlogs from './RelatedBlogs';
import Contact from './Contact';
import Subscribe from './Subscribe';
import Footer from './Footer';

const Home = () => {
  return (
    <div>
        <Hero />
        <Category />
        <Popularproduct />
        <About />
        <NewArrivals />
        <ClientAbout />
        <ChooseUs />
        <OfferBanner />
        <FestiveGiftPack />
        <RelatedBlogs />
        <Contact />
        <Subscribe />
    </div>
  )
}

export default Home