import React from "react";
import NavBar from "../components/NavbarLP";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Footer from "../components/Footer";
import "../style/Lading.css";

function LandingPage() {
  return (
    <div>
      <NavBar />
      <Hero />
      <Features />
      <Footer />
    </div>
  );
}

export default LandingPage;

