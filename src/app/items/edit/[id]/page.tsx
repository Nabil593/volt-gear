"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";

export default function EditItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const resolvedParams = use(params);
  const productId = resolvedParams.id;

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ফর্ম স্টেট
  const [formData, setFormData] = useState({
    title: "",
    shortDescription: "",
    description: "",
    price: "",
    category: "Custom Keyboards",
    condition: "New",
    imageUrl: "",
  });

  // প্রথমে আগের ডেটা ফেচ করে ফর্মে বসানো
  useEffect(() => {
    const fetchExistingData = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/products/${productId}`,
        );
        const result = await res.json();
        if (result.success) {
          const {
            title,
            shortDescription,
            description,
            price,
            category,
            condition,
            imageUrl,
          } = result.data;
          setFormData({
            title,
            shortDescription,
            description,
            price: price.toString(),
            category,
            condition,
            imageUrl,
          });
        } else {
          setError(result.error || "Failed to load existing gear specs.");
        }
      } catch (err) {
        setError("Error connecting to server.");
      } finally {
        setLoading(false);
      }
    };
    fetchExistingData();
  }, [productId]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch(
        `http://localhost:5000/api/products/${productId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
      );

      const data = await res.json();

      if (data.success) {
        setSuccess("Specifications updated successfully!");
        setTimeout(() => {
          router.push("/items/manage"); // আপডেট শেষে ম্যানেজ পেজে ব্যাক করবে
        }, 1500);
      } else {
        setError(data.error || "Update failed.");
      }
    } catch (err) {
      setError("Failed to update. Check backend server.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-950 text-neutral-50 flex items-center justify-center font-mono text-xs uppercase tracking-widest text-neutral-500">
        Fetching current specs...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Edit Premium Gear Specs
          </h1>
          <p className="text-neutral-400 mt-1 text-sm">
            Update the specifications or adjust the pricing of your listed item.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 rounded-xl border border-neutral-900 bg-neutral-900/10 space-y-6"
        >
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded text-sm">
              {error}
            </div>
          )}
          {success && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded text-sm">
              {success}
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Gear Title
            </label>
            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-neutral-700"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Short Description
            </label>
            <input
              type="text"
              name="shortDescription"
              required
              value={formData.shortDescription}
              onChange={handleChange}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-neutral-700"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Full Specs / Description
            </label>
            <textarea
              name="description"
              required
              rows={4}
              value={formData.description}
              onChange={handleChange}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-neutral-700 resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Price (USD)
              </label>
              <input
                type="number"
                name="price"
                required
                value={formData.price}
                onChange={handleChange}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-neutral-700"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-neutral-400 focus:outline-none focus:border-neutral-700"
              >
                <option value="Custom Keyboards">Custom Keyboards</option>
                <option value="GPU & Components">GPU & Components</option>
                <option value="Developer Setups">Developer Setups</option>
                <option value="Audio Equipment">Audio Equipment</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Condition
              </label>
              <select
                name="condition"
                value={formData.condition}
                onChange={handleChange}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-neutral-400 focus:outline-none focus:border-neutral-700"
              >
                <option value="New">Brand New</option>
                <option value="Used">Used (Verified)</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Image URL
            </label>
            <input
              type="url"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-neutral-700"
            />
          </div>

          <div className="pt-2 flex gap-4">
            <button
              type="button"
              onClick={() => router.push("/items/manage")}
              className="w-1/3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 font-medium text-sm py-2.5 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="w-2/3 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-medium text-sm py-2.5 rounded-lg transition-colors shadow-lg shadow-blue-600/10"
            >
              {submitting ? "Saving changes..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
