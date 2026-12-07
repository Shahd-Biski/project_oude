import { useSearchParams, Link } from "react-router-dom";

const SECTIONS = {
  contact: {
    title: "Contact Us",
    subtitle: "WE ARE HERE TO HELP",
    description:
      "Have a question about a fragrance, your order, or recommendations? Reach out to our client concierge team at support@oude-fragrances.com.",
  },
  shipping: {
    title: "Shipping Information",
    subtitle: "FAST & CAREFUL DELIVERY",
    description:
      "Complimentary standard shipping on orders over $150. Orders are carefully packaged and dispatched within 1–2 business days.",
  },
  returns: {
    title: "Returns & Exchanges",
    subtitle: "SIMPLE & TRANSPARENT POLICY",
    description:
      "Unopened and sealed fragrances in their original packaging can be returned or exchanged within 14 days of delivery.",
  },
};

export default function Support() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeKey = searchParams.get("tab") || "contact";
  const current = SECTIONS[activeKey] || SECTIONS.contact;

  return (
    <main className="max-w-4xl mx-auto px-5 lg:px-8 py-20">
      <div className="text-center mb-12">
        <p className="text-xs tracking-[3px] text-[#a17d4d] mb-3">
          {current.subtitle}
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-[#24231f]">
          {current.title}
        </h1>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {[
          { key: "contact", label: "Contact Us" },
          { key: "shipping", label: "Shipping Information" },
          { key: "returns", label: "Returns & Exchanges" },
        ].map((tab) => (
          <button
            type="button"
            key={tab.key}
            onClick={() => setSearchParams({ tab: tab.key })}
            style={
              activeKey === tab.key
                ? { backgroundColor: "#24231f", color: "#ffffff" }
                : undefined
            }
            className={`px-5 py-2.5 text-xs tracking-widest border transition ${
              activeKey === tab.key
                ? "border-[#24231f]"
                : "bg-white text-[#24231f] border-gray-300 hover:border-black"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white border border-gray-200 p-8 md:p-10 text-center">
        <p className="text-gray-600 leading-8 text-base">{current.description}</p>
        <Link
          to="/shop"
          style={{ backgroundColor: "#24231f", color: "#ffffff" }}
          className="inline-block mt-8 px-8 py-3.5 text-xs tracking-widest hover:opacity-90 transition"
        >
          BACK TO SHOP
        </Link>
      </div>
    </main>
  );
}