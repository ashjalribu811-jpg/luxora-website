import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingBag, ArrowLeft, Eye, Trash2, Check } from "lucide-react";

export default function Cart({ cartItems = [], removeFromCart = () => {} }) {
  const navigate = useNavigate();
  const cartCount = cartItems.length;

  const [deleteModal, setDeleteModal] = useState({
    open: false,
    index: null,
    item: null,
  });

  const cartTotal = cartItems.reduce((sum, item) => {
    const price =
      typeof item.price === "string"
        ? parseFloat(item.price.replace(/[^0-9.]/g, ""))
        : item.price || 0;

    return sum + price;
  }, 0);

  const handleViewProduct = (product) => {
    navigate("/product", {
      state: product,
    });
  };

  const handleCheckout = () => {
  navigate("/checkout", {
    state: {
      products: cartItems,
    },
  });
};

  const closeDeleteModal = () => {
    setDeleteModal({
      open: false,
      index: null,
      item: null,
    });
  };

  const confirmDelete = () => {
    if (deleteModal.index !== null) {
      removeFromCart(deleteModal.index);
    }

    closeDeleteModal();
  };

  return (
    <div className="pt-40 px-6 lg:px-16 pb-20 bg-black min-h-screen relative">

      {/* HEADER */}
      <div className="mb-14 flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#D4AF37] hover:text-white transition-all duration-300"
        >
          <ArrowLeft size={24} />
        </button>

        <div>
          <p className="text-[#D4AF37] uppercase tracking-[0.4em] text-xs mb-3">
            Shopping
          </p>

          <h1 className="text-white text-5xl lg:text-6xl font-serif">
            Shopping Bag
          </h1>
        </div>
      </div>

      {cartCount > 0 ? (
        <div className="grid lg:grid-cols-3 gap-8">

          {/* ITEMS */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item, index) => (
              <div
                key={`${item.id ?? item.name}-${index}`}
                className="group relative bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden backdrop-blur-xl hover:border-[#D4AF37]/40 transition-all duration-500 p-6 flex items-center gap-6"
              >

                {/* IMAGE */}
                {item.image && (
                  <div className="flex-shrink-0 w-32 h-32 rounded-[1.5rem] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                    />
                  </div>
                )}

                {/* CONTENT */}
                <div className="flex-grow">
                  <h2 className="text-white text-2xl font-serif mb-2">
                    {item.name}
                  </h2>

                  <p className="text-[#D4AF37] text-xl font-medium">
                    {item.price}
                  </p>
                </div>

                {/* ACTIONS */}
                <div className="flex gap-3 flex-shrink-0">

                  <button
                    onClick={() => handleViewProduct(item)}
                    className="h-11 w-11 rounded-full bg-[#D4AF37] text-black flex items-center justify-center hover:bg-white transition-all duration-300"
                    title="View product"
                  >
                    <Eye size={18} />
                  </button>

                  <button
                    onClick={() =>
                      setDeleteModal({
                        open: true,
                        index,
                        item,
                      })
                    }
                    className="h-11 w-11 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37]/20 transition-all duration-300"
                    title="Remove from cart"
                  >
                    <Trash2 size={18} />
                  </button>

                </div>
              </div>
            ))}
          </div>

          {/* ORDER SUMMARY */}
          <div className="lg:col-span-1">
            <div className="bg-white/5 border border-[#D4AF37]/20 rounded-[2rem] p-8 sticky top-40">

              <h3 className="text-white text-2xl font-serif mb-6">
                Order Summary
              </h3>

              <div className="space-y-4 mb-8 pb-8 border-b border-white/10">

                <div className="flex justify-between">
                  <span className="text-white/60 text-sm">Subtotal</span>
                  <span className="text-white font-semibold">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-white/60 text-sm">Shipping</span>
                  <span className="text-[#D4AF37] font-semibold">Free</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-white/60 text-sm">Tax</span>
                  <span className="text-white font-semibold">
                    ${(cartTotal * 0.1).toFixed(2)}
                  </span>
                </div>

              </div>

              <div className="flex justify-between items-center mb-8">
                <span className="text-white text-lg font-semibold">Total</span>
                <span className="text-[#D4AF37] text-2xl font-semibold">
                  ${(cartTotal * 1.1).toFixed(2)}
                </span>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full h-12 rounded-full bg-[#D4AF37] text-black flex items-center justify-center hover:bg-white transition-all duration-300 mb-4"
              >
                <Check size={20} />
              </button>

              <button
                onClick={() => navigate("/")}
                className="w-full h-12 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] uppercase tracking-[0.25em] text-xs font-semibold hover:bg-[#D4AF37]/20 transition-all duration-300"
              >
                Continue Shopping
              </button>

              <div className="text-white/40 text-xs text-center mt-6">
                <p>Items in cart: {cartCount}</p>
              </div>

            </div>
          </div>

        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <ShoppingBag size={64} className="text-[#D4AF37]/30 mb-6" />

          <h2 className="text-2xl text-white mb-3">
            Your cart is empty
          </h2>

          <p className="text-white/60 mb-8 max-w-md">
            Start shopping and add your favorite luxury watches to your cart.
          </p>

          <button
            onClick={() => navigate("/")}
            className="px-10 h-12 rounded-full bg-[#D4AF37] text-black uppercase tracking-[0.25em] text-xs font-semibold hover:bg-white transition-all duration-300"
          >
            Continue Shopping
          </button>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteModal.open && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 px-6 backdrop-blur-md">

          <div className="w-full max-w-md rounded-[2rem] border border-[#D4AF37]/40 bg-black/95 p-8 text-white shadow-[0_35px_120px_rgba(0,0,0,0.7)]">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#D4AF37]/10 text-[#D4AF37]">
              <Trash2 size={28} />
            </div>

            <h2 className="mb-3 text-center font-serif text-3xl text-white">
              Remove Item?
            </h2>

            <p className="mb-6 text-center text-sm leading-relaxed text-white/60">
              Are you sure you want to remove{" "}
              <span className="text-[#D4AF37]">
                {deleteModal.item?.name}
              </span>{" "}
              from your shopping bag?
            </p>

            <div className="flex gap-4">

              <button
                onClick={closeDeleteModal}
                className="h-12 flex-1 rounded-full border border-white/10 bg-white/5 text-xs font-semibold uppercase tracking-[0.25em] text-white hover:bg-white/10 transition"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="h-12 flex-1 rounded-full bg-[#D4AF37] text-xs font-semibold uppercase tracking-[0.25em] text-black hover:bg-white transition"
              >
                Delete
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}