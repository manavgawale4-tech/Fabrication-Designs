import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Search, Filter, X } from "lucide-react";
import { products, Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const categories = ["All", "Gates", "Grills", "Railings", "Custom Work"] as const;

export default function Products() {
  const [location] = useLocation();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [showFilter, setShowFilter] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (cat && categories.includes(cat as typeof categories[number])) {
      setActiveCategory(cat);
    }
  }, [location]);

  const filtered = products.filter(p => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Our Products</h1>
          <p className="text-gray-500 text-sm">
            Premium quality gates, grills, railings and custom fabrication
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>

          {/* Category Filter (desktop) */}
          <div className="hidden sm:flex items-center gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all ${
                  activeCategory === cat
                    ? "bg-orange-500 text-white border-orange-500"
                    : "bg-white text-gray-600 border-gray-200 hover:border-orange-400 hover:text-orange-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Mobile filter button */}
          <button
            className="sm:hidden flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-white border border-gray-200 rounded-lg text-gray-600"
            onClick={() => setShowFilter(!showFilter)}
          >
            <Filter className="w-4 h-4" />
            Filter {activeCategory !== "All" && `(${activeCategory})`}
          </button>
        </div>

        {/* Mobile Filter Dropdown */}
        {showFilter && (
          <div className="sm:hidden mb-4 flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setShowFilter(false); }}
                className={`px-3 py-1.5 text-sm font-medium rounded-full border transition-all ${
                  activeCategory === cat
                    ? "bg-orange-500 text-white border-orange-500"
                    : "bg-white text-gray-600 border-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Active Filter Badge */}
        {(activeCategory !== "All" || search) && (
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs text-gray-500">{filtered.length} result{filtered.length !== 1 ? "s" : ""}</span>
            {activeCategory !== "All" && (
              <span className="inline-flex items-center gap-1 bg-orange-100 text-orange-700 text-xs font-medium px-2.5 py-1 rounded-full">
                {activeCategory}
                <button onClick={() => setActiveCategory("All")}><X className="w-3 h-3" /></button>
              </span>
            )}
            {search && (
              <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-600 text-xs font-medium px-2.5 py-1 rounded-full">
                "{search}"
                <button onClick={() => setSearch("")}><X className="w-3 h-3" /></button>
              </span>
            )}
          </div>
        )}

        {/* Products Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500 text-sm mb-4">Try adjusting your filters or search term</p>
            <button
              onClick={() => { setActiveCategory("All"); setSearch(""); }}
              className="text-orange-600 font-medium text-sm hover:text-orange-700"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
