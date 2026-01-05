"use client";

import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Instagram,
  ArrowRight,
  Star,
  Sparkles,
  Droplets,
  Heart,
  Leaf,
  Shield,
  Award,
  Package,
  Users,
  BookOpen,
} from "lucide-react";

/* ---------- Navigation ---------- */
type NavigationProps = {
  onLoginClick: () => void;
  isLoggedIn: boolean;
  username: string | null;
  onLogout: () => void;
};

const Navigation = ({
  onLoginClick,
  isLoggedIn,
  username,
  onLogout,
}: NavigationProps) => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
        <div className="text-xl tracking-[0.35em] text-rose flex items-center gap-2">
          <Sparkles className="w-5 h-5" />
          LUMIÈRE
        </div>

        <div className="hidden md:flex gap-10 text-sm tracking-widest uppercase">
          {["Products", "Rituals", "About", "Results"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-gray-700 hover:text-rose transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              {username && (
                <span className="text-sm text-gray-700 hidden md:block">
                  Hello, {username}
                </span>
              )}
              <button
                onClick={onLogout}
                className="text-xs tracking-widest uppercase text-gray-500 hover:text-rose transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              className="text-sm tracking-widest uppercase text-gray-700 hover:text-rose transition-colors"
            >
              Login
            </button>
          )}

          <button
            className="md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t px-8 py-6 space-y-4">
          {["Products", "Rituals", "About", "Results"].map((item) => (
            <a
              key={item}
              href="#"
              className="block text-sm tracking-widest uppercase text-gray-800"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};


type LoginModalProps = {
  show: boolean;
  onClose: () => void;
  onLogin: (username: string) => void;
};


/* ---------- Login Modal ---------- */
const LoginModal = ({ show, onClose, onLogin }: LoginModalProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = () => {
    if (email.includes("@") && password.length > 0) {
      const username = email.split("@")[0];
      onLogin(username);
      setEmail("");
      setPassword("");
    }
  };

  if (!show) return null;

 
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-3xl max-w-md w-full mx-4 overflow-hidden shadow-2xl">
        <div className="relative h-32 bg-linear-to-br from-rose-100 to-rose-50 flex items-center justify-center">
          <Heart className="w-12 h-12 text-rose" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8">
          <h3 className="text-3xl font-light mb-2 text-gray-800 text-center">
            {isSignup ? "Create Account" : "Welcome Back"}
          </h3>
          <p className="text-gray-600 mb-8 text-center text-sm">
            {isSignup ? "Join the Lumière family" : "Sign in to your account"}
          </p>

          <div className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-rose"
            />

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="Password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-rose"
            />

            <button
              onClick={handleSubmit}
              className="w-full bg-rose text-white py-3 rounded-lg hover:opacity-90 transition tracking-widest uppercase text-sm"
            >
              {isSignup ? "Sign Up" : "Sign In"}
            </button>

            <button
              onClick={() => setIsSignup(!isSignup)}
              className="w-full text-sm text-gray-600 hover:text-rose transition-colors"
            >
              {isSignup ? "Already have an account? Sign in" : "New to Lumière? Create account"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------- Newsletter Popup ---------- */
const NewsletterPopup = () => {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubscribe = () => {
    if (email.includes("@")) {
      setSubscribed(true);
      setTimeout(() => setShow(false), 2000);
    }
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-3xl max-w-md w-full mx-4 overflow-hidden shadow-2xl">
        <div className="relative h-48 bg-linear-to-br from-rose-100 to-rose-50 flex items-center justify-center">
          <Sparkles className="w-16 h-16 text-rose" />
          <button
            onClick={() => setShow(false)}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8">
          {!subscribed ? (
            <>
              <h3 className="text-3xl font-light mb-4 text-gray-800">
                Welcome to Lumière
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Subscribe for exclusive rituals, early access to new collections, and beauty insights.
              </p>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSubscribe()}
                placeholder="Your email address"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-rose"
              />

              <button
                onClick={handleSubscribe}
                className="w-full bg-rose text-white py-3 rounded-lg hover:opacity-90 transition tracking-widest uppercase text-sm"
              >
                Subscribe
              </button>

              <p className="text-xs text-gray-500 text-center mt-4">
                No spam, unsubscribe anytime.
              </p>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-rose/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-rose" />
              </div>
              <h3 className="text-2xl font-light text-gray-800 mb-2">Thank You!</h3>
              <p className="text-gray-600">Welcome to the Lumière family.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ---------- Hero ---------- */
const Hero = () => (
  <section className="pt-40 pb-32 bg-[#faf7f5]">
    <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-24 items-center">
      <div>
        <span className="text-rose text-xs tracking-[0.3em] uppercase">
          Clean Beauty
        </span>

        <h1 className="text-6xl md:text-7xl font-light leading-tight mt-6 mb-8 text-gray-800">
          Beauty,
          <br /> Refined by Nature
        </h1>

        <p className="text-lg text-gray-600 max-w-xl mb-12 leading-relaxed">
          Thoughtfully formulated skincare and beauty rituals designed to
          restore, balance, and illuminate your natural glow.
        </p>

        <button className="group flex items-center gap-4 border border-gray-300 px-10 py-4 hover:bg-rose hover:text-white hover:border-rose transition-all">
          <span className="tracking-[0.2em] uppercase text-sm group-hover:text-red-950">
            Explore Collection
          </span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform group-hover:text-red-950" />
        </button>
      </div>

      <div className="relative">
        <img
          src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80"
          alt="beauty"
          className="rounded-3xl object-cover w-full h-150"
        />
        <div className="absolute -bottom-10 -left-10 bg-white px-8 py-6 shadow-xl rounded-xl">
          <p className="text-sm tracking-widest uppercase text-gray-500 mb-2">
            Loved by 50k+
          </p>
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-rose text-rose" />
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ---------- Rituals ---------- */
const Rituals = () => {
  const items = [
    {
      icon: <Droplets />,
      title: "Hydration Therapy",
      desc: "Deep moisture infusion for luminous skin.",
    },
    {
      icon: <Heart />,
      title: "Skin Barrier Care",
      desc: "Restore balance and protect naturally.",
    },
    {
      icon: <Sparkles />,
      title: "Glow Renewal",
      desc: "Gentle exfoliation for radiant clarity.",
    },
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-6xl mx-auto px-8">
        <div className="text-center mb-24">
          <h2 className="text-5xl font-light mb-6 text-gray-800">Our Rituals</h2>
          <p className="text-gray-600">
            Minimal steps. Maximum results.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-16">
          {items.map((item, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 mx-auto mb-8 rounded-full bg-rose/10 text-rose flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="text-2xl font-light mb-4 text-gray-800">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------- NEW: Product Collection ---------- */
const ProductCollection = () => {
  const products = [
    {
      name: "Radiance Serum",
      category: "Face Care",
      price: "$68",
      image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Gentle Cleanser",
      category: "Face Care",
      price: "$42",
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Night Cream",
      category: "Face Care",
      price: "$78",
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Eye Renewal",
      category: "Eye Care",
      price: "$54",
      image: "https://images.unsplash.com/photo-1571875257727-256c39da42af?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <section className="py-32 bg-[#faf7f5]">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-light mb-6 text-gray-800">Bestsellers</h2>
          <p className="text-gray-600">Discover our most-loved formulations</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {products.map((product, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-4 aspect-square">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="text-xs tracking-widest uppercase text-gray-500 mb-2">
                {product.category}
              </p>
              <h3 className="text-xl font-light mb-2 text-gray-800">{product.name}</h3>
              <p className="text-rose font-light">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------- NEW: Ingredients ---------- */
const Ingredients = () => {
  const ingredients = [
    {
      icon: <Leaf />,
      name: "Botanical Extracts",
      desc: "Sustainably sourced from organic farms worldwide",
    },
    {
      icon: <Droplets />,
      name: "Hyaluronic Acid",
      desc: "Multi-weight hydration for all skin layers",
    },
    {
      icon: <Sparkles />,
      name: "Vitamin C",
      desc: "Brightening antioxidants for radiant skin",
    },
    {
      icon: <Shield />,
      name: "Peptides",
      desc: "Collagen support for firm, youthful skin",
    },
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-20">
          <span className="text-rose text-xs tracking-[0.3em] uppercase">
            Pure & Potent
          </span>
          <h2 className="text-5xl font-light mt-4 mb-6 text-gray-800">
            Active Ingredients
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Every ingredient is carefully selected for its efficacy and purity.
            No fillers, no compromises.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {ingredients.map((item, i) => (
            <div key={i} className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-rose/10 text-rose flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="text-xl font-light mb-3 text-gray-800">{item.name}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------- Results ---------- */
const Results = () => (
  <section className="py-32 bg-[#faf7f5]">
    <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-2 gap-20 items-center">
      <img
        src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80"
        className="rounded-3xl"
        alt="results"
      />

      <div>
        <span className="text-rose tracking-widest uppercase text-xs">
          Clinically Proven
        </span>
        <h2 className="text-5xl font-light mt-6 mb-8 text-gray-800">
          Visible Results
        </h2>
        <p className="text-lg text-gray-600 leading-relaxed mb-10">
          Our formulations are tested, dermatologist approved, and crafted
          with clean ingredients that deliver real transformation.
        </p>

        <ul className="space-y-4 text-gray-700">
          {[
            "92% saw brighter skin",
            "87% improved hydration",
            "Zero harsh chemicals",
          ].map((item) => (
            <li key={item} className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-rose" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

/* ---------- NEW: Testimonials ---------- */
const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah M.",
      role: "Verified Customer",
      text: "The Radiance Serum transformed my skin in just two weeks. My complexion has never looked more luminous.",
      rating: 5,
    },
    {
      name: "Emma L.",
      role: "Beauty Editor",
      text: "Finally, a brand that delivers on its promises. Clean, effective, and luxurious in every way.",
      rating: 5,
    },
    {
      name: "Jessica K.",
      role: "Verified Customer",
      text: "I've tried countless products, but Lumière's approach to skincare is truly different. Worth every penny.",
      rating: 5,
    },
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-light mb-6 text-gray-800">
            Loved by Thousands
          </h2>
          <p className="text-gray-600">Real results from real people</p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="bg-[#faf7f5] rounded-2xl p-8 hover:shadow-lg transition-shadow"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-rose text-rose" />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed mb-6 italic">
              &quot;{testimonial.text}&quot;
              </p>
              <div>
                <p className="font-light text-gray-800">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------- NEW: Sustainability ---------- */
const Sustainability = () => {
  return (
    <section className="py-32 bg-linear-to-br from-rose-50 to-white">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-20 items-center">
        <div>
          <span className="text-rose tracking-widest uppercase text-xs">
            Our Commitment
          </span>
          <h2 className="text-5xl font-light mt-6 mb-8 text-gray-800">
            Beauty That Cares
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-10">
            We believe true beauty extends beyond our products. Every choice we
            make considers our planet and future generations.
          </p>

          <div className="space-y-6">
            {[
              {
                icon: <Package className="w-5 h-5" />,
                title: "Sustainable Packaging",
                desc: "100% recyclable materials, minimal waste",
              },
              {
                icon: <Leaf className="w-5 h-5" />,
                title: "Carbon Neutral",
                desc: "Offset emissions across our supply chain",
              },
              {
                icon: <Heart className="w-5 h-5" />,
                title: "Cruelty Free",
                desc: "Never tested on animals, certified vegan",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-rose/10 text-rose flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-light text-lg mb-1 text-gray-800">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <img
          src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=900&q=80"
          alt="sustainability"
          className="rounded-3xl"
        />
      </div>
    </section>
  );
};

/* ---------- NEW: Press & Awards ---------- */
const PressAwards = () => {
  const press = [
    { publication: "Vogue", quote: "The future of clean beauty" },
    { publication: "Allure", quote: "Best New Skincare Brand 2025" },
    { publication: "Harper's Bazaar", quote: "Luxury meets sustainability" },
    { publication: "Elle", quote: "Editor's Choice Award" },
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-20">
          <Award className="w-12 h-12 text-rose mx-auto mb-6" />
          <h2 className="text-5xl font-light mb-6 text-gray-800">
            Featured & Awarded
          </h2>
          <p className="text-gray-600">Recognized by leading beauty publications</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {press.map((item, i) => (
            <div key={i} className="text-center p-8 border border-gray-200 rounded-2xl">
              <p className="text-2xl font-light mb-4 text-gray-800">
                {item.publication}
              </p>
              <p className="text-sm text-gray-600 italic">&quot;{item.quote}&quot;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------- NEW: Community ---------- */
const Community = () => {
  return (
    <section className="py-32 bg-[#faf7f5]">
      <div className="max-w-7xl mx-auto px-8 text-center">
        <Users className="w-12 h-12 text-rose mx-auto mb-6" />
        <h2 className="text-5xl font-light mb-6 text-gray-800">
          Join the Lumière Community
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
          Connect with like-minded beauty enthusiasts, share your rituals, and
          discover exclusive tips from our experts.
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
          {[
            {
              icon: <Instagram className="w-8 h-8" />,
              stat: "150K+",
              label: "Followers",
            },
            {
              icon: <Heart className="w-8 h-8" />,
              stat: "50K+",
              label: "Happy Customers",
            },
            {
              icon: <BookOpen className="w-8 h-8" />,
              stat: "200+",
              label: "Beauty Rituals",
            },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-2xl p-8">
              <div className="text-rose mb-4 flex justify-center">{item.icon}</div>
              <p className="text-3xl font-light mb-2 text-gray-800">{item.stat}</p>
              <p className="text-gray-600">{item.label}</p>
            </div>
          ))}
        </div>

        <button className="bg-rose text-white px-10 py-4 rounded-lg hover:opacity-90 transition tracking-widest uppercase text-sm">
          Follow @Lumière
        </button>
      </div>
    </section>
  );
};

/* ---------- NEW: Skin Quiz ---------- */
const SkinQuiz = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const questions = [
    {
      question: "What's your primary skin concern?",
      options: ["Dryness", "Acne", "Aging", "Sensitivity"]
    },
    {
      question: "What's your skin type?",
      options: ["Oily", "Dry", "Combination", "Normal"]
    },
    {
      question: "How would you describe your current routine?",
      options: ["Minimal", "Basic", "Moderate", "Extensive"]
    }
  ];

  const handleAnswer = (answer: string) => {
    setAnswers({ ...answers, [step]: answer });
    if (step < questions.length - 1) {
      setStep(step + 1);
    }
  };

  const resetQuiz = () => {
    setStep(0);
    setAnswers({});
  };

  return (
    <section className="py-32 bg-linear-to-br from-rose-50 via-white to-rose-50">
      <div className="max-w-4xl mx-auto px-8">
        <div className="text-center mb-16">
          <Sparkles className="w-12 h-12 text-rose mx-auto mb-6" />
          <h2 className="text-5xl font-light mb-6 text-gray-800">
            Find Your Perfect Ritual
          </h2>
          <p className="text-gray-600">Take our personalized skin quiz</p>
        </div>

        <div className="bg-white rounded-3xl p-12 shadow-xl">
          {step < questions.length ? (
            <>
              <div className="flex justify-between items-center mb-8">
                <span className="text-sm text-gray-500">
                  Question {step + 1} of {questions.length}
                </span>
                <div className="flex gap-2">
                  {questions.map((_, i) => (
                    <div
                      key={i}
                      className={`h-2 w-12 rounded-full ${
                        i <= step ? "bg-rose" : "bg-gray-200"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <h3 className="text-2xl font-light mb-8 text-gray-800">
                {questions[step].question}
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {questions[step].options.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleAnswer(option)}
                    className="p-6 border-2 border-gray-200 rounded-xl hover:border-rose hover:bg-rose/5 transition-all text-left"
                  >
                    <span className="text-gray-800">{option}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-rose/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-10 h-10 text-rose" />
              </div>
              <h3 className="text-3xl font-light mb-4 text-gray-800">
                Your Perfect Match
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Based on your answers, we recommend our Radiance Collection for hydration and glow.
              </p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={resetQuiz}
                  className="px-8 py-3 border border-gray-300 rounded-lg hover:border-rose transition-colors"
                >
                  Retake Quiz
                </button>
                <button className="px-8 py-3 bg-rose text-white rounded-lg hover:opacity-90 transition">
                  Shop Now
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

/* ---------- NEW: Before & After ---------- */
const BeforeAfter = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-light mb-6 text-gray-800">
            Real Transformations
          </h2>
          <p className="text-gray-600">See the difference after 30 days</p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {[1, 2, 3].map((item) => (
            <div key={item} className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <div className="relative aspect-square rounded-xl overflow-hidden">
                  <img
                    src={`https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=400&q=80`}
                    alt="before"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
                    Before
                  </div>
                </div>
                <div className="relative aspect-square rounded-xl overflow-hidden">
                  <img
                    src={`https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=400&q=80`}
                    alt="after"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-rose text-white text-xs px-3 py-1 rounded-full">
                    After
                  </div>
                </div>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">
                &quot;Visible reduction in fine lines and improved skin texture&quot;
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------- NEW: Expert Tips ---------- */
const ExpertTips = () => {
  const tips = [
    {
      title: "Morning Ritual",
      desc: "Start with a gentle cleanser, followed by vitamin C serum and SPF protection.",
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Evening Care",
      desc: "Double cleanse, apply retinol or peptide serum, and seal with night cream.",
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Weekly Treatment",
      desc: "Use a gentle exfoliating mask twice weekly for renewed radiance.",
      image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <section className="py-32 bg-[#faf7f5]">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-20">
          <BookOpen className="w-12 h-12 text-rose mx-auto mb-6" />
          <h2 className="text-5xl font-light mb-6 text-gray-800">
            Expert Skincare Tips
          </h2>
          <p className="text-gray-600">Curated advice from our beauty specialists</p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {tips.map((tip, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-6 aspect-4/3">
                <img
                  src={tip.image}
                  alt={tip.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-2xl font-light mb-3 text-gray-800">{tip.title}</h3>
              <p className="text-gray-600 leading-relaxed">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------- NEW: Gift Sets ---------- */
const GiftSets = () => {
  const sets = [
    {
      name: "The Essentials",
      items: "4 Products",
      price: "$180",
      savings: "Save $42",
      image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Ultimate Glow",
      items: "6 Products",
      price: "$285",
      savings: "Save $68",
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Travel Collection",
      items: "5 Minis",
      price: "$95",
      savings: "Perfect for gifting",
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-20">
          <Package className="w-12 h-12 text-rose mx-auto mb-6" />
          <h2 className="text-5xl font-light mb-6 text-gray-800">
            Curated Gift Sets
          </h2>
          <p className="text-gray-600">Beautifully packaged, thoughtfully curated</p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {sets.map((set, i) => (
            <div key={i} className="group">
              <div className="relative overflow-hidden rounded-2xl mb-6 aspect-square bg-rose/5 flex items-center justify-center">
                <img
                  src={set.image}
                  alt={set.name}
                  className="w-3/4 h-3/4 object-contain group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-rose text-white text-xs px-3 py-1 rounded-full">
                  {set.savings}
                </div>
              </div>
              <h3 className="text-2xl font-light mb-2 text-gray-800">{set.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{set.items}</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-light text-rose">{set.price}</span>
                <button className="px-6 py-2 border border-gray-300 rounded-lg hover:border-rose hover:bg-rose hover:text-red-950 transition-all text-sm">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------- NEW: FAQ Section ---------- */
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);


  const faqs = [
    {
      question: "Are your products cruelty-free and vegan?",
      answer: "Yes, all Lumière products are certified cruelty-free and 100% vegan. We never test on animals and use only plant-based, ethical ingredients."
    },
    {
      question: "How long does shipping take?",
      answer: "We offer free shipping on orders over $75. Standard delivery takes 3-5 business days, with express options available at checkout."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day satisfaction guarantee. If you're not completely happy with your purchase, return it for a full refund."
    },
    {
      question: "Can I use multiple products together?",
      answer: "Absolutely! Our products are designed to work synergistically. We recommend following our suggested rituals for optimal results."
    },
    {
      question: "Are your products suitable for sensitive skin?",
      answer: "Yes, our formulations are dermatologist-tested and free from harsh chemicals, fragrances, and common irritants, making them ideal for sensitive skin."
    }
  ];

  return (
    <section className="py-32 bg-[#faf7f5]">
      <div className="max-w-4xl mx-auto px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-light mb-6 text-gray-800">
            Common Questions
          </h2>
          <p className="text-gray-600">Everything you need to know</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-200">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-rose/5 transition-colors"
              >
                <span className="text-lg font-light text-gray-800">{faq.question}</span>
                <span className="text-rose text-2xl">{openIndex === i ? "−" : "+"}</span>
              </button>
              {openIndex === i && (
                <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------- Footer ---------- */


const Footer = () => (
  <footer className="bg-white border-t">
    <div className="max-w-6xl mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      
      {/* Brand */}
      <div className="flex flex-col gap-3 text-center md:text-left">
        <div className="tracking-[0.3em] text-rose text-sm font-medium">
          LUMIÈRE
        </div>
        <p className="text-xs text-gray-400 max-w-xs mx-auto md:mx-0">
          Crafting refined digital experiences with precision and elegance.
        </p>
      </div>

      {/* Links */}
      <nav className="flex justify-center md:justify-end gap-10 text-sm text-gray-500">
        <a href="#" className="hover:text-rose transition-colors">
          Privacy Policy
        </a>
        <a href="#" className="hover:text-rose transition-colors">
          Terms of Service
        </a>
        <a href="#" className="hover:text-rose transition-colors">
          Contact
        </a>
      </nav>
    </div>

    {/* Bottom */}
    <div className="text-center text-xs text-gray-400 pb-8">
      © {new Date().getFullYear()} Lumière. All rights reserved.
    </div>
  </footer>
);




/* ---------- Main ---------- */
export default function LuxuryBeauty() {
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");

  const handleLogin = (user: React.SetStateAction<string>) => {
    setIsLoggedIn(true);
    setUsername(user);
    setShowLogin(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
  };

  return (
    <div className="font-serif">
      <style dangerouslySetInnerHTML={{__html: `
        body {
          font-family: "Playfair Display", serif;
        }
        .text-rose {
          color: #c47a7a;
        }
        .bg-rose {
          background-color: #c47a7a;
        }
        .fill-rose {
          fill: #c47a7a;
        }
      `}} />

      <LoginModal show={showLogin} onClose={() => setShowLogin(false)} onLogin={handleLogin} />
      <NewsletterPopup />
      <Navigation 
        onLoginClick={() => setShowLogin(true)} 
        isLoggedIn={isLoggedIn}
        username={username}
        onLogout={handleLogout}
      />
      <Hero />
      <Rituals />
      <ProductCollection />
      <SkinQuiz />
      <Ingredients />
      <Results />
      <BeforeAfter />
      <Testimonials />
      <ExpertTips />
      <Sustainability />
      <GiftSets />
      <PressAwards />
      <Community />
      <FAQ />
      <Footer />
    </div>
  );
}