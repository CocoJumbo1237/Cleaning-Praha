import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Home, 
  Building2, 
  Trash2, 
  Hammer, 
  CheckCircle2, 
  Star, 
  Menu, 
  X, 
  Phone, 
  Mail, 
  MapPin,
  ArrowRight,
  Play,
  Instagram,
  Twitter,
  Facebook,
  Linkedin
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Domů', href: '#' },
    { name: 'Služby', href: '#services' },
    { name: 'O nás', href: '#about' },
    { name: 'Projekty', href: '#projects' },
    { name: 'Kontakt', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4",
      isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            L
          </div>
          <span className={cn(
            "text-2xl font-bold tracking-tight",
            isScrolled ? "text-slate-900" : "text-white"
          )}>
            Lumina<span className="text-amber-500">Clean</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-amber-500",
                isScrolled ? "text-slate-600" : "text-white/90"
              )}
            >
              {link.name}
            </a>
          ))}
          <button className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-amber-500/20 active:scale-95">
            Rezervovat úklid
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className={isScrolled ? "text-slate-900" : "text-white"} /> : <Menu className={isScrolled ? "text-slate-900" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-slate-600 font-medium py-2 border-b border-slate-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button className="bg-amber-500 text-white py-3 rounded-xl font-bold mt-2">
              Rezervovat nyní
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const [heroImage, setHeroImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function generateHero() {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash-image",
          contents: {
            parts: [{
              text: "A stunning, ultra-high-definition website hero image for a premium cleaning service. The scene features a modern, sun-lit luxury apartment with floor-to-ceiling windows, white marble floors, and minimalist furniture. The lighting is warm and ethereal, showing micro-dust particles dancing in a sunbeam to emphasize the cleanliness. In the foreground, a professional cleaner in a sleek, branded minimalist uniform is seen from the back, adding a human touch without being distracting. The overall aesthetic is peaceful, airy, and high-end. No text or UI elements in the image itself."
            }]
          }
        });

        for (const part of response.candidates?.[0]?.content?.parts || []) {
          if (part.inlineData) {
            setHeroImage(`data:image/png;base64,${part.inlineData.data}`);
            break;
          }
        }
      } catch (error) {
        console.error("Failed to generate hero image:", error);
        // Fallback to a high-quality stock photo if generation fails
        setHeroImage("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000");
      } finally {
        setIsLoading(false);
      }
    }

    generateHero();
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        {isLoading ? (
          <div className="w-full h-full bg-slate-900 animate-pulse" />
        ) : (
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5 }}
            src={heroImage || ""} 
            className="w-full h-full object-cover"
            alt="Luxusní interiér"
            referrerPolicy="no-referrer"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-white text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Profesionální úklidové služby
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Úklid bez námahy, <br />
            <span className="text-amber-400 italic">výjimečné výsledky</span>
          </h1>
          <p className="text-lg text-white/80 mb-10 leading-relaxed max-w-lg">
            Zažijte vrchol čistoty s našimi prémiovými úklidovými řešeními na míru pro váš luxusní domov nebo kancelář.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl shadow-amber-500/30 active:scale-95 flex items-center gap-2">
              Rezervovat úklid
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg transition-all active:scale-95 flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
                <Play className="w-4 h-4 fill-white ml-0.5" />
              </div>
              Sledovat ukázku
            </button>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img 
                  key={i}
                  src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                  className="w-12 h-12 rounded-full border-2 border-white object-cover"
                  alt="User"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="text-white font-bold ml-2">4.9</span>
              </div>
              <p className="text-white/60 text-sm">10k+ spokojených klientů</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Badges */}
      <div className="absolute bottom-10 right-10 hidden lg:flex flex-col gap-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl flex items-center gap-4"
        >
          <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center">
            <CheckCircle2 className="text-amber-400" />
          </div>
          <div>
            <p className="text-white font-bold">100% Spokojenost</p>
            <p className="text-white/60 text-xs">Garantovaná kvalita služeb</p>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl flex items-center gap-4"
        >
          <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center">
            <Sparkles className="text-amber-400" />
          </div>
          <div>
            <p className="text-white font-bold">Prověření profesionálové</p>
            <p className="text-white/60 text-xs">Prověřený a vyškolený personál</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Home className="w-6 h-6" />,
      title: "Úklid domácnosti",
      desc: "Pravidelný nebo jednorázový úklid pro vaši svatyni.",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      title: "Úklid kanceláří",
      desc: "Udržujte čisté pracovní prostředí pro váš tým.",
      color: "bg-amber-50 text-amber-600"
    },
    {
      icon: <Trash2 className="w-6 h-6" />,
      title: "Hloubkový úklid",
      desc: "Intenzivní úklid každého koutu a skuliny.",
      color: "bg-emerald-50 text-emerald-600"
    },
    {
      icon: <Hammer className="w-6 h-6" />,
      title: "Úklid po stavbě",
      desc: "Odborný úklid po vašem projektu renovace.",
      color: "bg-rose-50 text-rose-600"
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Naše služby</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Nabízíme komplexní řadu prémiových úklidových služeb navržených tak, aby splňovaly nejvyšší standardy luxusu a hygieny.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-amber-200 hover:shadow-xl hover:shadow-amber-500/5 transition-all group"
            >
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110", s.color)}>
                {s.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                {s.desc}
              </p>
              <button className="text-amber-600 font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                Zjistit více <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  return (
    <section id="about" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Proč si vybrat nás?</h2>
            <p className="text-slate-500 mb-10 leading-relaxed">
              Ať už jde o váš domov, kancelář nebo pronájem, rozzáříme váš prostor díky naší pečlivosti a ekologickým postupům.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: "Prověření profesionálové", desc: "Prověřený a plně pojištěný personál." },
                { title: "Ekologické produkty", desc: "Bezpečné pro děti, mazlíčky i planetu." },
                { title: "Flexibilní plánování", desc: "Týdenní, čtrnáctidenní nebo na vyžádání." },
                { title: "100% Spokojenost", desc: "Nejsme spokojeni, dokud nejste vy." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center mt-1">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-12 bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:bg-slate-800 transition-all active:scale-95">
              Zjistit více o nás
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <motion.img 
                whileHover={{ scale: 1.02 }}
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=800" 
                className="w-full h-80 object-cover rounded-3xl shadow-lg"
                alt="Úklid"
                referrerPolicy="no-referrer"
              />
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-amber-500 p-8 rounded-3xl text-white"
              >
                <p className="text-4xl font-bold mb-2">15+</p>
                <p className="text-amber-100 font-medium">Let zkušeností</p>
              </motion.div>
            </div>
            <div className="space-y-4 pt-12">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100"
              >
                <p className="text-4xl font-bold text-slate-900 mb-2">10k+</p>
                <p className="text-slate-500 font-medium">Spokojených klientů</p>
              </motion.div>
              <motion.img 
                whileHover={{ scale: 1.02 }}
                src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=800" 
                className="w-full h-80 object-cover rounded-3xl shadow-lg"
                alt="Úklid"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Team = () => {
  const members = [
    { name: "Jane Cooper", role: "Expert na hloubkový úklid", img: "https://i.pravatar.cc/300?img=32" },
    { name: "Robert Fox", role: "Koordinátor úklidu kanceláří", img: "https://i.pravatar.cc/300?img=11" },
    { name: "Esther Howard", role: "Rezidenční specialista", img: "https://i.pravatar.cc/300?img=44" }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Seznamte se s naším týmem</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Náš tým se skládá z vysoce vyškolených profesionálů, kteří jsou hrdí na svou práci.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {members.map((m, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-3xl aspect-[3/4]"
            >
              <img 
                src={m.img} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt={m.name}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                <h3 className="text-2xl font-bold text-white mb-1">{m.name}</h3>
                <p className="text-white/70 text-sm">{m.role}</p>
                <div className="flex gap-3 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-amber-500 transition-colors cursor-pointer">
                    <Twitter className="w-4 h-4" />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-amber-500 transition-colors cursor-pointer">
                    <Linkedin className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Sarah Jenkins",
      role: "Majitelka domu",
      text: "LuminaClean proměnila můj domov. Pozornost k detailu je nesrovnatelná s jinými službami. Skutečně prémiové!",
      img: "https://i.pravatar.cc/100?img=1"
    },
    {
      name: "Michael Chen",
      role: "CEO, TechFlow",
      text: "Naše kancelář nikdy nevypadala lépe. Tým je profesionální, dochvilný a velmi důkladný. Vřele doporučuji.",
      img: "https://i.pravatar.cc/100?img=2"
    },
    {
      name: "Emily Rodriguez",
      role: "Správkyně nemovitostí",
      text: "Využívám je pro všechny své luxusní pronájmy. Konzistentně odvádějí výjimečnou práci, která na mé nájemníky udělá dojem.",
      img: "https://i.pravatar.cc/100?img=3"
    }
  ];

  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Co říkají naši klienti</h2>
          <div className="flex justify-center gap-1 mb-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-3xl"
            >
              <p className="text-white/80 italic mb-8 leading-relaxed">
                "{r.text}"
              </p>
              <div className="flex items-center gap-4">
                <img src={r.img} className="w-12 h-12 rounded-full object-cover" alt={r.name} referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold">{r.name}</h4>
                  <p className="text-white/40 text-xs">{r.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                L
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900">
                Lumina<span className="text-amber-500">Clean</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Prémiové úklidové služby pro ty, kteří oceňují dokonalost. Přinášíme dotek luxusu do každého prostoru, který uklízíme.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-amber-500 hover:text-white transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Rychlé odkazy</h4>
            <ul className="space-y-4">
              {['Domů', 'Služby', 'O nás', 'Náš tým', 'Kontakt'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-500 hover:text-amber-500 text-sm transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Služby</h4>
            <ul className="space-y-4">
              {['Rezidenční úklid', 'Komerční úklid', 'Hloubkový úklid', 'Stěhování', 'Úklid po stavbě'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-500 hover:text-amber-500 text-sm transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Kontaktujte nás</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-slate-500">
                <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0" />
                Luxusní ulice 123, <br />Praha 1, 110 00
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-500">
                <Phone className="w-5 h-5 text-amber-500 flex-shrink-0" />
                +420 123 456 789
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-500">
                <Mail className="w-5 h-5 text-amber-500 flex-shrink-0" />
                ahoj@luminaclean.cz
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-xs">
            © 2024 LuminaClean. Všechna práva vyhrazena.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-slate-400 hover:text-slate-600 text-xs">Zásady ochrany osobních údajů</a>
            <a href="#" className="text-slate-400 hover:text-slate-600 text-xs">Obchodní podmínky</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-amber-100 selection:text-amber-900">
      <Navbar />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Team />
      <Testimonials />
      <Footer />
    </div>
  );
}
