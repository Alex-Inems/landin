"use client"

import React, { useState, useEffect } from "react"
import {
  Menu,
  X,
  Car,
  Gauge,
  ShieldCheck,
  Star,
  ArrowRight,
  Fuel,
  Settings,
  Users,
} from "lucide-react"

/* ---------------- NAV ---------------- */
const Navigation = () => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav className={`fixed w-full z-50 transition-all ${scrolled ? "bg-black/90 backdrop-blur border-b border-white/10" : "bg-transparent"}`}>
      <div className="max-w-350 mx-auto px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3 text-white tracking-[0.3em] text-lg">
          <Car className="w-6 h-6 text-red-600" />
          VELOCITY
        </div>

        <div className="hidden md:flex gap-10 text-sm tracking-widest uppercase">
          {["Inventory", "Performance", "Financing", "Reviews"].map(item => (
            <a key={item} href="#" className="text-gray-400 hover:text-red-500 transition">
              {item}
            </a>
          ))}
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-white">
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </nav>
  )
}

/* ---------------- HERO ---------------- */
const Hero = () => (
  <section
    className="h-screen relative flex items-end"
    style={{
      backgroundImage:
        "url(https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=80)",
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >
    <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-transparent" />

    <div className="relative max-w-350 mx-auto px-8 pb-32 text-white">
      <span className="border border-red-600 px-6 py-2 text-xs tracking-[0.3em] uppercase">
        Luxury Performance
      </span>

      <h1 className="text-7xl md:text-8xl font-light mt-6 mb-6">
        Drive the <span className="text-red-600">Extraordinary</span>
      </h1>

      <p className="text-xl text-white/80 max-w-2xl mb-12">
        Curated high performance vehicles with uncompromising quality and service.
      </p>

      <button className="border-2 border-red-600 px-12 py-4 hover:bg-red-600 transition text-sm tracking-[0.2em] uppercase">
        View Inventory
      </button>
    </div>
  </section>
)

/* ---------------- STATS ---------------- */
const Stats = () => {
  const stats = [
    { icon: <Gauge />, value: "0–100", label: "Under 3.5s" },
    { icon: <Car />, value: "120+", label: "Luxury Models" },
    { icon: <ShieldCheck />, value: "100%", label: "Verified History" },
    { icon: <Users />, value: "5,000+", label: "Happy Owners" },
  ]

  return (
    <section className="py-32 bg-black text-white">
      <div className="max-w-350 mx-auto px-8 grid md:grid-cols-4 gap-16 text-center">
        {stats.map((s, i) => (
          <div key={i}>
            <div className="text-red-600 flex justify-center mb-6">{s.icon}</div>
            <div className="text-4xl font-light mb-2">{s.value}</div>
            <div className="text-sm tracking-widest uppercase text-white/60">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------------- INVENTORY ---------------- */
const Inventory = () => {
  const cars = [
    {
      name: "Porsche 911 Turbo S",
      image:
        "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80",
      specs: "640 HP · AWD · Automatic",
    },
    {
      name: "Lamborghini Huracán EVO",
      image:
        "https://images.unsplash.com/photo-1602872029708-84f9c4f63c56?auto=format&fit=crop&w=1200&q=80",
      specs: "630 HP · RWD · V10",
    },
    {
      name: "Mercedes AMG GT",
      image:
        "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1200&q=80",
      specs: "577 HP · AWD · Twin Turbo",
    },
  ]

  return (
    <section className="py-32 bg-white">
      <div className="max-w-350 mx-auto px-8">
        <h2 className="text-5xl font-light reveal mb-20">
          Featured Inventory
        </h2>

        <div className="grid md:grid-cols-3 gap-12">
          {cars.map((car, i) => (
            <div key={i} className="group border border-gray-100 hover:shadow-2xl transition">
              <div className="aspect-4/3 overflow-hidden">
                <img
                  src={car.image}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-1200"
                />
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-light mb-3">{car.name}</h3>
                <p className="text-sm text-gray-500 mb-6">{car.specs}</p>

                <button className="text-red-600 text-sm tracking-wider uppercase flex items-center gap-2">
                  View Details <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- FINANCING ---------------- */
const Financing = () => (
  <section className="py-32 bg-neutral-900 text-white">
    <div className="max-w-4xl mx-auto px-8 text-center">
      <Settings className="w-10 h-10 text-red-600 mx-auto mb-8" />
      <h2 className="text-5xl font-light mb-6">Tailored Financing</h2>
      <p className="text-white/70 text-xl mb-12">
        Flexible payment options crafted for performance driven lifestyles.
      </p>

      <button className="border border-red-600 px-12 py-4 hover:bg-red-600 transition text-sm tracking-[0.2em] uppercase">
        Get Pre Approved
      </button>
    </div>
  </section>
)

/* ---------------- TESTIMONIAL ---------------- */
/* ---------------- TESTIMONIAL PREMIUM UPGRADE ---------------- */
const Testimonial = () => (
  <section className="relative py-32 bg-white overflow-hidden">
    {/* Slanted background accent */}
    <div className="absolute top-0 left-0 w-full h-2/3 bg-gray-50 -skew-y-3 origin-top-left" />

    <div className="relative max-w-3xl mx-auto px-8 text-center">
      {/* Stars */}
      <div className="flex justify-center mb-8">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-6 h-6 fill-yellow-500 text-yellow-500 mx-1" />
        ))}
      </div>

      {/* Testimonial Card */}
      <div className="bg-white rounded-3xl p-12 shadow-2xl border border-gray-100 relative z-10">
        <p className="text-2xl md:text-3xl font-light italic text-gray-900 mb-8 leading-relaxed">
          “Velocity delivered an experience that matched the car itself. Smooth, transparent, exceptional.”
        </p>
        <p className="text-sm tracking-widest uppercase text-gray-500">
          Daniel Roberts · GT Owner
        </p>
      </div>

      {/* Optional CTA */}
      <button className="mt-12 px-12 py-4 border-2 border-gray-900 text-gray-900 rounded-full hover:bg-gray-900 hover:text-white transition text-sm tracking-[0.2em] uppercase">
        Read More Reviews
      </button>
    </div>
  </section>
);


/* ---------------- FEATURES ---------------- */
const Features = () => {
  const features = [
    { icon: <Fuel />, title: "Fuel Efficiency", desc: "Optimized engines for maximum mileage." },
    { icon: <Gauge />, title: "High Performance", desc: "0–100 in under 3.5 seconds." },
    { icon: <ShieldCheck />, title: "Safety First", desc: "Advanced safety features for peace of mind." },
    { icon: <Settings />, title: "Customizable", desc: "Tailor your car to your exact preferences." },
  ];

  return (
    <section className="py-32 bg-white text-black">
      <div className="max-w-350 mx-auto px-8 grid md:grid-cols-4 gap-12 text-center">
        {features.map((f, i) => (
          <div key={i} className="flex flex-col items-center gap-6">
            <div className="text-red-600 text-4xl">{f.icon}</div>
            <h3 className="text-2xl font-light">{f.title}</h3>
            <p className="text-black/70 text-sm">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------------- WHY CHOOSE US ---------------- */
const WhyChooseUs = () => (
  <section className="py-32 bg-white text-black">
    <div className="max-w-5xl mx-auto px-8 text-center">
      <h2 className="text-5xl font-light mb-6">Why Choose Velocity</h2>
      <p className="text-xl text-black/70 mb-12">
        We combine performance, luxury, and trust. Every car is handpicked and verified for quality.
      </p>

      <div className="grid md:grid-cols-3 gap-12">
        {[
          "Exclusive Inventory",
          "Certified Vehicles",
          "Transparent Pricing"
        ].map((item, i) => (
          <div key={i} className="border border-black/20 p-8 rounded-lg">
            <h3 className="text-2xl font-light mb-4">{item}</h3>
            <p className="text-black/70 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, urna eu tincidunt.
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

/* ---------------- PROCESS ---------------- */
const Process = () => (
  <section className="py-32 bg-white text-black">
    <div className="max-w-5xl mx-auto px-8 text-center">
      <h2 className="text-5xl font-light mb-12">How It Works</h2>
      <div className="grid md:grid-cols-3 gap-16">
        {[
          { step: "1", title: "Browse Inventory", desc: "Explore our curated selection of luxury vehicles." },
          { step: "2", title: "Book a Test Drive", desc: "Schedule a drive at your convenience." },
          { step: "3", title: "Drive Home", desc: "Finalize financing and take your car home." },
        ].map((p, i) => (
          <div key={i} className="border border-black/20 p-8 rounded-lg">
            <div className="text-red-600 text-4xl mb-4">{p.step}</div>
            <h3 className="text-2xl font-light mb-4">{p.title}</h3>
            <p className="text-black/70 text-sm">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

/* ---------------- GALLERY ---------------- */
const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1200&q=80",

  ];

  return (
    <section className="py-32 bg-white text-black">
      <div className="max-w-350 mx-auto px-8">
        <h2 className="text-5xl font-light mb-12 text-center">Gallery</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {images.map((img, i) => (
            <div key={i} className="overflow-hidden rounded-lg">
              <img
                src={img}
                className="w-full h-full object-cover hover:scale-110 transition duration-1000"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- FAQ ---------------- */
/* ---------------- FAQ + IMAGE SLANT PREMIUM ---------------- */
const FAQ = () => {
  const faqs = [
    { q: "Do you offer financing?", a: "Yes, we provide tailored financing options for all vehicles." },
    { q: "Are all cars certified?", a: "Absolutely. Every car is fully inspected and verified." },
    { q: "Can I trade in my vehicle?", a: "Yes, trade-ins are welcome. Get an instant valuation." },
  ];

  return (
    <section className="relative bg-white py-32 overflow-hidden text-gray-400">
      <div className="max-w-350 mx-auto px-8 flex flex-col md:flex-row items-center relative">

        {/* FAQ LEFT */}
        <div className="md:w-1/2 space-y-16 relative z-20">
          <h2 className="text-5xl font-light mb-12">Frequently Asked Questions</h2>
          {faqs.map((f, i) => (
            <div
              key={i}
              className={`bg-white border border-black/10 p-8 rounded-xl shadow-2xl transform transition-all duration-500 hover:scale-105`}
              style={{
                zIndex: faqs.length - i,
                marginTop: i * -20, // staggered overlap
              }}
            >
              <h3 className="text-2xl font-semibold mb-2">{f.q}</h3>
              <p className="text-black/70 text-sm">{f.a}</p>
            </div>
          ))}
        </div>

        {/* IMAGE RIGHT */}
        <div className="md:w-1/2 mt-12 md:mt-0 relative">
          {/* Red accent slant */}
          <div className="absolute inset-0 clip-slant-right bg-red-600 z-10" style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 80%)" }} />

          <div
            className="h-full w-full rounded-tl-[80px] rounded-bl-[80px] shadow-xl relative z-20"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              minHeight: "500px",
              clipPath: "polygon(10% 0%, 100% 0%, 100% 100%, 0% 100%)",
            }}
          />
          <div className="absolute top-0 left-0 w-full h-full bg-linear-to-r from-white/80 to-transparent rounded-tl-[80px] rounded-bl-[80px]" />
        </div>
      </div>
    </section>
  );
};



/* ---------------- FOOTER ---------------- */
const Footer = () => (
  <footer className="bg-black text-white py-20">
    <div className="max-w-350 mx-auto px-8 flex flex-col md:flex-row justify-between gap-10">
      <div>
        <div className="flex items-center gap-3 tracking-[0.3em] text-lg mb-4">
          <Car className="text-red-600" />
          VELOCITY
        </div>
        <p className="text-white/50 text-sm">
          Precision performance. Curated luxury.
        </p>
      </div>

      <div className="flex gap-10 text-sm text-white/60">
        {["Inventory", "Financing", "Privacy", "Contact"].map(item => (
          <a key={item} href="#" className="hover:text-red-600 transition">
            {item}
          </a>
        ))}
      </div>
    </div>
  </footer>
)

/* ---------------- APP ---------------- */
export default function CarSalesLanding() {
  return (
    <div className="bg-black text-white">
      <Navigation />
      <Hero />
      <Stats />
      <Inventory />
      <Financing />
      <Features />
      <WhyChooseUs />
      <Process />
      <Gallery />
      <FAQ />
      <Testimonial />
      <Footer />
    </div>
  )
}
