import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, ArrowLeft, Eye, Trash2 } from "lucide-react";

export default function Wishlist({
  wishlistItems = [],
  removeFromWishlist = () => {},
}) {
  const navigate = useNavigate();
  const wishlistCount = wishlistItems.length;

  const [deleteModal, setDeleteModal] = useState({
    open: false,
    key: null,
    item: null,
  });

  const handleViewProduct = (product) => {
    navigate("/product", {
      state: product,
    });
  };

  const closeDeleteModal = () => {
    setDeleteModal({
      open: false,
      key: null,
      item: null,
    });
  };

  const confirmDelete = () => {
    if (deleteModal.key !== null) {
      removeFromWishlist(deleteModal.key);
    }

    closeDeleteModal();
  };
   const handleCheckout = (product) => {
  navigate("/checkout", {
    state: {
      products: [product],
    },
  });
};
  return (
    <div className="pt-40 px-6 lg:px-16 pb-20 bg-black min-h-screen">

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
            My Collection
          </p>

          <h1 className="text-white text-5xl lg:text-6xl font-serif">
            Wishlist
          </h1>
        </div>
      </div>

      {wishlistCount > 0 ? (
        <div className="space-y-6">
          {wishlistItems.map((item) => {
            const itemKey = item.id ?? item.name;

            return (
              <div
                key={itemKey}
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

                  {item.description && (
                    <p className="text-white/50 text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>
                  )}

                  {item.type && (
                    <p className="text-white/40 text-xs uppercase tracking-[0.2em] mb-4">
                      {item.type}
                    </p>
                  )}

                  <p className="text-[#D4AF37] text-xl font-medium">
                    {item.price}
                  </p>
                </div>

                {/* ACTIONS */}
                <div className="flex gap-3 flex-shrink-0">
                  <button
                    type="button"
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
                        key: itemKey,
                        item,
                      })
                    }
                    className="h-11 w-11 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37]/20 transition-all duration-300"
                    title="Remove from wishlist"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Heart size={64} className="text-[#D4AF37]/30 mb-6" />

          <h2 className="text-2xl text-white mb-3">
            Your wishlist is empty
          </h2>

          <p className="text-white/60 mb-8 max-w-md">
            Start adding your favorite luxury watches to your wishlist and they
            will appear here.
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
              Remove Wishlist?
            </h2>

            <p className="mb-6 text-center text-sm leading-relaxed text-white/60">
              Are you sure you want to remove{" "}
              <span className="text-[#D4AF37]">
                {deleteModal.item?.name}
              </span>{" "}
              from your wishlist?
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