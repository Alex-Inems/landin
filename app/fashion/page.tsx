"use client";

import React, { useState, useEffect } from "react";
import { ShoppingBag, Menu, X, Search, Heart, User, ChevronRight, Star, Sparkles } from "lucide-react";

// ---------- Navigation ----------
const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${scrolled ? "bg-white/95 backdrop-blur-xl border-b border-gold/20 shadow-sm" : "bg-transparent"}`}>
      <div className="max-w-350 mx-auto px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-12">
            <button onClick={() => setMobileMenu(!mobileMenu)} className="lg:hidden" aria-label="Toggle menu">
              {mobileMenu ? <X className={`w-6 h-6 ${scrolled ? "text-gray-900" : "text-white"}`} /> : <Menu className={`w-6 h-6 ${scrolled ? "text-gray-900" : "text-white"}`} />}
            </button>

            <div className="hidden lg:flex items-center gap-10 text-sm tracking-widest">
              <a href="#collections" className={`${scrolled ? "text-gray-900" : "text-white"} hover:text-crimson transition-colors duration-300 uppercase`}>Collections</a>
              <a href="#new" className={`${scrolled ? "text-gray-900" : "text-white"} hover:text-crimson transition-colors duration-300 uppercase`}>New Season</a>
              <a href="#editorial" className={`${scrolled ? "text-gray-900" : "text-white"} hover:text-crimson transition-colors duration-300 uppercase`}>Editorial</a>
            </div>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2">
            <div className="text-2xl font-light tracking-[0.3em] text-crimson">
              MAISON ROUGE
            </div>
          </div>

          <div className="flex items-center gap-8">
            <button aria-label="Search" className={`${scrolled ? "text-gray-900" : "text-white"} hover:text-crimson transition-colors duration-300`}>
              <Search className="w-5 h-5" />
            </button>
            <button aria-label="Wishlist" className={`${scrolled ? "text-gray-900" : "text-white"} hover:text-crimson transition-colors duration-300`}>
              <Heart className="w-5 h-5" />
            </button>
            <button aria-label="Account" className={`${scrolled ? "text-gray-900" : "text-white"} hover:text-crimson transition-colors duration-300`}>
              <User className="w-5 h-5" />
            </button>
            <button aria-label="Shopping Bag" className={`${scrolled ? "text-gray-900" : "text-white"} hover:text-crimson transition-colors duration-300`}>
              <ShoppingBag className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {mobileMenu && (
        <div className="lg:hidden bg-white border-t border-gold/20">
          <div className="px-8 py-8 space-y-6">
            {["Collections", "New Season", "Editorial", "About", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="block text-gray-900 hover:text-crimson transition-colors text-sm tracking-widest uppercase">
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

// ---------- Hero Section ----------
const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      bg: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=80",
      title: "SPRING 2025",
      subtitle: "The Art of Elegance"
    },
    {
      bg: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=1600&q=80",
      title: "HAUTE COUTURE",
      subtitle: "Timeless Sophistication"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-white">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-2000 ${index === currentSlide ? "opacity-100" : "opacity-0"}`}
        >
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${slide.bg})` }}></div>
          <div className="absolute inset-0 bg-linear-to-t from-crimson/80 via-crimson/50 to-transparent"></div>

          <div className="relative h-full flex items-end pb-32">
            <div className="max-w-350 mx-auto px-8 w-full">
              <div className="max-w-3xl">
                <div className="overflow-hidden mb-6">
                  <div className={`transition-transform duration-1000 ${index === currentSlide ? "translate-y-0" : "translate-y-full"}`}>
                    <div className="inline-block border border-gold/50 px-6 py-2 backdrop-blur-sm">
                      <span className="text-gold text-xs tracking-[0.3em] uppercase">New Collection</span>
                    </div>
                  </div>
                </div>

                <div className="overflow-hidden mb-4">
                  <h1 className={`text-7xl md:text-8xl font-light text-white tracking-tight transition-transform duration-1000 delay-300 ${index === currentSlide ? "translate-y-0" : "translate-y-full"}`}>
                    {slide.title}
                  </h1>
                </div>

                <div className="overflow-hidden mb-12">
                  <p className={`text-2xl text-white/80 font-light tracking-widest transition-transform duration-1000 delay-500 ${index === currentSlide ? "translate-y-0" : "translate-y-full"}`}>
                    {slide.subtitle}
                  </p>
                </div>

                <div className="overflow-hidden">
                  <button className={`group border border-gold text-gold px-12 py-4 hover:bg-gold hover:text-black duration-500 transition-transform delay-700 ${index === currentSlide ? "translate-y-0" : "translate-y-full"}`}>
                    <span className="text-sm tracking-[0.2em] uppercase">Explore Collection</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`transition-all duration-500 ${index === currentSlide ? "w-12 h-0.5 bg-gold" : "w-12 h-0.5 bg-white/30"}`}
          />
        ))}
      </div>
    </section>
  );
};

// ---------- Philosophy Section ----------
const Philosophy = () => (
  <section className="py-40 bg-white">
    <div className="max-w-350 mx-auto px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12">
          <Sparkles className="w-8 h-8 mx-auto text-crimson mb-8" />
          <h2 className="text-5xl md:text-6xl font-light text-black tracking-tight mb-8">
            Crafted Excellence
          </h2>
          <div className="w-24 h-px bg-gold mx-auto"></div>
        </div>

        <p className="text-xl text-gray-600 leading-relaxed font-light mb-8">
          Every piece tells a story of meticulous craftsmanship, where tradition meets contemporary vision. Our atelier creates timeless designs that transcend seasons.
        </p>

        <p className="text-lg text-gray-500 leading-relaxed font-light">
          From the finest fabrics to the smallest detail, we pursue perfection in every stitch.
        </p>
      </div>
    </div>
  </section>
);

// ---------- Featured Collection ----------
const FeaturedCollection = () => {
  const items = [
    { image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80", title: "Crimson Elegance", category: "Evening Wear", price: "2,890" },
    { image: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?auto=format&fit=crop&w=800&q=80", title: "Noir Classique", category: "Tailoring", price: "3,450" },
    { image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80", title: "Golden Hour", category: "Accessories", price: "890" }
  ];

  return (
    <section id="collections" className="py-32 bg-linear-to-br from-red-50 via-white to-amber-50">
      <div className="max-w-350 mx-auto px-8">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl font-light text-gray-900 tracking-tight mb-6">
            Signature Collection
          </h2>
          <div className="w-24 h-px bg-crimson mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {items.map((item, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative aspect-3/4 overflow-hidden mb-8 bg-white">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-1200 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-crimson/0 group-hover:bg-crimson/10 transition-all duration-700"></div>

                <button className="absolute bottom-8 left-8 right-8 border-2 border-white text-white py-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 backdrop-blur-sm hover:bg-white hover:text-crimson">
                  <span className="text-sm tracking-[0.2em] uppercase">View Details</span>
                </button>
              </div>

              <div className="text-center">
                <p className="text-xs text-crimson tracking-[0.3em] uppercase mb-3">{item.category}</p>
                <h3 className="text-xl text-gray-900 font-light tracking-wide mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm tracking-wider">${item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- Campaign Section ----------
const Campaign = () => (
  <section className="relative h-screen bg-white overflow-hidden">
    <div className="absolute inset-0 grid md:grid-cols-2">
      <div className="relative">
        <img
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=80"
          alt="Campaign"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="bg-crimson flex items-center justify-center p-16">
        <div className="max-w-xl">
          <div className="border border-gold/30 px-6 py-2 inline-block mb-8">
            <span className="text-gold text-xs tracking-[0.3em] uppercase">Limited Edition</span>
          </div>

          <h2 className="text-6xl font-light text-white mb-8 tracking-tight">
            Rouge<br />Collection
          </h2>

          <p className="text-xl text-white/80 leading-relaxed font-light mb-12">
            An exclusive capsule of 50 pieces, celebrating the passion and artistry of couture craftsmanship.
          </p>

          <button className="border border-gold text-gold px-12 py-4 hover:bg-gold hover:text-crimson transition-all duration-500">
            <span className="text-sm tracking-[0.2em] uppercase">Discover More</span>
          </button>
        </div>
      </div>
    </div>
  </section>
);

// ---------- Editorial Grid ----------
const Editorial = () => {
  const images = [
    { src: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80", span: "row-span-2" },
    { src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80", span: "" },
    { src: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80", span: "" },
    { src: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=80", span: "col-span-2" },
  ];

  return (
    <section id="editorial" className="py-32 bg-white">
      <div className="max-w-350 mx-auto px-8">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl font-light text-black tracking-tight mb-6">
            Editorial
          </h2>
          <div className="w-24 h-px bg-gold mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 font-light tracking-wide">SPRING/SUMMER 2025</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <div key={i} className={`${img.span} group cursor-pointer overflow-hidden`}>
              <div className="relative aspect-3/4 overflow-hidden">
                <img
                  src={img.src}
                  alt={`Editorial ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-1200 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-700"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- Testimonial ----------
