import type { Route } from "./+types/classes";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Classes — IronJaw Boxing" },
    { name: "description", content: "Boxing classes at IronJaw: Iron Fists, Sweet Science, and Knockout Circuit." },
  ];
}

const CLASSES = [
  {
    id: "iron-fists",
    name: "Iron Fists",
    tagline: "Strength & Conditioning",
    description:
      "A brutal, equipment-forward session built to forge hands of steel. Heavy bags, double-end bags, and body shields — all designed to develop knockout power you can feel for yourself.",
    schedule: "Mon / Wed / Fri — 6:00 AM & 5:30 PM",
    level: "All Levels",
    duration: "60 min",
    color: "from-red-700 to-red-900",
    borderColor: "border-red-900",
    accent: "text-red-400",
    badge: "bg-red-900 text-red-400",
  },
  {
    id: "sweet-science",
    name: "Sweet Science",
    tagline: "Technical Boxing",
    description:
      "The art of outthinking your opponent. Coaches break down stance, guard, footwork, and combination patterns with the precision that separates boxers from brawlers.",
    schedule: "Tue / Thu / Sat — 7:00 AM & 6:00 PM",
    level: "Beginner – Advanced",
    duration: "75 min",
    color: "from-blue-700 to-blue-900",
    borderColor: "border-blue-900",
    accent: "text-blue-400",
    badge: "bg-blue-900 text-blue-400",
  },
  {
    id: "knockout-circuit",
    name: "Knockout Circuit",
    tagline: "High-Intensity Interval Training",
    description:
      "Rounds on the heavy bag, sled pushes, rope climbs, and more — structured like a boxing round system so your cardio never plateaus. This is where endurance is forged.",
    schedule: "Mon – Sat — 12:00 PM & 7:00 PM",
    level: "Intermediate – Advanced",
    duration: "45 min",
    color: "from-yellow-600 to-amber-800",
    borderColor: "border-amber-700",
    accent: "text-yellow-400",
    badge: "bg-amber-800 text-yellow-400",
  },
];

export default function Classes() {
  return (
    <div className="min-h-screen bg-stone-950 text-white">
      {/* NAV */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-stone-800">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tighter text-yellow-400 leading-none">IRONJAW</span>
          <span className="text-sm font-medium text-stone-400 tracking-widest uppercase">BOXING</span>
        </div>
        <div className="flex gap-8 text-sm font-semibold tracking-wide uppercase">
          <Link to="/" className="text-stone-400 hover:text-white transition-colors">Home</Link>
          <Link to="/classes" className="text-yellow-400 hover:text-yellow-300 transition-colors">Classes</Link>
        </div>
      </nav>

      {/* HEADER */}
      <section className="relative px-8 py-28 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(234,179,8,0.1)_0%,transparent_70%)]" />
        <p className="text-yellow-400 text-xs font-black tracking-widest uppercase mb-5">Nashville's Home of Boxing</p>
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-6">
          OUR<br /><span className="text-yellow-400">CLASSES</span>
        </h1>
        <p className="text-stone-400 text-lg max-w-2xl mx-auto leading-relaxed">
          Three disciplines. One mission. Walk in as a beginner, walk out as a fighter.
        </p>
      </section>

      {/* CLASS CARDS */}
      <section className="px-8 pb-24">
        <div className="max-w-5xl mx-auto space-y-8">
          {CLASSES.map((cls) => (
            <div
              key={cls.id}
              className={`relative overflow-hidden bg-gradient-to-br ${cls.color} border ${cls.borderColor} p-0`}
            >
              <div className="bg-stone-900 p-8 md:p-12">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                  {/* Left: content */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className={`${cls.badge} text-xs font-black tracking-widest uppercase px-3 py-1`}>
                        {cls.tagline}
                      </span>
                      <span className="text-xs text-stone-400 tracking-wide border border-stone-700 px-3 py-1">
                        {cls.level}
                      </span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-none mb-4">
                      {cls.name}
                    </h2>
                    <p className="text-stone-300 text-base leading-relaxed max-w-2xl">
                      {cls.description}
                    </p>
                  </div>
                  {/* Right: schedule info */}
                  <div className="md:w-64 flex-shrink-0 bg-stone-800 border border-stone-700 p-6">
                    <p className="text-yellow-400 text-xs font-black tracking-widest uppercase mb-3">Schedule</p>
                    <p className="text-white font-semibold text-sm leading-snug mb-4">{cls.schedule}</p>
                    <div className="border-t border-stone-700 pt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-stone-400 text-xs tracking-wide">Duration</span>
                        <span className="text-white text-sm font-semibold">{cls.duration}</span>
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-stone-400 text-xs tracking-wide">Level</span>
                        <span className={`${cls.accent} text-sm font-semibold`}>{cls.level.split("–")[0].trim()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT TO BRING */}
      <section className="bg-stone-900 border-t border-stone-800 py-20 px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-black tracking-tight text-center mb-12">What to Bring</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { item: "Hand Wraps", note: "Own a pair — we'll teach you to wrap" },
              { item: "Boxing Gloves", note: "12 oz or 14 oz for training" },
              { item: "Athletic Shorts", note: "Compression or fight shorts" },
              { item: "Athletic Shoes", note: "Flat-soled — no running shoes" },
              { item: "Water Bottle", note: "Hydration is non-negotiable" },
              { item: "Towel", note: "You'll need it — trust us" },
            ].map(({ item, note }) => (
              <div key={item} className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-sm">{item}</div>
                  <div className="text-stone-500 text-xs mt-0.5">{note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-yellow-400 py-20 px-8 text-center">
        <h2 className="text-stone-950 text-4xl font-black tracking-tight mb-4">First Session Free.</h2>
        <p className="text-stone-700 text-lg mb-10">Show up once. Feel the difference. Come back because you have to.</p>
        <Link
          to="/"
          className="inline-block bg-stone-950 text-yellow-400 font-black text-sm tracking-widest uppercase px-12 py-5 hover:bg-stone-800 transition-colors"
        >
          Back to Home
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="bg-stone-950 border-t border-stone-800 py-8 px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xl font-black tracking-tighter text-yellow-400">IRONJAW</span>
          <span className="text-xs text-stone-500 tracking-widest uppercase">BOXING</span>
        </div>
        <p className="text-stone-600 text-xs tracking-wide">© 2025 IronJaw Boxing. Nashville, TN. All rights reserved.</p>
        <div className="flex gap-6 text-xs text-stone-500 tracking-wide">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <Link to="/classes" className="hover:text-white transition-colors">Classes</Link>
        </div>
      </footer>
    </div>
  );
}
