"use client";

import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Search,
  User,
  Hammer,
  HardHat,
  Building2,
  ShieldCheck,
  Users,
  TrendingUp,
  Clock,
  Star,
  CheckCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";


/* ---------- Navigation ---------- */
const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-700 ${scrolled
        ? "bg-white/95 backdrop-blur-xl border-b border-charcoal/10 shadow-sm"
        : "bg-transparent"
        }`}
    >
      <div className="max-w-350 mx-auto px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-12">
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenu ? (
                <X className={`w-6 h-6 ${scrolled ? "text-gray-900" : "text-white"}`} />
              ) : (
                <Menu className={`w-6 h-6 ${scrolled ? "text-gray-900" : "text-white"}`} />
              )}
            </button>

            <div className="hidden lg:flex items-center gap-10 text-sm tracking-widest uppercase">
              {["Projects", "Services", "Process", "Team", "Blog", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={`${scrolled ? "text-gray-900" : "text-white"
                    } hover:text-gold transition-colors`}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2 text-xl tracking-[0.3em] text-gold flex items-center gap-3">
            <Hammer className="w-6 h-6" />
            ATLAS BUILD
          </div>

          <button className="hidden md:block border-2 border-gold text-gold px-6 py-2 hover:bg-gold hover:text-charcoal transition-all">
            <span className="text-xs tracking-[0.2em] uppercase">Get Quote</span>
          </button>
        </div>
      </div>

      {mobileMenu && (
        <div className="lg:hidden bg-white border-t border-charcoal/10">
          <div className="px-8 py-8 space-y-6">
            {["Projects", "Services", "About", "Safety", "Contact"].map((item) => (
              <a
                key={item}
                href="#"
                className="block text-gray-900 hover:text-gold tracking-widest uppercase"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

/* ---------- Hero ---------- */
const Hero = () => {
  const slides = [
    {
      image:
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80",
      title: "BUILDING THE FUTURE",
      subtitle: "Precision. Strength. Excellence.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1600&q=80",
      title: "ENGINEERED TO LAST",
      subtitle: "Where vision meets execution",
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((p) => (p + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-2000 ${i === current ? "opacity-100" : "opacity-0"
            }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className="absolute inset-0 bg-linear-to-t from-charcoal/90 via-charcoal/60 to-transparent" />

          <div className="relative h-full flex items-end pb-32">
            <div className="max-w-350 mx-auto px-8">
              <div className="max-w-3xl">
                <div className="border border-gold inline-block px-6 py-2 mb-6">
                  <span className="text-gold text-xs tracking-[0.3em] uppercase">
                    Premium Construction
                  </span>
                </div>

                <h1 className="text-7xl md:text-8xl font-light text-white mb-6">
                  {slide.title}
                </h1>

                <p className="text-2xl text-white/90 tracking-widest mb-12">
                  {slide.subtitle}
                </p>

                <button className="border-2 border-gold text-gold px-12 py-4 hover:bg-gold hover:text-charcoal transition-all">
                  <span className="tracking-[0.2em] uppercase text-sm">
                    View Projects
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

/* ---------- Stats ---------- */
const Stats = () => {
  const stats = [
    { icon: <Building2 />, value: "250+", label: "Completed Projects" },
    { icon: <Users />, value: "120+", label: "Skilled Professionals" },
    { icon: <ShieldCheck />, value: "100%", label: "Safety Compliance" },
    { icon: <TrendingUp />, value: "30+ Years", label: "Industry Experience" },
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-350 mx-auto px-8 grid md:grid-cols-4 gap-16 text-center">
        {stats.map((s, i) => (
          <div key={i}>
            <div className="text-gold flex justify-center mb-6">{s.icon}</div>
            <div className="text-4xl font-light mb-3">{s.value}</div>
            <div className="text-sm tracking-widest uppercase text-gray-600">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ---------- Services ---------- */
const Services = () => {
  const services = [
    {
      title: "Commercial Construction",
      desc: "High scale commercial builds engineered for performance and longevity.",
    },
    {
      title: "Residential Developments",
      desc: "Luxury residences built with precision craftsmanship.",
    },
    {
      title: "Industrial Projects",
      desc: "Heavy duty infrastructure meeting global standards.",
    },
  ];

  return (
    <section id="services" className="py-32 bg-gray-50">
      <div className="max-w-350 mx-auto px-8">
        <div className="text-center mb-24">
          <h2 className="text-5xl font-light mb-6">Our Expertise</h2>
          <div className="w-24 h-px bg-gold mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {services.map((s, i) => (
            <div
              key={i}
              className="p-10 bg-white border hover:border-gold transition-all"
            >
              <h3 className="text-2xl font-light mb-4">{s.title}</h3>
              <p className="text-gray-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------- Safety ---------- */
const Safety = () => (
  <section id="safety" className="py-32 bg-charcoal text-white">
    <div className="max-w-4xl mx-auto px-8 text-center">
      <ShieldCheck className="w-10 h-10 text-gold mx-auto mb-8" />
      <h2 className="text-5xl font-light mb-8">Safety Above All</h2>
      <p className="text-xl text-white/80 leading-relaxed">
        Every project follows strict safety protocols, certified compliance,
        and zero compromise execution standards.
      </p>
    </div>
  </section>
);

/* ---------- Testimonial ---------- */
const Testimonial = () => (
  <section className="py-32 bg-white">
    <div className="max-w-3xl mx-auto px-8 text-center">
      <div className="flex justify-center gap-1 mb-8">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-gold text-gold" />
        ))}
      </div>

      <p className="text-2xl italic mb-10">
      &quot;Atlas Build delivered beyond expectations. The professionalism,
        precision, and execution were world class.&quot;
      </p>

      <p className="tracking-widest uppercase text-gold text-sm">
        Jonathan Reed
      </p>
      <p className="text-gray-500 text-sm">CEO, Prime Developments</p>
    </div>
  </section>
);

/* ---------- Projects Gallery ---------- */
const ProjectsGallery = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);


  const projects = [
    {
      id: 1,
      category: "commercial",
      title: "Metropolitan Tower",
      location: "New York, NY",
      year: "2024",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      specs: "45 Floors | 500,000 sq ft | LEED Platinum"
    },
    {
      id: 2,
      category: "residential",
      title: "Oceanview Estates",
      location: "Miami, FL",
      year: "2023",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
      specs: "24 Luxury Units | Waterfront | Smart Home"
    },
    {
      id: 3,
      category: "industrial",
      title: "Tech Manufacturing Hub",
      location: "Austin, TX",
      year: "2024",
      image: "https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=800&q=80",
      specs: "200,000 sq ft | Advanced Systems | ISO Certified"
    },
    {
      id: 4,
      category: "commercial",
      title: "Downtown Plaza",
      location: "Chicago, IL",
      year: "2023",
      image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=800&q=80",
      specs: "Mixed Use | 30 Floors | Urban Renewal"
    },
    {
      id: 5,
      category: "residential",
      title: "Highland Residences",
      location: "Seattle, WA",
      year: "2024",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      specs: "18 Units | Sustainable Design | Panoramic Views"
    },
    {
      id: 6,
      category: "industrial",
      title: "Logistics Center",
      location: "Dallas, TX",
      year: "2023",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
      specs: "1M sq ft | Automated | 24/7 Operations"
    }
  ];

  const filters = [
    { id: "all", label: "All Projects" },
    { id: "commercial", label: "Commercial" },
    { id: "residential", label: "Residential" },
    { id: "industrial", label: "Industrial" }
  ];

  const filteredProjects = activeFilter === "all"
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-32 bg-white">
      <div className="max-w-350 mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-light mb-6">Featured Projects</h2>
          <div className="w-24 h-px bg-gold mx-auto mb-12" />

          <div className="flex flex-wrap justify-center gap-4">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-8 py-3 border-2 transition-all tracking-widest uppercase text-sm ${activeFilter === filter.id
                  ? "border-gold bg-gold text-charcoal"
                  : "border-gray-300 text-gray-600 hover:border-gold hover:text-gold"
                  }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className="relative group cursor-pointer overflow-hidden"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="aspect-4/3 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div className={`absolute inset-0 bg-linear-to-t from-charcoal via-charcoal/60 to-transparent transition-opacity duration-500 ${hoveredProject === project.id ? "opacity-100" : "opacity-0"
                }`}>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white transform transition-transform duration-500">
                  <div className="text-xs tracking-widest uppercase text-gold mb-2">
                    {project.category}
                  </div>
                  <h3 className="text-3xl font-light mb-2">{project.title}</h3>
                  <p className="text-sm text-white/80 mb-4">{project.location} • {project.year}</p>
                  <p className="text-xs text-white/60 border-t border-white/20 pt-4">
                    {project.specs}
                  </p>
                </div>
              </div>

              <div className={`absolute top-4 right-4 bg-gold text-charcoal px-4 py-2 transition-opacity duration-500 ${hoveredProject === project.id ? "opacity-0" : "opacity-100"
                }`}>
                <span className="text-xs tracking-widest uppercase font-bold">
                  {project.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------- Process Timeline ---------- */
const ProcessTimeline = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      number: "01",
      title: "Discovery & Consultation",
      description: "We begin by understanding your vision, requirements, and project goals through detailed consultation sessions.",
      icon: <Search className="w-6 h-6" />,
      details: ["Site Analysis", "Budget Planning", "Feasibility Study", "Initial Design Concepts"]
    },
    {
      number: "02",
      title: "Design & Engineering",
      description: "Our expert team develops comprehensive architectural plans and engineering solutions tailored to your needs.",
      icon: <Building2 className="w-6 h-6" />,
      details: ["3D Modeling", "Structural Engineering", "Permit Acquisition", "Material Selection"]
    },
    {
      number: "03",
      title: "Pre-Construction",
      description: "Meticulous planning and preparation ensure smooth execution with detailed scheduling and resource allocation.",
      icon: <HardHat className="w-6 h-6" />,
      details: ["Team Assembly", "Timeline Development", "Vendor Coordination", "Safety Planning"]
    },
    {
      number: "04",
      title: "Construction",
      description: "Expert execution with rigorous quality control, regular updates, and adherence to the highest safety standards.",
      icon: <Hammer className="w-6 h-6" />,
      details: ["Foundation Work", "Structural Build", "Systems Installation", "Quality Checks"]
    },
    {
      number: "05",
      title: "Final Delivery",
      description: "Thorough inspection, final touches, and comprehensive handover with ongoing support and warranty coverage.",
      icon: <CheckCircle className="w-6 h-6" />,
      details: ["Final Inspection", "Documentation", "Client Walkthrough", "Post-Project Support"]
    }
  ];

  return (
    <section className="py-32 bg-linear-to-br from-charcoal via-gray-900 to-charcoal text-white">
      <div className="max-w-350 mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-light mb-6">Our Process</h2>
          <div className="w-24 h-px bg-gold mx-auto mb-6" />
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            A proven methodology refined over decades of excellence
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-6">
            {steps.map((step, index) => (
              <div
                key={index}
                onClick={() => setActiveStep(index)}
                className={`p-8 border-l-4 cursor-pointer transition-all duration-500 ${activeStep === index
                  ? "border-gold bg-white/5 backdrop-blur"
                  : "border-white/20 hover:border-white/40 hover:bg-white/5"
                  }`}
              >
                <div className="flex items-start gap-6">
                  <div className={`text-6xl font-light transition-colors ${activeStep === index ? "text-gold" : "text-white/30"
                    }`}>
                    {step.number}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`transition-colors ${activeStep === index ? "text-gold" : "text-white/50"
                        }`}>
                        {step.icon}
                      </div>
                      <h3 className="text-2xl font-light">{step.title}</h3>
                    </div>
                    <p className="text-white/70 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:sticky lg:top-32">
            <div className="bg-white/5 backdrop-blur border border-white/10 p-10">
              <div className="text-gold text-sm tracking-widest uppercase mb-4">
                Phase {steps[activeStep].number}
              </div>
              <h3 className="text-3xl font-light mb-8">
                {steps[activeStep].title}
              </h3>

              <div className="space-y-4">
                {steps[activeStep].details.map((detail, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                    <span className="text-white/80">{detail}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-white/10">
                <div className="flex justify-between items-center">
                  <button
                    onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                    disabled={activeStep === 0}
                    className="text-gold hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    ← Previous
                  </button>
                  <div className="text-white/50 text-sm">
                    {activeStep + 1} of {steps.length}
                  </div>
                  <button
                    onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
                    disabled={activeStep === steps.length - 1}
                    className="text-gold hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- Team Section ---------- */
const Team = () => {
  const [selectedMember, setSelectedMember] = useState<number | null>(null)


  const team = [
    {
      name: "Michael Chen",
      role: "Chief Executive Officer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
      bio: "30+ years leading transformative construction projects worldwide",
      expertise: ["Strategic Planning", "Project Management", "Client Relations"],
      certifications: ["PE License", "LEED AP", "PMP"]
    },
    {
      name: "Sarah Williams",
      role: "Chief Operations Officer",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
      bio: "Expert in operational excellence and process optimization",
      expertise: ["Operations Management", "Quality Control", "Team Leadership"],
      certifications: ["Six Sigma Black Belt", "OSHA 30", "MBA"]
    },
    {
      name: "David Rodriguez",
      role: "Lead Architect",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
      bio: "Award-winning architect specializing in sustainable design",
      expertise: ["Sustainable Design", "Urban Planning", "3D Visualization"],
      certifications: ["AIA", "NCARB", "LEED AP BD+C"]
    },
    {
      name: "Jennifer Thompson",
      role: "Safety Director",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
      bio: "Dedicated to maintaining zero-incident safety records",
      expertise: ["Safety Protocols", "Risk Management", "OSHA Compliance"],
      certifications: ["CSP", "CHST", "OSHA 500"]
    }
  ];

  return (
    <section id="about" className="py-32 bg-gray-50">
      <div className="max-w-350 mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-light mb-6">Leadership Team</h2>
          <div className="w-24 h-px bg-gold mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Decades of combined expertise driving excellence in every project
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {team.map((member, index) => (
            <div
              key={index}
              onClick={() => setSelectedMember(index)}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden mb-6 aspect-square">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <h3 className="text-2xl font-light mb-2 group-hover:text-gold transition-colors">
                {member.name}
              </h3>
              <p className="text-sm tracking-widest uppercase text-gray-500 mb-4">
                {member.role}
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>

        {selectedMember !== null && (
          <div className="bg-white border-2 border-gold p-12 animate-fadeIn">
            <button
              onClick={() => setSelectedMember(null)}
              className="float-right text-gray-400 hover:text-gold transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="grid md:grid-cols-3 gap-12">
              <div>
                <img
                  src={team[selectedMember].image}
                  alt={team[selectedMember].name}
                  className="w-full aspect-square object-cover mb-6"
                />
              </div>

              <div className="md:col-span-2">
                <h3 className="text-4xl font-light mb-2">
                  {team[selectedMember].name}
                </h3>
                <p className="text-gold tracking-widest uppercase text-sm mb-6">
                  {team[selectedMember].role}
                </p>

                <p className="text-gray-700 leading-relaxed mb-8 text-lg">
                  {team[selectedMember].bio}
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-sm tracking-widest uppercase text-gray-500 mb-4">
                      Core Expertise
                    </h4>
                    <ul className="space-y-2">
                      {team[selectedMember].expertise.map((exp, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <CheckCircle className="w-4 h-4 text-gold" />
                          <span className="text-gray-700">{exp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm tracking-widest uppercase text-gray-500 mb-4">
                      Certifications
                    </h4>
                    <ul className="space-y-2">
                      {team[selectedMember].certifications.map((cert, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <ShieldCheck className="w-4 h-4 text-gold" />
                          <span className="text-gray-700">{cert}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* ---------- Contact & CTA ---------- */
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    budget: "",
    timeline: "",
    message: ""
  });

  const handleSubmit = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    alert("Thank you! We'll contact you within 24 hours.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      projectType: "",
      budget: "",
      timeline: "",
      message: ""
    });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  
  

  return (
    <section id="contact" className="py-32 bg-white">
      <div className="max-w-350 mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-5xl font-light mb-6">Start Your Project</h2>
            <div className="w-24 h-px bg-gold mb-8" />

            <p className="text-xl text-gray-600 leading-relaxed mb-12">
              Transform your vision into reality with Atlas Build. Our team is ready
              to discuss your project requirements and provide expert guidance.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-gold/10 flex items-center justify-center shrink-0">
                  <Building2 className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="text-xl font-light mb-2">Visit Our Office</h3>
                  <p className="text-gray-600">
                    123 Construction Boulevard<br />
                    New York, NY 10001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-gold/10 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="text-xl font-light mb-2">Business Hours</h3>
                  <p className="text-gray-600">
                    Monday - Friday: 8:00 AM - 6:00 PM<br />
                    Saturday: 9:00 AM - 2:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-gold/10 flex items-center justify-center shrink-0">
                  <User className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="text-xl font-light mb-2">Get In Touch</h3>
                  <p className="text-gray-600">
                    Phone: (555) 123-4567<br />
                    Email: info@atlasbuild.com
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-8 bg-charcoal text-white">
              <Sparkles className="w-8 h-8 text-gold mb-4" />
              <h3 className="text-2xl font-light mb-3">Why Choose Atlas Build?</h3>
              <ul className="space-y-3 text-white/80">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 text-gold shrink-0" />
                  30+ years of proven excellence
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 text-gold shrink-0" />
                  Award-winning design & execution
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 text-gold shrink-0" />
                  100% safety compliance record
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 text-gold shrink-0" />
                  Transparent pricing & timelines
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-50 p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm tracking-widest uppercase text-gray-600 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 focus:border-gold focus:outline-none transition-colors"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm tracking-widest uppercase text-gray-600 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 focus:border-gold focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm tracking-widest uppercase text-gray-600 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 focus:border-gold focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm tracking-widest uppercase text-gray-600 mb-2">
                  Project Type *
                </label>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 focus:border-gold focus:outline-none transition-colors"
                >
                  <option value="">Select Project Type</option>
                  <option value="commercial">Commercial</option>
                  <option value="residential">Residential</option>
                  <option value="industrial">Industrial</option>
                  <option value="renovation">Renovation</option>
                </select>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm tracking-widest uppercase text-gray-600 mb-2">
                    Budget Range
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 focus:border-gold focus:outline-none transition-colors"
                  >
                    <option value="">Select Budget</option>
                    <option value="under500k">Under $500K</option>
                    <option value="500k-1m">$500K - $1M</option>
                    <option value="1m-5m">$1M - $5M</option>
                    <option value="over5m">Over $5M</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm tracking-widest uppercase text-gray-600 mb-2">
                    Timeline
                  </label>
                  <select
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 focus:border-gold focus:outline-none transition-colors"
                  >
                    <option value="">Select Timeline</option>
                    <option value="urgent">Urgent (1-3 months)</option>
                    <option value="normal">Normal (3-6 months)</option>
                    <option value="flexible">Flexible (6+ months)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm tracking-widest uppercase text-gray-600 mb-2">
                  Project Details *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 focus:border-gold focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your project vision, requirements, and any specific needs..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gold text-charcoal py-4 hover:bg-charcoal hover:text-gold border-2 border-gold transition-all"
              >
                <span className="tracking-[0.2em] uppercase text-sm font-bold">
                  Request Consultation
                </span>
              </button>

              <p className="text-xs text-gray-500 text-center">
                We typically respond within 24 hours. Your information is confidential.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- Blog ---------- */
const Blog = () => {
  const posts = [
    {
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
      category: "Industry Insights",
      title: "The Future of Sustainable Construction",
      excerpt: "Exploring innovative materials and techniques shaping tomorrow's buildings.",
      date: "Dec 15, 2024",
      readTime: "5 min read"
    },
    {
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
      category: "Project Updates",
      title: "Breaking Ground on Downtown Tower",
      excerpt: "Our latest commercial project sets new standards for urban development.",
      date: "Dec 10, 2024",
      readTime: "4 min read"
    },
    {
      image: "https://images.unsplash.com/photo-1590767950092-42b8362368da?auto=format&fit=crop&w=800&q=80",
      category: "Safety First",
      title: "Advanced Safety Protocols in Action",
      excerpt: "How we maintain zero-incident records across all active projects.",
      date: "Dec 5, 2024",
      readTime: "6 min read"
    }
  ];

  return (
    <section id="blog" className="py-32 bg-gray-50">
      <div className="max-w-350 mx-auto px-8">
        <div className="text-center mb-24">
          <h2 className="text-5xl font-light mb-6">Latest Insights</h2>
          <div className="w-24 h-px bg-gold mx-auto mb-6" />
          <p className="text-gray-600 text-lg">
            News, updates, and expertise from the Atlas Build team
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {posts.map((post, i) => (
            <article key={i} className="bg-white group cursor-pointer">
              <div className="relative overflow-hidden mb-6">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-white px-4 py-2">
                  <span className="text-xs tracking-widest uppercase text-gray-900">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                  <span className="flex items-center gap-2">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                  <span>{post.date}</span>
                </div>

                <h3 className="text-2xl font-light mb-4 group-hover:text-gold transition-colors">
                  {post.title}
                </h3>

                <p className="text-gray-600 leading-relaxed mb-6">
                  {post.excerpt}
                </p>

                <button className="flex items-center gap-2 text-gold text-sm tracking-widest uppercase group-hover:gap-4 transition-all">
                  Read More
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="border-2 border-gold text-gold px-10 py-3 hover:bg-gold hover:text-charcoal transition-all">
            <span className="tracking-[0.2em] uppercase text-sm">
              View All Articles
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

/* ---------- Footer ---------- */
const Footer = () => (
  <footer className="bg-gray-900 text-white py-20">
    <div className="max-w-350 mx-auto px-8 text-center">
      <div className="flex justify-center items-center gap-3 text-gold tracking-[0.3em] mb-6">
        <Hammer className="w-5 h-5" />
        ATLAS BUILD
      </div>
      <p className="text-white/40 text-sm">
        © 2025 Atlas Build. Engineered for excellence.
      </p>
    </div>
  </footer>
);

/* ---------- Main ---------- */
export default function LuxuryConstruction() {
  return (
    <div className="font-serif">
      <style jsx global>{`
        body {
          font-family: "Cormorant Garamond", serif;
          color:gray; 
        }
        .bg-charcoal {
          background-color: #0f172a;
        }
        .text-gold {
          color: #d4af37;
        }
        .bg-gold {
          background-color: #d4af37;
        }
        .border-gold {
          border-color: #d4af37;
        }
        .hover\\:text-gold:hover {
          color: #d4af37;
        }
      `}</style>

      <Navigation />
      <Hero />
      <Stats />
      <ProjectsGallery />
      <Services />
      <ProcessTimeline />
      <Safety />
      <Team />
      <Testimonial />
      <Blog />
      <ContactSection />
      <Footer />
    </div>
  );
}