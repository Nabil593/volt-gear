"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

interface Product {
  _id: string;
  title: string;
  shortDescription: string;
  price: number;
  category: string;
  condition: string;
  imageUrl: string;
  rating: number;
}

export default function ExplorePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [sort, setSort] = useState("latest");

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        search,
        category,
        condition,
        sort,
      });
      const res = await fetch(
        `http://localhost:5000/api/products?${queryParams}`,
      );
      const result = await res.json();
      if (result.success) {
        setProducts(result.data);
      }
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchProducts();
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [search, category, condition, sort]);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Explore Premium Gear
          </h1>
          <p className="text-neutral-400 mt-1 text-sm">
            Search and filter through verified enthusiast hardware.
          </p>
        </div>

        {/*  Search and Filtering Panel (Requirement 6) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 p-4 rounded-xl border border-neutral-900 bg-neutral-900/20 backdrop-blur-sm">
          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search gear..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-neutral-700 transition-colors"
          />

          {/* Filter 1: Category */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-neutral-700 text-neutral-400"
          >
            <option value="">All Categories</option>
            <option value="Custom Keyboards">Custom Keyboards</option>
            <option value="GPU & Components">GPU & Components</option>
            <option value="Developer Setups">Developer Setups</option>
            <option value="Audio Equipment">Audio Equipment</option>
          </select>

          {/* Filter 2: Condition */}
          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-neutral-700 text-neutral-400"
          >
            <option value="">All Conditions</option>
            <option value="New">Brand New</option>
            <option value="Used">Used (Verified)</option>
          </select>

          {/* Sorting Options */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-neutral-700 text-neutral-400"
          >
            <option value="latest">Latest Drop</option>
            <option value="priceLow">Price: Low to High</option>
            <option value="priceHigh">Price: High to Low</option>
          </select>

          {/* Reset Button */}
          <button
            onClick={() => {
              setSearch("");
              setCategory("");
              setCondition("");
              setSort("latest");
            }}
            className="w-full bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-xs font-medium rounded-lg transition-colors"
          >
            Clear Filters
          </button>
        </div>

        {/* Product Listing Grid (Requirement 4: 4 cards per row on desktop) */}
        {loading ? (
          // Animated skeleton loader when data is loading
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, idx) => (
              <div
                key={idx}
                className="border border-neutral-900 bg-neutral-900/10 rounded-xl p-4 space-y-4 animate-pulse"
              >
                <div className="aspect-square bg-neutral-900 rounded-lg w-full" />
                <div className="h-4 bg-neutral-900 rounded w-2/3" />
                <div className="h-3 bg-neutral-900 rounded w-full" />
                <div className="h-8 bg-neutral-900 rounded w-full mt-4" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          // if no products match the criteria
          <div className="text-center py-20 border border-dashed border-neutral-900 rounded-2xl">
            <p className="text-neutral-500 text-sm">
              No premium gear found matching your criteria.
            </p>
          </div>
        ) : (
          // actual product card list
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product._id}
                className="group border border-neutral-900 bg-neutral-900/10 rounded-xl p-4 flex flex-col justify-between hover:border-neutral-800 transition-all hover:scale-[1.01]"
              >
                <div>
                  {/* Product Image */}
                  <div className="aspect-square w-full bg-neutral-900 rounded-lg overflow-hidden relative border border-neutral-900">
                    <img
                      src={
                        product.imageUrl ||
                        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=500"
                      }
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-2 right-2 text-[10px] uppercase tracking-wider font-bold bg-neutral-950/80 backdrop-blur-md px-2 py-0.5 rounded text-neutral-400 border border-neutral-800">
                      {product.condition}
                    </span>
                  </div>

                  {/* Meta Info and Title */}
                  <div className="mt-4 space-y-1">
                    <span className="text-[11px] text-blue-500 font-medium uppercase tracking-wider">
                      {product.category}
                    </span>
                    <h3 className="text-sm font-semibold text-white line-clamp-1">
                      {product.title}
                    </h3>
                    <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>
                </div>

                {/* Price and Action Button */}
                <div className="mt-5 pt-3 border-t border-neutral-900/60 flex items-center justify-between">
                  <span className="text-sm font-bold text-white">
                    ${product.price}
                  </span>
                  <Link href={`/products/${product._id}`}>
                    <button className="bg-neutral-900 hover:bg-white hover:text-neutral-950 border border-neutral-800 hover:border-white text-xs font-medium px-3 py-1.5 rounded transition-all">
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
