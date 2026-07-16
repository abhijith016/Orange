import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Pages/layouts/Layout";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import HeroSection from "./Pages/HeroSection/HeroSection";
import AboutSection from "./Pages/AboutSection/AboutSection";
import WhatWeDo from "./Pages/WhatWeDoSection/WhatWeDo";
import WhyChoose from "./Pages/WhyChoose/WhyChoose";
import Testimonials from "./Pages/Testimonials/Testimonials";
import ContactSection from "./Pages/ContactSection/ContactSection";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<Layout />}>

          <Route
            path="/"
            element={
              <>
                <HeroSection />
                <AboutSection />
                <WhatWeDo />
                <WhyChoose />
                <Testimonials />
                <ContactSection />
              </>
            }
          />

        </Route>

      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="light"
      />
    </BrowserRouter>
  );
}

export default App;