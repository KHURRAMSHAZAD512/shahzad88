export default function Home() {
  return (
    <section className="text-center">
      {/* Hero */}
      <div className="relative w-full h-[500px] mb-10 rounded-3xl overflow-hidden shadow-xl">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
          alt="Shining Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/60 via-pink-700/40 to-blue-900/60 flex flex-col items-center justify-center">
          <h1 className="text-6xl font-extrabold text-white drop-shadow-xl mb-6">
            🌟 Welcome to ShineSite
          </h1>
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-full shadow-lg hover:scale-105 transition">
            Explore Now
          </button>
        </div>
      </div>

      {/* Intro */}
      <p className="text-gray-700 text-lg max-w-2xl mx-auto leading-relaxed">
        Ye website shining aur modern design ke sath banayi gayi hai.  
        Explore karo aur dekho hum apko kya services provide karte hain.
      </p>
    </section>
  );
}
