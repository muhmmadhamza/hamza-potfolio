'use client';
import BoatAccordion from "@/components/BoatAccordion";
import CategoryCards from "@/components/CategoryCards";
import FeaturedBoats from "@/components/FeaturedBoats";
import FeaturedBrands from "@/components/FeaturedBrands";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroSection from "@/components/Hero";
import LatestBlogs from "@/components/LatestBlogs";
import Testimonials from "@/components/Testimonials";
import WhyBuyBoats from "@/components/WhyBuyBoats";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
export default function Home() {
  const router = useRouter();
  const handleFilterClick = () => {
    router.push("/filtereddetailed");
  }
  const [open, setOpen] = useState(false);

  return (
    <>

      <HeroSection />
      <CategoryCards />

      <FeaturedBoats
        title="Featured Boats"
        
        columns={4}   // 👈 3 cards per row
        description="Explore our top-rated and most popular boats."
        handleFilterClick={handleFilterClick}
        handleopen={setOpen}
      />
      <FeaturedBrands />
      <FeaturedBoats
        title="Popular Boats"
        columns={4}   // 👈 3 cards per row
        handleFilterClick={handleFilterClick}
        handleopen={setOpen}
        description="Discover the perfect boat for your next adventure from our extensive collection."
      />
      <WhyBuyBoats
        imgSrc="https://autoplai.s3.us-east-2.amazonaws.com/1780345793986-Frame (3).png"
        icon="https://autoplai.s3.us-east-2.amazonaws.com/1780343121138-yatch-svgrepo-com 1 (7).svg"
        title="Why Buy Boats With Us"
        className="display-visible"
        description="We helps you find the right boat quickly and confidently by showing real, up-to-date listings from trusted dealers near your location."
      />
      <Testimonials />
      <LatestBlogs />
      <BoatAccordion />
      {/* <Footer/> */}
    </>
  );
}
