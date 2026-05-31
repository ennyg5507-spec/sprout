import FeaturedProducts from "../components/FeaturedProducts";
import Navbar from "@/components/Navbar"
export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF9F6]">
      {/* Hero */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2000')",
          }}
        >
          <div className="absolute inset-0 bg-black/45" />
        </div>

        {/* Content */}
        <div className="relative z-10 px-6 pt-20">
          <div className="max-w-lg">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 mb-6">
              <span className="text-white text-sm">
                🌱 Powered by Local Farmers
              </span>
            </div>

            <h1 className="text-5xl font-bold text-white leading-tight mb-5">
              Fresh from farms
              <br />
              to your doorstep.
            </h1>

            <p className="text-white/80 text-lg mb-8">
              Order directly from trusted local farmers with real-time
              freshness and fast delivery.
            </p>

            {/* Search */}
            <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-3 flex items-center mb-6 shadow-xl">
              <input
                type="text"
                placeholder="Search produce..."
                className="flex-1 outline-none px-3"
              />
              <button className="bg-green-700 text-white px-5 py-3 rounded-xl">
                Search
              </button>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button className="bg-green-700 text-white px-6 py-4 rounded-2xl font-semibold">
                Shop Fresh Produce
              </button>

              <button className="border border-white/30 text-white px-6 py-4 rounded-2xl backdrop-blur-md">
                Become a Farmer
              </button>
            </div>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-8 left-6 right-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
              <h3 className="text-white font-bold text-xl">500+</h3>
              <p className="text-white/70 text-sm">Verified Farmers</p>
            </div>

            <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
              <h3 className="text-white font-bold text-xl">24h</h3>
              <p className="text-white/70 text-sm">Average Delivery</p>
            </div>
          </div>
        </div>
      </section>
      <FeaturedProducts />
    </main>
  );
}