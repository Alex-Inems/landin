"use client";

import React, { useState, useEffect } from "react";
import { BookOpen, Menu, X, Search, User, Play, Award, Users, TrendingUp, Clock, Star,  ArrowRight, Sparkles } from "lucide-react";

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
    <nav className={`fixed w-full z-50 transition-all duration-700 ${scrolled ? "bg-white/95 backdrop-blur-xl border-b border-burgundy/10 shadow-sm" : "bg-transparent"}`}>
      <div className="max-w-350 mx-auto px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-12">
            <button onClick={() => setMobileMenu(!mobileMenu)} className="lg:hidden" aria-label="Toggle menu">
              {mobileMenu ? <X className={`w-6 h-6 ${scrolled ? "text-gray-900" : "text-white"}`} /> : <Menu className={`w-6 h-6 ${scrolled ? "text-gray-900" : "text-white"}`} />}
            </button>

            <div className="hidden lg:flex items-center gap-10 text-sm tracking-widest">
              <a href="#courses" className={`${scrolled ? "text-gray-900" : "text-white"} hover:text-burgundy transition-colors duration-300 uppercase`}>Courses</a>
              <a href="#programs" className={`${scrolled ? "text-gray-900" : "text-white"} hover:text-burgundy transition-colors duration-300 uppercase`}>Programs</a>
              <a href="#instructors" className={`${scrolled ? "text-gray-900" : "text-white"} hover:text-burgundy transition-colors duration-300 uppercase`}>Instructors</a>
            </div>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2">
            <div className="text-2xl font-light tracking-[0.3em] text-burgundy flex items-center gap-3">
              <BookOpen className="w-6 h-6" />
              ACADÉMIE
            </div>
          </div>

          <div className="flex items-center gap-8">
            <button aria-label="Search courses" className={`${scrolled ? "text-gray-900" : "text-white"} hover:text-burgundy transition-colors duration-300`}>
              <Search className="w-5 h-5" />
            </button>
            <button aria-label="Account" className={`${scrolled ? "text-gray-900" : "text-white"} hover:text-burgundy transition-colors duration-300`}>
              <User className="w-5 h-5" />
            </button>
            <button className="hidden md:block border-2 border-burgundy text-burgundy px-6 py-2 hover:bg-burgundy hover:text-white transition-all duration-300">
              <span className="text-xs tracking-[0.2em] uppercase">Enroll Now</span>
            </button>
          </div>
        </div>
      </div>

      {mobileMenu && (
        <div className="lg:hidden bg-white border-t border-burgundy/10">
          <div className="px-8 py-8 space-y-6">
            {["Courses", "Programs", "Instructors", "About", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="block text-gray-900 hover:text-burgundy transition-colors text-sm tracking-widest uppercase">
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
      bg: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
      title: "MASTER YOUR CRAFT",
      subtitle: "Excellence Through Education"
    },
    {
      bg: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80",
      title: "ELITE LEARNING",
      subtitle: "Transform Your Future"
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
          <div className="absolute inset-0 bg-linear-to-t from-burgundy/80 via-burgundy/50 to-transparent"></div>

          <div className="relative h-full flex items-end pb-32">
            <div className="max-w-350 mx-auto px-8 w-full">
              <div className="max-w-3xl">
                <div className="overflow-hidden mb-6">
                  <div className={`transition-transform duration-1000 ${index === currentSlide ? "translate-y-0" : "translate-y-full"}`}>
                    <div className="inline-block border border-gold/70 px-6 py-2 backdrop-blur-sm">
                      <span className="text-gold text-xs tracking-[0.3em] uppercase">Premium Education</span>
                    </div>
                  </div>
                </div>

                <div className="overflow-hidden mb-4">
                  <h1 className={`text-7xl md:text-8xl font-light text-white tracking-tight transition-transform duration-1000 delay-300 ${index === currentSlide ? "translate-y-0" : "translate-y-full"}`}>
                    {slide.title}
                  </h1>
                </div>

                <div className="overflow-hidden mb-12">
                  <p className={`text-2xl text-white/90 font-light tracking-widest transition-transform duration-1000 delay-500 ${index === currentSlide ? "translate-y-0" : "translate-y-full"}`}>
                    {slide.subtitle}
                  </p>
                </div>

                <div className="overflow-hidden">
                  <button className={`group border-2 border-gold text-gold px-12 py-4 hover:bg-gold hover:text-burgundy transition-all duration-500 delay-700 ${index === currentSlide ? "translate-y-0" : "translate-y-full"}`}>
                    <span className="text-sm tracking-[0.2em] uppercase">Explore Courses</span>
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

// ---------- Stats Section ----------
const Stats = () => {
  const stats = [
    { icon: <Users className="w-8 h-8" />, value: "50,000+", label: "Global Students" },
    { icon: <Award className="w-8 h-8" />, value: "500+", label: "Expert Instructors" },
    { icon: <TrendingUp className="w-8 h-8" />, value: "95%", label: "Success Rate" },
    { icon: <BookOpen className="w-8 h-8" />, value: "1,200+", label: "Premium Courses" }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-350 mx-auto px-8">
        <div className="grid md:grid-cols-4 gap-16">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-burgundy flex justify-center mb-6">{stat.icon}</div>
              <div className="text-4xl font-light text-gray-900 mb-3">{stat.value}</div>
              <div className="text-sm text-gray-600 tracking-widest uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- Philosophy Section ----------
const Philosophy = () => (
  <section className="py-40 bg-linear-to-br from-red-50 via-white to-amber-50">
    <div className="max-w-350 mx-auto px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12">
          <Sparkles className="w-8 h-8 mx-auto text-burgundy mb-8" />
          <h2 className="text-5xl md:text-6xl font-light text-gray-900 tracking-tight mb-8">
            Education Refined
          </h2>
          <div className="w-24 h-px bg-gold mx-auto"></div>
        </div>

        <p className="text-xl text-gray-600 leading-relaxed font-light mb-8">
          We believe education is an art form. Our carefully curated curriculum combines world-class instruction with personalized mentorship to create transformative learning experiences.
        </p>

        <p className="text-lg text-gray-500 leading-relaxed font-light">
          From industry leaders to academic pioneers, our instructors bring decades of expertise to every lesson.
        </p>
      </div>
    </div>
  </section>
);

// ---------- Featured Courses ----------
const FeaturedCourses = () => {
  const courses = [
    {
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      title: "Executive Leadership",
      category: "Business",
      instructor: "Dr. James Morrison",
      duration: "12 weeks",
      students: "2,450",
      price: "2,890",
      rating: 4.9
    },
    {
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
      title: "Strategic Innovation",
      category: "Management",
      instructor: "Prof. Sarah Chen",
      duration: "10 weeks",
      students: "1,890",
      price: "3,200",
      rating: 5.0
    },
    {
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
      title: "Digital Transformation",
      category: "Technology",
      instructor: "Michael Zhang",
      duration: "8 weeks",
      students: "3,120",
      price: "2,650",
      rating: 4.8
    }
  ];

  return (
    <section id="courses" className="py-32 bg-white">
      <div className="max-w-350 mx-auto px-8">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl font-light text-gray-900 tracking-tight mb-6">
            Featured Programs
          </h2>
          <div className="w-24 h-px bg-burgundy mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 font-light tracking-wide">Curated for Excellence</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {courses.map((course, i) => (
            <div key={i} className="group cursor-pointer bg-white border border-gray-100 hover:border-burgundy/20 transition-all duration-500 hover:shadow-2xl">
              <div className="relative aspect-4/3 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-1200 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-burgundy/0 group-hover:bg-burgundy/10 transition-all duration-700"></div>

                <div className="absolute top-6 left-6">
                  <span className="bg-gold text-burgundy px-4 py-2 text-xs tracking-[0.2em] uppercase font-medium">
                    {course.category}
                  </span>
                </div>

                <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-16 h-16 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-burgundy hover:text-white transition-colors">
                    <Play className="w-6 h-6 ml-1" />
                  </div>
                </button>
              </div>

              <div className="p-8">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.floor(course.rating) ? "fill-gold text-gold" : "text-gray-300"}`} />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">({course.rating})</span>
                </div>

                <h3 className="text-2xl font-light text-gray-900 tracking-wide mb-3">{course.title}</h3>
                <p className="text-sm text-gray-600 mb-6">by {course.instructor}</p>

                <div className="flex items-center gap-6 text-sm text-gray-500 mb-6">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    {course.students}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                  <span className="text-2xl font-light text-gray-900">${course.price}</span>
                  <button className="text-burgundy text-sm tracking-wider uppercase flex items-center gap-2 group-hover:gap-3 transition-all">
                    Enroll <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- Learning Paths ----------
const LearningPaths = () => {
  const paths = [
    {
      title: "Business Mastery",
      courses: "24 Courses",
      duration: "6 Months",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Leadership Excellence",
      courses: "18 Courses",
      duration: "4 Months",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Innovation & Strategy",
      courses: "20 Courses",
      duration: "5 Months",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="programs" className="py-32 bg-linear-to-br from-amber-50 via-red-50 to-white">
      <div className="max-w-350 mx-auto px-8">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl font-light text-gray-900 tracking-tight mb-6">
            Learning Paths
          </h2>
          <div className="w-24 h-px bg-burgundy mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 font-light tracking-wide">Structured Excellence</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {paths.map((path, i) => (
            <div key={i} className="group relative overflow-hidden cursor-pointer">
              <div className="aspect-3/4 overflow-hidden">
                <img
                  src={path.image}
                  alt={path.title}
                  className="w-full h-full object-cover transition-transform duration-1200 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-burgundy/90 via-burgundy/50 to-transparent"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="text-3xl font-light tracking-wide mb-4">{path.title}</h3>
                <div className="flex gap-6 text-sm mb-6">
                  <span className="text-gold">{path.courses}</span>
                  <span className="text-white/80">•</span>
                  <span className="text-white/80">{path.duration}</span>
                </div>
                <button className="border border-white text-white px-8 py-3 hover:bg-white hover:text-burgundy transition-all duration-300 w-full">
                  <span className="text-sm tracking-[0.2em] uppercase">View Path</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- Admissions ----------
const AdmissionsProcess = () => (
  <section className="py-32 bg-linear-to-br from-amber-50 via-white to-red-50">
    <div className="max-w-300 mx-auto px-8">
      <div className="text-center mb-24">
        <h2 className="text-5xl font-light text-gray-900 mb-6">
          Selective Admissions
        </h2>
        <div className="w-24 h-px bg-burgundy mx-auto"></div>
      </div>

      <div className="grid md:grid-cols-4 gap-12 text-center">
        {[
          "Application Review",
          "Academic Assessment",
          "Faculty Interview",
          "Final Admission",
        ].map((step, i) => (
          <div key={i}>
            <div className="text-burgundy text-3xl font-light mb-4">
              0{i + 1}
            </div>
            <p className="text-gray-700 tracking-wide">{step}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)


// ---------- Instructors ----------
const Instructors = () => {
  const instructors = [
    {
      name: "Dr. James Morrison",
      title: "Leadership & Strategy",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
      credentials: "Harvard Business School"
    },
    {
      name: "Prof. Sarah Chen",
      title: "Innovation & Design",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
      credentials: "MIT Sloan"
    },
    {
      name: "Michael Zhang",
      title: "Digital Transformation",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
      credentials: "Stanford GSB"
    }
  ];

  return (
    <section id="instructors" className="py-32 bg-white">
      <div className="max-w-350 mx-auto px-8">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl font-light text-gray-900 tracking-tight mb-6">
            World-Class Faculty
          </h2>
          <div className="w-24 h-px bg-burgundy mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {instructors.map((instructor, i) => (
            <div key={i} className="group cursor-pointer text-center">
              <div className="relative aspect-square overflow-hidden rounded-full mb-8 mx-auto max-w-70">
                <img
                  src={instructor.image}
                  alt={instructor.name}
                  className="w-full h-full object-cover transition-transform duration-1200 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-burgundy/0 group-hover:bg-burgundy/10 rounded-full transition-all duration-700"></div>
              </div>

              <h3 className="text-2xl font-light text-gray-900 tracking-wide mb-2">{instructor.name}</h3>
              <p className="text-sm text-burgundy tracking-widest uppercase mb-3">{instructor.title}</p>
              <p className="text-sm text-gray-500">{instructor.credentials}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- Testimonial ----------
const Testimonial = () => (
  <section className="py-32 bg-linear-to-br from-red-50 via-amber-50 to-white">
    <div className="max-w-3xl mx-auto px-8 text-center">
      <div className="mb-12">
        <div className="flex justify-center gap-1 mb-8">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-gold text-gold" />
          ))}
        </div>
      </div>

      <p className="text-2xl md:text-3xl text-gray-900 font-light leading-relaxed mb-12 italic">
      &quot;Académie transformed my career trajectory. The depth of knowledge and personalized mentorship exceeded every expectation. This is education at its finest.&quot;
      </p>

      <div>
        <p className="text-burgundy text-sm tracking-[0.3em] uppercase mb-2">Alexandra Williams</p>
        <p className="text-gray-600 text-sm tracking-wider">Chief Innovation Officer, Fortune 500</p>
      </div>
    </div>
  </section>
);

// ---------- Allumni ----------
const AlumniOutcomes = () => (
  <section className="py-32 bg-white">
    <div className="max-w-350 mx-auto px-8">
      <div className="text-center mb-20">
        <h2 className="text-5xl font-light text-gray-900 mb-6">
          Where Our Alumni Lead
        </h2>
        <div className="w-24 h-px bg-burgundy mx-auto"></div>
      </div>

      <div className="grid md:grid-cols-4 gap-12 text-center">
        {["Google", "McKinsey", "Goldman Sachs", "UN Innovation"].map((org, i) => (
          <div key={i} className="border border-gray-100 p-10 hover:border-burgundy/30 transition-all">
            <p className="text-xl font-light text-gray-900 tracking-wide">{org}</p>
            <p className="text-sm text-gray-500 mt-2">Leadership Roles</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)


// ---------- Benefits ----------
const Benefits = () => {
  const benefits = [
    { icon: <Award className="w-8 h-8" />, title: "Certification", desc: "Receive prestigious credentials recognized by industry leaders worldwide." },
    { icon: <Users className="w-8 h-8" />, title: "Mentorship", desc: "One-on-one guidance from accomplished professionals in your field." },
    { icon: <TrendingUp className="w-8 h-8" />, title: "Career Growth", desc: "Join an exclusive network of successful alumni and opportunities." }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-350 mx-auto px-8">
        <div className="grid md:grid-cols-3 gap-20">
          {benefits.map((benefit, i) => (
            <div key={i} className="text-center">
              <div className="text-burgundy flex justify-center mb-8">{benefit.icon}</div>
              <div className="w-16 h-px bg-gold mx-auto mb-6"></div>
              <h3 className="text-2xl font-light text-gray-900 tracking-wide mb-6">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed font-light">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Accreditation = () => (
  <section className="py-24 bg-gray-50">
    <div className="max-w-300 mx-auto px-8 text-center">
      <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-10">
        Accredited & Recognized By
      </p>

      <div className="flex flex-wrap justify-center gap-12 text-gray-400 text-lg">
        <span>ISO Certified</span>
        <span>Global Education Council</span>
        <span>Executive Learning Board</span>
        <span>International Faculty Network</span>
      </div>
    </div>
  </section>
)

const LearningExperience = () => (
  <section className="py-32 bg-white">
    <div className="max-w-350 mx-auto px-8 grid md:grid-cols-2 gap-20 items-center">
      <div>
        <h2 className="text-5xl font-light text-gray-900 mb-8">
          The Académie Experience
        </h2>
        <p className="text-lg text-gray-600 font-light leading-relaxed mb-6">
          Every program is designed as a progression — from foundational mastery
          to executive-level application.
        </p>

        <ul className="space-y-4 text-gray-600">
          <li>• Guided cohorts with faculty access</li>
          <li>• Case-driven, real-world application</li>
          <li>• Peer collaboration & mentorship</li>
        </ul>
      </div>

      <div className="border border-burgundy/20 p-12">
        <p className="text-burgundy tracking-[0.3em] uppercase text-sm mb-4">
          Outcome
        </p>
        <p className="text-2xl font-light text-gray-900">
          Strategic thinkers prepared to lead globally
        </p>
      </div>
    </div>
  </section>
)

const DirectionalCTA = () => (
  <section className="py-32 bg-white">
    <div className="max-w-3xl mx-auto px-8 text-center">
      <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-8">
        Education That Respects Your Ambition
      </h2>
      <p className="text-lg text-gray-600 font-light mb-12">
        Join a learning institution built for those who lead, innovate, and shape industries.
      </p>

      <button className="border-2 border-burgundy text-burgundy px-12 py-4 hover:bg-burgundy hover:text-white transition-all duration-300">
        <span className="text-sm tracking-[0.2em] uppercase">
          Request Prospectus
        </span>
      </button>
    </div>
  </section>
)


// ---------- Newsletter ----------
const Newsletter = () => {
  const [email, setEmail] = useState("");

  return (
    <section className="py-32 bg-burgundy">
      <div className="max-w-2xl mx-auto px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight mb-6">
          Begin Your Journey
        </h2>
        <p className="text-xl text-white/80 font-light mb-12 tracking-wide">
          Receive exclusive course updates and learning resources
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="flex-1 bg-transparent border-2 border-white/30 px-8 py-5 text-white placeholder-white/50 focus:outline-none focus:border-gold transition-colors"
          />
          <button className="bg-gold text-burgundy px-12 py-5 hover:bg-white transition-colors duration-300">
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
          <div className="text-xl font-light tracking-[0.3em] text-burgundy mb-8 flex items-center gap-3">
            <BookOpen className="w-6 h-6" />
            ACADÉMIE
          </div>
          <p className="text-white/60 text-sm leading-relaxed font-light">
            Elevating minds through exceptional education
          </p>
        </div>

        <div>
          <h3 className="text-xs tracking-[0.3em] uppercase mb-6 text-gold">Programs</h3>
          <ul className="space-y-4 text-sm">
            {["Business", "Leadership", "Technology", "Innovation"].map((item) => (
              <li key={item}>
                <a href="#" className="text-white/60 hover:text-burgundy transition-colors font-light">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs tracking-[0.3em] uppercase mb-6 text-gold">Resources</h3>
          <ul className="space-y-4 text-sm">
            {["Course Catalog", "Learning Paths", "Certifications", "Career Services"].map((item) => (
              <li key={item}>
                <a href="#" className="text-white/60 hover:text-burgundy transition-colors font-light">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs tracking-[0.3em] uppercase mb-6 text-gold">Company</h3>
          <ul className="space-y-4 text-sm">
            {["About Us", "Instructors", "Alumni Network", "Contact"].map((item) => (
              <li key={item}>
                <a href="#" className="text-white/60 hover:text-burgundy transition-colors font-light">{item}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-white/40 text-sm font-light">© 2025 Académie. All rights reserved.</p>
        <div className="flex gap-8 text-sm">
          <a href="#" className="text-white/40 hover:text-burgundy transition-colors font-light">Privacy</a>
          <a href="#" className="text-white/40 hover:text-burgundy transition-colors font-light">Terms</a>
          <a href="#" className="text-white/40 hover:text-burgundy transition-colors font-light">Legal</a>
        </div>
      </div>
    </div>
  </footer>
);

// ---------- Main App ----------
export default function LuxuryEducationTemplate() {
  return (
    <div className="font-serif">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&display=swap');
        
        body {
          font-family: 'Cormorant Garamond', serif;
        }
        
        .text-burgundy {
          color: #800020;
        }
        
        .bg-burgundy {
          background-color: #800020;
        }
        
        .border-burgundy {
          border-color: #800020;
        }
        
        .hover\\:text-burgundy:hover {
          color: #800020;
        }
        
        .hover\\:bg-burgundy:hover {
          background-color: #800020;
        }
        
        .hover\\:border-burgundy:hover {
          border-color: #800020;
        }
        
        .text-gold {
          color: #D4AF37;
        }
        
        .bg-gold {
          background-color: #D4AF37;
        }
        
        .border-gold {
          border-color: #D4AF37;
        }
      `}</style>

      <Navigation />
      <Hero />
      <Stats />
      <AlumniOutcomes />
      <Philosophy />
      <LearningExperience />
      <FeaturedCourses />
      <LearningPaths />
      <Instructors />
      <Testimonial />
      <Benefits />
      <Accreditation />
      <DirectionalCTA />
      <Newsletter />
      <Footer />
    </div>
  );
}