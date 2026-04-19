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
  category?: string;
};

type Props = {
  item: MariItem;
};

export default function ResourceCardMari({ item }: Props) {
  const [isFav, setIsFav] = useState(false);

  // ✅ التعديل هنا: الـ Hook لازم يكون فوق أول سطر فيه Return
  useEffect(() => {
    // لو الـ item مش موجود، بنخرج من الـ useEffect بس مش من المكون كله
    if (!item?.id) return;

    const checkFav = () => {
      if (typeof window !== "undefined") {
        const stored: MariItem[] = JSON.parse(
          localStorage.getItem("favorites") || "[]"
        );
        const exists = stored.some((fav) => fav.id === item.id);
        setIsFav(exists);
      }
    };

    checkFav();
    window.addEventListener("favoritesUpdated", checkFav);
    return () => {
      window.removeEventListener("favoritesUpdated", checkFav);
    };
  }, [item?.id]);

  // ✅ دلوقتي نقدر نحط الـ Return الـ "مشروط" بأمان بعد ما كل الـ Hooks اتعرفت
  if (!item) return null;

  const toggleFavorite = () => {
    if (!item?.id) return;

    let stored: MariItem[] = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    const exists = stored.some((fav) => fav.id === item.id);

    if (exists) {
      stored = stored.filter((fav) => fav.id !== item.id);
    } else {
      stored.push({
        ...item,
        category: item.category || "marine",
      });
    }

    localStorage.setItem("favorites", JSON.stringify(stored));
    window.dispatchEvent(new Event("favoritesUpdated"));
    setIsFav(!exists);
  };

  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0 transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-105 hover:shadow-xl overflow-hidden">
      {/* باقي كود الـ UI زي ما هو... */}
      <button
        onClick={toggleFavorite}
        className="absolute top-3 right-3 z-30 bg-white/90 p-2 rounded-full shadow hover:scale-110 transition"
      >
        {isFav ? <FaHeart className="text-red-500" /> : <FaRegHeart className="text-gray-600" />}
      </button>

      <div className="relative aspect-video w-full">
        <Image
          src={item.image || "/placeholder.jpg"}
          alt={item.title || "Marine Item"}
          fill
          className="object-cover"
        />
      </div>

      <CardHeader className="space-y-3">
        <CardTitle className="text-blue-600">{item.title || "Untitled"}</CardTitle>
        <CardDescription>{item.description || "No description available."}</CardDescription>
        
        {item.importance && (
          <div>
            <h4 className="font-semibold text-sm text-blue-500">Importance:</h4>
            <p className="text-sm text-gray-600">{item.importance}</p>
          </div>
        )}

        {item.types && item.types.length > 0 && (
          <div>
            <h4 className="font-semibold text-sm text-blue-500">Types:</h4>
            <ul className="text-sm text-gray-600 list-disc pl-4">
              {item.types.map((type, i) => (
                <li key={i}>{type}</li>
              ))}
            </ul>
          </div>
        )}

        {item.threats && (
          <div>
            <h4 className="font-semibold text-sm text-red-500">⚠️ Threats:</h4>
            <p className="text-sm text-gray-600">{item.threats}</p>
          </div>
        )}

        {item.protection && (
          <div>
            <h4 className="font-semibold text-sm text-green-600">🛟 Protection:</h4>
            <p className="text-sm text-gray-600">{item.protection}</p>
          </div>
        )}
      </CardHeader>
    </Card>
  );
}