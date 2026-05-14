import img from "../assets/images/watchbio.jpg";
const Heritage = () => {
  return (
    <section className="py-16 px-6 bg-black relative">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
       <div className="order-2 md:order-1 flex justify-center">
  <div className="w-[280px] md:w-[380px]">
    <img 
      src={img} 
      alt="Craftsmanship" 
      className="rounded-sm shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 w-full"
    />
  </div>
</div>
        <div className="order-1 md:order-2 space-y-8 animate-reveal">
          <span className="text-[#D4AF37] text-xs uppercase tracking-[0.4em]">Our Legacy</span>
          <h2 className="text-4xl md:text-6xl font-light leading-tight text-white">Mastery in <br /> Every Second</h2>
          <p className="text-gray-400 leading-loose text-lg font-light">
            Each Luxora timepiece undergoes over 400 hours of assembly. Our master watchmakers in the heart of the Jura Mountains combine vintage techniques with aerospace-grade materials.
          </p>
          <div className="grid grid-cols-2 gap-8 py-6 border-y border-white/10">
            <div>
              <p className="text-3xl text-[#D4AF37] font-light mb-1">200+</p>
              <p className="text-[10px] uppercase tracking-widest text-gray-500">Unique Components</p>
            </div>
            <div>
              <p className="text-3xl text-[#D4AF37] font-light mb-1">35</p>
              <p className="text-[10px] uppercase tracking-widest text-gray-500">Jewel Bearings</p>
            </div>
          </div>
      
        </div>
      </div>
      <div className="w-full flex justify-center my-12 relative">
  
  {/* soft glow base */}
  <div className="absolute w-[60%] h-[1px] bg-[#D4AF37]/20 blur-sm" />

  {/* main gold line */}
  <div className="w-[70%] h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />

</div>
    </section>
  );
};

export default Heritage;
