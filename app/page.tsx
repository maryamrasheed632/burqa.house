"use client";

import React, { useState } from "react";

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur z-40 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">BH</div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-semibold">Burqa House</h1>
              <p className="text-xs text-gray-500">Traditional · Modern · Handcrafted</p>
            </div>
          </a>

          <nav className="hidden md:flex gap-6 items-center">
            <a href="#home" className="hover:text-indigo-600">Home</a>
            <a href="#about" className="hover:text-indigo-600">About</a>
            <a href="#shop" className="hover:text-indigo-600">Shop</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
            <a href="#" className="ml-2 inline-block px-4 py-2 rounded-md bg-indigo-600 text-white text-sm">Shop Now</a>
          </nav>

          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen((s) => !s)}
              aria-label="Toggle menu"
              className="p-2 rounded-md border"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white/95 border-t">
            <div className="flex flex-col gap-1 px-4 py-4">
              <a href="#home" onClick={() => setMenuOpen(false)} className="py-2">Home</a>
              <a href="#about" onClick={() => setMenuOpen(false)} className="py-2">About</a>
              <a href="#shop" onClick={() => setMenuOpen(false)} className="py-2">Shop</a>
              <a href="#contact" onClick={() => setMenuOpen(false)} className="py-2">Contact</a>
            </div>
          </div>
        )}
      </header>

      <main className="pt-24">
        {/* HERO / HOME */}
        <section id="home" className="relative py-20">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Burqa House — Handcrafted Modestwear</h2>
              <p className="mt-4 text-gray-600 max-w-xl">Elegant, comfortable and modest burqas and abayas made with premium fabrics. Traditional craftsmanship with modern silhouettes — for everyday life or special occasions.</p>

              <div className="mt-6 flex gap-3">
                <a href="#shop" className="px-5 py-3 rounded-md bg-indigo-600 text-white shadow">Shop Collection</a>
                <a href="#about" className="px-5 py-3 rounded-md border">Learn More</a>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3 max-w-sm">
                <img src="/dtl.jpeg" alt="burqa detail" className="w-full h-28 object-cover rounded" />
                <img src="/fabric.jpeg" alt="fabric" className="w-full h-24 object-cover rounded" />
                <img src="/stu.jpeg" alt="studio" className="w-full h-24 object-cover rounded" />
              </div>
            </div>

            <div className="order-first md:order-last flex justify-center">
              <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-2xl">
                <img src="/brqa.jpeg" alt="burqa main" className="w-full h-96 object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-3xl font-bold">About Burqa House</h3>
              <p className="mt-4 text-gray-600">Burqa House began as a small family workshop where seamstresses hand-stitched modestwear with attention to detail and comfort. Now we blend traditional techniques with contemporary design to offer garments that respect cultural values while being fashionable and wearable.</p>

              <ul className="mt-4 space-y-2 text-gray-700">
                <li>• Locally sourced premium fabrics</li>
                <li>• Ethical, small-batch production</li>
                <li>• Custom tailoring & alterations</li>
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img src="/ate.jpeg" alt="atelier" className="w-full h-48 object-cover rounded-lg shadow" />
              <img src="/fab.jpeg" alt="fabric rolls" className="w-full h-48 object-cover rounded-lg shadow" />
              <img src="/tailr.jpeg" alt="tailor" className="w-full h-48 object-cover rounded-lg shadow col-span-2" />
            </div>
          </div>
        </section>

        {/* SHOP (simple product grid that behaves like a single-page 'page') */}
        <section id="shop" className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <h3 className="text-3xl font-bold">Shop Collection</h3>
            <p className="mt-2 text-gray-600">Selected pieces — click a product to open quick view.</p>

            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {sampleProducts.map((p) => (
                <article key={p.id} className="bg-white rounded-lg shadow p-4 flex flex-col">
                  <img src={p.image} alt={p.title} className="w-full h-48 object-cover rounded-md" />
                  <h4 className="mt-3 font-semibold">{p.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{p.desc}</p>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="font-medium">{p.price}</span>
                    <button className="px-3 py-1 rounded bg-indigo-600 text-white text-sm">Add to cart</button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-20 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h3 className="text-2xl font-bold">Get in touch</h3>
            <p className="mt-2 text-gray-600">Questions, custom orders or wholesale? Send us a message.</p>

            <form className="mt-6 grid grid-cols-1 gap-3 text-left">
              <label className="text-sm font-medium">Name</label>
              <input placeholder="Your name" className="w-full rounded border px-3 py-2" />

              <label className="text-sm font-medium">Email</label>
              <input placeholder="you@example.com" className="w-full rounded border px-3 py-2" />

              <label className="text-sm font-medium">Message</label>
              <textarea placeholder="Tell us what you need" className="w-full rounded border px-3 py-2 h-28" />

              <div className="text-center">
                <button className="mt-2 px-6 py-3 rounded bg-indigo-600 text-white">Send Message</button>
              </div>
            </form>

            <p className="mt-6 text-sm text-gray-500">Or email: hello@burqahouse.example</p>
          </div>
        </section>

        <footer className="py-8">
          <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-500">© {new Date().getFullYear()} Burqa House — All rights reserved</div>
        </footer>
      </main>
    </div>
  );
}


const sampleProducts = [
  { id: 1, title: "Classic Black Burqa", desc: "Lightweight cotton. Full coverage.", price: "PKR 3,500", image: "/claass.jpeg" },
  { id: 2, title: "Embroidered Abaya", desc: "Subtle embroidery on sleeves.", price: "PKR 4,200", image: "/em.jpeg" },
  { id: 3, title: "Two-tone Niqab", desc: "Layered comfortable design.", price: "PKR 2,800", image: "/two.jpeg" },
  { id: 4, title: "Summer Cotton Burqa", desc: "Breathable, soft fabric.", price: "PKR 2,150", image: "/ctn.jpeg" },
];
