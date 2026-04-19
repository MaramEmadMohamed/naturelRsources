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

type ResourceItem = {
  id: string | number;
  title: string;
  description: string;
  image: string;
  category?: "marine" | "natural" | "environment" | "energy";

  types?: string[];
  importance?: string;
  uses?: string;
  advantages?: string;
  disadvantages?: string;
  threats?: string;
  protection?: string;
  video?: string;
};

type Props = {
  item: ResourceItem;
};

export default function ResourceCard({ item }: Props) {
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    const checkFav = () => {
      const stored: ResourceItem[] = JSON.parse(
        localStorage.getItem("favorites") || "[]"
      );

      setIsFav(stored.some((f) => f.id === item.id));
    };

   
    checkFav();

   
    window.addEventListener("favoritesUpdated", checkFav);

    return () => {
      window.removeEventListener("favoritesUpdated", checkFav);
    };
  }, [item.id]);

  const toggleFavorite = () => {
    let stored: ResourceItem[] = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    const exists = stored.some((f) => f.id === item.id);

    if (exists) {
      stored = stored.filter((f) => f.id !== item.id);
    } else {
      stored.push({
        ...item,
        category: item.category || "environment",
      });
    }

    localStorage.setItem("favorites", JSON.stringify(stored));

   
    window.dispatchEvent(new Event("favoritesUpdated"));

   
    setIsFav(!exists);
  };

  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0 transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-105 hover:shadow-xl overflow-hidden rounded-2xl">

      {/* ❤️ Favorite */}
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

        {item.importance && (
          <p className="text-sm text-blue-500">🌊 {item.importance}</p>
        )}

        {item.uses && (
          <p className="text-sm text-indigo-600">⚡ {item.uses}</p>
        )}

        {item.advantages && (
          <p className="text-sm text-green-600">✅ {item.advantages}</p>
        )}

        {item.disadvantages && (
          <p className="text-sm text-red-500">⚠️ {item.disadvantages}</p>
        )}

        {item.threats && (
          <p className="text-sm text-red-500">⚠️ {item.threats}</p>
        )}

        {item.protection && (
          <p className="text-sm text-green-600">🛟 {item.protection}</p>
        )}

        {item.types && (
          <div>
            <h4 className="font-semibold text-sm text-blue-500">
              Types:
            </h4>
            <ul className="text-sm text-gray-600 list-disc pl-4">
              {item.types.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        )}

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