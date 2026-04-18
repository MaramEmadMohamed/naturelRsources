"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "-/components/ui/card";

// ✅ type
type MariItem = {
  id: string | number;
  title: string;
  description: string;
  image: string;

  importance?: string;
  types?: string[];
  threats?: string;
  protection?: string;
  video?: string;

  category?: string; // 🔥 مهم للمفضلة الموحدة
};

type Props = {
  item: MariItem;
};

export default function ResourceCardMari({ item }: Props) {
  const [isFav, setIsFav] = useState(false);

  // ✅ check localStorage
  useEffect(() => {
    const stored: MariItem[] = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    const exists = stored.some((fav) => fav.id === item.id);
    setIsFav(exists);
  }, [item.id]);

  // ⭐ toggle favorite (same system)
  const toggleFavorite = () => {
    let stored: MariItem[] = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    if (isFav) {
      stored = stored.filter((fav) => fav.id !== item.id);
    } else {
      stored.push({
        ...item,
        category: item.category || "marine", // 🔥 مهم
      });
    }

    localStorage.setItem("favorites", JSON.stringify(stored));

    // 🔥 sync
    window.dispatchEvent(new Event("favoritesUpdated"));

    setIsFav(!isFav);
  };

  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0 transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-105 hover:shadow-xl overflow-hidden">

      {/* ❤️ Favorite Button */}
      <button
        onClick={toggleFavorite}
        className="absolute top-3 right-3 z-30 bg-white/90 p-2 rounded-full shadow hover:scale-110 transition"
      >
        {isFav ? (
          <FaHeart className="text-red-500" />
        ) : (
          <FaRegHeart className="text-gray-600" />
        )}
      </button>

      {/* 🖼️ Image */}
      <div className="relative aspect-video w-full">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover"
        />
      </div>

      {/* 📄 Content */}
      <CardHeader className="space-y-3">

        <CardTitle className="text-blue-600">
          {item.title}
        </CardTitle>

        <CardDescription>
          {item.description}
        </CardDescription>

        {/* Importance */}
        {item.importance && (
          <div>
            <h4 className="font-semibold text-sm text-blue-500">
              Importance:
            </h4>
            <p className="text-sm text-gray-600">
              {item.importance}
            </p>
          </div>
        )}

        {/* Types */}
        {item.types && (
          <div>
            <h4 className="font-semibold text-sm text-blue-500">
              Types:
            </h4>
            <ul className="text-sm text-gray-600 list-disc pl-4">
              {item.types.map((type, i) => (
                <li key={i}>{type}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Threats */}
        {item.threats && (
          <div>
            <h4 className="font-semibold text-sm text-red-500">
              ⚠️ Threats:
            </h4>
            <p className="text-sm text-gray-600">
              {item.threats}
            </p>
          </div>
        )}

        {/* Protection */}
        {item.protection && (
          <div>
            <h4 className="font-semibold text-sm text-green-600">
              🛟 Protection:
            </h4>
            <p className="text-sm text-gray-600">
              {item.protection}
            </p>
          </div>
        )}

        {/* 🎥 Video */}
        {item.video && (
          <div className="mt-4">
            <h4 className="font-semibold text-sm text-blue-600 mb-2">
              🎥 Watch Video
            </h4>

            <div className="relative w-full aspect-video rounded-lg overflow-hidden">
              <iframe
                src={item.video}
                title={item.title}
                className="w-full h-full"
                allowFullScreen
              />
            </div>
          </div>
        )}

      </CardHeader>
    </Card>
  );
}