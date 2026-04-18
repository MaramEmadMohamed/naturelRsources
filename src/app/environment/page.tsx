import React from 'react'
import ResourceCard from '../cardInfo/page';

export const environmentResourcesData = [
  {
    id: 1,
    title: "Forests",
    description:
      "Forests are large ecosystems covered with trees that support biodiversity and regulate Earth's climate.",
    importance:
      "Produce oxygen, absorb carbon dioxide, and provide habitat for millions of species.",
    types: [
      "Tropical Forests",
      "Temperate Forests",
      "Boreal Forests"
    ],
    threats:
      "Deforestation, illegal logging, wildfires, and climate change.",
    protection:
      "Reforestation, sustainable logging, and conservation laws.",
    image: "/forest.jpg",
  },
  {
    id: 2,
    title: "Air Quality",
    description:
      "Air quality refers to how clean or polluted the air is, which directly affects human health and ecosystems.",
    importance:
      "Essential for breathing, human health, and climate stability.",
    types: [
      "Clean Air",
      "Polluted Air",
      "Urban Air",
      "Industrial Air"
    ],
    threats:
      "Vehicle emissions, industrial pollution, burning fossil fuels.",
    protection:
      "Reduce emissions, use clean energy, and plant trees.",
    image: "/air.jpg",
  },
  {
    id: 3,
    title: "Water Resources",
    description:
      "Water resources include rivers, lakes, groundwater, and rainwater essential for life.",
    importance:
      "Supports drinking water, agriculture, and ecosystems.",
    types: [
      "Surface Water",
      "Groundwater",
      "Rainwater"
    ],
    threats:
      "Water pollution, overuse, and global warming.",
    protection:
      "Water conservation, wastewater treatment, and pollution control.",
    image: "/water.png",
  },
  {
    id: 4,
    title: "Climate System",
    description:
      "The climate system includes temperature, weather patterns, and atmospheric conditions on Earth.",
    importance:
      "Maintains balance of ecosystems and supports life cycles.",
    types: [
      "Tropical Climate",
      "Dry Climate",
      "Temperate Climate",
      "Polar Climate"
    ],
    threats:
      "Global warming, greenhouse gas emissions, and extreme weather changes.",
    protection:
      "Reduce carbon emissions and use renewable energy sources.",
    image: "/climateSystem.jpg",
  },
  {
    id: 5,
    title: "Soil Health",
    description:
      "Soil health refers to the condition of soil to support plant life and ecosystems.",
    importance:
      "Supports agriculture, food production, and plant growth.",
    types: [
      "Sandy Soil",
      "Clay Soil",
      "Loamy Soil"
    ],
    threats:
      "Soil erosion, pollution, and chemical overuse.",
    protection:
      "Sustainable farming and organic fertilizers.",
    image: "/soil.jpg",
  },
  {
    id: 6,
    title: "Biodiversity",
    description:
      "Biodiversity refers to the variety of living organisms in an ecosystem.",
    importance:
      "Maintains ecological balance and resilience of ecosystems.",
    types: [
      "Genetic Diversity",
      "Species Diversity",
      "Ecosystem Diversity"
    ],
    threats:
      "Habitat loss, pollution, climate change, and poaching.",
    protection:
      "Wildlife conservation, protected areas, and environmental laws.",
    image: "/bio.jpg",
  },
];



export default function page() {
  return (
    <div className="mt-15 bg-linear-to-b from-cyan-50 to-white min-h-screen py-12 px-4">

      {/* Title */}
      <h1 className="text-4xl font-bold text-center text-cyan-800 mb-12">
         Energy Resources
      </h1>

      {/* Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {environmentResourcesData.map((item) => (
          <ResourceCard key={item.id} item={item} />
        ))}
      </div>

    </div>
  )
}
