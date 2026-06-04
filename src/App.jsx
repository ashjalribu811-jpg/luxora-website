import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  useLocation,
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
import Checkout from "./pages/Checkout";

import AdminLogin from "./pages/admin/AdminLogin";
import Dashboard from "./pages/admin/Dashboard";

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

function ProtectedAdmin({ children }) {
  const admin = localStorage.getItem("admin");
  const adminToken = localStorage.getItem("adminToken");

  if (!admin && !adminToken) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  const location = useLocation();

  const isAdminPage =
    location.pathname === "/dashboard" ||
    location.pathname.startsWith("/admin");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const addToWishlist = (item) => {
    if (!item) return;

    const key = item._id ?? item.id ?? item.name;

    setWishlistItems((prev) => {
      if (prev.some((i) => (i._id ?? i.id ?? i.name) === key)) {
        return prev;
      }

      return [...prev, item];
    });
  };

  const removeFromWishlist = (key) => {
    setWishlistItems((prev) =>
      prev.filter((i) => (i._id ?? i.id ?? i.name) !== key)
    );
  };

  const addToCart = (item) => {
    if (!item) return;
    setCartItems((prev) => [...prev, item]);
  };

  const removeFromCart = (index) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID || ""}>
      {loading && <Loader />}

      <div className="min-h-screen bg-black">
        {!isAdminPage && (
          <Navbar wishlistItems={wishlistItems} cartItems={cartItems} />
        )}

        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/men" element={<Men addToWishlist={addToWishlist} />} />
          <Route
            path="/women"
            element={<Women addToWishlist={addToWishlist} />}
          />
          <Route
            path="/kids"
            element={<Kids addToWishlist={addToWishlist} />}
          />

          <Route
            path="/product"
            element={
              <ProductDetails
                addToWishlist={addToWishlist}
                addToCart={addToCart}
              />
            }
          />

          <Route
            path="/wishlist"
            element={
              <Wishlist
                wishlistItems={wishlistItems}
                removeFromWishlist={removeFromWishlist}
              />
            }
          />

          <Route
            path="/cart"
            element={
              <Cart cartItems={cartItems} removeFromCart={removeFromCart} />
            }
          />

          <Route path="/checkout" element={<Checkout />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify" element={<VerifyEmail />} />
          <Route path="/set-password" element={<SetPassword />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />

          <Route path="/admin/login" element={<AdminLogin />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedAdmin>
                <Dashboard />
              </ProtectedAdmin>
            }
          />

          <Route path="/admin/dashboard" element={<Navigate to="/dashboard" replace />} />
          <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
        </Routes>
      </div>
    </GoogleOAuthProvider>
  );
}