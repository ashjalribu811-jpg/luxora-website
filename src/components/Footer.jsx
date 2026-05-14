import logo from "../assets/images/logo.png";

export default function Footer() {
    return (
        <footer className="bg-black px-6 border-t border-[#ded8d7]/20">
            <div className="max-w-7xl mx-auto py-6">
                <div className="flex flex-col md:flex-row items-start justify-between gap-10">
                    {/* Brand Section */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <img src={logo} alt="Luxora Logo" className="h-12 w-auto object-contain" />
                            <div>
                                <h2 className="text-2xl font-light text-[#ded8d7]">Luxora</h2>
                                <p className="text-gray-500 text-[11px] uppercase tracking-[0.45em]">Timepieces</p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <div className="space-y-4">
                        <h4 className="text-[#ded8d7] text-[11px] uppercase tracking-[0.4em] mb-2 font-light">Explore</h4>
                        <ul className="grid grid-cols-2 gap-2 text-gray-400 text-xs uppercase tracking-wider">
                            <li><a href="#" className="hover:text-white transition">Home</a></li>
                            <li><a href="#" className="hover:text-white transition">Mens</a></li>
                            <li><a href="#" className="hover:text-white transition">Kids</a></li>
                            <li><a href="#" className="hover:text-white transition">Womens</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
}