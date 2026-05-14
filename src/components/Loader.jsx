import { useEffect, useState } from "react";

const Loader = () => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 bg-black flex items-center justify-center z-[9999] transition-opacity duration-1000 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div
        className={`relative flex items-center justify-center transition-all duration-1000 ${
          fadeOut ? "scale-125 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {/* GOLD GLOW */}
        <div className="absolute w-40 h-40 bg-[#D4AF37]/10 blur-3xl rounded-full animate-pulse" />

        {/* OUTER RING */}
        <div className="w-24 h-24 rounded-full border border-[#D4AF37]/20" />

        {/* SPINNING RING */}
        <div className="absolute w-24 h-24 rounded-full border-t border-[#D4AF37] animate-spin" />

        {/* CENTER TEXT */}
        <span className="absolute text-[#D4AF37] tracking-[0.45em] text-xs uppercase font-light">
          Luxora
        </span>
      </div>
    </div>
  );
};

export default Loader;