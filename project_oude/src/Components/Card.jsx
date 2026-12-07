
import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { useStore } from "../context/StoreContext";

export default function Card({ product }) {
  const { addToCart, toggleWishlist, isFavorite } = useStore();

  return (
    <div className="group bg-white border border-gray-100">
      <div className="relative overflow-hidden bg-[#f0eee8]">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-72 object-cover group-hover:scale-105 transition duration-500"
          />
        </Link>

        {product.tag && (
          <span className="absolute top-3 left-3 bg-[#24231f] text-white text-xs px-3 py-2">
            {product.tag}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          className="absolute top-3 right-3 bg-white rounded-full p-2"
          aria-label="Add to wishlist"
        >
          <Heart
            size={19}
            fill={isFavorite(product.id) ? "#b18a55" : "none"}
            color="#b18a55"
          />
        </button>
      </div>

      <div className="p-4">
        <p className="text-xs text-gray-500 tracking-widest">
          {product.brand}
        </p>

        <Link to={`/product/${product.id}`}>
          <h3 className="font-serif text-xl mt-2">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-gray-500 mt-2">
          ★ {product.rating}
        </p>

        <div className="flex items-center gap-3 mt-3">
          <span className="font-semibold">${product.price}</span>
          {product.oldPrice && (
            <span className="text-gray-400 line-through text-sm">
              ${product.oldPrice}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => addToCart(product)}
          className="w-full mt-5 bg-[#24231f] text-white py-3 text-xs tracking-widest hover:bg-[#a17d4d] transition flex items-center justify-center gap-2"
        >
          <ShoppingBag size={16} />
          ADD TO BAG
        </button>
      </div>
    </div>
  );
}
