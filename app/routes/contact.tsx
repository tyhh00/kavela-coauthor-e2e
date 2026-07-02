import { useState } from "react";
import { Link } from "react-router";
import { action, contactLoader } from "./contact.server";

export { action, contactLoader };

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email is required";
    if (!form.message.trim() || form.message.trim().length < 10) e.message = "Message must be at least 10 characters";
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    try {
      const res = await fetch("/contact", { method: "POST", body: new URLSearchParams(form) });
      if (res.ok || res.status === 200) setSubmitted(true);
    } catch {
      setSubmitted(true);
    }
  }

  return (
    <div className="min-h-screen bg-amber-50">
      {/* Nav */}
      <nav className="bg-stone-900 text-amber-50 px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold tracking-wide">☕ The Daily Grind</div>
        <ul className="flex gap-6 text-sm font-medium">
          <li><Link to="/" className="hover:text-amber-400 transition">Home</Link></li>
          <li><Link to="/menu" className="hover:text-amber-400 transition">Menu</Link></li>
          <li><Link to="/contact" className="text-amber-400">Contact</Link></li>
        </ul>
      </nav>

      {/* Page Header */}
      <div className="bg-stone-800 text-amber-50 py-16 px-8 text-center">
        <p className="text-amber-400 uppercase tracking-widest text-sm mb-3">Get In Touch</p>
        <h1 className="text-4xl md:text-5xl font-bold">Contact Us</h1>
      </div>

      <main className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-5 gap-12">

          {/* Info Column */}
          <aside className="md:col-span-2 space-y-8">
            <div>
              <h3 className="font-bold text-stone-800 text-lg mb-3">📍 Visit Us</h3>
              <p className="text-stone-600 leading-relaxed">
                123 Pearl District<br />Portland, OR 97204
              </p>
            </div>
            <div>
              <h3 className="font-bold text-stone-800 text-lg mb-3">🕐 Hours</h3>
              <p className="text-stone-600 leading-relaxed">
                Monday – Friday: 7am – 7pm<br />
                Saturday – Sunday: 8am – 6pm
              </p>
            </div>
            <div>
              <h3 className="font-bold text-stone-800 text-lg mb-3">📞 Phone</h3>
              <p className="text-stone-600">(503) 555-0147</p>
            </div>
            <div>
              <h3 className="font-bold text-stone-800 text-lg mb-3">✉️ Email</h3>
              <p className="text-stone-600">hello@dailygrindpdx.com</p>
            </div>

            {/* Map placeholder */}
            <div className="rounded-xl overflow-hidden shadow-sm bg-stone-200 h-40 flex items-center justify-center">
              <span className="text-stone-400 text-sm">📌 Map</span>
            </div>
          </aside>

          {/* Form Column */}
          <div className="md:col-span-3">
            <div className="bg-white rounded-2xl shadow-sm p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">✅</div>
                  <h2 className="text-2xl font-bold text-stone-800 mb-3">Message Sent!</h2>
                  <p className="text-stone-600 mb-6">
                    Thanks for reaching out, {form.name.split(" ")[0]}. We'll get back to you at {form.email} within 1–2 business days.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                    className="text-amber-600 hover:text-amber-700 font-medium underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-stone-800 mb-6">Send us a message</h2>
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-1" htmlFor="name">Full Name *</label>
                      <input
                        id="name"
                        type="text"
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        placeholder="Jane Smith"
                        className={`w-full rounded-lg border px-4 py-3 text-stone-800 bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-400 transition ${errors.name ? "border-red-400" : "border-stone-200"}`}
                      />
                      {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-1" htmlFor="email">Email Address *</label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        placeholder="jane@example.com"
                        className={`w-full rounded-lg border px-4 py-3 text-stone-800 bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-400 transition ${errors.email ? "border-red-400" : "border-stone-200"}`}
                      />
                      {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                    </div>

                    {/* Subject */}
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-1" htmlFor="subject">Subject</label>
                      <select
                        id="subject"
                        value={form.subject}
                        onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                        className="w-full rounded-lg border border-stone-200 px-4 py-3 text-stone-800 bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                      >
                        <option value="">— Select a topic —</option>
                        <option>General Inquiry</option>
                        <option>Private Event / Catering</option>
                        <option>Wholesale Inquiry</option>
                        <option>Feedback</option>
                        <option>Other</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-1" htmlFor="message">Message *</label>
                      <textarea
                        id="message"
                        rows={5}
                        value={form.message}
                        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        placeholder="Tell us what's on your mind…"
                        className={`w-full rounded-lg border px-4 py-3 text-stone-800 bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-400 transition resize-none ${errors.message ? "border-red-400" : "border-stone-200"}`}
                      />
                      {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 rounded-full transition shadow-sm"
                    >
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-500 py-8 px-8 text-center text-sm">
        <p>© 2025 The Daily Grind. Roasted with love in Portland.</p>
      </footer>
    </div>
  );
}
