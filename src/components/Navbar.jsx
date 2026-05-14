import { useState, useEffect } from "react";
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  Heart,
} from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";
import { allProducts } from "../data/products";
import logo from "../assets/images/logo.png";

const Navbar = ({
  wishlistItems = [],
  cartItems = [],
  onAuthOpen,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Men", path: "/men" },
    { name: "Women", path: "/women" },
    { name: "Kids", path: "/kids" },
  ];

  const handleHomeClick = () => {
    navigate("/");
    setMobileMenu(false);
  };

  const handleCategoryClick = (path) => {
    navigate(path);
    setMobileMenu(false);
  };

  const handleAccountClick = () => {
    navigate("/login");
  };

  const wishlistCount = wishlistItems.length;
  const cartCount = cartItems.length;

  const showWishlistIcon = ["/men", "/women", "/kids", "/product"].includes(
    location.pathname
  );

  return (
    <>
      <header
        className={`fixed left-1/2 -translate-x-1/2 z-[999]
        transition-all duration-500 ease-out
        ${
          scrolled
            ? "top-3 w-[88%] max-w-6xl rounded-full bg-[#ded8d7]/95"
            : "top-5 w-[94%] max-w-7xl rounded-[2.5rem] bg-[#ded8d7]/90"
        }
        border border-[#ded8d7]/30 backdrop-blur-2xl text-[#5a5a5a]`}
      >
        <nav
          className={`flex items-center justify-between px-6 lg:px-10 ${
            scrolled ? "h-[72px]" : "h-[92px]"
          }`}
        >

          {/* LEFT */}
          <div className="hidden lg:flex gap-8 text-sm tracking-wide text-[#5a5a5a]">
            <button
              onClick={handleHomeClick}
              className="hover:text-[#D4AF37] transition-colors"
            >
              Home
            </button>

            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleCategoryClick(link.path)}
                className="hover:text-[#D4AF37] transition-colors"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* LOGO */}
          <button
            onClick={handleHomeClick}
            className="absolute left-1/2 -translate-x-1/2"
          >
            <img src={logo} className="h-12" />
          </button>

          {/* RIGHT */}
          <div className="hidden lg:flex gap-5 ml-auto text-[#5a5a5a]">

            <button
              onClick={() => setSearchOpen(true)}
              className="hover:text-[#D4AF37] transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            {showWishlistIcon && (
              <button
                onClick={() => navigate("/wishlist")}
                className="relative hover:text-[#D4AF37] transition-colors"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 text-[10px] bg-black text-white rounded-full px-1 min-w-[14px] text-center">
                    {wishlistCount}
                  </span>
                )}
              </button>
            )}

            <button
              onClick={() => navigate("/cart")}
              className="relative hover:text-[#D4AF37] transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 text-[10px] bg-black text-white rounded-full px-1 min-w-[14px] text-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={handleAccountClick}
              className="hover:text-[#D4AF37] transition-colors"
            >
              <User className="w-5 h-5" />
            </button>

          </div>

          {/* MOBILE MENU */}
          <button
            className="lg:hidden"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>

        </nav>
      </header>
    </>
  );
};

export default Navbar;