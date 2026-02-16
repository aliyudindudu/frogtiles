import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import ProductCard from '@/components/ProductCard';
import About from '@/components/About';
import Footer from '@/components/Footer';

export default function Home() {
  const products = [
    { id: 1, name: "Gentle Gourd Frog", price: "$24.00", color: "sage", emoji: "🐸" },
    { id: 2, name: "Olive Sprout", price: "$28.00", color: "olive", emoji: "🌱" },
    { id: 3, name: "Mossy Marshmallow", price: "$32.00", color: "moss", emoji: "☁️" },
    { id: 4, name: "Sunshine Toad", price: "$26.00", color: "orange", emoji: "☀️" },
    { id: 5, name: "Sleepy Lilypad", price: "$22.00", color: "sage", emoji: "💤" },
    { id: 6, name: "Berry Bush Frog", price: "$30.00", color: "olive", emoji: "🍓" },
    { id: 7, name: "Raindrop Ribbit", price: "$25.00", color: "moss", emoji: "💧" },
    { id: 8, name: "Pebble Pouncer", price: "$27.00", color: "orange", emoji: "🪨" },
  ];

  return (
    <main className="min-h-screen bg-cream">
      {/* Navigation - Simplified for landing page */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 flex justify-between items-center pointer-events-none">
        <div className="bg-white/70 backdrop-blur-md px-6 py-3 rounded-full shadow-sm border border-olive/10 pointer-events-auto">
          <span className="font-fredoka text-2xl text-olive font-bold tracking-tight">Frogtiles</span>
        </div>
        <div className="flex gap-4 pointer-events-auto">
          <button className="bg-white/70 backdrop-blur-md p-3 rounded-full shadow-sm border border-olive/10 hover:bg-sage hover:text-white transition-all text-olive">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </button>
          <button className="bg-white/70 backdrop-blur-md px-6 py-3 rounded-full shadow-sm border border-olive/10 font-bold text-olive hover:bg-sage hover:text-white transition-all">
            Cart (0)
          </button>
        </div>
      </nav>

      <Hero />
      
      <Marquee />

      {/* The Pond - Catalog Section */}
      <section id="the-pond" className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <span className="text-sage font-bold tracking-widest uppercase text-sm mb-2 block">Our Collection</span>
              <h2 className="text-4xl md:text-5xl font-fredoka text-moss">The Pond</h2>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-2 rounded-full border border-sage text-sage font-bold hover:bg-sage hover:text-white transition-all">All Frogs</button>
              <button className="px-6 py-2 rounded-full border border-sage/20 text-olive/50 font-bold hover:border-sage hover:text-sage transition-all">Limited Edition</button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard 
                key={product.id} 
                id={product.id}
                name={product.name}
                price={product.price}
                color={product.color}
                emoji={product.emoji}
              />
            ))}
          </div>
        </div>
      </section>

      <About />

      <section className="py-24 px-6 text-center bg-sage/10">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-fredoka text-moss mb-6">Ready to find a new friend?</h2>
          <p className="text-xl text-olive/70 mb-10 leading-relaxed">
            Our frogs are looking for a warm home and plenty of soft spots to sit. 
            Will you adopt one today?
          </p>
          <button className="px-12 py-5 bg-olive text-white rounded-full font-bold text-xl shadow-xl hover:bg-moss transition-all duration-300 transform hover:scale-105 active:scale-95">
            Visit the Adoption Center
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
