"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function Home() {
  const [preference, setPreference] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [recommendations, setRecommendations] = useState(products);

  const getRecommendations = async () => {
    if (!preference.trim()) return;

    setLoading(true);

    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ preference }),
      });

      const data = await res.json();

      if (Array.isArray(data)) {
        setRecommendations(data);
        setSearched(true);
      } else {
        console.log(data);
      }
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen">

      <div className="mx-auto max-w-7xl px-8 py-20">

        {/* Hero */}
        <div className="text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500 bg-cyan-500/20 px-5 py-2">

            <Sparkles size={18} />

            <span>Powered by Gemini AI</span>

          </div>

          <h1 className="mt-8 text-6xl font-extrabold">

            AI Product{" "}

            <span className="text-cyan-400">

              Recommendation

            </span>

          </h1>

          <p className="mt-5 text-xl text-slate-400">

            Describe your ideal product and let Gemini AI find the perfect match.

          </p>

        </div>

        {/* Search */}

        <div className="mt-14 flex gap-5">

          <input
            value={preference}
            onChange={(e) => setPreference(e.target.value)}
            placeholder="Describe your ideal product..."
            className="flex-1 rounded-2xl border border-slate-700 bg-slate-900 p-5 text-white outline-none focus:border-cyan-400"
          />

          <button
            onClick={getRecommendations}
            disabled={loading}
            className="rounded-2xl bg-cyan-500 px-8 font-semibold text-black transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-black border-t-transparent"></div>
                Thinking...
              </div>
            ) : (
              "✨ Get Recommendations"
            )}
          </button>

        </div>

        {/* Quick Suggestions */}

        <div className="mt-6 flex flex-wrap gap-3">

          {[
            "Phone under $500",
            "Apple products",
            "Gaming laptop",
            "Noise cancelling headphones",
          ].map((item) => (
            <button
              key={item}
              onClick={() => setPreference(item)}
              className="rounded-full border border-slate-700 px-4 py-2 text-sm transition hover:border-cyan-400 hover:bg-cyan-500/10"
            >
              {item}
            </button>
          ))}

        </div>

        {/* AI Recommendation */}

        {searched && recommendations.length > 0 && (

          <div className="mt-12 mb-8 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-6">

            <h2 className="mb-2 text-xl font-semibold text-cyan-300">

              🤖 AI Recommendation

            </h2>

            <p className="text-slate-300">

              Based on your preferences, Gemini AI analyzed your request and selected the products below that best match your budget, category, and overall requirements.

            </p>

          </div>

        )}

        {/* Products */}

        {recommendations.length === 0 ? (

          <div className="mt-20 rounded-2xl border border-slate-700 p-10 text-center">

            <h2 className="text-2xl font-bold">
              🔍 No Products Found
            </h2>

            <p className="mt-4 text-slate-400">

              Try searching for:

            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-3">

              <span className="rounded-full bg-slate-800 px-4 py-2">
                Apple phone
              </span>

              <span className="rounded-full bg-slate-800 px-4 py-2">
                Budget laptop
              </span>

              <span className="rounded-full bg-slate-800 px-4 py-2">
                Wireless headphones
              </span>

            </div>

          </div>

        ) : (

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {recommendations.map((product) => (

              <ProductCard
                key={product.id}
                product={product}
              />

            ))}

          </div>

        )}

        {/* Footer */}

        <footer className="mt-24 border-t border-slate-800 pt-10 text-center text-slate-500">

          Built with ❤️ using Next.js • Gemini AI • Tailwind CSS

        </footer>

      </div>

    </main>
  );
}