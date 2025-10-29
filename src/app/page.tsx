"use client";
import Nav from "@/components/Nav";
import HomeHero from "@/components/home/HomeHero";
import HomeServices from "@/components/home/HomeServices";
import HomeWhyUs from "@/components/home/HomeWhyUs";
import HomeProcess from "@/components/home/HomeProcess";
import HomeTestimonials from "@/components/home/HomeTestimonials";
import HomeCTA from "@/components/home/HomeCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-white text-neutral-900">
      <Nav />
      <HomeHero />
      <HomeServices />
      <HomeWhyUs />
      <HomeProcess />
      <HomeTestimonials />
      <HomeCTA />
      <Footer />
    </div>
  );
}
