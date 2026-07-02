import { Link } from "react-router";

export default function Home() {
  return (
    <div className="min-h-screen bg-amber-50">
      {/* Nav */}
      <nav className="bg-stone-900 text-amber-50 px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold tracking-wide">☕ The Daily Grind</div>
        <ul className="flex gap-6 text-sm font-medium">
          <li><Link to="/" className="hover:text-amber-400 transition">Home</Link></li>
          <li><Link to="/menu" className="hover:text-amber-400 transition">Menu</Link></li>
          <li><Link to="/contact" className="hover:text-amber-400 transition">Contact</Link></li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="relative bg-stone-900 text-amber-50 py-32 px-8 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80')] bg-cover bg-center" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="text-amber-400 uppercase tracking-widest text-sm mb-4">Est. 2018 · Portland, OR</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Your Morning<br />Starts Here
          </h1>
          <p className="text-stone-300 text-lg mb-10 max-w-xl mx-auto">
            Artisan espresso, single-origin pour-overs, and freshly baked goods — crafted with care every single day.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/menu" className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-semibold px-8 py-3 rounded-full transition">
              View Our Menu
            </Link>
            <Link to="/contact" className="border border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-stone-900 font-semibold px-8 py-3 rounded-full transition">
              Find Us
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-8 max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {[
          { emoji: "🌱", title: "Ethically Sourced", desc: "Every bean is direct-trade, roasted in small batches by partner farms we know by name." },
          { emoji: "🥐", title: "Freshly Baked Daily", desc: "Croissants, muffins, and sourdough loaves baked in-house each morning before sunrise." },
          { emoji: "💻", title: "Work-Friendly", desc: "Fast WiFi, ample seating, and a vibe that keeps you coming back — laptop-friendly all day." },
        ].map(({ emoji, title, desc }) => (
          <div key={title} className="bg-white rounded-2xl p-8 shadow-sm text-center hover:shadow-md transition">
            <div className="text-5xl mb-4">{emoji}</div>
            <h3 className="text-xl font-bold text-stone-800 mb-3">{title}</h3>
            <p className="text-stone-600 leading-relaxed">{desc}</p>
          </div>
        ))}
      </section>

      {/* Hours Banner */}
      <section className="bg-stone-800 text-amber-50 py-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Come Say Hello</h2>
          <div className="grid grid-cols-2 gap-8 text-left max-w-lg mx-auto">
            <div>
              <p className="text-amber-400 font-semibold mb-1">Address</p>
              <p className="text-stone-300">123 Pearl District<br />Portland, OR 97204</p>
            </div>
            <div>
              <p className="text-amber-400 font-semibold mb-1">Hours</p>
              <p className="text-stone-300">Mon–Fri: 7am – 7pm<br />Sat–Sun: 8am – 6pm</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-500 py-8 px-8 text-center text-sm">
        <p>© 2025 The Daily Grind. Roasted with love in Portland.</p>
      </footer>
    </div>
  );
}
