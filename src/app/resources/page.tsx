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

  const tabs = [
    { key: "marine", label: "Marine Life 🌊" },
    { key: "resources", label: "Energy ⚡" },
    { key: "environment", label: "Environment 🌍" },
  ] as const;

  return (
    <section className="mt-15  relative py-24 px-6 bg-linear-to-b from-cyan-50 via-blue-100 to-blue-200 overflow-hidden">

      {/* Glow background */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute w-100 h-100 bg-cyan-300 blur-3xl rounded-full top-10 left-10"></div>
        <div className="absolute w-75 h-75 bg-blue-400 blur-3xl rounded-full bottom-10 right-10"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* HEADER */}
        <div className="text-center mb-14">
          <h2 className="text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-blue-700 to-cyan-500">
            Explore Knowledge
          </h2>
          <p className="mt-3 text-gray-600 text-lg">
            Dive into marine life, energy resources and ocean environment
          </p>
        </div>

        {/* TABS */}
        <div className="flex justify-center mb-14">
          <div className="flex gap-3 bg-white/40 backdrop-blur-xl p-2 rounded-full shadow-lg border border-white/30">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActive(tab.key)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  active === tab.key
                    ? "bg-blue-600 text-white shadow-md scale-105"
                    : "text-gray-700 hover:bg-white/60"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* CARDS */}
        <div className="transition-all duration-500">
          {active === "marine" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {marineLifeData.map((item) => (
                <div
                  key={item.id}
                  className="hover:scale-[1.03] transition-transform duration-300"
                >
                  <ResourceCardMari item={item} />
                </div>
              ))}
            </div>
          )}

          {active === "resources" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {energyResourcesData.map((item) => (
                <div
                  key={item.id}
                  className="hover:scale-[1.03] transition-transform duration-300"
                >
                  <ResourceCard item={item} />
                </div>
              ))}
            </div>
          )}

          {active === "environment" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {environmentResourcesData.map((item) => (
                <div
                  key={item.id}
                  className="hover:scale-[1.03] transition-transform duration-300"
                >
                  <ResourceCard item={item} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CTA SECTION */}
        <div className="mt-24 text-center bg-white/40 backdrop-blur-xl border border-white/30 rounded-3xl p-12 shadow-xl">
          <h2 className="text-3xl font-bold text-blue-900">
            Ready to test your knowledge? 🚀
          </h2>

          <p className="text-gray-600 mt-3">
            Take the challenge and explore the deep ocean quiz
          </p>

          <a
            href="/quiz"
            className="inline-block mt-6 bg-linear-to-r from-blue-600 to-cyan-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition"
          >
            Start Quiz
          </a>
        </div>

      </div>
    </section>
  );
}