"use client";

import { useState, useEffect } from "react";
import {
  Menu,
  X,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Users,
  Briefcase,
  BarChart3,
  Shield,
  Star,
  Target,
  Zap,
  PieChart,
  DollarSign,
  Clock,
  Award,
  Globe,
  Lightbulb,
  Rocket,
 
  Phone,
  Mail,
  MapPin,
  
  PlayCircle,
  FileText,
  Settings,
  Sparkles,
} from "lucide-react";

/* ---------- Navigation ---------- */
const Navigation = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled
      ? "bg-white/80 backdrop-blur-2xl shadow-lg border-b border-indigo/10"
      : "bg-transparent"
      }`}>
      <div className="max-w-350 mx-auto px-8 py-6 flex justify-between items-center">
        <div className={`text-xl tracking-[0.3em] font-bold transition-colors ${scrolled ? "text-indigo" : "text-white"
          }`}>
          <span className="flex items-center gap-2">
            <Zap className="w-6 h-6" />
            banki
          </span>
        </div>

        <div className="hidden md:flex gap-10 text-sm tracking-wider uppercase font-medium">
          {["Solutions", "Industries", "Case Studies", "Resources", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className={`hover:text-indigo transition-all relative group ${scrolled ? "text-gray-700" : "text-white"
                }`}
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </div>

        <button className="hidden md:block bg-linear-to-r from-indigo to-purple-600 text-white px-8 py-3 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300">
          <span className="tracking-wider text-xs uppercase font-bold">Get Started</span>
        </button>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className={scrolled ? "text-gray-900" : "text-white"} /> : <Menu className={scrolled ? "text-gray-900" : "text-white"} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden px-8 py-6 bg-white/95 backdrop-blur-xl border-t space-y-4">
          {["Solutions", "Industries", "Case Studies", "Resources", "About", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className="block uppercase tracking-widest hover:text-indigo transition">
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

/* ---------- Hero ---------- */
const Hero = () => {
  const [activeMetric, setActiveMetric] = useState(0);

  const metrics = [
    { value: "250+", label: "SMEs Scaled", icon: <TrendingUp className="w-5 h-5" /> },
    { value: "89%", label: "Avg Growth Rate", icon: <BarChart3 className="w-5 h-5" /> },
    { value: "$2.4B", label: "Revenue Generated", icon: <DollarSign className="w-5 h-5" /> },
    { value: "4.9/5", label: "Client Rating", icon: <Star className="w-5 h-5" /> },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveMetric((prev) => (prev + 1) % metrics.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-32 pb-24 overflow-hidden bg-linear-to-br from-indigo via-purple-600 to-indigo">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMDUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>

      <div className="max-w-350 mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-xl border border-white/30 rounded-full px-5 py-2 mb-8">
            <Sparkles className="w-4 h-4 text-yellow-300" />
            <span className="text-white text-sm font-medium">Trusted by 250+ SMEs</span>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold leading-[1.1] text-white mb-8">
            Scale Your Business
            <span className="block bg-linear-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent mt-2">
              Without the Chaos
            </span>
          </h1>

          <p className="text-xl text-white/90 max-w-xl leading-relaxed mb-12">
            We help ambitious SMEs grow 2-5x faster with proven strategies, hands-on execution, and zero fluff.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <button className="bg-white text-indigo px-10 py-4 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 font-bold">
              <span className="uppercase tracking-wider text-sm">Book Free Consultation</span>
            </button>

            <button className="group flex items-center gap-3 text-white border-2 border-white/30 px-10 py-4 rounded-full hover:bg-white/10 transition-all">
              <PlayCircle className="w-5 h-5" />
              <span className="uppercase tracking-wider text-sm font-medium">Watch Demo</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-6">
            {metrics.map((metric, i) => (
              <div
                key={i}
                className={`transition-all duration-500 ${activeMetric === i ? "scale-110" : "scale-100 opacity-70"
                  }`}
              >
                <div className="flex items-center gap-2 text-white">
                  {metric.icon}
                  <div>
                    <div className="text-2xl font-bold">{metric.value}</div>
                    <div className="text-xs text-white/70">{metric.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-linear-to-br from-white/20 to-transparent rounded-3xl blur-3xl"></div>
          <div className="relative bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-10 shadow-2xl">
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: <Rocket />, label: "Revenue Growth", value: "+156%", color: "from-blue-400 to-cyan-400" },
                { icon: <Users />, label: "Team Efficiency", value: "+89%", color: "from-purple-400 to-pink-400" },
                { icon: <Target />, label: "Market Share", value: "+67%", color: "from-green-400 to-emerald-400" },
                { icon: <Shield />, label: "Risk Reduction", value: "-78%", color: "from-orange-400 to-red-400" },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 hover:scale-105 transition-transform duration-300 shadow-xl">
                  <div className={`w-12 h-12 bg-linear-to-br ${item.color} rounded-xl flex items-center justify-center text-white mb-4`}>
                    {item.icon}
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{item.value}</div>
                  <p className="text-sm text-gray-600 font-medium">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-white/20">
              <div className="flex items-center justify-between text-white">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-linear-to-br from-indigo-400 to-purple-400 border-2 border-white"></div>
                  ))}
                </div>
                <div className="text-sm">
                  <div className="font-bold">250+ Happy Clients</div>
                  <div className="text-white/70">Join them today</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-white to-transparent"></div>
    </section>
  );
};

/* ---------- Solutions ---------- */
const Solutions = () => {
  const [activeSolution, setActiveSolution] = useState(0);

  const solutions = [
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Growth Strategy",
      description: "Data-driven roadmaps for sustainable scaling",
      gradient: "from-blue-500 to-cyan-500",
      features: [
        "Market analysis and positioning",
        "Revenue model optimization",
        "Customer acquisition strategy",
        "Competitive intelligence"
      ],
      metrics: { growth: "+58%", time: "6 months", clients: "120+" }
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Operations Excellence",
      description: "Streamline processes and boost efficiency",
      gradient: "from-purple-500 to-pink-500",
      features: [
        "Process automation",
        "Team structure optimization",
        "KPI dashboard implementation",
        "Quality management systems"
      ],
      metrics: { efficiency: "+45%", savings: "$250K", reduction: "-30%" }
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Financial Planning",
      description: "Smart financial strategies for growth",
      gradient: "from-green-500 to-emerald-500",
      features: [
        "Cash flow optimization",
        "Budget forecasting",
        "Investment planning",
        "Cost reduction strategies"
      ],
      metrics: { margin: "+22%", runway: "18mo", roi: "340%" }
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Team Development",
      description: "Build high-performing teams",
      gradient: "from-orange-500 to-red-500",
      features: [
        "Leadership coaching",
        "Talent acquisition strategy",
        "Culture development",
        "Performance frameworks"
      ],
      metrics: { retention: "94%", productivity: "+38%", satisfaction: "4.8/5" }
    }
  ];

  return (
    <section id="solutions" className="py-32 bg-linear-to-br from-gray-50 to-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-350 mx-auto px-8 relative z-10">
        <div className="text-center mb-20">
          <span className="inline-block bg-indigo/10 text-indigo px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-4">
            Our Solutions
          </span>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-linear-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Everything You Need to Scale
          </h2>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            Comprehensive solutions that work together to drive exponential growth
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 mb-12">
          {solutions.map((solution, index) => (
            <button
              key={index}
              onClick={() => setActiveSolution(index)}
              className={`group text-left p-8 rounded-2xl border-2 transition-all duration-500 relative overflow-hidden ${activeSolution === index
                ? `border-transparent bg-linear-to-br ${solution.gradient} shadow-2xl scale-105`
                : "border-gray-200 hover:border-indigo/30 hover:shadow-xl bg-white"
                }`}
            >
              <div className={`mb-6 transition-all duration-300 ${activeSolution === index ? "text-white" : "text-gray-400 group-hover:text-indigo"
                }`}>
                {solution.icon}
              </div>
              <h3 className={`font-bold text-xl mb-3 transition-colors ${activeSolution === index ? "text-white" : "text-gray-900 group-hover:text-indigo"
                }`}>
                {solution.title}
              </h3>
              <p className={`text-sm transition-colors ${activeSolution === index ? "text-white/90" : "text-gray-600"
                }`}>
                {solution.description}
              </p>
            </button>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="p-12 lg:p-16">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-br ${solutions[activeSolution].gradient} text-white mb-8 shadow-xl`}>
                {solutions[activeSolution].icon}
              </div>

              <h3 className="text-4xl font-bold mb-6 text-gray-900">
                {solutions[activeSolution].title}
              </h3>

              <p className="text-gray-600 leading-relaxed text-lg mb-10">
                {solutions[activeSolution].description}
              </p>

              <div className="space-y-4 mb-10">
                {solutions[activeSolution].features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-4 group/item">
                    <div className={`w-6 h-6 rounded-lg bg-linear-to-br ${solutions[activeSolution].gradient} flex items-center justify-center shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform`}>
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <button className={`flex items-center gap-3 px-8 py-4 rounded-full bg-linear-to-r ${solutions[activeSolution].gradient} text-white font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300`}>
                <span className="uppercase tracking-wider text-sm">Explore Solution</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <div className={`p-12 lg:p-16 bg-linear-to-br ${solutions[activeSolution].gradient} text-white`}>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-8 text-white/80">
                Average Client Results
              </h4>
              <div className="space-y-8">
                {Object.entries(solutions[activeSolution].metrics).map(([key, value], i) => (
                  <div key={i} className="group/metric">
                    <div className="flex justify-between items-end mb-3">
                      <span className="text-base capitalize font-medium text-white/90">{key.replace('_', ' ')}</span>
                      <span className="text-4xl font-bold">{value}</span>
                    </div>
                    <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-white rounded-full transition-all duration-1000 shadow-lg"
                        style={{ width: `${75 * 25}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-white/20">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full bg-white border-2 border-current"></div>
                    ))}
                  </div>
                  <div className="text-sm">
                    <div className="font-bold">120+ clients achieved this</div>
                    <div className="text-white/80">Join them today</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- Industries ---------- */
const Industries = () => {
  const industries = [
    {
      icon: <Briefcase className="w-7 h-7" />,
      name: "Professional Services",
      description: "Consulting, legal, accounting firms",
      clients: "45+",
      growth: "62%",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Globe className="w-7 h-7" />,
      name: "Technology & SaaS",
      description: "Software companies and startups",
      clients: "38+",
      growth: "89%",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <PieChart className="w-7 h-7" />,
      name: "E-commerce & Retail",
      description: "Online and physical retailers",
      clients: "52+",
      growth: "71%",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: <Target className="w-7 h-7" />,
      name: "Manufacturing",
      description: "Small to mid-size operations",
      clients: "29+",
      growth: "54%",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: <Lightbulb className="w-7 h-7" />,
      name: "Marketing & Creative",
      description: "Agencies, studios, and creators",
      clients: "34+",
      growth: "67%",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: <Shield className="w-7 h-7" />,
      name: "Healthcare Services",
      description: "Private practices and providers",
      clients: "41+",
      growth: "48%",
      gradient: "from-teal-500 to-cyan-500"
    }
  ];

  return (
    <section id="industries" className="py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.05),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.05),transparent_50%)]"></div>

      <div className="max-w-350 mx-auto px-8 relative z-10">
        <div className="text-center mb-20">
          <span className="inline-block bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-4">
            Industries We Transform
          </span>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-linear-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Deep Expertise Across Sectors
          </h2>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            Proven strategies tailored to your industry unique challenges
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-500 overflow-hidden"
            >
              <div className={`absolute inset-0 bg-linear-to-br ${industry.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-2xl bg-linear-to-br ${industry.gradient} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                  {industry.icon}
                </div>

                <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-white transition-colors">
                  {industry.name}
                </h3>

                <p className="text-gray-600 mb-8 leading-relaxed group-hover:text-white/90 transition-colors">
                  {industry.description}
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-gray-200 group-hover:border-white/20">
                  <div>
                    <div className="text-3xl font-bold text-indigo group-hover:text-white transition-colors">{industry.clients}</div>
                    <div className="text-xs text-gray-500 group-hover:text-white/70 uppercase tracking-wider font-medium transition-colors">Clients</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-indigo group-hover:text-white transition-colors">{industry.growth}</div>
                    <div className="text-xs text-gray-500 group-hover:text-white/70 uppercase tracking-wider font-medium transition-colors">Avg Growth</div>
                  </div>
                </div>

                <div className="mt-6">
                  <button className="flex items-center gap-2 text-indigo group-hover:text-white font-medium transition-colors">
                    <span className="text-sm">Learn more</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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

/* ---------- Case Studies ---------- */
const CaseStudies = () => {
  const [activeCase, setActiveCase] = useState(0);

  const cases = [
    {
      company: "TechFlow Solutions",
      industry: "SaaS",
      logo: "TF",
      challenge: "Struggling with 45% monthly churn and stagnant MRR of $80K",
      solution: "Implemented customer success framework, restructured pricing, and optimized onboarding",
      results: [
        { metric: "MRR Growth", value: "+156%", period: "12 months", icon: <TrendingUp /> },
        { metric: "Churn Reduction", value: "-68%", period: "6 months", icon: <Shield /> },
        { metric: "Customer LTV", value: "+210%", period: "Overall", icon: <DollarSign /> }
      ],
      quote: "banki didn't just consult - they rolled up their sleeves and transformed our entire business model. We're now on track for Series A.",
      author: "Sarah Chen",
      role: "CEO & Founder",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      company: "Meridian Manufacturing",
      industry: "Manufacturing",
      logo: "MM",
      challenge: "Inefficient operations with 12% profit margins and high waste",
      solution: "Complete process optimization, supply chain restructuring, and automation implementation",
      results: [
        { metric: "Profit Margin", value: "+34%", period: "18 months", icon: <BarChart3 /> },
        { metric: "Production Time", value: "-42%", period: "9 months", icon: <Clock /> },
        { metric: "Waste Reduction", value: "-55%", period: "12 months", icon: <Target /> }
      ],
      quote: "They turned our operation from barely profitable to industry-leading. The ROI was 10x what we invested.",
      author: "Michael Torres",
      role: "Operations Director",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      company: "Bloom Marketing",
      industry: "Creative Agency",
      logo: "BM",
      challenge: "Unable to scale team past 15 people while maintaining quality and culture",
      solution: "Built scalable processes, talent development program, and operational frameworks",
      results: [
        { metric: "Team Growth", value: "+180%", period: "24 months", icon: <Users /> },
        { metric: "Revenue/Employee", value: "+92%", period: "18 months", icon: <TrendingUp /> },
        { metric: "Client Retention", value: "97%", period: "Current", icon: <Star /> }
      ],
      quote: "They helped us build a machine that could scale without losing our soul. We're now a 50-person agency with the culture of a 10-person shop.",
      author: "Emma Rodriguez",
      role: "Founder & Creative Director",
      gradient: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <section id="case-studies" className="py-32 bg-linear-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-350 mx-auto px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-4">
            Success Stories
          </span>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-linear-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Real Growth, Real Results
          </h2>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            See how we have helped SMEs achieve exponential growth
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {cases.map((c, index) => (
            <button
              key={index}
              onClick={() => setActiveCase(index)}
              className={`group px-8 py-4 rounded-full transition-all duration-300 font-bold flex items-center gap-3 ${activeCase === index
                ? `bg-linear-to-r ${c.gradient} text-white shadow-2xl scale-105`
                : "bg-white text-gray-600 hover:shadow-lg border-2 border-gray-200"
                }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${activeCase === index ? "bg-white/20" : `bg-linear-to-r ${c.gradient} text-white`
                }`}>
                {c.logo}
              </div>
              {c.company}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
          <div className="grid lg:grid-cols-5 gap-0">
            <div className="lg:col-span-3 p-12 lg:p-16">
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-16 h-16 rounded-2xl bg-linear-to-br ${cases[activeCase].gradient} flex items-center justify-center text-white text-2xl font-bold shadow-xl`}>
                  {cases[activeCase].logo}
                </div>
                <div>
                  <h3 className="text-4xl font-bold text-gray-900">
                    {cases[activeCase].company}
                  </h3>
                  <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-linear-to-r ${cases[activeCase].gradient} text-white`}>
                    {cases[activeCase].industry}
                  </span>
                </div>
              </div>

              <div className="space-y-8 mb-10">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-1 bg-red-500 rounded-full"></div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                      The Challenge
                    </h4>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {cases[activeCase].challenge}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-1 bg-blue-500 rounded-full"></div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                      Our Solution
                    </h4>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {cases[activeCase].solution}
                  </p>
                </div>
              </div>

              <div className={`relative bg-linear-to-br ${cases[activeCase].gradient} rounded-2xl p-8 text-white overflow-hidden`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                <div className="relative z-10">
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-white text-white" />
                    ))}
                  </div>
                  <p className="text-xl italic mb-6 leading-relaxed">
                  &quot;{cases[activeCase].quote}&quot;
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/20 border-2 border-white"></div>
                    <div>
                      <div className="font-bold text-lg">{cases[activeCase].author}</div>
                      <div className="text-white/80 text-sm">{cases[activeCase].role}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 bg-gray-50 p-12 lg:p-16">
              <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-10">
                Key Metrics
              </h4>

              <div className="space-y-10">
                {cases[activeCase].results.map((result, i) => (
                  <div key={i} className="group/result">
                    <div className={`w-14 h-14 rounded-2xl bg-linear-to-br ${cases[activeCase].gradient} flex items-center justify-center text-white mb-4 shadow-lg group-hover/result:scale-110 transition-transform`}>
                      {result.icon}
                    </div>
                    <div className="text-gray-700 font-semibold mb-2">{result.metric}</div>
                    <div className="text-5xl font-bold text-gray-900 mb-3">{result.value}</div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      <span>{result.period}</span>
                    </div>
                    {i < cases[activeCase].results.length - 1 && (
                      <div className="mt-8 h-px bg-gray-200"></div>
                    )}
                  </div>
                ))}
              </div>

              <button className={`w-full mt-12 py-4 rounded-xl bg-linear-to-r ${cases[activeCase].gradient} text-white font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300`}>
                <span className="uppercase tracking-wider text-sm">Read Full Case Study</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- Resources ---------- */
const Resources = () => {
  const resources = [
    {
      type: "Guide",
      icon: <FileText className="w-6 h-6" />,
      title: "The SME Growth Playbook",
      description: "Complete guide to scaling from $1M to $10M ARR",
      downloads: "2.4K",
      time: "15 min read",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      type: "Webinar",
      icon: <PlayCircle className="w-6 h-6" />,
      title: "Building Scalable Operations",
      description: "Live workshop on creating growth-ready systems",
      downloads: "1.8K",
      time: "45 min",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      type: "Template",
      icon: <BarChart3 className="w-6 h-6" />,
      title: "KPI Dashboard Template",
      description: "Track metrics that matter with our framework",
      downloads: "3.1K",
      time: "Ready to use",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      type: "Article",
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Building Leadership Teams",
      description: "When and how to hire senior talent effectively",
      downloads: "1.2K",
      time: "8 min read",
      gradient: "from-orange-500 to-red-500"
    },
    {
      type: "Calculator",
      icon: <DollarSign className="w-6 h-6" />,
      title: "Growth Capacity Assessment",
      description: "Evaluate if you're ready for the next stage",
      downloads: "2.9K",
      time: "5 min",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      type: "Checklist",
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Pre-Scale Readiness Audit",
      description: "25-point checklist before scaling big",
      downloads: "2.2K",
      time: "10 min",
      gradient: "from-teal-500 to-cyan-500"
    }
  ];

  return (
    <section id="resources" className="py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.05),transparent_50%)]"></div>

      <div className="max-w-350 mx-auto px-8 relative z-10">
        <div className="text-center mb-20">
          <span className="inline-block bg-yellow-100 text-yellow-600 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-4">
            Free Resources
          </span>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-linear-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Tools to Accelerate Growth
          </h2>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            Proven frameworks and insights used by 250+ successful SMEs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resources.map((resource, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-500 cursor-pointer relative overflow-hidden"
            >
              <div className={`absolute inset-0 bg-linear-to-br ${resource.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-linear-to-r ${resource.gradient} text-white`}>
                    {resource.type}
                  </span>
                  <div className={`w-12 h-12 rounded-xl bg-linear-to-br ${resource.gradient} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                    {resource.icon}
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-indigo transition-colors">
                  {resource.title}
                </h3>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {resource.description}
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Downloads</div>
                    <div className="text-lg font-bold text-gray-900">{resource.downloads}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-500 mb-1">Duration</div>
                    <div className="text-lg font-bold text-gray-900">{resource.time}</div>
                  </div>
                </div>

                <button className="mt-6 w-full py-3 border-2 border-gray-200 rounded-xl text-gray-700 font-medium hover:border-indigo hover:text-indigo transition-all flex items-center justify-center gap-2 group/btn">
                  <span>Download Free</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="bg-linear-to-r from-indigo to-purple-600 text-white px-12 py-5 rounded-full font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300">
            <span className="uppercase tracking-wider text-sm">Explore All Resources</span>
          </button>
        </div>
      </div>
    </section>
  );
};

/* ---------- Why Us ---------- */
const WhyUs = () => {
  const reasons = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "SME-Focused Approach",
      description: "Unlike big consultancies, we understand the unique challenges of growing businesses",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Execution Over Theory",
      description: "We don't just advise - we roll up our sleeves and implement alongside you",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Data-Driven Results",
      description: "Every strategy backed by metrics, every decision tracked and optimized",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Long-Term Partnership",
      description: "We're invested in your success, not just a one-time engagement",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="about" className="py-32 bg-linear-to-br from-gray-50 to-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-150 h-150 bg-indigo/5 rounded-full blur-3xl"></div>

      <div className="max-w-350 mx-auto px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="inline-block bg-indigo/10 text-indigo px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
              Why banki
            </span>

            <h2 className="text-5xl md:text-6xl font-bold mb-8 bg-linear-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Built for SMEs,
              <br />By People Who have
              <br />Scaled SMEs
            </h2>

            <p className="text-xl text-gray-600 leading-relaxed mb-12">
              We are not a traditional consultancy. We are former founders, operators, and executives who have been in your shoes and know exactly what it takes to scale.
            </p>

            <div className="space-y-6">
              {reasons.map((reason, i) => (
                <div key={i} className="group flex items-start gap-5 p-6 bg-white rounded-2xl border-2 border-gray-100 hover:border-transparent hover:shadow-xl transition-all duration-300">
                  <div className={`w-14 h-14 rounded-xl bg-linear-to-br ${reason.gradient} flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform shadow-lg`}>
                    {reason.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-2">{reason.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-br from-indigo/20 to-purple-500/20 rounded-3xl blur-3xl"></div>
            <div className="relative bg-linear-to-br from-indigo to-purple-600 rounded-3xl p-12 text-white shadow-2xl">
              <Briefcase className="w-16 h-16 mb-8 text-white/90" />

              <div className="space-y-8">
                <div>
                  <div className="text-6xl font-bold mb-2">250+</div>
                  <div className="text-white/80">SMEs Successfully Scaled</div>
                </div>

                <div className="h-px bg-white/20"></div>

                <div>
                  <div className="text-6xl font-bold mb-2">$2.4B</div>
                  <div className="text-white/80">Total Revenue Generated</div>
                </div>

                <div className="h-px bg-white/20"></div>

                <div>
                  <div className="text-6xl font-bold mb-2">89%</div>
                  <div className="text-white/80">Average Growth Rate</div>
                </div>
              </div>

              <div className="mt-10 pt-10 border-t border-white/20">
                <p className="text-lg leading-relaxed text-white/90">
                &quot;We bring enterprise-level thinking and execution to growing businesses that need clarity, speed, and results.&quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- Process ---------- */
const Process = () => {
  const steps = [
    {
      step: "01",
      title: "Discovery",
      desc: "Deep dive into your business, challenges, and opportunities",
      //icon: <Search className="w-6 h-6" />,
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      step: "02",
      title: "Strategy",
      desc: "Custom growth roadmap with clear milestones and KPIs",
      icon: <Target className="w-6 h-6" />,
      gradient: "from-purple-500 to-pink-500"
    },
    {
      step: "03",
      title: "Execute",
      desc: "Hands-on implementation with your team",
      icon: <Rocket className="w-6 h-6" />,
      gradient: "from-green-500 to-emerald-500"
    },
    {
      step: "04",
      title: "Scale",
      desc: "Optimize, iterate, and achieve sustainable growth",
      icon: <TrendingUp className="w-6 h-6" />,
      gradient: "from-orange-500 to-red-500"
    },
  ];

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[4rem_4rem]"></div>

      <div className="max-w-350 mx-auto px-8 relative z-10">
        <div className="text-center mb-20">
          <span className="inline-block bg-indigo/10 text-indigo px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-4">
            Our Process
          </span>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-linear-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Simple, Structured, Effective
          </h2>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            A proven 4-step methodology refined through 250+ successful engagements
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <div key={s.step} className="group relative">
              <div className="bg-white rounded-2xl p-10 border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-500 h-full">
                <div className={`absolute -top-4 -left-4 w-12 h-12 rounded-xl bg-linear-to-br ${s.gradient} text-white flex items-center justify-center font-bold shadow-xl`}>
                  {s.step}
                </div>

                <div className={`w-16 h-16 rounded-2xl bg-linear-to-br ${s.gradient} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                  {s.icon}
                </div>

                <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-indigo transition-colors">
                  {s.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {s.desc}
                </p>
              </div>

              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-linear-to-r from-gray-300 to-transparent"></div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="bg-linear-to-r from-indigo to-purple-600 text-white px-12 py-5 rounded-full font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300">
            <span className="uppercase tracking-wider text-sm">Start Your Journey</span>
          </button>
        </div>
      </div>
    </section>
  );
};

/* ---------- Results ---------- */
const Results = () => {
  const testimonials = [
    {
      quote: "banki helped us grow revenue by 156% while actually improving our work-life balance. They're not just consultants - they're partners.",
      author: "Daniel Foster",
      role: "Founder, B2B SaaS",
      company: "TechFlow",
      avatar: "DF",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      quote: "The ROI was 10x our investment within the first year. They transformed our operations from chaotic to world-class.",
      author: "Michael Torres",
      role: "Operations Director",
      company: "Meridian Mfg",
      avatar: "MT",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      quote: "They helped us scale from 15 to 50 people without losing our culture. That's the real magic.",
      author: "Emma Rodriguez",
      role: "Founder & CEO",
      company: "Bloom Marketing",
      avatar: "ER",
      gradient: "from-green-500 to-emerald-500"
    }
  ];

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-32 bg-linear-to-br from-gray-50 to-white relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-indigo/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-300 mx-auto px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="flex justify-center gap-1 mb-8">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-7 h-7 fill-yellow-400 text-yellow-400" />
            ))}
          </div>

          <div className="relative min-h-75 flex items-center justify-center">
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className={`absolute inset-0 transition-all duration-1000 ${activeTestimonial === i
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
                  }`}
              >
                <p className="text-3xl md:text-4xl font-light leading-relaxed mb-12 text-gray-900 italic">
                &quot;{testimonial.quote}&quot;
                </p>

                <div className="flex items-center justify-center gap-6">
                  <div className={`w-16 h-16 rounded-full bg-linear-to-br ${testimonial.gradient} flex items-center justify-center text-white font-bold text-xl shadow-xl`}>
                    {testimonial.avatar}
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-lg text-gray-900">{testimonial.author}</div>
                    <div className="text-gray-600">{testimonial.role}</div>
                    <div className="text-sm text-gray-500">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-12">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${activeTestimonial === i
                  ? "bg-indigo w-12"
                  : "bg-gray-300 hover:bg-gray-400"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- Contact ---------- */
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    revenue: "",
    challenge: "",
    message: ""
  });

  const handleSubmit = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    alert("Thank you! We'll be in touch within 24 hours.");
    setFormData({
      name: "",
      email: "",
      company: "",
      revenue: "",
      challenge: "",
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
    <section id="contact" className="py-32 bg-white relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(99,102,241,0.1),transparent_50%)]"></div>

      <div className="max-w-350 mx-auto px-8 relative z-10">
        <div className="grid lg:grid-cols-5 gap-16">
          <div className="lg:col-span-2">
            <span className="inline-block bg-indigo/10 text-indigo px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
              Get Started
            </span>

            <h2 className="text-5xl md:text-6xl font-bold mb-8 bg-linear-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Lets Scale
              <br />Your Business
            </h2>

            <p className="text-xl text-gray-600 leading-relaxed mb-12">
              Schedule a free 30-minute consultation to discuss your growth challenges and opportunities.
            </p>

            <div className="space-y-6 mb-12">
              {[
                { icon: <Phone />, title: "Phone", info: "(555) 789-0123", sub: "Mon-Fri 9AM-6PM EST", gradient: "from-blue-500 to-cyan-500" },
                { icon: <Mail />, title: "Email", info: "growth@banki.com", sub: "Response within 24hrs", gradient: "from-purple-500 to-pink-500" },
                { icon: <MapPin />, title: "Office", info: "456 Business Ave, Suite 300", sub: "San Francisco, CA 94105", gradient: "from-green-500 to-emerald-500" }
              ].map((contact, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl bg-linear-to-br ${contact.gradient} flex items-center justify-center text-white shrink-0 shadow-lg`}>
                    {contact.icon}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 mb-1">{contact.title}</div>
                    <div className="text-gray-700">{contact.info}</div>
                    <div className="text-sm text-gray-500">{contact.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-linear-to-br from-indigo to-purple-600 text-white p-8 rounded-2xl">
              <Award className="w-12 h-12 mb-4" />
              <h3 className="text-xl font-bold mb-3">Free Growth Assessment</h3>
              <p className="text-white/90 mb-6 leading-relaxed">
                30-minute strategy session to identify your biggest opportunities
              </p>
              <ul className="space-y-3 text-sm">
                {[
                  "Complete business analysis",
                  "Custom growth recommendations",
                  "No obligation or sales pressure"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 shrink-0" />
                    <span className="text-white/90">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-linear-to-br from-gray-50 to-white rounded-3xl p-12 border-2 border-gray-100 shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo focus:border-transparent outline-none transition text-gray-900"
                      placeholder="John Smith"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo focus:border-transparent outline-none transition text-gray-900"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-5 py-4 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo focus:border-transparent outline-none transition text-gray-900"
                    placeholder="Your Company Inc."
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Annual Revenue Range
                    </label>
                    <select
                      name="revenue"
                      value={formData.revenue}
                      onChange={handleChange}
                      className="w-full px-5 py-4 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo focus:border-transparent outline-none transition text-gray-900"
                    >
                      <option value="">Select range</option>
                      <option value="under1m">Under $1M</option>
                      <option value="1m-5m">$1M - $5M</option>
                      <option value="5m-10m">$5M - $10M</option>
                      <option value="10m-25m">$10M - $25M</option>
                      <option value="over25m">Over $25M</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Primary Challenge
                    </label>
                    <select
                      name="challenge"
                      value={formData.challenge}
                      onChange={handleChange}
                      className="w-full px-5 py-4 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo focus:border-transparent outline-none transition text-gray-900"
                    >
                      <option value="">Select challenge</option>
                      <option value="growth">Stagnant growth</option>
                      <option value="operations">Operational inefficiency</option>
                      <option value="team">Team scaling</option>
                      <option value="finance">Financial management</option>
                      <option value="strategy">Strategic direction</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Tell us about your goals *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-5 py-4 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo focus:border-transparent outline-none transition resize-none text-gray-900"
                    placeholder="What are your biggest challenges and goals for the next 12 months?"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-linear-to-r from-indigo to-purple-600 text-white py-5 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300"
                >
                  <span className="uppercase tracking-wider text-sm">
                    Request Free Consultation
                  </span>
                </button>

                <p className="text-xs text-gray-500 text-center leading-relaxed">
                  Your information is 100% confidential. We will respond within 24 hours and never share your data.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- CTA ---------- */
const CTA = () => (
  <section className="py-32 bg-linear-to-br from-indigo via-purple-600 to-indigo text-white text-center relative overflow-hidden">
    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMDUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>

    <div className="max-w-250 mx-auto px-8 relative z-10">
      <Sparkles className="w-16 h-16 mx-auto mb-8 text-yellow-300" />

      <h2 className="text-5xl md:text-6xl font-bold mb-8">
        Ready to 2-5x Your Business?
      </h2>

      <p className="text-2xl text-white/90 mb-12 leading-relaxed">
        Join 250+ SMEs who have achieved exponential growth with banki
      </p>

      <div className="flex flex-wrap justify-center gap-6">
        <button className="bg-white text-indigo px-12 py-5 rounded-full font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300">
          <span className="uppercase tracking-wider text-sm">Schedule Free Call</span>
        </button>

        <button className="border-2 border-white text-white px-12 py-5 rounded-full font-bold hover:bg-white/10 transition-all duration-300">
          <span className="uppercase tracking-wider text-sm">View Case Studies</span>
        </button>
      </div>

      <div className="mt-16 flex flex-wrap justify-center items-center gap-8 text-white/80">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-5 h-5" />
          <span>No long-term contracts</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle className="w-5 h-5" />
          <span>Cancel anytime</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle className="w-5 h-5" />
          <span>Results guaranteed</span>
        </div>
      </div>
    </div>
  </section>
);

/* ---------- Footer ---------- */
const Footer = () => (
  <footer className="py-20 bg-gray-900 text-white">
    <div className="max-w-350 mx-auto px-8">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 text-xl font-bold tracking-[0.3em] mb-6">
            <Zap className="w-6 h-6 text-indigo" />
            banki
          </div>
          <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
            Helping ambitious SMEs achieve 2-5x growth through proven strategies, hands-on execution, and measurable results.
          </p>
          <div className="flex gap-4">
            {['LinkedIn', 'Twitter', 'Facebook'].map((social) => (
              <button key={social} className="w-10 h-10 rounded-full bg-gray-800 hover:bg-indigo transition-colors flex items-center justify-center">
                {social[0]}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-4">Quick Links</h3>
          <ul className="space-y-3 text-gray-400">
            {['Solutions', 'Industries', 'Case Studies', 'Resources', 'About', 'Contact'].map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} className="hover:text-white transition-colors">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4">Contact</h3>
          <ul className="space-y-3 text-gray-400">
            <li>(555) 789-0123</li>
            <li>growth@banki.com</li>
            <li>456 Business Ave<br />San Francisco, CA 94105</li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-gray-800 flex flex-wrap justify-between items-center gap-4 text-gray-400 text-sm">
        <p>© 2025 banki. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

/* ---------- Main ---------- */
export default function SMEPage() {
  return (
    <div className="font-sans antialiased">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
       
        }
        
        .text-indigo {
          color: #4f46e5;
        }
        .bg-indigo {
          background-color: #4f46e5;
        }
        .from-indigo {
          --tw-gradient-from: #4f46e5;
        }
        .to-indigo {
          --tw-gradient-to: #4f46e5;
        }
      `}</style>

      <Navigation />
      <Hero />
      <Solutions />
      <Industries />
      <CaseStudies />
      <Resources />
      <WhyUs />
      <Process />
      <Results />
      <Contact />
      <CTA />
      <Footer />
    </div>
  );
}