import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { FaArrowUp } from "react-icons/fa";
import MainAnimation, { PageTransition } from "./components/MainAnimation";

import About from "./pages/About";
import Blogs from "./pages/Blogs";
import Contact from "./pages/Contact";
import Enquiry from "./pages/Enquiry";

import EventPlanners from "./pages/EventPlanners";
import Favorites from "./pages/Favorites";
import Home from "./pages/Home";
import JoinAsVendor from "./pages/JoinAsVendor";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import NotFound from "./pages/NotFound";
import Search from "./pages/Search";
import VendorCategories from "./pages/VendorCategories";
import VendorProfile from "./pages/VendorProfile";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";



function App() {
    const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <BrowserRouter>
      <>
        {/* Brand intro: first thing rendered on every load / reload */}
        <MainAnimation />

        <PageTransition>
          <Routes>
            <Route path="/" element={<Home />} />
            
            
            <Route path="/vendor-categories" element={<VendorCategories />} />
            <Route path="/vendor-profile" element={<VendorProfile />} />
            <Route path="/vendor-profile/:vendorId" element={<VendorProfile />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/enquiry" element={<Enquiry />} />
            <Route path="/login" element={<Login />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsAndConditions />} />
            <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
            <Route path="/event-planners" element={<EventPlanners />} />
            
            <Route
              path="/vendor-login"
              element={<Login initialMode="vendor" />}
            />
            <Route path="/signup" element={<Signup />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/join-as-vendor" element={<JoinAsVendor />} />
            <Route path="/search" element={<Search />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
          {showScrollTop && (
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            title="Back to top"
            className="fixed bottom-28 right-7 z-[60] flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-[#E98BAA] to-[#F3A77B] text-white shadow-lg shadow-pink-900/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E98BAA] max-sm:bottom-24 max-sm:right-4 motion-reduce:transition-none"
          >
            <FaArrowUp size={20} />
          </button>
        )}
        <a
          href="https://wa.me/917448181396"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          title="Chat with us on WhatsApp"
          className="fixed bottom-7 right-7 z-[60] flex h-16 w-16 items-center justify-center rounded-full bg-[#12B886] text-white shadow-lg shadow-emerald-900/20 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#12B886] max-sm:bottom-4 max-sm:right-4 motion-reduce:transition-none"
        >
          <span className="absolute inset-0 -z-10 rounded-full bg-[#12B886]/40 motion-safe:animate-ping motion-reduce:animate-none" aria-hidden="true" />
          <FaWhatsapp size={32} aria-hidden="true" />
          <span className="absolute right-0 top-0 h-4 w-4 rounded-full border-2 border-white bg-[#12B886]" aria-hidden="true" />
        </a>
      </>
    </BrowserRouter>
  );
}

export default App;
