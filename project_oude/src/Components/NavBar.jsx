import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ShoppingBag, Heart, Menu, X, User } from "lucide-react";
import { useStore } from "../context/StoreContext";

export default function Navbar() {
  const { cartCount, wishlist, user } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, search } = useLocation();

  const currentFullPath = `${pathname}${search}`;

  const getLinkClass = (targetPath) => {
    const isCurrent = currentFullPath === targetPath;
    return `transition hover:text-[#b18a55] ${
      isCurrent ? "text-[#b18a55] font-semibold" : "text-gray-700"
    }`;
  };

  const navItems = [
    { label: "Home", to: "/" },
    { label: "Shop", to: "/shop" },
    { label: "Men", to: "/shop?category=Men" },
    { label: "Women", to: "/shop?category=Women" },
    { label: "Unisex", to: "/shop?category=Unisex" },
  ];

  return (

      <header className="bg-[#faf9f6] sticky top-0 z-50  border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="text-3xl font-semibold tracking-[5px]">
            OUDÉ
          </Link>

          <nav className="hidden md:flex items-center gap-9 text-sm font-medium">
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                className={getLinkClass(item.to)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <Link
              to="/login"
              className="flex items-center gap-1.5 text-xs tracking-wider text-gray-700 hover:text-[#b18a55] transition"
              aria-label="Account"
            >
              <User size={20} strokeWidth={1.5} />
              <span className="hidden sm:inline">
                {user ? user.name : "Login"}
              </span>
            </Link>

            <Link to="/wishlist" className="relative" aria-label="Wishlist">
              <Heart size={21} strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#b18a55] text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link to="/cart" className="relative" aria-label="Shopping Bag">
              <ShoppingBag size={21} strokeWidth={1.5} />
              <span className="absolute -top-2 -right-2 bg-[#b18a55] text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden"
              aria-label="Toggle Menu"
            >
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="md:hidden bg-[#faf9f6] border-t border-[#eae7df] px-5 py-4 flex flex-col gap-4 text-sm font-medium">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={getLinkClass(item.to)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="text-gray-700 hover:text-[#b18a55] transition"
            >
              {user ? `Account (${user.name})` : "Login"}
            </Link>
          </nav>
        )}
      </header>
   
  );
}
