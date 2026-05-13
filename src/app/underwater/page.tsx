import Image from "next/image";
import { Fish, Waves, AlertTriangle, Shield } from "lucide-react";
import CardImage from "../cardReso/page";

const importanceData = [
  {
    name: "Oxygen Production",
    description: "Oceans produce more than 50% of Earth's oxygen.",
    photo: "/oxygen.jpg",
  },
  {
    name: "Climate Balance",
    description: "Regulates temperature and absorbs CO₂.",
    photo: "/climate.jpg",
  },
  {
    name: "Food Source",
    description: "Provides seafood for billions of people.",
    photo: "/foodSea.jpg",
  },
  {
    name: "Biodiversity",
    description: "Home to millions of marine species.",
    photo: "/bio.jpg",
  },
];

export default function UnderwaterPage() {
  return (
    <section className="w-full overflow-x-hidden">
      {/* HERO */}
      <div className="relative h-screen w-full">
        <Image
          src="/Underwater.jpg"
          alt="underwater"
          fill
          className="object-cover"
          priority
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold">
            Life Underwater 
          </h1>

          <h2 className="text-2xl md:text-4xl font-bold bg-linear-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent mt-3">
            Aqua Ecosystem
          </h2>
        </div>
      </div>

      {/* INTRO */}
      <div className="bg-cyan-50 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">What is Underwater Life?</h2>

        <p className="max-w-3xl mx-auto text-gray-600 text-lg">
          Underwater life includes all living organisms in oceans and seas,
          forming a complex ecosystem that supports life on Earth.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6 mt-8">
          <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-linear-to-r from-cyan-400 to-blue-500 text-white font-semibold">
            <Waves /> Oceans
          </div>

          <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-linear-to-r from-cyan-400 to-blue-500 text-white font-semibold">
            <Fish /> Marine Life
          </div>
        </div>
      </div>

      {/* IMPORTANCE */}
      <div className="py-16 px-6 bg-white text-center">
        <h2 className="text-3xl font-bold mb-12 text-blue-600">
          Why is it Important?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 max-w-6xl mx-auto">
          {importanceData.map((cardInfo) => (
            <CardImage key={cardInfo.name} cardInfo={cardInfo} />
          ))}
        </div>
      </div>

      {/* THREATS */}
      <div className="py-16 px-6 bg-red-50 text-center">
        <h2 className="text-3xl font-bold mb-12 text-red-600 flex items-center justify-center gap-2">
          <AlertTriangle /> Threats to Marine Life
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              title: "Pollution",
              desc: "Plastic and chemical waste harm marine life.",
            },
            {
              title: "Overfishing",
              desc: "Excessive fishing destroys fish populations.",
            },
            {
              title: "Climate Change",
              desc: "Rising temperatures damage coral reefs.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow hover:scale-[1.02] transition"
            >
              <h3 className="text-xl font-bold text-red-600 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* PROTECTION */}
      <div className="py-16 px-6 bg-green-50 text-center">
        <h2 className="text-3xl font-bold mb-12 text-green-600 flex items-center justify-center gap-2">
          <Shield /> How to Protect It?
        </h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {[
            "Reduce plastic usage",
            "Clean oceans and beaches",
            "Support marine conservation",
            "Use eco-friendly products",
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow font-semibold text-gray-700"
            >
               {item}
            </div>
          ))}
        </div>
      </div>

       <div className="relative text-center py-24 px-6 overflow-hidden">

  {/* background glow */}
  <div className="absolute inset-0 bg-gradient-to-r from-cyan-700 via-blue-600 to-indigo-700" />

  <div className="absolute inset-0 opacity-30">
    <div className="absolute w-[320px] h-[320px] bg-cyan-300 blur-3xl rounded-full top-10 left-10"></div>
    <div className="absolute w-[260px] h-[260px] bg-blue-400 blur-3xl rounded-full bottom-10 right-10"></div>
  </div>

  <div className="relative z-10">

    <h2 className="text-4xl md:text-5xl font-extrabold text-white">
      Want to know what the ocean provides? 🌊
    </h2>

    <p className="mt-4 text-white/80 max-w-2xl mx-auto text-lg leading-relaxed">
      Discover natural resources hidden beneath the sea — water, minerals,
      energy, and more that power our world.
    </p>

    <a
      href="/resources"
      className="inline-block mt-10 bg-white text-blue-700 px-10 py-4 rounded-full font-semibold shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-300"
    >
      Explore Resources ⚡
    </a>

  </div>

</div>
    </section>
  );
}
