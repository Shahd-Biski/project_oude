import{useEffect, useMemo, useState}from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { products } from "../data/products";
import Card from "../Components/Card";

export default function Shop() {
  const[searchParams, setSearchParams]=useSearchParams();
  const urlCategory =searchParams.get("category") || "All";
const [category, setCategory] = useState(urlCategory);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

useEffect(() => {
    setCategory(urlCategory);
  }, [urlCategory]);
const handleCategoryChange = (selectedCategory) => {
    setCategory(selectedCategory);
    if (selectedCategory === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: selectedCategory });
    }
  };
  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (sort === "low") {
      return [...result].sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      return [...result].sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      return [...result].sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [category, search, sort]);
  return (
   <main className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
      <div className="text-center mb-14">
        <p className="text-[#a17d4d] text-xs tracking-[3px] mb-4">
          DISCOVER YOUR NEXT FAVORITE
        </p>
        <h1 className="font-serif text-5xl">Our Collection</h1>
        <p className="text-gray-500 mt-4">
          Explore exceptional fragrances for every moment.
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-between gap-5 mb-10">
        <div className="flex flex-wrap gap-3">
          {["All", "Men", "Women", "Unisex"].map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => handleCategoryChange(item)}
              className={`px-6 py-3 text-xs tracking-widest transition ${
                category === item
                  ? "bg-[#24231f] text-white"
                  : "bg-white border border-gray-200 hover:border-black"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex items-center bg-white border border-gray-200 px-4">
            <Search size={17} className="text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search fragrances..."
              className="p-3 outline-none text-sm w-full sm:w-48 bg-transparent"
            />
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-white border border-gray-200 px-4 py-3 text-sm outline-none"
          >
            <option value="default">Default sorting</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <p className="text-sm text-gray-500 mb-7">
        Showing {filteredProducts.length} products
      </p>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {filteredProducts.map((product) => (
            <Card key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24">
          <h2 className="font-serif text-3xl">No products found</h2>
          <p className="text-gray-500 mt-3">
            Try another search or category.
          </p>
        </div>
      )}
    </main>
  )
}
