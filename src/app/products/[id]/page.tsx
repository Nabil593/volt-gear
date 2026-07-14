"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";

interface Product {
  _id: string;
  title: string;
  shortDescription: string;
  description: string;
  price: number;
  category: string;
  condition: string;
  imageUrl: string;
  createdAt: string;
}

export default function DetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const productId = resolvedParams.id;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/products/${productId}`,
        );
        const result = await res.json();

        if (result.success) {
          setProduct(result.data);
        } else {
          setError(result.error || "Failed to load product details.");
        }
      } catch (err) {
        setError("Could not connect to the server.");
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [productId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-950 text-neutral-100 flex items-center justify-center animate-pulse">
        <p className="text-sm font-mono uppercase tracking-widest text-neutral-500">
          Loading specs...
        </p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col items-center justify-center gap-4">
        <p className="text-sm text-red-500 bg-red-500/10 border border-red-500/20 px-4 py-2 rounded">
          {error || "Product not found"}
        </p>
        <Link
          href="/explore"
          className="text-xs text-neutral-400 hover:underline"
        >
          &larr; Back to Explore
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Back Button */}
        <Link
          href="/explore"
          className="inline-flex items-center text-sm text-neutral-400 hover:text-white transition-colors"
        >
          &larr; Back to Explore
        </Link>

        {/* Product Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start border border-neutral-900 bg-neutral-900/10 p-6 md:p-8 rounded-2xl">
          {/* Left Column: Image Placeholder/Media */}
          <div className="aspect-square w-full bg-neutral-900 rounded-xl overflow-hidden border border-neutral-800 relative">
            <img
              src={
                product.imageUrl ||
                "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=500"
              }
              alt={product.title}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 right-4 text-xs uppercase tracking-wider font-bold bg-neutral-950/90 backdrop-blur border border-neutral-800 px-3 py-1 rounded text-blue-500">
              {product.condition}
            </span>
          </div>

          {/* Right Column: Information and Metadata */}
          <div className="space-y-6">
            <div>
              <span className="text-xs text-blue-500 font-semibold uppercase tracking-widest">
                {product.category}
              </span>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white mt-1">
                {product.title}
              </h1>
              <p className="text-neutral-400 text-sm mt-3 leading-relaxed border-b border-neutral-900 pb-4">
                {product.shortDescription}
              </p>
            </div>

            {/* Price Tag Section */}
            <div className="flex items-baseline gap-2">
              <span className="text-xs text-neutral-500 font-mono uppercase">
                Value:
              </span>
              <span className="text-3xl font-extrabold text-white">
                ${product.price}
              </span>
              <span className="text-xs text-neutral-400">USD</span>
            </div>

            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                Key Specifications
              </h4>
              <div className="grid grid-cols-2 gap-4 text-xs font-mono border border-neutral-900 bg-neutral-950 p-4 rounded-xl">
                <div>
                  <span className="text-neutral-600 block">Listed Date</span>
                  <span className="text-neutral-300">
                    {new Date(product.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div>
                  <span className="text-neutral-600 block">
                    Escrow Protection
                  </span>
                  <span className="text-emerald-500">✓ Fully Covered</span>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="pt-4">
              <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 rounded-lg text-sm transition-colors shadow-lg shadow-blue-600/10">
                Secure Escrow Purchase
              </button>
            </div>
          </div>
        </div>

        {/* Requirement 5: Full Overview / Description Section */}
        <div className="border border-neutral-900 bg-neutral-900/5 p-6 md:p-8 rounded-2xl space-y-4">
          <h3 className="text-lg font-bold text-white tracking-tight">
            Full Overview & Inspection Notes
          </h3>
          <p className="text-neutral-400 text-sm leading-relaxed whitespace-pre-line">
            {product.description}
          </p>
        </div>
      </div>
    </div>
  );
}
