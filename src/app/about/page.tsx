import Image from "next/image";

export default function AboutPage() {
  return (
    <section className="w-full overflow-x-hidden">

      {/* HERO */}
      <div className="relative h-screen w-full">

        <Image
          src="/UnderwaterPhotograph.jpg"
          alt="Underwater"
          fill
          className="object-cover"
          priority
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">

          <h1 className="text-4xl md:text-6xl font-bold">
            About Us 
          </h1>

          <p className="mt-6 text-gray-200 max-w-2xl leading-relaxed">
            A platform dedicated to exploring underwater ecosystems, natural
            resources, and raising awareness about ocean sustainability and climate balance.
          </p>

        </div>
      </div>

      {/* WHO WE ARE */}
      <div className="bg-cyan-50 py-20 px-6 text-center">

        <h2 className="text-3xl font-bold text-blue-900 mb-6">
          Who We Are ?
        </h2>

        <p className="max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed">
          Aqua Resources is a university-level project designed to simulate a real
          environmental awareness platform. It focuses on underwater natural resources
          such as fish, coral reefs, minerals, and energy sources found in oceans.
        </p>

      </div>

      {/* MISSION / VISION */}
      <div className="py-20 px-6">

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">

          <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition">
            <h3 className="text-2xl font-bold text-blue-800 mb-4">
              🌍 Our Mission
            </h3>
            <p className="text-gray-600">
              To educate people about underwater resources and promote sustainable ocean usage.
            </p>
          </div>

          <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition">
            <h3 className="text-2xl font-bold text-blue-800 mb-4">
              🔭 Our Vision
            </h3>
            <p className="text-gray-600">
              A world where marine ecosystems are protected and preserved for future generations.
            </p>
          </div>

        </div>
      </div>

      {/* PROJECT OBJECTIVES */}
      <div className="bg-cyan-50 py-20 px-6 text-center">

        <h2 className="text-3xl font-bold text-blue-900 mb-10">
          Project Objectives 🎯
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">

          {[
            {
              title: "Education",
              desc: "Spread awareness about underwater ecosystems and resources.",
            },
            {
              title: "Sustainability",
              desc: "Promote responsible usage of natural resources.",
            },
            {
              title: "Technology",
              desc: "Present environmental data in a modern interactive way.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition hover:-translate-y-1"
            >
              <h3 className="font-semibold text-blue-800">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 mt-2">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </div>

      {/* WHAT WE COVER */}
      <div className="py-20 px-6 text-center">

        <h2 className="text-3xl font-bold text-blue-900 mb-10">
          What We Cover 🌊
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">

          {[
            {
              title: "Marine Life",
              desc: "Fish, coral reefs, and underwater biodiversity.",
            },
            {
              title: "Natural Resources",
              desc: "Oil, gas, minerals, and renewable ocean energy.",
            },
            {
              title: "Environment",
              desc: "Impact of humans on oceans and ecosystems.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-cyan-50 rounded-xl shadow-md hover:shadow-xl transition hover:-translate-y-1"
            >
              <h3 className="font-semibold text-blue-800">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 mt-2">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </div>

      {/* CTA */}
      <div className="text-center py-20 px-6 bg-cyan-50">

        <h2 className="text-2xl font-bold text-blue-900">
          Ready to explore more? 
        </h2>

        <p className="text-gray-600 mt-3">
          Discover underwater resources and learn how to protect them.
        </p>

        <a
          href="/underwater"
          className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition"
        >
          Explore Underwater 🚀
        </a>

      </div>

    </section>
  );
}