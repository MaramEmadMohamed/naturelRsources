import Image from "next/image";

export default function AboutPage() {
  return (
    <section className="w-full overflow-x-hidden bg-gradient-to-b from-cyan-50 via-blue-50 to-blue-100">

      {/* HERO */}
      <div className="relative h-screen w-full overflow-hidden">

        <Image
          src="/UnderwaterPhotograph.jpg"
          alt="Underwater"
          fill
          className="object-cover scale-105"
          priority
        />

        {/* gradient overlay instead of solid black */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-blue-900/60" />

        {/* glow effects */}
        <div className="absolute inset-0">
          <div className="absolute w-[400px] h-[400px] bg-cyan-400/30 blur-3xl rounded-full top-10 left-10" />
          <div className="absolute w-[300px] h-[300px] bg-blue-500/30 blur-3xl rounded-full bottom-10 right-10" />
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-wide">
            About Us
          </h1>

          <p className="mt-6 text-gray-200 max-w-2xl leading-relaxed text-lg">
            A platform dedicated to exploring underwater ecosystems, natural
            resources, and raising awareness about ocean sustainability and climate balance.
          </p>

        </div>
      </div>

      {/* WHO WE ARE */}
      <div className="py-24 px-6 text-center">

        <h2 className="text-4xl font-bold text-blue-900 mb-6">
          Who We Are ?
        </h2>

        <p className="max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed bg-white/60 backdrop-blur-xl p-8 rounded-2xl shadow-md border border-white/40">
          Aqua Resources is a university-level project designed to simulate a real
          environmental awareness platform. It focuses on underwater natural resources
          such as fish, coral reefs, minerals, and energy sources found in oceans.
        </p>

      </div>

      {/* MISSION / VISION */}
      <div className="py-20 px-6">

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8">

          {[
            {
              title: "🌍 Our Mission",
              desc: "To educate people about underwater resources and promote sustainable ocean usage.",
            },
            {
              title: "🔭 Our Vision",
              desc: "A world where marine ecosystems are protected and preserved for future generations.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-8 bg-white/70 backdrop-blur-xl rounded-2xl shadow-lg border border-white/40 hover:scale-[1.02] transition"
            >
              <h3 className="text-2xl font-bold text-blue-800 mb-4">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </div>

      {/* OBJECTIVES */}
      <div className="py-24 px-6 text-center bg-gradient-to-b from-cyan-100 to-blue-100">

        <h2 className="text-4xl font-bold text-blue-900 mb-12">
          Project Objectives 🎯
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">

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
              className="p-6 bg-white/70 backdrop-blur-xl rounded-xl shadow-md border border-white/40 hover:-translate-y-2 transition"
            >
              <h3 className="font-semibold text-blue-800 text-lg">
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
      <div className="py-24 px-6 text-center">

        <h2 className="text-4xl font-bold text-blue-900 mb-12">
          What We Cover 🌊
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">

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
              className="p-6 bg-cyan-50/70 backdrop-blur-xl rounded-xl shadow-md border border-white/40 hover:scale-[1.03] transition"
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
     <div className="relative text-center py-24 px-6 overflow-hidden">

  {/* background glow */}
  <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-500" />

  <div className="absolute inset-0 opacity-30">
    <div className="absolute w-[300px] h-[300px] bg-white blur-3xl rounded-full top-10 left-10"></div>
    <div className="absolute w-[250px] h-[250px] bg-cyan-200 blur-3xl rounded-full bottom-10 right-10"></div>
  </div>

  <div className="relative z-10">

    <h2 className="text-4xl md:text-5xl font-extrabold text-white">
      Curious about what lies underwater? 🌊
    </h2>

    <p className="mt-4 text-white/80 max-w-2xl mx-auto text-lg leading-relaxed">
      Go deeper and explore oceans, marine life, and natural resources beneath the surface.
    </p>

    <a
      href="/underwater"
      className="inline-block mt-10 bg-white text-blue-700 px-10 py-4 rounded-full font-semibold shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-300"
    >
      Explore Underwater
    </a>

  </div>

</div>

    </section>
  );
}