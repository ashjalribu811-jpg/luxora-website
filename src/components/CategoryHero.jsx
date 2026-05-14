export default function CategoryHero({ title, subtitle, image }) {
  return (
    <div className="relative w-full h-[55vh] flex items-center justify-center overflow-hidden mb-16 rounded-[2.5rem]">

      {/* BACKGROUND IMAGE */}
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover scale-105"
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60" />

      {/* CONTENT */}
      <div className="relative text-center px-6">
        <p className="text-[#D4AF37] uppercase tracking-[0.4em] text-xs mb-3">
          Luxora Collection
        </p>

        <h1 className="text-white text-5xl lg:text-6xl font-serif mb-4">
          {title}
        </h1>

        <p className="text-white/70 max-w-xl mx-auto text-sm lg:text-base">
          {subtitle}
        </p>
      </div>

    </div>
  );
}