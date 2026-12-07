import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { products } from "../data/products";
import { useStore } from "../context/StoreContext";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  const { addToCart, toggleWishlist, isFavorite } = useStore();

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="text-center py-32">
        <h2 className="text-3xl font-serif">Product not found</h2>
        <Link to="/shop" className="underline mt-5 inline-block">
          Back to shop
        </Link>
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-5 lg:px-8 py-16">

      <div className="grid md:grid-cols-2 gap-12 lg:gap-20">

        <div className="bg-[#f0eee8]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">

          <p className="text-[#a17d4d] text-xs tracking-[3px] mb-5">
            {product.brand}
          </p>

          <h1 className="font-serif text-5xl mb-5">
            {product.name}
          </h1>

          <div className="flex items-center gap-2 mb-7 text-sm">
            <Star size={17} fill="#b18a55" color="#b18a55" />
            {product.rating}
            <span className="text-gray-400">|</span>
            <span className="text-gray-500">{product.category}</span>
          </div>

          <p className="text-2xl font-semibold mb-7">
            ${product.price}
          </p>

          <div className="border-y border-gray-200 py-7">
            <p className="text-gray-600 leading-8">
              {product.description}
            </p>
          </div>

          <div className="flex items-center gap-5 mt-8">

            <div className="flex items-center border border-gray-300">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-3"
              >
                -
              </button>

              <span className="px-3">{quantity}</span>

              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-3"
              >
                +
              </button>
            </div>

            <button
              onClick={() => {
                for (let i = 0; i < quantity; i++) {
                  addToCart(product);
                }
              }}
              className="flex-1 bg-[#24231f] text-white py-4 flex items-center justify-center gap-3 hover:bg-[#a17d4d] transition"
            >
              <ShoppingBag size={18} />
              ADD TO BAG
            </button>

          </div>

          <button
            onClick={() => toggleWishlist(product)}
            className="flex items-center gap-3 mt-7 text-sm"
          >
            <Heart
              size={19}
              fill={isFavorite(product.id) ? "#b18a55" : "none"}
            />
            {isFavorite(product.id)
              ? "Remove from Wishlist"
              : "Add to Wishlist"}
          </button>

          <p className="text-xs text-gray-500 mt-10">
            Category: {product.category}
          </p>

        </div>
      </div>

    </main>
  );
}