import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

const stripePromise = loadStripe("pk_test_51Te8vqPAO9VOty3VWP1Z4qbLAFJ4Brn0Y4fbBLpQlpZuiMponP48JtwO4Jfxl20hiOjJGqwjUtsV1iZVsl0NKIGA008wpZmfKF");

import {
  ShieldCheck,
  Award,
  Truck,
  Lock,
  Wifi,
  ArrowRight,
  CheckCircle,
  Sparkles,
  CreditCard,
  User,
  MapPin,
  Plus,
  Minus,
} from "lucide-react";

function CheckoutContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);

  const [checkoutProducts, setCheckoutProducts] = useState(
    (location.state?.products || []).map((item) => ({
      ...item,
      quantity: item.quantity || 1,
    }))
  );

  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Montserrat:wght@200;300;400;500;600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    return () => document.head.removeChild(link);
  }, []);

  const [activeStep, setActiveStep] = useState(1);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [firstName, setFirstName] = useState("James");
  const [lastName, setLastName] = useState("Sterling");
  const [shippingAddress, setShippingAddress] = useState(
    "15 Park Lane, Mayfair, London W1K 1PN"
  );

  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const INSURANCE_COST = 250;

  const getPrice = (price) => {
    if (typeof price === "string") {
      return parseFloat(price.replace(/[^0-9.]/g, "")) || 0;
    }

    return price || 0;
  };

  const updateQuantity = (id, type) => {
    setCheckoutProducts((prev) =>
      prev.map((item) => {
        const itemId = item.id ?? item.name;

        if (itemId !== id) return item;

        return {
          ...item,
          quantity:
            type === "increase"
              ? item.quantity + 1
              : Math.max(1, item.quantity - 1),
        };
      })
    );
  };

  const subtotal = checkoutProducts.reduce(
    (sum, item) => sum + getPrice(item.price) * item.quantity,
    0
  );

  const total = subtotal > 0 ? subtotal + INSURANCE_COST : 0;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    }).format(value);
  };

  const handleProceed = async () => {
    if (checkoutProducts.length === 0) {
      navigate("/");
      return;
    }

    if (activeStep < 3) {
      setActiveStep(activeStep + 1);
    } else {
      if (!stripe || !elements) return;
      
      try {
        setLoading(true);
        const response = await fetch("http://localhost:5000/api/payment/create-payment-intent", {
           method: "POST",
           headers: { "Content-Type": "application/json" },
           body: JSON.stringify({ amount: total })
        });
        
        const data = await response.json();
        
        if (!response.ok) {
           throw new Error(data.message || "Failed to initialize payment");
        }
        
        const { clientSecret } = data;
        
        const cardElement = elements.getElement(CardElement);
        
        const paymentResult = await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: cardElement,
            billing_details: {
              name: `${firstName} ${lastName}`,
            }
          }
        });
        
        if (paymentResult.error) {
           alert(paymentResult.error.message);
        } else {
           if (paymentResult.paymentIntent.status === "succeeded") {
             setShowSuccessModal(true);
           }
        }
      } catch (err) {
        console.error(err);
        alert(err.message || "Payment failed");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#eaeaea] font-['Montserrat',sans-serif] selection:bg-[#c5a880]/30 selection:text-[#c5a880] pb-24 relative overflow-hidden">
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[80%] h-[60%] bg-gradient-to-b from-[#c5a880]/5 to-transparent blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 pt-16 relative z-10">
        <header className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-['Playfair_Display',serif] tracking-wide text-white drop-shadow-md">
            Checkout
          </h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-12">
            <section
              className={`transition-all duration-500 ${
                activeStep === 1 ? "opacity-100" : "opacity-40 hover:opacity-75"
              }`}
            >
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-8">
                <h2 className="text-xl md:text-2xl font-['Playfair_Display',serif] tracking-wider text-white">
                  Your Selection
                </h2>

                {activeStep > 1 && checkoutProducts.length > 0 && (
                  <span className="text-xs text-[#c5a880] flex items-center gap-1 font-['Cinzel']">
                    Verified <CheckCircle className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>

              {checkoutProducts.length > 0 ? (
                checkoutProducts.map((item) => (
                  <div
                    key={item.id ?? item.name}
                    className="flex items-center justify-between gap-5 py-6 group border-b border-zinc-900/60"
                  >
                    <div className="flex items-center space-x-6">
                      <div className="w-20 h-20 md:w-24 md:h-24 bg-zinc-950 rounded-lg border border-zinc-800 overflow-hidden flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                        />
                      </div>

                      <div>
                        <span className="text-[10px] tracking-[0.2em] text-[#c5a880] font-['Cinzel'] block mb-1">
                          LUXORA COLLECTION
                        </span>

                        <h3 className="text-sm md:text-base font-['Playfair_Display',serif] text-white">
                          {item.name}
                        </h3>

                        {item.description && (
                          <p className="text-xs text-zinc-500 mt-1 font-light max-w-xs line-clamp-2">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-3">
                      <div className="flex items-center border border-zinc-800 rounded bg-zinc-950 px-2 py-1">
                        <button
                          onClick={() =>
                            updateQuantity(item.id ?? item.name, "decrease")
                          }
                          className="p-1 text-zinc-500 hover:text-[#c5a880] transition"
                        >
                          <Minus size={14} />
                        </button>

                        <span className="px-4 text-xs text-white">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            updateQuantity(item.id ?? item.name, "increase")
                          }
                          className="p-1 text-zinc-500 hover:text-[#c5a880] transition"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <span className="text-sm md:text-base font-light text-[#c5a880] whitespace-nowrap">
                        {formatCurrency(getPrice(item.price) * item.quantity)}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-8 text-center">
                  <p className="text-zinc-400 text-sm mb-5">
                    No product selected for checkout.
                  </p>

                  <button
                    onClick={() => navigate("/")}
                    className="rounded-full bg-[#c5a880] px-7 py-3 text-xs uppercase tracking-[0.25em] text-black font-semibold hover:bg-white transition"
                  >
                    Return to Store
                  </button>
                </div>
              )}
            </section>

            <section
              className={`transition-all duration-500 ${
                activeStep === 2
                  ? "opacity-100 scale-[1.01]"
                  : "opacity-40 hover:opacity-75"
              }`}
            >
              <div className="pb-4 border-b border-zinc-800 mb-8 flex items-center justify-between">
                <h2 className="text-xl md:text-2xl font-['Playfair_Display',serif] tracking-wider text-white">
                  Shipping Destination
                </h2>

                {activeStep === 2 && (
                  <span className="text-xs text-[#c5a880] animate-pulse font-['Cinzel'] flex items-center gap-1.5">
                    Editing <Sparkles className="w-3 h-3" />
                  </span>
                )}
              </div>

              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative group">
                    <label className="text-[10px] tracking-widest text-white/70 uppercase block mb-2 font-['Cinzel']">
                      First Name
                    </label>

                    <div className="flex items-center">
                      <User className="w-4 h-4 text-zinc-600 mr-2 absolute left-0" />
                      <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full bg-transparent border-b border-zinc-800 focus:border-[#c5a880] text-sm py-2 pl-6 text-white placeholder-zinc-700 outline-none transition-colors"
                        placeholder="First Name"
                      />
                    </div>
                  </div>

                  <div className="relative group">
                    <label className="text-[10px] tracking-widest text-zinc-500 uppercase block mb-2 font-['Cinzel']">
                      Last Name
                    </label>

                    <div className="flex items-center">
                      <User className="w-4 h-4 text-zinc-600 mr-2 absolute left-0" />
                      <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full bg-transparent border-b border-zinc-800 focus:border-[#c5a880] text-sm py-2 pl-6 text-white placeholder-zinc-700 outline-none transition-colors"
                        placeholder="Last Name"
                      />
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <label className="text-[10px] tracking-widest text-white/70 uppercase block mb-2 font-['Cinzel']">
                    Shipping Address
                  </label>

                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 text-zinc-600 mr-2 absolute left-0" />
                    <input
                      type="text"
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      className="w-full bg-transparent border-b border-zinc-800 focus:border-[#c5a880] text-sm py-2 pl-6 text-white placeholder-zinc-700 outline-none transition-colors"
                      placeholder="Shipping Address"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section
              className={`transition-all duration-500 ${
                activeStep === 3
                  ? "opacity-100 scale-[1.01]"
                  : "opacity-40 hover:opacity-75"
              }`}
            >
              <div className="pb-4 border-b border-zinc-800 mb-8 flex items-center justify-between">
                <h2 className="text-xl md:text-2xl font-['Playfair_Display',serif] tracking-wider text-white">
                  Payment Method
                </h2>

                {activeStep === 3 && (
                  <span className="text-xs text-[#c5a880] animate-pulse font-['Cinzel'] flex items-center gap-1.5">
                    Secure Vault Active <Lock className="w-3 h-3" />
                  </span>
                )}
              </div>

              <div className="border border-zinc-800 bg-zinc-950/80 p-8 rounded-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 flex space-x-3 text-zinc-600">
                  <Wifi className="w-5 h-5 rotate-90" />
                  <Lock className="w-5 h-5 text-zinc-500" />
                </div>

                <div className="space-y-8">
                  <div>
                    <label className="text-[10px] tracking-widest text-zinc-500 uppercase block mb-4 font-['Cinzel']">
                      Credit Card Details
                    </label>
                    <div className="border-b border-zinc-800 focus-within:border-[#c5a880] transition-colors pb-2">
                      <CardElement options={{
                        style: {
                          base: {
                            fontSize: '14px',
                            color: '#ffffff',
                            fontFamily: '"Montserrat", sans-serif',
                            '::placeholder': {
                              color: '#3f3f46',
                            },
                            iconColor: '#c5a880',
                          },
                          invalid: {
                            color: '#ef4444',
                            iconColor: '#ef4444',
                          },
                        },
                      }}/>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="border border-zinc-800 bg-[#0c0c0e] p-8 md:p-10 rounded-lg relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#c5a880]/60 to-transparent" />

              <div className="flex justify-between items-start mb-10">
                <h3 className="text-2xl font-['Playfair_Display',serif] text-white tracking-wide">
                  Order Summary
                </h3>

                <div className="text-zinc-700 hover:text-[#c5a880] transition-colors">
                  <ShieldCheck className="w-12 h-12 stroke-[1]" />
                </div>
              </div>

              <div className="flex justify-between items-center text-sm py-4 border-b border-zinc-900">
                <span className="text-zinc-500 font-light">Subtotal</span>
                <span className="text-zinc-300 font-medium tracking-wide">
                  {formatCurrency(subtotal)}
                </span>
              </div>

              <div className="flex justify-between items-center text-sm py-4 border-b border-zinc-900">
                <span className="text-zinc-500 font-light">
                  Complimentary Shipping
                </span>

                <span className="text-[#c5a880] text-xs font-['Cinzel'] tracking-widest">
                  FREE
                </span>
              </div>

              <div className="flex justify-between items-center text-sm py-4 mb-8">
                <span className="text-zinc-500 font-light">
                  Insurance & Handling
                </span>

                <span className="text-zinc-300 font-medium tracking-wide">
                  {subtotal > 0 ? formatCurrency(INSURANCE_COST) : "$0.00"}
                </span>
              </div>

              <div className="flex flex-col space-y-2 mb-10">
                <span className="text-[10px] tracking-[0.25em] text-zinc-500 uppercase font-['Cinzel']">
                  TOTAL
                </span>

                <span className="text-4xl font-light text-[#c5a880] tracking-tight">
                  {formatCurrency(total)}
                </span>
              </div>

              <button
                onClick={handleProceed}
                className="w-full border border-[#c5a880] bg-transparent hover:bg-[#c5a880] text-white hover:text-black py-4 px-6 rounded transition-all duration-500 flex items-center justify-center space-x-3 group relative overflow-hidden"
              >
                <span className="text-xs tracking-[0.3em] font-['Cinzel'] uppercase font-semibold">
                  {checkoutProducts.length === 0 && "RETURN TO STORE"}
                  {checkoutProducts.length > 0 &&
                    activeStep === 1 &&
                    "PROCEED TO SHIPPING"}
                  {checkoutProducts.length > 0 &&
                    activeStep === 2 &&
                    "PROCEED TO PAYMENT"}
                  {checkoutProducts.length > 0 &&
                    activeStep === 3 &&
                    (loading ? "PROCESSING..." : "AUTHORIZE TRANSACTION")}
                </span>

                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300" />
              </button>

              <div className="text-center mt-6">
                <span className="text-[9px] tracking-[0.2em] text-zinc-600 font-['Cinzel'] inline-flex items-center gap-1.5 uppercase">
                  <Lock className="w-2.5 h-2.5" /> SECURE CHECKOUT ENCRYPTED VIA
                  LUXORA VAULT
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="border border-zinc-900 bg-[#0c0c0e]/60 px-4 py-5 rounded-lg flex flex-col items-center text-center space-y-2.5 hover:border-[#c5a880]/30 transition-colors">
                <Award className="w-6 h-6 text-[#c5a880] stroke-[1]" />
                <span className="text-[10px] tracking-[0.15em] text-zinc-400 font-['Cinzel'] font-semibold">
                  HERITAGE GUARANTEE
                </span>
              </div>

              <div className="border border-zinc-900 bg-[#0c0c0e]/60 px-4 py-5 rounded-lg flex flex-col items-center text-center space-y-2.5 hover:border-[#c5a880]/30 transition-colors">
                <Truck className="w-6 h-6 text-[#c5a880] stroke-[1]" />
                <span className="text-[10px] tracking-[0.15em] text-zinc-400 font-['Cinzel'] font-semibold">
                  INSURED DELIVERY
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="relative max-w-lg w-full bg-[#0c0c0e] border border-[#c5a880]/40 rounded-lg p-8 md:p-12 text-center shadow-2xl overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[150px] bg-[#c5a880]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 space-y-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#c5a880]/10 border border-[#c5a880]/30 text-[#c5a880] mb-2">
                <ShieldCheck className="w-8 h-8" />
              </div>

              <h3 className="text-3xl font-['Playfair_Display',serif] text-white">
                Transaction Completed
              </h3>

              <p className="text-sm text-zinc-400 max-w-sm mx-auto leading-relaxed">
                Thank you for your purchase,{" "}
                <span className="text-white font-medium">
                  {firstName} {lastName}
                </span>
                . Your request has been secured and encrypted through the Luxora
                Vault.
              </p>

              <div className="bg-zinc-950 p-4 rounded border border-zinc-900 text-left space-y-2 text-xs text-zinc-400 font-mono">
                <div className="flex justify-between">
                  <span>Authorized Value:</span>
                  <span className="text-[#c5a880]">
                    {formatCurrency(total)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Destination:</span>
                  <span className="text-zinc-300 truncate max-w-[200px]">
                    {shippingAddress}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Guaranteed Status:</span>
                  <span className="text-emerald-500 flex items-center gap-1">
                    Secured <CheckCircle className="w-3 h-3" />
                  </span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => navigate("/")}
                  className="w-full border border-[#c5a880] bg-[#c5a880] hover:bg-transparent text-black hover:text-white py-3 px-6 rounded text-xs tracking-[0.25em] font-['Cinzel'] font-semibold transition-all duration-300"
                >
                  Return to Store
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Checkout() {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutContent />
    </Elements>
  );
}