const Testimonial = () => (
  <section className="py-32 bg-linear-to-br from-amber-50 via-red-50 to-white">
    <div className="max-w-3xl mx-auto px-8 text-center">
      <div className="mb-12">
        <div className="flex justify-center gap-1 mb-8">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-gold text-gold" />
          ))}
        </div>
      </div>

      <p className="text-2xl md:text-3xl text-gray-900 font-light leading-relaxed mb-12 italic">
      &quot;Maison Rouge represents the pinnacle of modern luxury. Each piece is a masterwork that transcends fashion to become art.&quot;
      </p>

      <div>
        <p className="text-crimson text-sm tracking-[0.3em] uppercase mb-2">Isabella Laurent</p>
        <p className="text-gray-600 text-sm tracking-wider">Vogue Paris, Editor-in-Chief</p>
      </div>
    </div>
  </section>
);

// ---------- Values ----------
const Values = () => {
  const values = [
    { title: "Craftsmanship", desc: "Every garment is meticulously crafted by master artisans in our atelier." },
    { title: "Sustainability", desc: "We source only the finest ethical materials, ensuring beauty with responsibility." },
    { title: "Exclusivity", desc: "Limited productions ensure each piece remains unique and coveted." }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-350 mx-auto px-8">
        <div className="grid md:grid-cols-3 gap-20">
          {values.map((value, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-px bg-gold mx-auto mb-8"></div>
              <h3 className="text-2xl font-light text-black tracking-wide mb-6">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed font-light">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- Newsletter ----------
const Newsletter = () => {
  const [email, setEmail] = useState("");

  return (
    <section className="py-32 bg-crimson">
      <div className="max-w-2xl mx-auto px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight mb-6">
          Join Our Circle
        </h2>
        <p className="text-xl text-white/80 font-light mb-12 tracking-wide">
          Receive exclusive previews and invitations to private events
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="flex-1 bg-transparent border border-white/30 px-8 py-5 text-white placeholder-white/50 focus:outline-none focus:border-gold transition-colors"
          />
          <button className="bg-gold text-black px-12 py-5 hover:bg-white transition-colors duration-300">
            <span className="text-sm tracking-[0.2em] uppercase font-medium">Subscribe</span>
          </button>
        </div>
      </div>
    </section>
  );
};

// ---------- Footer ----------
const Footer = () => (
  <footer className="bg-gray-900 text-white py-20">
    <div className="max-w-350 mx-auto px-8">
      <div className="grid md:grid-cols-4 gap-16 mb-20">
        <div>
          <div className="text-xl font-light tracking-[0.3em] text-crimson mb-8">
            MAISON ROUGE
          </div>
          <p className="text-white/60 text-sm leading-relaxed font-light">
            Where timeless elegance meets contemporary vision
          </p>
        </div>

        <div>
          <h3 className="text-xs tracking-[0.3em] uppercase mb-6 text-gold">Collections</h3>
          <ul className="space-y-4 text-sm">
            {["Ready-to-Wear", "Haute Couture", "Accessories", "Archive"].map((item) => (
              <li key={item}>
                <a href="#" className="text-white/60 hover:text-crimson transition-colors font-light">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs tracking-[0.3em] uppercase mb-6 text-gold">Service</h3>
          <ul className="space-y-4 text-sm">
            {["Contact", "Boutique Locator", "Private Appointments", "Care Guide"].map((item) => (
              <li key={item}>
                <a href="#" className="text-white/60 hover:text-crimson transition-colors font-light">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs tracking-[0.3em] uppercase mb-6 text-gold">Maison</h3>
          <ul className="space-y-4 text-sm">
            {["Our Story", "Craftsmanship", "Sustainability", "Careers"].map((item) => (
              <li key={item}>
                <a href="#" className="text-white/60 hover:text-crimson transition-colors font-light">{item}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-white/40 text-sm font-light">© 2025 Maison Rouge. All rights reserved.</p>
        <div className="flex gap-8 text-sm">
          <a href="#" className="text-white/40 hover:text-crimson transition-colors font-light">Privacy</a>
          <a href="#" className="text-white/40 hover:text-crimson transition-colors font-light">Terms</a>
          <a href="#" className="text-white/40 hover:text-crimson transition-colors font-light">Legal</a>
        </div>
      </div>
    </div>
  </footer>
);

// ---------- Main App ----------
export default function LuxuryFashionTemplate() {
  return (
    <div className="font-serif">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&display=swap');
        
        body {
          font-family: 'Cormorant Garamond', serif;
        }
        
        .font-sans {
          font-family: 'Inter', sans-serif;
        }
      `}</style>

      <Navigation />
      <Hero />
      <Philosophy />
      <FeaturedCollection />
      <Campaign />
      <Editorial />
      <Testimonial />
      <Values />
      <Newsletter />
      <Footer />
    </div>
  );
}