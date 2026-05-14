import { ArrowUpRight } from "lucide-react";
import img1 from "../assets/images/featured1.jpg";
import img2 from "../assets/images/featured2.jpg";
import video from "../assets/video.mp4"

const Featured = () => {
  return (
    <section className="relative bg-black py-16 px-6 overflow-hidden">

      {/* PREMIUM BACKGROUND GLOW */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#D4AF37]/10 blur-[180px]" />

      <div className="relative max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 mb-14">

          <div>
            <p className="text-[#D4AF37] uppercase tracking-[0.45em] text-xs mb-5">
              Featured Collection
            </p>

            <h2 className="text-white text-3xl md:text-7xl font-serif leading-[1.05] max-w-4xl">
              Featured <br /> timepieces of the month
            </h2>
          </div>

         

        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT SIDE */}
          <div className="lg:col-span-8 flex flex-col gap-8">

            {/* MAIN FEATURE CARD */}
            <div className="relative rounded-[3rem] overflow-hidden group h-[700px]">

          <div className="relative rounded-[3rem] overflow-hidden group h-[700px]">

            <video
              src={video}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          </div>

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            </div>

            {/* PREMIUM INFO CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              {/* CARD */}
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hover:border-[#D4AF37]/30 transition-all duration-500">

                <p className="text-[#D4AF37] text-4xl font-serif mb-4">
                  15+
                </p>

                <h4 className="text-white text-xl mb-3">
                  Years Craftsmanship
                </h4>

                <p className="text-white/50 text-sm leading-relaxed">
                  Designed with precision engineering and timeless luxury detailing.
                </p>

              </div>

              {/* CARD */}
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hover:border-[#D4AF37]/30 transition-all duration-500">

                <p className="text-[#D4AF37] text-4xl font-serif mb-4">
                  Swiss
                </p>

                <h4 className="text-white text-xl mb-3">
                  Premium Movement
                </h4>

                <p className="text-white/50 text-sm leading-relaxed">
                  High-end automatic movement crafted for elite performance.
                </p>

              </div>
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hover:border-[#D4AF37]/30 transition-all duration-500">

                <p className="text-[#D4AF37] text-4xl font-serif mb-4">
                  10+
                </p>

                <h4 className="text-white text-xl mb-3">
                Brand partners
                </h4>

                <p className="text-white/50 text-sm leading-relaxed">
                  Trusted by luxury brands worldwide.
                </p>

              </div>

          
         

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-4 flex flex-col gap-8">

            {/* SIDE CARD 1 */}
            <div className="relative flex-1 min-h-[340px] rounded-[2.5rem] overflow-hidden group">

              <img
                src={img1}
                alt="Luxury Watch"
                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />

              <div className="absolute bottom-8 left-8 right-8">

                <p className="text-[#D4AF37] uppercase tracking-[0.35em] text-[10px] mb-4">
                  Premium Edition
                </p>

                <div className="flex items-end justify-between gap-4">

                  <div>
                    <h4 className="text-white text-3xl font-serif mb-2">
                      Royal Chrono
                    </h4>

                    <p className="text-white/50 text-sm">
                      Elegant luxury redefined.
                    </p>
                  </div>


                </div>

              </div>

            </div>

            {/* SIDE CARD 2 */}
            <div className="relative flex-1 min-h-[340px] rounded-[2.5rem] overflow-hidden group">

              <img
                src={img2}
                alt="Luxury Watch"
                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />

              <div className="absolute bottom-8 left-8 right-8">

                <p className="text-[#D4AF37] uppercase tracking-[0.35em] text-[10px] mb-4">
                  Luxury Series
                </p>

                <div className="flex items-end justify-between gap-4">

                  <div>
                    <h4 className="text-white text-3xl font-serif mb-2">
                      Midnight Gold
                    </h4>

                    <p className="text-white/50 text-sm">
                      Precision with bold elegance.
                    </p>
                  </div>

              

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
      <div className="w-full flex justify-center my-16 relative">
  
  {/* soft glow base */}
  <div className="absolute w-[60%] h-[1px] bg-[#D4AF37]/20 blur-sm" />

  {/* main gold line */}
  <div className="w-[70%] h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />

</div>
    </section>
  );
};

export default Featured;