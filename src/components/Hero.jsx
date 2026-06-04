import fireflyVideo from "../assets/Video Project.mp4";

const Hero = () => {
  return (
    <section className="relative min-h-[115vh] pt-24 flex items-center justify-center overflow-hidden bg-black">

      {/* VIDEO BACKGROUND */}
      <div className="absolute inset-0 z-0 overflow-hidden">

        <video
          src={fireflyVideo}
          autoPlay
          loop
          muted
          playsInline
         className="absolute inset-0 w-full h-full object-cover scale-110 opacity-60 translate-y-6"
          style={{
            willChange: "transform",
            objectPosition: "center center",
          }}
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/40 to-black" />

        {/* GOLD GLOW */}
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#D4AF37]/10 blur-[180px]" />

      </div>

      {/* CONTENT */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-end pb-24 px-6">

        <div className="max-w-4xl text-center">

          {/* TAGLINE */}
          <p className="text-[#D4AF37] uppercase tracking-[0.5em] text-[10px] mb-6 animate-reveal">
            Luxuro Timepieces
          </p>

          {/* HEADING */}
          <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-serif leading-[0.95] mb-8 animate-reveal">
            Crafted For <br />
            Timeless Luxury
          </h1>

          {/* DESCRIPTION */}
          <p className="text-white/50 max-w-2xl mx-auto text-sm md:text-base leading-relaxed mb-12 animate-reveal">
            Discover precision-engineered watches designed with
            exceptional craftsmanship, elegant detailing, and timeless heritage.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-reveal">

            <button className="h-12 px-10 rounded-full bg-[#D4AF37] text-black text-[11px] uppercase tracking-[0.25em] font-semibold hover:bg-[#e6c14d] transition-all duration-500">
              Shop Collection
            </button>

            <button className="h-12 px-10 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white text-[11px] uppercase tracking-[0.25em] font-semibold hover:bg-white hover:text-black transition-all duration-500">
              Discover Story
            </button>

          </div>

        </div>

      </div>

      {/* SCROLL INDICATOR */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-60 z-20">

        <div className="w-px h-12 bg-white/40 animate-pulse" />

        <span className="text-[9px] uppercase tracking-[0.45em] text-white/60">
          Scroll
        </span>

      </div>

    </section>
  );
};

export default Hero;