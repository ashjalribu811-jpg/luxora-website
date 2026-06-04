import { useState, useEffect } from "react";
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  Heart,
  CheckCircle2,
} from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/images/logo.png";

const Navbar = ({
  wishlistItems = [],
  cartItems = [],
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenu, setMobileMenu] = useState(false);
  const [user, setUser] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    const checkUser = () => {
      const userData = localStorage.getItem("user");
      if (userData) {
        try {
          setUser(JSON.parse(userData));
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };
    
    checkUser();
    
    window.addEventListener("authChange", checkUser);
    window.addEventListener("storage", checkUser);
    return () => {
      window.removeEventListener("authChange", checkUser);
      window.removeEventListener("storage", checkUser);
    };
  }, [location.pathname]);

  const navLinks = [
    { name: "Men", path: "/men" },
    { name: "Women", path: "/women" },
    { name: "Kids", path: "/kids" },
  ];

  const wishlistCount = wishlistItems.length;
  const cartCount = cartItems.length;

  const showWishlistIcon = ["/men", "/women", "/kids", "/product"].includes(
    location.pathname
  );

  const linkStyle =
    "hover:text-[#D4AF37] transition-colors duration-200";

  const iconStyle =
    "hover:text-[#D4AF37] transition-colors duration-200";

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("authChange"));
    setShowLogoutModal(true);

    setTimeout(() => {
      setShowLogoutModal(false);
      navigate("/");
    }, 2000);
  };

  return (
    <>
    <header
      className="fixed top-4 left-1/2 -translate-x-1/2 z-[999]
      w-[93%] max-w-6xl rounded-full
      bg-[#ded8d7]/90 border border-[#ded8d7]/30
      backdrop-blur-2xl text-[#5a5a5a]"
    >
      <nav className="flex items-center justify-between px-6 h-[68px]">

        {/* LEFT */}
        <div className="hidden lg:flex gap-7 text-sm tracking-wide">
          <button onClick={() => navigate("/")} className={linkStyle}>
            Home
          </button>

          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => navigate(link.path)}
              className={linkStyle}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* LOGO */}
        <button
          onClick={() => navigate("/")}
          className="absolute left-1/2 -translate-x-1/2"
        >
          <img src={logo} className="h-9" />
        </button>

        {/* RIGHT */}
        <div className="hidden lg:flex gap-5 ml-auto items-center">

          <button onClick={() => navigate("/search")} className={iconStyle}>
            <Search className="w-5 h-5" />
          </button>

          {showWishlistIcon && (
            <button
              onClick={() => navigate("/wishlist")}
              className={`relative ${iconStyle}`}
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 text-[10px] bg-black text-white rounded-full px-1">
                  {wishlistCount}
                </span>
              )}
            </button>
          )}

          <button
            onClick={() => navigate("/cart")}
            className={`relative ${iconStyle}`}
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 text-[10px] bg-black text-white rounded-full px-1">
                {cartCount}
              </span>
            )}
          </button>

          {user ? (
            <div className="relative group">
              <div 
                className="w-8 h-8 rounded-full bg-[#D4AF37]/20 border-2 border-[#D4AF37] flex items-center justify-center text-[#D4AF37] font-bold text-sm uppercase cursor-pointer hover:bg-[#D4AF37] hover:text-black transition-all duration-300"
                title={user.name || user.email}
              >
                {(user.name || user.email || "?").charAt(0)}
              </div>
              {/* Dropdown */}
              <div className="absolute right-0 top-full mt-2 w-48 bg-[#0b0b0b] border border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 overflow-hidden z-50">
                <div className="px-4 py-3 border-b border-white/10">
                  <p className="text-white text-sm font-medium truncate">{user.name || "User"}</p>
                  <p className="text-white/40 text-xs truncate">{user.email || ""}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-white/5 transition-colors"
                >
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <button onClick={() => navigate("/login")} className={iconStyle}>
              <User className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* MOBILE */}
        <button
          className="lg:hidden"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? (
            <X className="w-5 h-5 hover:text-[#D4AF37]" />
          ) : (
            <Menu className="w-5 h-5 hover:text-[#D4AF37]" />
          )}
        </button>

      </nav>

      {/* MOBILE MENU */}
      {mobileMenu && (
        <div className="lg:hidden bg-[#ded8d7]/95 backdrop-blur-2xl border-t border-white/10 rounded-b-3xl px-6 py-6 space-y-4">
          {/* User info on mobile */}
          {user && (
            <div className="flex items-center gap-3 pb-4 border-b border-black/10">
              <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 border-2 border-[#D4AF37] flex items-center justify-center text-[#D4AF37] font-bold text-lg uppercase">
                {(user.name || user.email || "?").charAt(0)}
              </div>
              <div>
                <p className="text-sm font-medium text-black">{user.name || "User"}</p>
                <p className="text-xs text-black/40">{user.email || ""}</p>
              </div>
            </div>
          )}

          <button onClick={() => { navigate("/"); setMobileMenu(false); }} className="block w-full text-left text-sm hover:text-[#D4AF37] transition">Home</button>
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => { navigate(link.path); setMobileMenu(false); }}
              className="block w-full text-left text-sm hover:text-[#D4AF37] transition"
            >
              {link.name}
            </button>
          ))}

          <div className="pt-2 border-t border-black/10">
            {user ? (
              <button
                onClick={() => { handleLogout(); setMobileMenu(false); }}
                className="text-sm text-red-500 hover:text-red-400 transition"
              >
                Sign Out
              </button>
            ) : (
              <button
                onClick={() => { navigate("/login"); setMobileMenu(false); }}
                className="text-sm text-[#D4AF37] hover:underline transition"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      )}

    </header>

    {/* LOGOUT SUCCESS MODAL */}
    {showLogoutModal && (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">

        <div className="w-full max-w-sm rounded-3xl border border-[#D4AF37]/20 bg-[#0b0b0b] p-8 shadow-2xl animate-[fadeIn_.3s_ease]">

          {/* CLOSE */}
          <div className="flex justify-end">
            <button
              onClick={() => setShowLogoutModal(false)}
              className="text-white/40 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>

          {/* ICON */}
          <div className="flex justify-center mb-5">
            <div className="w-20 h-20 rounded-full bg-[#D4AF37]/10 flex items-center justify-center border border-[#D4AF37]/30">
              <CheckCircle2
                size={42}
                className="text-[#D4AF37]"
              />
            </div>
          </div>

          {/* TEXT */}
          <div className="text-center">
            <h2 className="text-2xl font-serif text-white mb-3">
              Logged Out Successfully
            </h2>

            <p className="text-sm text-white/50 leading-relaxed">
              You have been signed out of Luxora.
              <br />
              Redirecting to homepage...
            </p>
          </div>

          {/* LOADER */}
          <div className="flex justify-center mt-6">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#D4AF37]/20 border-t-[#D4AF37]"></div>
          </div>

        </div>
      </div>
    )}

    </>
  );
};

export default Navbar;