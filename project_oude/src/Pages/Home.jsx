import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { products } from "../data/products";
import Card from "../Components/Card";

const SAFE_IMAGE = "/images/9411988091e3f52cbb5abd33aa5a9c55.jpg";

const CATEGORIES = [
  {
    name: "For Him",
    category: "Men",
    image: "/images/3a97cb92ad4f1cc03b69d9afc433e283.jpg",
  },
  {
    name: "For Her",
    category: "Women",
    image: "/images/bd1b3161a503bdfdee80f1ea145c823d.jpg",
  },
  {
    name: "Unisex",
    category: "Unisex",
    image: "/images/775e2ae6a1087c8e280879bb8085d241.jpg",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 ">
        <div className="bg-[#eeeae1] grid md:grid-cols-2 items-center overflow-hidden">
          <div className="px-8 py-14 md:px-16 lg:py-24">
            <div className="flex items-center gap-2 text-[#a17d4d] text-xs tracking-[3px] mb-7">
              <Sparkles size={16} />
              THE ART OF FRAGRANCE
            </div>

            <h1 className="font-serif text-5xl lg:text-7xl leading-tight mb-7 text-[#24231f]">
              Discover Your
              <br />
              Signature <span className="italic text-[#a17d4d]">Scent.</span>
            </h1>

            <p className="text-gray-600 leading-7 max-w-md mb-9">
              Explore a world of exceptional fragrances. Find the scent that
              tells your story.
            </p>

            <Link
              to="/shop"
              style={{ backgroundColor: "#24231f", color: "#ffffff" }}
              className="inline-flex items-center gap-4 px-8 py-4 text-xs tracking-widest font-medium hover:opacity-90 transition"
            >
              <span className="text-white">EXPLORE COLLECTION</span>
              <ArrowRight size={17} color="#ffffff" />
            </Link>

            <div className="flex gap-12 mt-14">
              <div>
                <h3 className="text-2xl font-semibold text-[#24231f]">100+</h3>
                <p className="text-xs text-gray-500 mt-1">Unique Scents</p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-[#24231f]">50+</h3>
                <p className="text-xs text-gray-500 mt-1">Luxury Brands</p>
              </div>
            </div>
          </div>

          <div className="h-100 md:h-150 bg-[#e4dfd3]">
            <img
              src={SAFE_IMAGE}
              alt="Luxury perfume collection"
              onError={(e) => {
                e.currentTarget.src = SAFE_IMAGE;
              }}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
        <div className="text-center mb-12">
          <p className="text-[#a17d4d] text-xs tracking-[3px] mb-3">
            EXPLORE OUR WORLD
          </p>
          <h2 className="text-4xl font-serif text-[#24231f]">
            Shop By Category
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {CATEGORIES.map((item) => (
            <Link
              key={item.category}
              to={`/shop?category=${item.category}`}
              className="relative h-95 overflow-hidden group bg-[#e4dfd3]"
            >
              <img
                src={item.image}
                alt={item.name}
                onError={(e) => {
                  e.currentTarget.src = SAFE_IMAGE;
                }}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />

              <div className="absolute inset-0 bg-black/45 group-hover:bg-black/55 transition" />

              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <h3 className="font-serif text-4xl mb-4 text-white">
                  {item.name}
                </h3>
                <span className="text-xs tracking-widest border-b border-white pb-2 text-white">
                  DISCOVER NOW
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <p className="text-[#a17d4d] text-xs tracking-[3px] mb-3">
              OUR SELECTION
            </p>
            <h2 className="font-serif text-4xl text-[#24231f]">Best Sellers</h2>
          </div>

          <Link
            to="/shop"
            className="text-xs tracking-widest border-b border-black pb-2 hidden sm:block text-[#24231f] hover:text-[#a17d4d] hover:border-[#a17d4d] transition"
          >
            VIEW ALL PRODUCTS
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {products.slice(0, 4).map((product) => (
            <Card key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Brand Banner */}
      <section className="bg-[#eae5da] py-20 px-5 text-center">
        <p className="text-xs tracking-[4px] text-[#a17d4d] mb-5">
          A WORLD OF ELEGANCE
        </p>

        <h2 className="font-serif text-4xl md:text-5xl max-w-2xl mx-auto leading-tight text-[#24231f]">
          Every fragrance has a story. Make yours unforgettable.
        </h2>

        <Link
          to="/shop"
          style={{ backgroundColor: "#24231f", color: "#ffffff" }}
          className="inline-block mt-8 px-9 py-4 text-xs tracking-widest font-medium hover:opacity-90 transition"
        >
          <span className="text-white">SHOP THE COLLECTION</span>
        </Link>
      </section>
    </main>
  );
}
