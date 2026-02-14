
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Clock, 
  Menu as MenuIcon, 
  X, 
  ChevronRight, 
  ChevronLeft,
  Instagram, 
  Facebook, 
  Twitter,
  UtensilsCrossed,
  Award,
  Users,
  Loader2,
  CheckCircle2,
  Maximize2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS, GALLERY_IMAGES } from './constants';
import { MenuItem } from './types';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'All' | 'Veg' | 'Non-Veg' | 'Special'>('All');
  const [scrolled, setScrolled] = useState(false);
  
  // Gallery Lightbox State
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  // Newsletter States
  const [email, setEmail] = useState('');
  const [subStatus, setSubStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [royalWelcome, setRoyalWelcome] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard Navigation for Lightbox
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (selectedImageIndex === null) return;
    
    if (e.key === 'ArrowRight') {
      setSelectedImageIndex((prev) => (prev! + 1) % GALLERY_IMAGES.length);
    } else if (e.key === 'ArrowLeft') {
      setSelectedImageIndex((prev) => (prev! - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
    } else if (e.key === 'Escape') {
      setSelectedImageIndex(null);
    }
  }, [selectedImageIndex]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSubStatus('loading');
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Generate a short, elegant, and poetic "Royal Decree" welcoming a new subscriber to the Hotel Royal Banjara newsletter circle. The tone should be extremely premium, luxury-focused, and briefly mention we will send them exclusive imperial updates. Keep it under 40 words. Address them as "Noble Patron".`,
      });

      setRoyalWelcome(response.text || "Welcome to the Royal Circle, Noble Patron. Expect imperial updates shortly.");
      setSubStatus('success');
      setEmail('');
    } catch (error) {
      console.error("Subscription error:", error);
      setSubStatus('error');
      setTimeout(() => setSubStatus('idle'), 3000);
    }
  };

  const filteredMenu = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, rotateX: -15 },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0,
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  const heroContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.4
      }
    }
  };

  const heroItemVariants = {
    hidden: { 
      opacity: 0, 
      y: 60, 
      rotateX: -70, 
      scale: 0.9,
      perspective: 1000 
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0, 
      scale: 1,
      transition: { 
        type: 'spring', 
        damping: 18, 
        stiffness: 80,
        duration: 1.2
      }
    }
  };

  return (
    <div className={`min-h-screen bg-royal-charcoal selection:bg-royal-gold selection:text-royal-maroon perspective-1000 ${selectedImageIndex !== null ? 'overflow-hidden' : ''}`}>
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-royal-charcoal/90 backdrop-blur-md py-4 shadow-xl border-b border-royal-gold/20' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => scrollToSection('home')}
          >
            <div className="w-10 h-10 bg-royal-gold rounded-full flex items-center justify-center">
              <span className="text-royal-maroon font-serif font-bold text-xl">RB</span>
            </div>
            <h1 className="text-2xl font-serif font-bold tracking-tight text-royal-gold text-shadow-gold">ROYAL BANJARA</h1>
          </motion.div>
          
          <div className="hidden md:flex items-center gap-8 uppercase text-sm font-medium tracking-widest text-royal-cream">
            {['Home', 'About', 'Menu', 'Gallery', 'Contact'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())} 
                className="hover:text-royal-gold transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-royal-gold transition-all group-hover:w-full"></span>
              </button>
            ))}
            <motion.button 
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('reserve')} 
              className="bg-royal-gold text-royal-maroon px-6 py-2 rounded-sm hover:bg-royal-goldHover transition-all font-bold shadow-lg shadow-royal-gold/20"
            >
              Reserve
            </motion.button>
          </div>

          <button className="md:hidden text-royal-gold" onClick={() => setIsMenuOpen(true)}>
            <MenuIcon size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-royal-charcoal flex flex-col items-center justify-center"
          >
            <button className="absolute top-6 right-6 text-royal-gold" onClick={() => setIsMenuOpen(false)}>
              <X size={32} />
            </button>
            <div className="flex flex-col gap-8 items-center text-3xl font-serif">
              {['Home', 'About', 'Menu', 'Gallery', 'Contact'].map((item) => (
                <button key={item} onClick={() => scrollToSection(item.toLowerCase())} className="text-royal-cream hover:text-royal-gold">{item}</button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gallery Lightbox */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-royal-charcoal/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImageIndex(null)}
          >
            <motion.button 
              className="absolute top-8 right-8 text-royal-gold z-10 hover:rotate-90 transition-transform duration-300"
              onClick={() => setSelectedImageIndex(null)}
            >
              <X size={48} />
            </motion.button>

            <button 
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-royal-gold/50 hover:text-royal-gold transition-colors z-10 bg-royal-maroon/20 p-4 rounded-full border border-royal-gold/20"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImageIndex((prev) => (prev! - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
              }}
            >
              <ChevronLeft size={48} />
            </button>

            <button 
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-royal-gold/50 hover:text-royal-gold transition-colors z-10 bg-royal-maroon/20 p-4 rounded-full border border-royal-gold/20"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImageIndex((prev) => (prev! + 1) % GALLERY_IMAGES.length);
              }}
            >
              <ChevronRight size={48} />
            </button>

            <motion.div 
              key={selectedImageIndex}
              initial={{ scale: 0.9, rotateY: 20, opacity: 0 }}
              animate={{ scale: 1, rotateY: 0, opacity: 1 }}
              exit={{ scale: 0.9, rotateY: -20, opacity: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 100 }}
              className="relative max-w-5xl w-full h-full flex flex-col items-center justify-center preserve-3d"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative group overflow-hidden rounded-xl shadow-2xl border border-royal-gold/20 shadow-royal-gold/5">
                <img 
                  src={GALLERY_IMAGES[selectedImageIndex].url} 
                  alt={GALLERY_IMAGES[selectedImageIndex].title} 
                  className="max-h-[80vh] w-auto object-contain rounded-xl"
                />
              </div>
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="mt-8 text-center"
              >
                <h3 className="text-royal-gold font-serif text-3xl md:text-4xl font-bold tracking-wide">
                  {GALLERY_IMAGES[selectedImageIndex].title}
                </h3>
                <p className="text-royal-cream/40 mt-2 uppercase tracking-[0.3em] text-sm">
                  Image {selectedImageIndex + 1} of {GALLERY_IMAGES.length}
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <header id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.2, filter: 'blur(10px)' }}
          animate={{ scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover" 
            alt="Royal Dining" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-royal-charcoal/80 via-royal-maroon/40 to-royal-charcoal"></div>
        </motion.div>
        
        <motion.div 
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 text-center px-6 preserve-3d"
        >
          <motion.p 
            variants={heroItemVariants}
            className="text-royal-gold uppercase font-medium mb-4 tracking-[0.4em] text-sm md:text-base"
          >
            Experience Imperial Hospitality
          </motion.p>
          <motion.h1 
            variants={heroItemVariants}
            className="text-5xl md:text-8xl lg:text-9xl font-serif font-bold text-royal-cream mb-8 leading-tight drop-shadow-2xl"
          >
            Hotel Royal <br /> 
            <span className="text-royal-gold italic inline-block mt-2">Banjara</span>
          </motion.h1>
          <motion.p 
            variants={heroItemVariants}
            className="max-w-2xl mx-auto text-royal-cream/80 text-lg md:text-xl mb-12 font-light tracking-wide"
          >
            A premium sanctuary of taste on the highway. Crafting authentic royal recipes with passion since decades.
          </motion.p>
          <motion.div 
            variants={heroItemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <motion.button 
              whileHover={{ scale: 1.05, y: -5, boxShadow: '0 20px 25px -5px rgba(212, 175, 55, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('menu')} 
              className="w-full sm:w-auto px-12 py-5 bg-royal-gold text-royal-maroon font-bold rounded-sm flex items-center justify-center gap-3 uppercase tracking-widest text-sm shadow-xl"
            >
              View Menu <UtensilsCrossed size={20} />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05, y: -5, backgroundColor: '#d4af37', color: '#4a0404', borderColor: '#d4af37' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('reserve')} 
              className="w-full sm:w-auto px-12 py-5 border-2 border-royal-gold/60 text-royal-gold font-bold rounded-sm transition-all uppercase tracking-widest text-sm"
            >
              Reserve a Table
            </motion.button>
          </motion.div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-royal-gold"
        >
          <button onClick={() => scrollToSection('about')} className="w-6 h-10 border-2 border-royal-gold rounded-full flex justify-center p-1">
            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1 h-2 bg-royal-gold rounded-full"
            ></motion.div>
          </button>
        </motion.div>
      </header>

      {/* About Us */}
      <section id="about" className="py-24 bg-royal-cream text-royal-charcoal overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -100, rotateY: 20 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative perspective-1000"
            >
              <img 
                src="https://images.unsplash.com/photo-1592861956120-e524fc739696?auto=format&fit=crop&q=80&w=1000" 
                className="rounded-lg shadow-2xl relative z-10" 
                alt="Our Restaurant"
              />
              <div className="absolute -top-6 -left-6 w-full h-full border-4 border-royal-gold rounded-lg -z-0"></div>
              <motion.div 
                whileHover={{ scale: 1.1, rotateZ: 2 }}
                className="absolute -bottom-10 -right-10 bg-royal-maroon text-royal-gold p-8 rounded-lg shadow-xl hidden md:block"
              >
                <p className="font-serif text-3xl font-bold">15+</p>
                <p className="text-xs uppercase tracking-widest font-bold">Years of Legacy</p>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-royal-maroon font-bold uppercase tracking-widest mb-2">Since 2008</p>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-royal-charcoal">A Premium Family & Highway Haven</h2>
              <p className="text-lg text-royal-charcoal/70 mb-8 leading-relaxed">
                Hotel Royal Banjara is more than just a restaurant; it's a celebration of heritage and hospitality. Located strategically on the Solapur-Pune highway, we serve as a luxurious retreat for travelers and local families alike.
              </p>
              <p className="text-lg text-royal-charcoal/70 mb-12 leading-relaxed">
                Our chefs meticulously blend traditional spices to create an unforgettable dining experience.
              </p>
              
              <div className="grid sm:grid-cols-3 gap-8">
                {[
                  { icon: Award, label: "Quality Food" },
                  { icon: Users, label: "Family First" },
                  { icon: Clock, label: "24/7 Passion" }
                ].map((item, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ y: -10 }}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="w-16 h-16 bg-royal-maroon/5 rounded-full flex items-center justify-center text-royal-maroon mb-4">
                      <item.icon size={32} />
                    </div>
                    <h4 className="font-bold">{item.label}</h4>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 bg-royal-maroon">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-royal-gold font-bold uppercase tracking-widest mb-4"
            >
              Delightful Journey
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-serif font-bold text-royal-cream"
            >
              Our Imperial Menu
            </motion.h2>
            <div className="w-24 h-1 bg-royal-gold mx-auto mt-6"></div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {['All', 'Veg', 'Non-Veg', 'Special'].map((cat) => (
              <motion.button 
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat as any)}
                className={`px-8 py-3 rounded-full border transition-all font-medium tracking-wide ${
                  activeCategory === cat 
                  ? 'bg-royal-gold border-royal-gold text-royal-maroon' 
                  : 'border-royal-gold/30 text-royal-gold hover:border-royal-gold'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          <motion.div 
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredMenu.map((item) => (
              <motion.div 
                key={item.id} 
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.02, 
                  rotateY: 5, 
                  rotateX: -2,
                  translateZ: 20,
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                }}
                className="group bg-royal-charcoal/40 border border-royal-gold/10 p-4 rounded-xl hover:border-royal-gold/50 transition-all duration-500 preserve-3d"
              >
                <div className="relative overflow-hidden rounded-lg h-64 mb-6">
                  <motion.img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-royal-gold text-royal-maroon px-3 py-1 text-sm font-bold rounded">
                    {item.price}
                  </div>
                </div>
                <h3 className="text-2xl font-serif font-bold text-royal-cream mb-2">{item.name}</h3>
                <p className="text-royal-cream/60 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
                <button 
                  onClick={() => scrollToSection('reserve')}
                  className="flex items-center gap-2 text-royal-gold font-bold text-sm uppercase tracking-widest hover:gap-4 transition-all"
                >
                  Order Now <ChevronRight size={16} />
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-royal-charcoal">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-royal-cream text-shadow-gold">Glimpse of Royalty</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_IMAGES.map((img, index) => (
              <motion.div 
                key={img.id} 
                whileHover={{ scale: 0.98, y: -5 }}
                className="relative group overflow-hidden rounded-lg aspect-square cursor-pointer preserve-3d"
                onClick={() => setSelectedImageIndex(index)}
              >
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-royal-maroon/60 flex flex-col items-center justify-center p-6"
                >
                  <Maximize2 className="text-royal-gold mb-4 opacity-0 group-hover:opacity-100 transition-opacity" size={32} />
                  <h4 className="text-royal-gold font-serif text-2xl font-bold text-center">
                    {img.title}
                  </h4>
                  <p className="text-royal-gold/60 uppercase tracking-widest text-xs mt-2">View Imperial Entry</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation Section */}
      <section id="reserve" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1550966842-30c2768de58c?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover opacity-20" 
            alt="Interior" 
          />
          <div className="absolute inset-0 bg-royal-maroon/90"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto glass p-8 md:p-16 rounded-3xl"
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-royal-gold mb-4">Book Your Throne</h2>
              <p className="text-royal-cream/70">Plan your visit for an exceptional dining experience.</p>
            </div>
            
            <form className="grid md:grid-cols-2 gap-8" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-sm font-medium text-royal-gold uppercase tracking-widest">Full Name</label>
                <input type="text" className="w-full bg-royal-charcoal/40 border border-royal-gold/30 rounded-lg p-4 focus:border-royal-gold outline-none text-royal-cream" placeholder="Your Name" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-royal-gold uppercase tracking-widest">Phone Number</label>
                <input type="tel" className="w-full bg-royal-charcoal/40 border border-royal-gold/30 rounded-lg p-4 focus:border-royal-gold outline-none text-royal-cream" placeholder="Your Phone" />
              </div>
              <div className="md:col-span-2">
                <motion.button 
                  whileHover={{ scale: 1.02, backgroundColor: '#c5a028' }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-royal-gold text-royal-maroon py-5 rounded-lg font-bold text-xl transition-all"
                >
                  Confirm Reservation
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Location & Contact */}
      <section id="contact" className="py-24 bg-royal-cream text-royal-charcoal">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-12">Visit Our Kingdom</h2>
              <div className="space-y-12">
                {[
                  { icon: MapPin, title: "Our Address", desc: "NEW VIJAPUR BYPASS ROAD, Solapur-Pune Hwy, behind HOTEL JANGLI, Kegaon, Solapur, Maharashtra 413255" },
                  { icon: Phone, title: "Reservation Desk", desc: "Phone: 07020544389" },
                  { icon: Clock, title: "Operating Hours", desc: "Mon - Sun: 11:00 AM - 11:30 PM" }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6 group">
                    <div className="w-14 h-14 bg-royal-maroon text-royal-gold rounded-full flex-shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <item.icon size={28} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-royal-charcoal/70 max-w-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="h-[500px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white"
            >
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15201.83152528734!2d75.84531818715818!3d17.72304910000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc5d9f5835691ef%3A0xe962804369a19c5c!2sHotel%20Royal%20Banjara!5e0!3m2!1sen!2sin!4v1715800000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-royal-charcoal pt-24 pb-12 border-t border-royal-gold/10 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-8 cursor-pointer" onClick={() => scrollToSection('home')}>
                <div className="w-10 h-10 bg-royal-gold rounded-full flex items-center justify-center">
                  <span className="text-royal-maroon font-serif font-bold text-xl">RB</span>
                </div>
                <h1 className="text-2xl font-serif font-bold tracking-tight text-royal-gold">ROYAL BANJARA</h1>
              </div>
              <p className="text-royal-cream/60 leading-relaxed mb-8">
                Elevating the highway dining experience with imperial flavors and world-class service. Your family's favorite destination since 2008.
              </p>
            </div>
            
            <div>
              <h4 className="text-xl font-serif font-bold text-royal-gold mb-8">Quick Links</h4>
              <ul className="space-y-4 text-royal-cream/60">
                {['About', 'Menu', 'Gallery', 'Reserve', 'Contact'].map(link => (
                  <li key={link}><button onClick={() => scrollToSection(link.toLowerCase())} className="hover:text-royal-gold transition-colors">{link}</button></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-serif font-bold text-royal-gold mb-8">Connect</h4>
              <div className="flex gap-4">
                {[Facebook, Instagram, Twitter].map((Icon, idx) => (
                  <motion.a 
                    key={idx}
                    whileHover={{ y: -5, color: '#d4af37' }}
                    href="#" 
                    className="text-royal-cream/60 transition-colors"
                  >
                    <Icon size={24} />
                  </motion.a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xl font-serif font-bold text-royal-gold mb-8">Newsletter Circle</h4>
              
              <AnimatePresence mode="wait">
                {subStatus === 'success' ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8, rotateX: 45 }}
                    animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-royal-gold/10 border border-royal-gold/30 p-6 rounded-lg text-center"
                  >
                    <CheckCircle2 className="mx-auto text-royal-gold mb-4" size={32} />
                    <p className="text-royal-gold font-serif italic text-sm leading-relaxed">
                      "{royalWelcome}"
                    </p>
                    <motion.button 
                      onClick={() => setSubStatus('idle')}
                      className="mt-4 text-[10px] uppercase tracking-widest text-royal-gold/60 hover:text-royal-gold"
                    >
                      Close Decree
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }}
                  >
                    <p className="text-royal-cream/60 mb-6 text-sm">Join our royal circle for exclusive offers.</p>
                    <form onSubmit={handleNewsletterSubmit} className="flex relative">
                      <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Your Royal Email" 
                        className="bg-royal-maroon/20 border border-royal-gold/30 rounded-l-lg px-4 py-3 outline-none w-full text-royal-cream text-sm focus:border-royal-gold transition-colors" 
                      />
                      <button 
                        disabled={subStatus === 'loading'}
                        className="bg-royal-gold text-royal-maroon px-6 rounded-r-lg font-bold text-sm hover:bg-royal-goldHover transition-all disabled:opacity-50 flex items-center justify-center min-w-[80px]"
                      >
                        {subStatus === 'loading' ? <Loader2 className="animate-spin" size={18} /> : 'Join'}
                      </button>
                    </form>
                    {subStatus === 'error' && (
                      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-400 text-[10px] mt-2 tracking-widest uppercase">
                        The scribes are busy. Try again.
                      </motion.p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="pt-12 border-t border-royal-gold/10 text-center text-royal-cream/40 text-sm">
            <p>© {new Date().getFullYear()} Hotel Royal Banjara. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-40">
        <motion.a 
          whileHover={{ scale: 1.1, rotate: 10 }}
          href="https://wa.me/917020544389" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-500 text-white rounded-full shadow-2xl flex items-center justify-center"
        >
          <MessageCircle size={32} />
        </motion.a>
        <motion.a 
          whileHover={{ scale: 1.1, rotate: -10 }}
          href="tel:+917020544389" 
          className="w-14 h-14 bg-royal-gold text-royal-maroon rounded-full shadow-2xl flex items-center justify-center"
        >
          <Phone size={28} />
        </motion.a>
      </div>
    </div>
  );
};

export default App;
