"use client";
import React, { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client"; 
import { useRouter } from "next/navigation";

interface Product {
  _id: string;
  title: string;
  price: number;
  category: string;
}

const AdminPage = () => {
  const { data: session, isPending } = useSession(); 
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);

  const isAdmin = 
    session?.user && 
    ((session.user as any).role === "admin" || session.user.email === "admin@gmail.com");

  useEffect(() => {
    if (!isPending) {
      if (!session || !isAdmin) {
        console.log("Access Denied for user:", session?.user?.email);
        router.push("/");
      }
    }
  }, [session, isPending, isAdmin, router]);

  useEffect(() => {
    if (isAdmin) {
      fetch("http://localhost:5000/api/products")
        .then((res) => res.json())
        .then((resData) => {
          if (resData.success) setProducts(resData.data);
        })
        .catch((err) => console.log("Error fetching products:", err));
    }
  }, [isAdmin]);

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this gear?")) {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        alert("Gear deleted successfully!");
        setProducts(products.filter((p) => p._id !== id));
      }
    }
  };

  if (isPending) return <div className="text-white p-8">Checking permission...</div>;
  
  if (!session || !isAdmin) return null;

  return (
    <div className="min-h-screen bg-[#09090b] text-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-red-200">
            Admin
          </h1>
          <span className="px-3 py-1 bg-zinc-800 text-xs rounded text-zinc-400 font-mono">
            Logged in as: {session.user.email} (Admin)
          </span>
        </div>

        <div className="overflow-x-auto border border-zinc-800 rounded-lg bg-zinc-900/50">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900 text-zinc-400 text-sm">
                <th className="p-4">Title</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id} className="border-b border-zinc-800/60 hover:bg-zinc-900/30">
                  <td className="p-4 font-medium">{product.title}</td>
                  <td className="p-4 text-zinc-400">{product.category}</td>
                  <td className="p-4 text-emerald-400">${product.price}</td>
                  <td className="p-4 flex justify-center gap-3">
                    <button
                      onClick={() => router.push(`/items/edit/${product._id}`)}
                      className="px-3 py-1 bg-zinc-800 hover:bg-zinc-700 text-sm rounded border border-zinc-700 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product._id)}
                      className="px-3 py-1 bg-red-950/40 hover:bg-red-900/60 text-red-400 text-sm rounded border border-red-900/50 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;