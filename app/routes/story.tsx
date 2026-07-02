import { Link } from "react-router";

export default function Story() {
  return (
    <div className="min-h-screen bg-[#1a0e07] text-[#f5e6d3]">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-[#3d2517]">
        <div className="text-2xl font-bold tracking-widest text-[#d4956a]">EMBER ROASTS</div>
        <div className="flex gap-8 text-sm font-medium tracking-wide">
          <Link to="/" className="hover:text-[#d4956a] transition-colors">Home</Link>
          <Link to="/menu" className="hover:text-[#d4956a] transition-colors">Menu</Link>
          <Link to="/story" className="text-[#d4956a] hover:text-white transition-colors">Our Story</Link>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative py-32 px-8 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1400&q=80')] bg-cover bg-center bg-no-repeat opacity-30" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="text-[#d4956a] text-xs tracking-[0.35em] uppercase mb-4">Est. 2019 · Portland, Oregon</p>
          <h1 className="text-5xl font-black text-white leading-tight">Our Story</h1>
        </div>
      </div>

      {/* Founder Bio */}
      <div className="max-w-4xl mx-auto px-8 py-16 flex flex-col md:flex-row items-start gap-16">
        <div className="shrink-0">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80"
            alt="Nolan Carver, Founder"
            className="w-72 h-80 object-cover object-top"
          />
          <div className="mt-4 pt-4 border-t border-[#3d2517]">
            <p className="text-white font-bold text-lg">Nolan Carver</p>
            <p className="text-[#d4956a] text-xs tracking-wide uppercase mt-1">Founder & Head Roaster</p>
          </div>
        </div>
        <div>
          <p className="text-[#d4956a] text-xs tracking-[0.25em] uppercase font-bold mb-6">
            From garage to Division Street
          </p>
          <h2 className="text-3xl font-black text-white mb-6 leading-tight">
            One roaster.<br />No shortcuts.
          </h2>
          <div className="space-y-5 text-[#c4a882] leading-relaxed">
            <p>
              Nolan Carver spent seven years as a biomedical researcher before he walked away from the
              lab coat and into a coffee roastery. It wasn't a mid-life crisis — it was an obsession.
              He'd been home-brewing for years, teaching himself roast curves from blog posts and
              borrowed SCAA handouts, and he'd finally hit the wall: the only way to make the coffee
              he tasted in his head was to roast it himself.
            </p>
            <p>
              In the summer of 2019, he rented a converted garage in NE Portland, installed a
              second-hand 3kg drum roaster he'd rebuilt twice already, and started booking appointments
              with every specialty roaster in the city. He cupped obsessively. He ruined about
              forty kilos of beans. He called his mother and told her he was "exploring a business
              opportunity," which she correctly translated as "your son is roasting coffee in a garage."
            </p>
            <p>
              Six months in, a Division Street space opened up — the old Oregon Cold Press building,
              all brick and iron and history. He signed the lease before he had a business plan,
              because the building smelled exactly right. Ember Roasts opened on a Tuesday in
              February 2020, three days before everything changed. Somehow, the people still came.
            </p>
            <p>
              Today, Nolan still manages every roast profile personally, still cups every batch
              before it ships, and still can't quite believe it became a living. He drinks
              Golden Hour every morning, black, no sugar. He says the coffee tells you what it
              wants to be — you just have to listen.
            </p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-[#261408] border-t border-[#3d2517] px-8 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-[#d4956a] text-xs tracking-[0.3em] uppercase font-bold text-center mb-14">Milestones</p>
          <div className="space-y-0">
            {[
              { year: "2017", event: "First home roast in a repurposed bread oven. 200 grams at a time." },
              { year: "2018", event: "Quits the lab. Spends six months interning at Stumptown and Heart." },
              { year: "2019", event: "Garage roastery launches. Ironwood Dark and Midnight Compass are born." },
              { year: "2020", event: "Ember Roasts opens on SE Division St. Golden Hour joins the lineup." },
              { year: "2022", event: "Direct-trade relationships established with farms in Ethiopia, Guatemala, and Timor-Leste." },
              { year: "2024", event: "Weekend cupping classes begin. The Compass Flight launches." },
            ].map((item, i) => (
              <div key={i} className="flex gap-8 group">
                <div className="w-16 shrink-0 text-right">
                  <span className="text-[#d4956a] font-black text-lg">{item.year}</span>
                </div>
                <div className="relative pl-8 pb-10 border-l border-[#3d2517] last:pb-0">
                  <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-[#3d2517] group-hover:bg-[#d4956a] transition-colors" />
                  <p className="text-[#c4a882] text-sm leading-relaxed">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#3d2517] px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-[#d4956a] font-bold tracking-widest">EMBER ROASTS</div>
        <p className="text-[#6b4020] text-sm">2414 SE Division St, Portland, OR 97202 · Open daily 7am–6pm</p>
        <p className="text-[#6b4020] text-sm">&copy; 2025 Ember Roasts</p>
      </footer>
    </div>
  );
}
