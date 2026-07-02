import { Link } from "react-router";

const menuItems = [
  {
    category: "Espresso Drinks",
    items: [
      { name: "Classic Espresso", desc: "Rich, full-bodied single or double shot", price: "$3.25" },
      { name: "Americano", desc: "Espresso stretched with hot water", price: "$3.75" },
      { name: "Latte", desc: "Espresso with steamed milk & light foam", price: "$4.75" },
      { name: "Cappuccino", desc: "Equal parts espresso, steamed milk & foam", price: "$4.75" },
      { name: "Mocha", desc: "Espresso, chocolate & steamed milk", price: "$5.25" },
      { name: "Flat White", desc: "Velvety microfoam over ristretto shots", price: "$5.00" },
      { name: "Macchiato", desc: "Espresso marked with a dollop of foam", price: "$3.75" },
      { name: "Cortado", desc: "Equal parts espresso & warm milk", price: "$4.00" },
    ],
  },
  {
    category: "Pour-Overs & Drip",
    items: [
      { name: "Single-Origin Pour-Over", desc: "Hand-poured to order — ask for today's origin", price: "$5.50" },
      { name: "Chemex Drip", desc: "Bold, clean, served in a 16oz carafe", price: "$5.00" },
      { name: "Cold Brew", desc: "18-hour steeped, smooth & bold", price: "$4.75" },
      { name: "Nitro Cold Brew", desc: "Cold brew on-tap with nitrogen crema", price: "$5.50" },
      { name: "AeroPress", desc: "Bright, clean cup with low acidity", price: "$5.00" },
    ],
  },
  {
    category: "Tea & Other",
    items: [
      { name: "Hot Tea", desc: "Selection of loose-leaf teas", price: "$3.25" },
      { name: "Chai Latte", desc: "House-made chai with steamed milk", price: "$5.00" },
      { name: "Matcha Latte", desc: "Ceremonial-grade matcha, oat milk option", price: "$5.50" },
      { name: "Hot Chocolate", desc: "Rich Valrhona chocolate & steamed milk", price: "$4.50" },
    ],
  },
  {
    category: "Bakery",
    items: [
      { name: "Butter Croissant", desc: "Flaky, golden, baked fresh daily", price: "$3.50" },
      { name: "Almond Croissant", desc: "Twice-baked with almond frangipane", price: "$4.25" },
      { name: "Morning Muffin", desc: "Blueberry, bran, or banana choc chip", price: "$3.00" },
      { name: "Sourdough Toast", desc: "Toasted with butter or jam", price: "$3.50" },
      { name: "Banana Bread", desc: "Moist, warmly spiced slice", price: "$3.75" },
      { name: "Cookie", desc: "Double chocolate chip or oat raisin", price: "$2.50" },
    ],
  },
];

export default function Menu() {
  return (
    <div className="min-h-screen bg-amber-50">
      {/* Nav */}
      <nav className="bg-stone-900 text-amber-50 px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold tracking-wide">☕ The Daily Grind</div>
        <ul className="flex gap-6 text-sm font-medium">
          <li><Link to="/" className="hover:text-amber-400 transition">Home</Link></li>
          <li><Link to="/menu" className="text-amber-400">Menu</Link></li>
          <li><Link to="/contact" className="hover:text-amber-400 transition">Contact</Link></li>
        </ul>
      </nav>

      {/* Page Header */}
      <div className="bg-stone-800 text-amber-50 py-16 px-8 text-center">
        <p className="text-amber-400 uppercase tracking-widest text-sm mb-3">Our Offerings</p>
        <h1 className="text-4xl md:text-5xl font-bold">Menu</h1>
      </div>

      {/* Menu Grid */}
      <main className="max-w-5xl mx-auto px-6 py-16 space-y-16">
        {menuItems.map(({ category, items }) => (
          <section key={category}>
            <h2 className="text-2xl font-bold text-stone-800 border-b-2 border-amber-400 pb-3 mb-8 inline-block">
              {category}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {items.map(({ name, desc, price }) => (
                <div
                  key={name}
                  className="bg-white rounded-xl p-6 flex justify-between items-start gap-4 shadow-sm hover:shadow-md transition"
                >
                  <div>
                    <h3 className="font-semibold text-stone-800 text-lg">{name}</h3>
                    <p className="text-stone-500 text-sm mt-1 leading-relaxed">{desc}</p>
                  </div>
                  <span className="text-amber-600 font-bold text-lg whitespace-nowrap mt-0.5">
                    {price}
                  </span>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Seasonal Note */}
        <div className="bg-amber-100 border border-amber-300 rounded-2xl p-8 text-center">
          <p className="text-amber-800 font-medium">
            🌿 Seasonal specials rotate weekly — ask your barista what's new today.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-500 py-8 px-8 text-center text-sm">
        <p>© 2025 The Daily Grind. Roasted with love in Portland.</p>
      </footer>
    </div>
  );
}
