import React from 'react'
import ResourceCard from '../cardInfo/page';

export const energyResourcesData = [
  {
    id: 1,
    title: "Natural Gas",
    description:
      "Natural gas is a fossil fuel mainly composed of methane. It is found deep underground and extracted through drilling.",
    types: [
      "Conventional Gas",
      "Shale Gas",
      "Tight Gas",
      "Coalbed Methane"
    ],
    uses:
      "Used for electricity generation, heating, cooking, and industrial processes.",
    advantages:
      "Cleaner than coal and oil, produces less carbon dioxide.",
    disadvantages:
      "Non-renewable and contributes to greenhouse gas emissions.",
    image: "/gas.jpg",
  },
  {
    id: 2,
    title: "Petroleum (Oil)",
    description:
      "Petroleum is a liquid fossil fuel formed from ancient marine organisms. It is refined into many useful products.",
    types: [
      "Crude Oil",
      "Light Oil",
      "Heavy Oil",
      "Offshore Oil"
    ],
    uses:
      "Fuel for transportation, plastics production, and chemical industries.",
    advantages:
      "High energy output and widely used globally.",
    disadvantages:
      "Causes pollution, oil spills, and contributes to climate change.",
    image: "/oil.jpg",
  },
  {
    id: 3,
    title: "Coal",
    description:
      "Coal is a solid fossil fuel formed from plant remains over millions of years.",
    types: [
      "Anthracite",
      "Bituminous",
      "Sub-bituminous",
      "Lignite"
    ],
    uses:
      "Mainly used for electricity generation and steel production.",
    advantages:
      "Abundant and relatively cheap.",
    disadvantages:
      "Highly polluting and releases large amounts of CO₂.",
    image: "/coal.jpg",
  },
  {
    id: 4,
    title: "Renewable Energy",
    description:
      "Renewable energy comes from natural sources that are constantly replenished.",
    types: [
      "Solar Energy",
      "Wind Energy",
      "Hydropower",
      "Geothermal Energy"
    ],
    uses:
      "Electricity generation and sustainable energy solutions.",
    advantages:
      "Clean, sustainable, and environmentally friendly.",
    disadvantages:
      "Depends on weather conditions and requires high initial cost.",
    image: "/renewable.jpg",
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
        {energyResourcesData.map((item) => (
          <ResourceCard key={item.id} item={item} />
        ))}
      </div>

    </div>
  )
}
