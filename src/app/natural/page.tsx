import React from 'react'
import ResourceCard from '../cardInfo/page';

export const energyResourcesData = [
 {
    id: 1,
    title: "Offshore Natural Gas",
    description:
      "Natural gas deposits located beneath the ocean floor, often extracted via massive offshore drilling platforms.",
    types: [
      "Subsea Gas Fields",
      "Associated Gas",
      "Deep-water Gas"
    ],
    uses:
      "Electricity generation and as a transition fuel for maritime shipping.",
    advantages:
      "Abundant reserves found in many coastal regions.",
    disadvantages:
      "Risk of methane leaks and underwater noise pollution affecting marine mammals.",
    image: "/gas.jpg",
  },
  {
    id: 2,
    title: "Offshore Oil",
    description:
      "Petroleum extracted from the seabed. A significant portion of the world's oil production comes from marine locations.",
    types: [
      "Shallow Water Drilling",
      "Deepwater Drilling",
      "Ultra-Deepwater Drilling"
    ],
    uses:
      "Fuel for ships and raw material for marine-based industries.",
    advantages:
      "High energy density and established global infrastructure.",
    disadvantages:
      "Disastrous oil spills, habitat destruction, and ocean acidification from CO2 emissions.",
    image: "/oil.jpg",
  },
  {
    id: 3,
    title: "Marine Renewable Energy",
    description:
      "Clean energy harnessed directly from the movement and properties of ocean water.",
    types: [
      "Tidal Energy (المد والجزر)",
      "Wave Energy (طاقة الأمواج)",
      "Ocean Thermal Energy (OTEC)",
      "Offshore Wind"
    ],
    uses:
      "Providing sustainable electricity to coastal cities and remote islands.",
    advantages:
      "Zero carbon emissions and highly predictable (especially tides).",
    disadvantages:
      "Can interfere with local marine migration paths and high installation costs in salt water.",
    image: "/renewable.jpg",
  },
  {
    id: 4,
    title: "Methane Hydrates",
    description:
      "A potential future energy source consisting of methane trapped in ice-like crystal structures on the ocean floor.",
    types: [
      "Deep Marine Sediments",
      "Permafrost Hydrates"
    ],
    uses:
      "Potential large-scale natural gas source once extraction technology matures.",
    advantages:
      "Enormous energy potential, far exceeding all known fossil fuel reserves.",
    disadvantages:
      "Extremely unstable; accidental release could cause massive sudden global warming.",
    image: "/methane-hydrates.jpg",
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
