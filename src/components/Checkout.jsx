import React, { useState } from "react";
import {
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Lock,
  CreditCard,
  Award,
  Truck,
} from "lucide-react";

const INITIAL_CART = [
  {
    id: 1,
    collection: "GRAND COMPLICATION",
    name: "Vanguard Chronograph Gold",
    specs: "42mm Case • Rose Gold",
    price: 42500,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: 2,
    collection: "MIDNIGHT SERIES",
    name: "Eclipse Obsidian Edition",
    specs: "40mm Case • Matte Steel",
    price: 18200,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=200",
  },
];

export default function Checkout() {
  const [cart, setCart] = useState(INITIAL_CART);

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const insurance = 250;
  const total = subtotal + insurance;

  return (
    <div className="min-h-screen bg-[#050505] text-white">

      {/* HEADER */}
      <header className="pt-16 pb-12 text-center">
        <h1 className="text-6xl font-serif mb-8">Checkout</h1>

        <div className="flex justify-center gap-8 text-[10px] uppercase tracking-widest text-white/40">
          <span className="text-amber-200">01 Review</span>
          <span>02 Shipping</span>
          <span>03 Payment</span>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-6 pb-24 grid lg:grid-cols-12 gap-16">

        {/* LEFT */}
        <div className="lg:col-span-7 space-y-16">

          {/* CART ITEMS */}
          <section>
            <h2 className="text-2xl font-serif border-b border-white/10 pb-4 mb-8">
              Your Selection
            </h2>

            <div className="space-y-10">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-6">

                  <img
                    src={item.image}
                    className="w-28 h-28 object-cover rounded border border-white/10"
                    alt={item.name}
                  />

                  <div className="flex-1">
                    <p className="text-xs text-amber-200 uppercase tracking-widest">
                      {item.collection}
                    </p>

                    <h3 className="text-xl mt-1">{item.name}</h3>
                    <p className="text-sm text-white/40">{item.specs}</p>
                  </div>

                  <div className="flex flex-col items-end gap-3">

                    {/* QTY */}
                    <div className="flex items-center border border-white/10">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-2 hover:bg-white/10"
                      >
                        <Minus size={14} />
                      </button>

                      <span className="px-4">{item.quantity}</span>

                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-2 hover:bg-white/10"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <p className="text-amber-200">
                      ${(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SHIPPING */}
          <section>
            <h2 className="text-2xl font-serif border-b border-white/10 pb-4 mb-8">
              Shipping
            </h2>

            <div className="grid grid-cols-2 gap-8">

              <input
                className="bg-transparent border-b border-white/10 py-2"
                placeholder="First Name"
              />

              <input
                className="bg-transparent border-b border-white/10 py-2"
                placeholder="Last Name"
              />

              <input
                className="col-span-2 bg-transparent border-b border-white/10 py-2"
                placeholder="Address"
              />
            </div>
          </section>

          {/* PAYMENT */}
          <section>
            <h2 className="text-2xl font-serif border-b border-white/10 pb-4 mb-8">
              Payment
            </h2>

            <div className="border border-white/10 p-8 space-y-6">

              <input
                className="w-full bg-transparent border-b border-white/10 py-3 tracking-widest"
                placeholder="Card Number"
              />

              <div className="grid grid-cols-2 gap-6">
                <input
                  className="bg-transparent border-b border-white/10 py-3"
                  placeholder="MM/YY"
                />
                <input
                  className="bg-transparent border-b border-white/10 py-3"
                  placeholder="CVC"
                />
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT */}
        <aside className="lg:col-span-5">

          <div className="sticky top-10 bg-white/5 border border-white/10 p-10 rounded-2xl">

            <ShieldCheck className="absolute text-white/10 right-0 top-0" size={120} />

            <h2 className="text-3xl font-serif mb-8">Order Summary</h2>

            <div className="space-y-4 text-sm">

              <div className="flex justify-between">
                <span className="text-white/60">Subtotal</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-white/60">Shipping</span>
                <span className="text-green-400">Free</span>
              </div>

              <div className="flex justify-between">
                <span className="text-white/60">Insurance</span>
                <span>${insurance}</span>
              </div>

              <div className="border-t border-white/10 pt-6 flex justify-between text-xl">
                <span>Total</span>
                <span className="text-amber-200">
                  ${total.toLocaleString()}
                </span>
              </div>
            </div>

            <button className="w-full mt-10 py-4 bg-amber-200 text-black uppercase tracking-widest hover:bg-white transition flex items-center justify-center gap-2">
              Proceed <ArrowRight size={16} />
            </button>

            <p className="text-center text-[10px] mt-4 text-white/30 uppercase">
              Secure Checkout
            </p>
          </div>

          {/* FEATURES */}
          <div className="grid grid-cols-2 gap-4 mt-6">

            <div className="p-4 border border-white/10 text-center">
              <Award className="mx-auto mb-2 text-amber-200" />
              <p className="text-[10px] uppercase text-white/40">
                Heritage
              </p>
            </div>

            <div className="p-4 border border-white/10 text-center">
              <Truck className="mx-auto mb-2 text-amber-200" />
              <p className="text-[10px] uppercase text-white/40">
                Delivery
              </p>
            </div>

          </div>
        </aside>
      </main>

      {/* FOOTER */}
      <footer className="py-10 text-center border-t border-white/5 text-[10px] tracking-[0.5em] text-white/10">
        LUXORA GENÈVE
      </footer>
    </div>
  );
}