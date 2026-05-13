import React from "react";
import Image from "next/image";
import { GiOilDrum } from "react-icons/gi";
import { IoIosWater } from "react-icons/io";
import CardImage from "./cardReso/page";

const resource = [
  {
    name: "Water",
    description:
      "Water is a vital natural resource used for drinking, agriculture, and industry. It exists in rivers, lakes, and oceans.",
    photo: "/water.png"
  },
  {
    name: "Forests",
    description:
      "Forests provide wood, oxygen, and habitats for wildlife. They are essential for maintaining ecological balance.",
    photo: "/forst.png"
  },
  {
    name: "Minerals",
    description:
      "Minerals like gold, iron, and copper are extracted from the Earth and used in construction and manufacturing.",
    photo: "/minerals.jpg"
  },
  {
    name: "Air",
    description:
      "Air is essential for all living organisms. It provides oxygen for breathing and supports life on Earth.",
    photo: "/air.jpg"
  },
  {
    name: "Fossil Fuels",
    description:
      "Fossil fuels such as coal, oil, and natural gas are used for energy but are non-renewable resources.",
    photo: "/fossil.jpg"
  },
  {
    name: "Soil",
    description:
      "Soil is important for growing crops and supporting plant life, making it essential for food production.",
    photo: "/soil.jpg"
  },
];

export default function page() {
  return (
    <section className="w-full overflow-x-hidden">

      {/* HERO */}
      <div className="relative h-screen w-full">
        <Image
          src="/hero.jpeg"
          alt="hero"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold">
            Exploring Underwater
          </h1>

          <h2 className="text-3xl md:text-5xl font-bold bg-linear-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
            Natural Resources
          </h2>          
        </div>
      </div>
     
      <div className="bg-cyan-50 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">
          What are Natural Resources?
        </h2>

        <p className="max-w-3xl mx-auto text-gray-600 text-lg">
          Natural resources are materials found in nature without human
          intervention used to sustain life and meet human needs.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6 mt-8">

          <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-linear-to-r from-cyan-300 to-blue-400 text-white font-semibold">
            <IoIosWater /> Renewable
          </div>

          <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-linear-to-r from-cyan-300 to-blue-400 text-white font-semibold">
            <GiOilDrum /> Non-Renewable
          </div>

        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 max-w-6xl mx-auto">
          {resource.map((cardInfo) => (
            <CardImage key={cardInfo.name} cardInfo={cardInfo} />
          ))}
        </div>
      </div>

      
      <div className="relative py-20 w-full">
        <Image
          src="/beautiful nature.jpg"
          alt="bg"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 text-white text-center px-6">

          <h3 className="text-3xl md:text-4xl font-bold mb-12">
            Why is it Important?
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">

            {[
              {
                title: "Survival & Life",
                desc: "Water, air, sunlight are essential for life.",
                img: "/sustenance.png",
              },
              {
                title: "Economic Growth",
                desc: "Industries depend on natural resources for production.",
                img: "/economic.png",
              },
              {
                title: "Energy Production",
                desc: "Oil, gas, wind, and hydro power modern life.",
                img: "/energy.png",
              },
              {
                title: "Environmental Balance",
                desc: "Forests and oceans regulate climate.",
                img: "/balance.png",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-5 rounded-2xl bg-white/10 backdrop-blur-md hover:scale-[1.02] transition"
              >
                <Image
                  src={item.img}
                  alt={item.title}
                  width={80}
                  height={80}
                  className="rounded-full"
                />

                <div className="text-left">
                  <h4 className="font-bold">{item.title}</h4>
                  <p className="text-sm text-gray-200">{item.desc}</p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>

     <div className="relative text-center py-24 px-6 overflow-hidden">

  {/* background glow */}
  <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-500" />
  <div className="absolute inset-0 opacity-30">
    <div className="absolute w-[300px] h-[300px] bg-white blur-3xl rounded-full top-10 left-10"></div>
    <div className="absolute w-[250px] h-[250px] bg-cyan-200 blur-3xl rounded-full bottom-10 right-10"></div>
  </div>

  <div className="relative z-10">

    <h2 className="text-4xl md:text-5xl font-extrabold text-white">
      Ready to dive deeper? 🌊
    </h2>

    <p className="mt-4 text-white/80 max-w-2xl mx-auto text-lg leading-relaxed">
      Discover our mission, vision, and the story behind protecting the ocean
      and its hidden life.
    </p>

    <a
      href="/about"
      className="inline-block mt-10 bg-white text-blue-700 px-10 py-4 rounded-full font-semibold shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-300"
    >
      Learn About Us
    </a>

  </div>

</div>
    </section>
  );
}