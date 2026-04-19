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
   
    if (!item?.id) return;

    const checkFav = () => {
      try {
        const storedData = localStorage.getItem("favorites");
        if (storedData) {
          const stored: ResourceItem[] = JSON.parse(storedData);
          setIsFav(stored.some((f) => f.id === item.id));
        }
      } catch (error) {
        console.error("Local Storage Error:", error);
      }
    };

    checkFav();
    window.addEventListener("favoritesUpdated", checkFav);
    return () => {
      window.removeEventListener("favoritesUpdated", checkFav);
    };
  }, [item?.id]);

 
  if (!item || !item.id) {
    return null;
  }

  const toggleFavorite = () => {
    try {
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
    } catch (error) {
      console.error("Toggle Favorite Error:", error);
    }
  };

  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0 transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-105 hover:shadow-xl overflow-hidden rounded-2xl">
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

      <div className="relative aspect-video w-full bg-slate-100">
        <Image
          src={item.image || "/placeholder.jpg"} 
          alt={item.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 350px"
        />
      </div>

      <CardHeader className="space-y-3">
        <CardTitle className="text-blue-600">{item.title}</CardTitle>
        <CardDescription className="line-clamp-3">{item.description}</CardDescription>

        {item.importance && <p className="text-sm text-blue-500">🌊 {item.importance}</p>}
        {item.uses && <p className="text-sm text-indigo-600">⚡ {item.uses}</p>}
        {item.advantages && <p className="text-sm text-green-600">✅ {item.advantages}</p>}
        {item.disadvantages && <p className="text-sm text-red-500">⚠️ {item.disadvantages}</p>}
        {item.threats && <p className="text-sm text-red-500">⚠️ {item.threats}</p>}
        {item.protection && <p className="text-sm text-green-600">🛟 {item.protection}</p>}

        {item.types && (
          <div>
            <h4 className="font-semibold text-sm text-blue-500">Types:</h4>
            <ul className="text-sm text-gray-600 list-disc pl-4">
              {item.types.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        )}

       
      </CardHeader>
    </Card>
  );
}