import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import Card from "../Components/Card";

export default function Wishlist() {
  const { wishlist } = useStore();

  return (
    <main className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
      <div className="text-center mb-14">
        <p className="text-xs tracking-[3px] text-[#a17d4d] mb-3">
          YOUR FAVORITES
        </p>

        <h1 className="font-serif text-5xl">My Wishlist</h1>
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="font-serif text-3xl">
            Your wishlist is empty
          </h2>

          <p className="text-gray-500 mt-3 mb-8">
            Save the fragrances you love.
          </p>

          <Link
            to="/shop"
            className="bg-[#24231f] text-white px-8 py-4 inline-block text-xs tracking-widest hover:bg-[#a17d4d] transition"
          >
            EXPLORE PRODUCTS
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {wishlist.map((product) => (
            <Card key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}