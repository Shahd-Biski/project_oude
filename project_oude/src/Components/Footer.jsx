import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#24231f] text-white mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1  md:grid-cols-3 gap-12">
        <div>
          <h2 className="text-3xl tracking-[6px] mb-4 text-white">OUDÉ</h2>
          <p className="text-gray-300 text-sm leading-7 max-w-xs">
            Discover the art of fragrance. Explore exclusive scents crafted for
            unforgettable moments.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-5 text-white">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm text-gray-300">
            <Link to="/" className="hover:text-[#b18a55] transition">
              Home
            </Link>
            <Link to="/shop" className="hover:text-[#b18a55] transition">
              Shop
            </Link>
            <Link to="/wishlist" className="hover:text-[#b18a55] transition">
              Wishlist
            </Link>
            <Link to="/cart" className="hover:text-[#b18a55] transition">
              Shopping Cart
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-5 text-white">Customer Care</h3>
          <div className="flex flex-col gap-3 text-sm text-gray-300">
            <Link
              to="/support?tab=contact"
              className="hover:text-[#b18a55] transition"
            >
              Contact Us
            </Link>

            <Link
              to="/support?tab=shipping"
              className="hover:text-[#b18a55] transition"
            >
              Shipping Information
            </Link>

            <Link
              to="/support?tab=returns"
              className="hover:text-[#b18a55] transition"
            >
              Returns & Exchanges
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-gray-400">
        © 2026 OUDÉ. All rights reserved.
      </div>
    </footer>
  );
}
