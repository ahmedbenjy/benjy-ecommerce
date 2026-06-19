'use client';

export default function Hero() {
  return (
    <section className="relative w-full h-screen bg-benjy-black flex items-center justify-center overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-benjy-black via-gray-900 to-benjy-black"></div>

      {/* Hero Content */}
      <div className="relative z-10 container-custom text-center text-white">
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
            ELEVATE <span className="text-benjy-accent">YOUR</span> STYLE
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            Premium athletic wear designed for those who demand excellence
          </p>
          <div className="flex gap-4 justify-center pt-8">
            <button className="px-8 py-4 bg-benjy-accent text-white rounded-full font-bold text-lg hover:opacity-90 transition-opacity">
              SHOP NOW
            </button>
            <button className="px-8 py-4 border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white hover:text-benjy-black transition-all">
              LEARN MORE
            </button>
          </div>
        </div>

        {/* Floating elements */}
        <div className="absolute bottom-10 left-10 w-40 h-40 bg-benjy-accent opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute top-20 right-20 w-60 h-60 bg-benjy-accent opacity-5 rounded-full blur-3xl"></div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        ↓
      </div>
    </section>
  );
}
