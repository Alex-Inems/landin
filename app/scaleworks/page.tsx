"use client";

import React, { useState } from "react";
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
  LineChart,
  PieChart,
  DollarSign,
  Clock,
  Award,
  Globe,
  Lightbulb,
  Rocket,
  MessageSquare,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  PlayCircle,
  FileText,
  Settings,
} from "lucide-react";

/* ---------- Navigation ---------- */
const Navigation = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-xl border-b">
      <div className="max-w-350 mx-auto px-8 py-5 flex justify-between items-center">
        <div className="text-lg tracking-[0.3em] font-medium text-indigo">
          SCALEWORKS
        </div>

        <div className="hidden md:flex gap-10 text-sm tracking-widest uppercase">
          {["Solutions", "Industries", "Case Studies", "Resources", "About", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className="hover:text-indigo transition-colors text-gray-400">
              {item}
            </a>
          ))}
        </div>

        <button className="hidden md:block bg-indigo text-white px-6 py-3 hover:bg-indigo/90 transition">
          <span className="tracking-widest text-xs uppercase">Get Started</span>
        </button>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden px-8 py-6 bg-white border-t space-y-4">
          {["Solutions", "Industries", "Case Studies", "Resources", "About", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className="block uppercase tracking-widest">
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

/* ---------- Hero ---------- */
const Hero = () => (
  <section className="pt-44 pb-32 bg-linear-to-br from-slate-50 to-white text-gray-400">
    <div className="max-w-350 mx-auto px-8 grid md:grid-cols-2 gap-20 items-center">
      <div>
        <span className="text-indigo tracking-[0.3em] uppercase text-xs">
          Built for SMEs
        </span>

        <h1 className="text-6xl md:text-7xl font-light leading-tight mt-6 mb-8">
          Scale Your Business
          <br /> With Confidence
        </h1>

        <p className="text-lg text-gray-600 max-w-xl leading-relaxed mb-12">
          We help small and medium enterprises grow sustainably through
          strategy, execution, and measurable outcomes.
        </p>

        <div className="flex gap-6">
          <button className="bg-indigo text-white px-10 py-4 hover:bg-indigo/90 transition">
            <span className="uppercase tracking-widest text-sm">
              Book Consultation
            </span>
          </button>

          <button className="group flex items-center gap-3 text-indigo">
            <span className="uppercase tracking-widest text-sm">
              View Results
            </span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      <div className="relative bg-white shadow-2xl rounded-2xl p-10">
        <div className="grid grid-cols-2 gap-8">
          {[
            { icon: <TrendingUp />, label: "Revenue Growth" },
            { icon: <Users />, label: "Customer Retention" },
            { icon: <BarChart3 />, label: "Data Insights" },
            { icon: <Shield />, label: "Operational Stability" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo/10 text-indigo flex items-center justify-center rounded-xl">
                {item.icon}
              </div>
              <p className="text-sm font-medium">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* ---------- Solutions ---------- */
const Solutions = () => {
  const [activeSolution, setActiveSolution] = useState(0);

  const solutions = [
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Growth Strategy",
      description: "Data-driven roadmaps for sustainable scaling",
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
    <section id="solutions" className="py-32 bg-white">
      <div className="max-w-350 mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-light mb-6 text-gray-900">
            Comprehensive Solutions
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            End-to-end support for every stage of your growth journey
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 mb-12">
          {solutions.map((solution, index) => (
            <button
              key={index}
              onClick={() => setActiveSolution(index)}
              className={`text-left p-6 rounded-xl border-2 transition-all ${activeSolution === index
                ? "border-indigo bg-indigo/5"
                : "border-gray-200 hover:border-indigo/30"
                }`}
            >
              <div className={`mb-4 ${activeSolution === index ? "text-indigo" : "text-gray-400"}`}>
                {solution.icon}
              </div>
              <h3 className="font-medium text-lg mb-2 text-gray-900">{solution.title}</h3>
              <p className="text-sm text-gray-600">{solution.description}</p>
            </button>
          ))}
        </div>

        <div className="bg-slate-50 rounded-2xl p-12">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-indigo/10 text-indigo flex items-center justify-center rounded-xl">
                  {solutions[activeSolution].icon}
                </div>
                <h3 className="text-3xl font-light text-gray-900">
                  {solutions[activeSolution].title}
                </h3>
              </div>

              <p className="text-gray-600 leading-relaxed mb-8">
                {solutions[activeSolution].description}
              </p>

              <div className="space-y-3">
                {solutions[activeSolution].features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-indigo shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <button className="mt-8 flex items-center gap-2 text-indigo hover:gap-4 transition-all">
                <span className="uppercase tracking-widest text-sm">Learn More</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h4 className="text-sm tracking-widest uppercase text-gray-500 mb-6">
                Average Results
              </h4>
              <div className="space-y-6">
                {Object.entries(solutions[activeSolution].metrics).map(([key, value]) => (
                  <div key={key}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm capitalize text-gray-600">{key}</span>
                      <span className="text-2xl font-light text-indigo">{value}</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo rounded-full transition-all duration-1000"
                        style={{ width: `${75  * 25}%` }}
                      />
                    </div>
                  </div>
                ))}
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
      icon: <Briefcase className="w-6 h-6" />,
      name: "Professional Services",
      description: "Consulting, legal, accounting, and advisory firms",
      clients: "45+ firms",
      avgGrowth: "62%"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      name: "Technology & SaaS",
      description: "Software companies and tech startups",
      clients: "38+ companies",
      avgGrowth: "89%"
    },
    {
      icon: <PieChart className="w-6 h-6" />,
      name: "E-commerce & Retail",
      description: "Online and brick-and-mortar retailers",
      clients: "52+ businesses",
      avgGrowth: "71%"
    },
    {
      icon: <Target className="w-6 h-6" />,
      name: "Manufacturing",
      description: "Small to mid-size manufacturing operations",
      clients: "29+ facilities",
      avgGrowth: "54%"
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      name: "Marketing & Creative",
      description: "Agencies, studios, and creative businesses",
      clients: "34+ agencies",
      avgGrowth: "67%"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      name: "Healthcare Services",
      description: "Private practices and healthcare providers",
      clients: "41+ practices",
      avgGrowth: "48%"
    }
  ];

  return (
    <section id="industries" className="py-32 bg-slate-50">
      <div className="max-w-350 mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-light mb-6 text-gray-900">
            Industries We Serve
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Deep expertise across multiple sectors with proven results
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 hover:shadow-xl transition-all group cursor-pointer"
            >
              <div className="w-14 h-14 bg-indigo/10 text-indigo flex items-center justify-center rounded-xl mb-6 group-hover:bg-indigo group-hover:text-white transition-all">
                {industry.icon}
              </div>

              <h3 className="text-xl font-medium mb-3 text-gray-900 group-hover:text-indigo transition-colors">
                {industry.name}
              </h3>

              <p className="text-gray-600 mb-6 leading-relaxed">
                {industry.description}
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                <div>
                  <div className="text-2xl font-light text-indigo">{industry.clients}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Clients</div>
                </div>
                <div>
                  <div className="text-2xl font-light text-indigo">{industry.avgGrowth}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Avg Growth</div>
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
      challenge: "Struggling with customer churn and stagnant MRR",
      solution: "Implemented customer success framework and pricing optimization",
      results: [
        { metric: "MRR Growth", value: "+156%", period: "12 months" },
        { metric: "Churn Reduction", value: "-68%", period: "6 months" },
        { metric: "Customer LTV", value: "+210%", period: "Overall" }
      ],
      quote: "SCALEWORKS transformed our business model and gave us a clear path to profitability.",
      author: "Sarah Chen, CEO"
    },
    {
      company: "Meridian Manufacturing",
      industry: "Manufacturing",
      challenge: "Inefficient operations leading to thin margins",
      solution: "Process optimization and supply chain restructuring",
      results: [
        { metric: "Profit Margin", value: "+34%", period: "18 months" },
        { metric: "Production Time", value: "-42%", period: "9 months" },
        { metric: "Waste Reduction", value: "-55%", period: "12 months" }
      ],
      quote: "We're now operating at peak efficiency with margins we never thought possible.",
      author: "Michael Torres, Operations Director"
    },
    {
      company: "Bloom Marketing",
      industry: "Agency",
      challenge: "Unable to scale team while maintaining quality",
      solution: "Built scalable processes and talent development program",
      results: [
        { metric: "Team Growth", value: "+180%", period: "24 months" },
        { metric: "Revenue per Employee", value: "+92%", period: "18 months" },
        { metric: "Client Retention", value: "97%", period: "Current" }
      ],
      quote: "They helped us build a machine that could scale without sacrificing our culture.",
      author: "Emma Rodriguez, Founder"
    }
  ];

  return (
    <section id="case-studies" className="py-32 bg-white">
      <div className="max-w-350 mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-light mb-6 text-gray-900">
            Success Stories
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Real businesses, real growth, real results
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {cases.map((c, index) => (
            <button
              key={index}
              onClick={() => setActiveCase(index)}
              className={`px-8 py-3 rounded-full transition-all ${activeCase === index
                ? "bg-indigo text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
            >
              {c.company}
            </button>
          ))}
        </div>

        <div className="bg-linear-to-br from-slate-50 to-white rounded-2xl p-12 border">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <span className="inline-block bg-indigo/10 text-indigo px-4 py-2 rounded-full text-sm mb-6">
                {cases[activeCase].industry}
              </span>

              <h3 className="text-4xl font-light mb-6 text-gray-900">
                {cases[activeCase].company}
              </h3>

              <div className="space-y-6 mb-8">
                <div>
                  <h4 className="text-sm tracking-widest uppercase text-gray-500 mb-2">
                    The Challenge
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    {cases[activeCase].challenge}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm tracking-widest uppercase text-gray-500 mb-2">
                    Our Solution
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    {cases[activeCase].solution}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-8 border-l-4 border-indigo">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-indigo text-indigo" />
                  ))}
                </div>
                <p className="text-lg italic text-gray-700 mb-4">
                &quot;{cases[activeCase].quote}&quot;
                </p>
                <p className="text-sm text-gray-600">— {cases[activeCase].author}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h4 className="text-sm tracking-widest uppercase text-gray-500 mb-8">
                Key Results
              </h4>

              <div className="space-y-8">
                {cases[activeCase].results.map((result, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-baseline mb-3">
                      <span className="text-gray-700 font-medium">{result.metric}</span>
                      <span className="text-3xl font-light text-indigo">{result.value}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock className="w-3 h-3" />
                      {result.period}
                    </div>
                    {i < cases[activeCase].results.length - 1 && (
                      <div className="mt-6 h-px bg-gray-200" />
                    )}
                  </div>
                ))}
              </div>

              <button className="w-full mt-8 border-2 border-indigo text-indigo py-3 hover:bg-indigo hover:text-white transition-all">
                <span className="uppercase tracking-widest text-sm">View Full Case Study</span>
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
      icon: <FileText className="w-5 h-5" />,
      title: "The SME Growth Playbook",
      description: "A comprehensive guide to scaling your business from $1M to $10M",
      downloads: "2.4K",
      time: "15 min read"
    },
    {
      type: "Webinar",
      icon: <PlayCircle className="w-5 h-5" />,
      title: "Building Scalable Operations",
      description: "Live workshop on creating systems that grow with your business",
      downloads: "1.8K",
      time: "45 min watch"
    },
    {
      type: "Template",
      icon: <BarChart3 className="w-5 h-5" />,
      title: "KPI Dashboard Template",
      description: "Track the metrics that matter with our proven framework",
      downloads: "3.1K",
      time: "Ready to use"
    },
    {
      type: "Article",
      icon: <Lightbulb className="w-5 h-5" />,
      title: "Hiring Your First Leadership Team",
      description: "When and how to bring in senior talent to scale effectively",
      downloads: "1.2K",
      time: "8 min read"
    },
    {
      type: "Calculator",
      icon: <DollarSign className="w-5 h-5" />,
      title: "Growth Capacity Assessment",
      description: "Evaluate if your business is ready for the next stage",
      downloads: "2.9K",
      time: "5 min"
    },
    {
      type: "Checklist",
      icon: <CheckCircle className="w-5 h-5" />,
      title: "Pre-Scale Readiness Audit",
      description: "25-point checklist before making your next big move",
      downloads: "2.2K",
      time: "10 min"
    }
  ];

  return (
    <section id="resources" className="py-32 bg-slate-50">
      <div className="max-w-350 mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-light mb-6 text-gray-900">
            Free Resources
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Proven tools and insights to accelerate your growth
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 hover:shadow-xl transition-all group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="bg-indigo/10 text-indigo px-3 py-1 rounded-full text-xs uppercase tracking-wider">
                  {resource.type}
                </span>
                <div className="w-10 h-10 bg-gray-100 text-gray-400 flex items-center justify-center rounded-lg group-hover:bg-indigo group-hover:text-white transition-all">
                  {resource.icon}
                </div>
              </div>

              <h3 className="text-xl font-medium mb-3 text-gray-900 group-hover:text-indigo transition-colors">
                {resource.title}
              </h3>

              <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                {resource.description}
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                <div className="text-sm text-gray-500">{resource.time}</div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">{resource.downloads} downloads</span>
                  <ArrowRight className="w-4 h-4 text-indigo group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-indigo text-white px-10 py-4 hover:bg-indigo/90 transition">
            <span className="uppercase tracking-widest text-sm">Browse All Resources</span>
          </button>
        </div>
      </div>
    </section>
  );
};

/* ---------- Why Us ---------- */
const WhyUs = () => {
  const points = [
    "Tailored strategies for SMEs",
    "Execution focused approach",
    "Transparent metrics and KPIs",
    "Long term partnership mindset",
  ];

  return (
    <section className="py-32 bg-white text-gray-400">
      <div className="max-w-300 mx-auto px-8 grid md:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-5xl font-light mb-8">
            Why SMEs Choose Us
          </h2>
          <p className="text-gray-600 mb-10 leading-relaxed">
            Unlike generic agencies, we work closely with founders and
            leadership teams to solve real operational and growth challenges.
          </p>

          <ul className="space-y-4">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <CheckCircle className="text-indigo w-5 h-5" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-slate-50 p-12 rounded-2xl">
          <Briefcase className="w-10 h-10 text-indigo mb-6" />
          <p className="text-lg leading-relaxed">
            We bring enterprise-level thinking and execution to growing
            businesses that need clarity, speed, and results.
          </p>
        </div>
      </div>
    </section>
  );
};

/* ---------- Process ---------- */
const Process = () => {
  const steps = [
    { step: "01", title: "Assess", desc: "Deep business analysis" },
    { step: "02", title: "Plan", desc: "Clear growth roadmap" },
    { step: "03", title: "Execute", desc: "Hands-on implementation" },
    { step: "04", title: "Scale", desc: "Sustainable expansion" },
  ];

  return (
    <section className="py-32 bg-slate-50 text-gray-400">
      <div className="max-w-350 mx-auto px-8">
        <div className="text-center mb-24">
          <h2 className="text-5xl font-light mb-6">
            Our Process
          </h2>
          <p className="text-gray-600">
            Simple, structured, and outcome driven
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-12">
          {steps.map((s) => (
            <div key={s.step} className="bg-white p-10 rounded-xl shadow-sm">
              <span className="text-indigo tracking-widest text-sm">
                {s.step}
              </span>
              <h3 className="text-2xl font-light mt-4 mb-3">
                {s.title}
              </h3>
              <p className="text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------- Results ---------- */
const Results = () => (
  <section className="py-32 bg-white text-gray-400">
    <div className="max-w-300 mx-auto px-8 text-center">
      <div className="flex justify-center gap-1 mb-8">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-indigo text-indigo" />
        ))}
      </div>

      <p className="text-2xl md:text-3xl font-light leading-relaxed mb-10">
      &quot;SCALEWORKS helped us grow revenue by 42% while improving operational
        clarity across teams.&quot;
      </p>

      <p className="tracking-widest uppercase text-indigo text-sm">
        Daniel Foster
      </p>
      <p className="text-gray-500 text-sm">
        Founder, B2B Services Company
      </p>
    </div>
  </section>
);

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
    <section id="contact" className="py-32 bg-white">
      <div className="max-w-350 mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-5xl font-light mb-6 text-gray-900">
              Lets Talk Growth
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-12">
              Schedule a free consultation to discuss your business goals and how we can help you achieve them.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-indigo/10 text-indigo flex items-center justify-center rounded-xl shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-medium mb-1 text-gray-900">Phone</h3>
                  <p className="text-gray-600">(555) 789-0123</p>
                  <p className="text-sm text-gray-500">Mon-Fri 9AM-6PM EST</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-indigo/10 text-indigo flex items-center justify-center rounded-xl shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-medium mb-1 text-gray-900">Email</h3>
                  <p className="text-gray-600">growth@SCALEWORKS.com</p>
                  <p className="text-sm text-gray-500">We respond within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-indigo/10 text-indigo flex items-center justify-center rounded-xl shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-medium mb-1 text-gray-900">Office</h3>
                  <p className="text-gray-600">456 Business Ave, Suite 300</p>
                  <p className="text-gray-600">San Francisco, CA 94105</p>
                </div>
              </div>
            </div>

            <div className="bg-linear-to-br from-indigo to-indigo/90 text-white p-8 rounded-xl">
              <Award className="w-10 h-10 mb-4" />
              <h3 className="text-xl font-medium mb-3">Free Growth Assessment</h3>
              <p className="text-white/90 mb-6">
                Get a complimentary 30-minute strategy session to identify your biggest growth opportunities.
              </p>
              <ul className="space-y-2 text-sm text-white/80">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Business analysis & bottleneck identification
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Custom growth recommendations
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  No obligation or sales pressure
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo focus:border-transparent outline-none transition"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo focus:border-transparent outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo focus:border-transparent outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Annual Revenue Range
                </label>
                <select
                  name="revenue"
                  value={formData.revenue}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo focus:border-transparent outline-none transition"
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
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Primary Challenge
                </label>
                <select
                  name="challenge"
                  value={formData.challenge}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo focus:border-transparent outline-none transition"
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

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tell us about your goals *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo focus:border-transparent outline-none transition resize-none"
                  placeholder="What are your biggest growth challenges and goals for the next 12 months?"
                />

              </div>

              <button
                type="submit"
                className="w-full bg-indigo text-white py-4 rounded-lg hover:bg-indigo/90 transition"
              >
                <span className="uppercase tracking-widest text-sm">
                  Request Free Consultation
                </span>
              </button>

              <p className="text-xs text-gray-500 text-center">
                Your information is 100% confidential. We will never share your data.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- CTA ---------- */
const CTA = () => (
  <section className="py-32 bg-indigo text-white text-center">
    <h2 className="text-5xl font-light mb-8">
      Ready to Scale Smarter?
    </h2>
    <p className="text-lg text-white/80 mb-12">
      Lets build a growth plan that fits your business.
    </p>
    <button className="bg-white text-indigo px-12 py-5 hover:bg-gray-100 transition">
      <span className="uppercase tracking-widest text-sm">
        Schedule a Call
      </span>
    </button>
  </section>
);

/* ---------- Footer ---------- */
const Footer = () => (
  <footer className="py-16 bg-gray-900 text-white text-center">
    <p className="tracking-[0.3em] mb-4">SCALEWORKS</p>
    <p className="text-white/40 text-sm">
      © 2025 SCALEWORKS. Growth for modern SMEs.
    </p>
  </footer>
);

/* ---------- Main ---------- */
export default function SMEPage() {
  return (
    <div className="font-sans">
      <style jsx global>{`
        .text-indigo {
          color: #4f46e5;
        }
        .bg-indigo {
          background-color: #4f46e5;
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