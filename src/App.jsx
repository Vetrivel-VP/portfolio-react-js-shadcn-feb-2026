import React from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/header";
import Home from "@/containers/home";
import Works from "@/containers/works";
import About from "@/containers/about";
import Services from "@/containers/services";
import Testimonials from "@/containers/testimonials";
import Contact from "@/containers/contact";
import Footer from "./components/footer";

const App = () => {
  return (
    <div className="w-screen min-h-screen overflow-x-hidden flex-1">
      {/* header */}
      <Header />
      {/* home section */}
      <Home />

      {/* works */}
      <Works />
      {/* about  */}

      <About />

      {/* services */}
      <Services />
      {/* testimonial */}

      <Testimonials />

      {/* contact */}
      <Contact />

      {/* footer */}
      <Footer />
    </div>
  );
};

export default App;
