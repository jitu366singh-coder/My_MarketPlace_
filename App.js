import React, { useEffect, useState } from "react";

import {
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

// Header
import Header from "./components/header/Header";

// Home
import Home from "./components/home/Home";

// Footer
import Footer from "./components/footer/Footer";

// Loader
import Loader from "./components/loader/Loader";

// Authentication
import SignUp from "./components/login-register/SignUp";
import SignIn from "./components/login-register/SignIn";

// Profile
import Profile from "./components/profile/Profile";

// Orders
import Orders from "./components/profile/Orders";
//About
import About from "./components/about/About";

import "./App.css";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <Loader message="Preparing your shopping experience..." />
    );
  }

  return (
    <div className="app">

      <ScrollToTop />

      <Header />

      <main className="main-content">
        <Routes>

          <Route path="/" element={<Home />} />

          {/* Authentication */}
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<SignIn />} />

          {/* User Profile */}
          <Route path="/profile" element={<Profile />} />

          {/* Orders */}
          <Route path="/orders" element={<Orders />} />

          {/* Temporary Cart Page */}
          <Route
            path="/cart"
            element={<h2 style={{ padding: "40px" }}>Your Cart</h2>}
          />

          {/* Temporary Search Page */}
          <Route
            path="/search"
            element={
              <h2 style={{ padding: "40px" }}>
                Search Results Coming Soon
              </h2>
            }
          />

          {/* Invalid Routes */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

          {/* About Page */}
          <Route
            path="/about"
            element={<About/>}
            
          />

        </Routes>
      </main>

      <Footer />

    </div>
  );
}

export default App;