import { Link } from "react-router-dom";
import { Trash2, ShoppingBag } from "lucide-react";
import { useStore } from "../context/StoreContext";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useStore();

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 10;
  const totalAmount = subtotal + shipping;

  return (
    <main className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
      <div className="text-center mb-14">
        <p className="text-xs tracking-[3px] text-[#a17d4d] mb-3">
          YOUR SELECTION
        </p>
        <h1 className="font-serif text-5xl">Shopping Bag</h1>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-20">
          <ShoppingBag size={45} className="mx-auto text-gray-400 mb-5" />
          <h2 className="font-serif text-3xl">Your bag is empty</h2>
          <p className="text-gray-500 mt-3 mb-8">
            Discover something extraordinary.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-[#24231f] text-white px-8 py-4 text-xs tracking-widest hover:bg-[#a17d4d] transition"
          >
            CONTINUE SHOPPING
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            {cart.map((item) => {
              const variantKey = `${item.id}-${item.size || item.color || "default"}`;

              return (
                <div
                  key={variantKey}
                  className="flex gap-5 border-b border-gray-200 py-6"
                >
                  <Link to={`/product/${item.id}`} className="shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-28 h-32 object-cover bg-[#f0eee8]"
                    />
                  </Link>

                  <div className="flex-1">
                    {item.brand && (
                      <p className="text-xs text-gray-500 tracking-widest uppercase">
                        {item.brand}
                      </p>
                    )}

                    <Link to={`/product/${item.id}`}>
                      <h3 className="font-semibold mt-1 hover:text-[#a17d4d] transition">
                        {item.name}
                      </h3>
                    </Link>

                    {(item.size || item.color) && (
                      <p className="text-xs text-gray-500 mt-1">
                        {item.size ? `Size: ${item.size}` : ""}{" "}
                        {item.color ? `• ${item.color}` : ""}
                      </p>
                    )}

                    <p className="mt-3 font-semibold">${item.price}</p>

                    <div className="flex items-center gap-4 mt-4">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        className="border border-gray-300 px-3 py-1 hover:border-black transition"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>

                      <span className="min-w-5 text-center text-sm font-medium">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        className="border border-gray-300 px-3 py-1 hover:border-black transition"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between items-end">
                    <p className="font-semibold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Remove item"
                      className="text-gray-400 hover:text-red-500 transition"
                    >
                      <Trash2 size={19} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-white p-7 h-fit border border-gray-200">
            <h2 className="font-serif text-2xl mb-7">Order Summary</h2>

            <div className="flex justify-between mb-4 text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between mb-4 text-sm">
              <span className="text-gray-500">Shipping</span>
              <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
            </div>

            {subtotal > 0 && subtotal < 150 && (
              <p className="text-xs text-[#a17d4d] mb-5">
                Add ${(150 - subtotal).toFixed(2)} more for free shipping.
              </p>
            )}

            <div className="border-t border-gray-200 pt-5 flex justify-between font-semibold">
              <span>Total</span>
              <span>${totalAmount.toFixed(2)}</span>
            </div>

            <button
              type="button"
              disabled
              className="w-full mt-8 bg-[#24231f] text-white py-4 text-xs tracking-widest opacity-60 cursor-not-allowed"
            >
              CHECKOUT COMING SOON
            </button>

            <Link
              to="/shop"
              className="block text-center text-xs underline mt-6 hover:text-[#a17d4d] transition"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}