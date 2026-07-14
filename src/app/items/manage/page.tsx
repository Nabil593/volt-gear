"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Product {
  _id: string;
  title: string;
  price: number;
  category: string;
  condition: string;
}

export default function ManageItemsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchInventory = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const result = await res.json();
      if (result.success) {
        setProducts(result.data);
      }
    } catch (error) {
      console.error("Failed to fetch inventory:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleDelete = async (id: string, title: string) => {
    const confirmDelete = confirm(
      `Are you sure you want to remove "${title}" from the store?`,
    );
    if (!confirmDelete) return;

    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
      });
      const result = await res.json();

      if (result.success) {
        setMessage("Item removed successfully.");
        setProducts(products.filter((product) => product._id !== id));

        setTimeout(() => setMessage(""), 2000);
      } else {
        alert(result.error || "Failed to delete item.");
      }
    } catch (error) {
      alert("Error connecting to the backend server.");
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Manage Inventory
            </h1>
            <p className="text-neutral-400 mt-1 text-sm">
              Review, view details, or instantly remove your listed premium
              gear.
            </p>
          </div>
          <Link
            href="/items/add"
            className="bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs px-4 py-2.5 rounded-lg transition-colors"
          >
            + Add New Item
          </Link>
        </div>

        {/* Success Notification */}
        {message && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-lg text-xs font-medium animate-fade-in">
            {message}
          </div>
        )}

        {/* Responsive Table Container (Requirement 9) */}
        {loading ? (
          <div className="text-center py-12 text-xs font-mono text-neutral-600 uppercase tracking-widest animate-pulse">
            Loading inventory logs...
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-neutral-900 rounded-2xl">
            <p className="text-neutral-500 text-sm">
              Your inventory is empty. No gear listed yet.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-neutral-900 bg-neutral-900/10 backdrop-blur-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-neutral-900 text-neutral-400 text-xs font-semibold uppercase tracking-wider bg-neutral-900/30">
                  <th className="p-4">Gear Title</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Condition</th>
                  <th className="p-4">Price</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-900/60 font-medium">
                {products.map((product) => (
                  <tr
                    key={product._id}
                    className="hover:bg-neutral-900/20 transition-colors"
                  >
                    {/* Title */}
                    <td className="p-4 text-white max-w-xs truncate">
                      {product.title}
                    </td>
                    {/* Category */}
                    <td className="p-4 text-neutral-400">{product.category}</td>
                    {/* Condition */}
                    <td className="p-4">
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded border uppercase tracking-wider font-bold ${
                          product.condition === "New"
                            ? "bg-blue-500/5 text-blue-400 border-blue-500/10"
                            : "bg-neutral-800 text-neutral-400 border-neutral-700"
                        }`}
                      >
                        {product.condition}
                      </span>
                    </td>
                    {/* Price */}
                    <td className="p-4 text-white">${product.price}</td>
                    {/* Action Buttons (View, Delete) */}
                    <td className="p-4 text-right space-x-2">
                      <Link
                        href={`/products/${product._id}`}
                        className="inline-block bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-xs px-3 py-1.5 rounded transition-colors"
                      >
                        View
                      </Link>

                      <Link
                        href={`/items/edit/${product._id}`}
                        className="inline-block bg-blue-950/30 hover:bg-blue-900 border border-blue-900/30 text-blue-400 text-xs px-2.5 py-1.5 rounded transition-colors"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => handleDelete(product._id, product.title)}
                        className="bg-red-950/40 hover:bg-red-900 border border-red-900/30 text-red-400 text-xs px-3 py-1.5 rounded transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
