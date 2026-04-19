"use client";

import { useState } from "react";


import ResourceCardMari from "../mariCard/page";
import ResourceCard from "../cardInfo/page";
import { marineLifeData } from "../marine/page";
import { energyResourcesData } from "../natural/page";
import { environmentResourcesData } from "../environment/page";

export default function ExploreTabs() {
  const [active, setActive] = useState<
    "marine" | "resources" | "environment"
  >("marine");

  return (
    <section className="mt-15 py-20 px-6 bg-linear-to-b from-cyan-100 to-blue-300">

      <div className="max-w-7xl mx-auto">

        {/* Title */}
        <h2 className="text-4xl font-bold text-center mb-10 text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-cyan-500">
          Explore Knowledge
        </h2>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">

          <button
            onClick={() => setActive("marine")}
            className={`px-6 py-2 rounded-full font-semibold transition ${
              active === "marine"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Marine Life
          </button>

          <button
            onClick={() => setActive("resources")}
            className={`px-6 py-2 rounded-full font-semibold transition ${
              active === "resources"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Energy Resources
          </button>

          <button
            onClick={() => setActive("environment")}
            className={`px-6 py-2 rounded-full font-semibold transition ${
              active === "environment"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Environment
          </button>

        </div>

        {/* 📦 CARDS SECTION */}

        {active === "marine" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {marineLifeData.map((item) => (
              <ResourceCardMari key={item.id} item={item} />
            ))}
          </div>
        )}

        {active === "resources" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {energyResourcesData.map((item) => (
              <ResourceCard key={item.id} item={item} />
            ))}
          </div>
        )}

        {active === "environment" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {environmentResourcesData.map((item) => (
              <ResourceCard key={item.id} item={item} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}