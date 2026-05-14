import { useEffect, useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { GoogleOAuthProvider } from "@react-oauth/google";

import Navbar from "./components/Navbar";
import Loader from "./components/Loader";

import Hero from "./components/Hero";
import Featured from "./components/Featured";
import Heritage from "./components/Heritage";
import CuratedChoice from "./components/CuratedChoice";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

import Men from "./pages/men";
import Women from "./pages/women";
import Kids from "./pages/kids";

import ProductDetails from "./pages/productDetails";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";

import Login from "./pages/login";
import Register from "./pages/register";
import VerifyEmail from "./pages/verifyEmail";
import SetPassword from "./pages/SetPassword";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";


const HomePage = () => (
  <>
    <Hero />
    <Featured />
    <Heritage />
    <CuratedChoice category="All" />
    <Testimonials />
    <Footer />
  </>
);

export default function App() {
  const [loading, setLoading] =
    useState(true);

  const [
    wishlistItems,
    setWishlistItems,
  ] = useState([]);

  const [cartItems, setCartItems] =
    useState([]);

  // LOADER
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // ========================
  // WISHLIST
  // ========================

  const addToWishlist = (item) => {
    if (!item) return;

    const key =
      item.id ?? item.name;

    setWishlistItems((prev) => {
      if (
        prev.some(
          (i) =>
            (i.id ?? i.name) === key
        )
      ) {
        return prev;
      }

      return [...prev, item];
    });
  };

  const removeFromWishlist = (
    key
  ) => {
    setWishlistItems((prev) =>
      prev.filter(
        (i) =>
          (i.id ?? i.name) !== key
      )
    );
  };

  // ========================
  // CART
  // ========================

  const addToCart = (item) => {
    if (!item) return;

    setCartItems((prev) => [
      ...prev,
      item,
    ]);
  };

  const removeFromCart = (
    index
  ) => {
    setCartItems((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  return (
    <GoogleOAuthProvider
      clientId={
        import.meta.env
          .VITE_GOOGLE_CLIENT_ID || ""
      }
    >
      <BrowserRouter>

        {/* LOADER */}
        {loading && <Loader />}

        <div className="min-h-screen bg-black">

          {/* NAVBAR */}
          <Navbar
            wishlistItems={
              wishlistItems
            }
            cartItems={cartItems}
          />

          {/* ROUTES */}
          <Routes>

            {/* HOME */}
            <Route
              path="/"
              element={<HomePage />}
            />

            {/* PRODUCTS */}
            <Route
              path="/men"
              element={
                <Men
                  addToWishlist={
                    addToWishlist
                  }
                />
              }
            />

            <Route
              path="/women"
              element={
                <Women
                  addToWishlist={
                    addToWishlist
                  }
                />
              }
            />

            <Route
              path="/kids"
              element={
                <Kids
                  addToWishlist={
                    addToWishlist
                  }
                />
              }
            />

            {/* PRODUCT DETAILS */}
            <Route
              path="/product"
              element={
                <ProductDetails
                  addToWishlist={
                    addToWishlist
                  }
                  addToCart={
                    addToCart
                  }
                />
              }
            />

            {/* WISHLIST */}
            <Route
              path="/wishlist"
              element={
                <Wishlist
                  wishlistItems={
                    wishlistItems
                  }
                  removeFromWishlist={
                    removeFromWishlist
                  }
                />
              }
            />

            {/* CART */}
            <Route
              path="/cart"
              element={
                <Cart
                  cartItems={cartItems}
                  removeFromCart={
                    removeFromCart
                  }
                />
              }
            />

            {/* AUTH */}
            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/register"
              element={<Register />}
            />

            <Route
              path="/verify"
              element={<VerifyEmail />}
            />

            <Route
              path="/set-password"
              element={<SetPassword />}
            />

            <Route
              path="/forgot-password"
              element={<ForgotPassword />}
            />
            <Route
              path="/reset-password/:token"
              element={<ResetPassword />}
            />

            {/* RESET PASSWORD */}
        

          </Routes>

        </div>

      </BrowserRouter>
    </GoogleOAuthProvider>
  );
}