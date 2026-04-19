"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { FaHeart } from "react-icons/fa";

type Item = {
  id: string | number;
  title: string;
  description: string;
  image: string;
  category?: string;
};

export default function FavoriteSection() {
  const [favorites, setFavorites] = useState<Item[]>([]);

  // ✅ load + sync
  useEffect(() => {
    const load = () => {
      const stored: Item[] = JSON.parse(
        localStorage.getItem("favorites") || "[]"
      );
      setFavorites(stored);
    };

    load();
    window.addEventListener("favoritesUpdated", load);

    return () => {
      window.removeEventListener("favoritesUpdated", load);
    };
  }, []);

  // ❌ remove
  const remove = (id: string | number) => {
    const updated = favorites.filter((f) => f.id !== id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
    window.dispatchEvent(new Event("favoritesUpdated"));
  };

  // 🔥 group by category
  const grouped = favorites.reduce<Record<string, Item[]>>(
    (acc, item) => {
      const key = item.category || "other";
      if (!acc[key]) acc[key] = [];
      acc[key].push(item);
      return acc;
    },
    {}
  );

  return (
    <section className="mt-15 py-16 px-6 bg-linear-to-b from-blue-100 to-cyan-50 min-h-screen">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-center text-blue-600 mb-12">
          ❤️ Favorites
        </h1>

        {favorites.length === 0 ? (
          <div className="text-center text-gray-500">
            No favorites yet 💔
          </div>
        ) : (
          Object.entries(grouped).map(([category, items]) => (
            <div key={category} className="mb-12">

              <h2 className="text-2xl font-bold mb-6 text-cyan-700 capitalize">
                {category}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                {items.map((item) => (
                  <div
                    key={item.id}
                    className="relative bg-white rounded-xl shadow overflow-hidden"
                  >

                    {/* image */}
                    <div className="relative h-48 w-full">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* remove */}
                    <button
                      onClick={() => remove(item.id)}
                      className="absolute top-3 right-3 bg-white p-2 rounded-full shadow"
                    >
                      <FaHeart className="text-red-500" />
                    </button>

                    {/* content */}
                    <div className="p-4 text-center">
                      <h3 className="font-bold text-blue-600">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {item.description}
                      </p>
                    </div>

                  </div>
                ))}

              </div>
            </div>
          ))
        )}

      </div>
    </section>
  );
}