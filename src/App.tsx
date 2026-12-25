/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, 
  MessageCircle, 
  Sparkles, 
  ChevronRight, 
  Star, 
  MapPin, 
  Phone, 
  Check, 
  X, 
  ArrowRight, 
  ShieldCheck, 
  Truck, 
  RotateCcw,
  Menu,
  SlidersHorizontal,
  ExternalLink
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  category: string;
  priceNGN: number;
  priceUSD: number;
  image: string;
  description: string;
  details: string[];
}

const PRODUCTS: Product[] = [
  {
    id: 'lekki-tote',
    name: 'The Lekki Executive Tote',
    category: 'Totes',
    priceNGN: 350000,
    priceUSD: 450,
    image: '/src/assets/images/bag_the_lekki_tote_1798168523246.jpg',
    description: 'An architectural masterpiece crafted from full-grain Italian calfskin in soft taupe. Designed for the discerning Lagos professional.',
    details: ['100% Italian Calfskin Leather', 'Custom 18k Gold-Plated Hardware', 'Secure Zipped Central Compartment', 'Fits up to 15-inch Laptop', 'Dimensions: 38cm x 28cm x 15cm']
  },
  {
    id: 'victoria-crossbody',
    name: 'The Victoria Minimalist Crossbody',
    category: 'Crossbody',
    priceNGN: 240000,
    priceUSD: 310,
    image: '/src/assets/images/bag_victoria_crossbody_1798168522297.jpg',
    description: 'Sleek obsidian black pebbled leather with a signature push-lock clasp. Effortlessly transitions from boardroom meetings to evening soirées.',
    details: ['Premium Pebble-Grain Leather', 'Adjustable Leather & Chain Strap', 'Hand-painted Edge Lacquering', 'Interior Card Slots', 'Dimensions: 24cm x 17cm x 8cm']
  },
  {
    id: 'eko-clutch',
    name: 'The Eko Evening Velvet Clutch',
    category: 'Evening',
    priceNGN: 195000,
    priceUSD: 250,
    image: '/src/assets/images/bag_eko_evening_clutch_1798168523371.jpg',
    description: 'Luxurious emerald green velvet paired with supple matching calfskin and an intricate gold chain strap. The ultimate Lagos society companion.',
    details: ['Rich Emerald Velvet & Calfskin', 'Detachable Gold Snake Chain', 'Satin-Lined Interior with Slip Pocket', 'Secure Magnetic Snap', 'Dimensions: 22cm x 13cm x 5cm']
  },
  {
    id: 'ikoyi-duffel',
    name: 'The Ikoyi Weekender Duffel',
    category: 'Travel',
    priceNGN: 520000,
    priceUSD: 680,
    image: '/src/assets/images/bag_ikoyi_duffel_1798168522211.jpg',
    description: 'Impeccably crafted cognac brown leather travel duffel with reinforced brass buckles. Built for first-class getaways and weekend escapes.',
    details: ['Full-Grain Cognac Cowhide Leather', 'Brass Protective Feet & Buckles', 'Spacious Main Compartment', 'Detachable Shoulder Strap', 'Dimensions: 50cm x 30cm x 25cm']
  },
  {
    id: 'ikate-bucket',
    name: 'The Ikate Sculpted Bucket Bag',
    category: 'Totes',
    priceNGN: 280000,
    priceUSD: 360,
    image: '/src/assets/images/bag_the_lekki_tote_1798168523246.jpg',
    description: 'A contemporary cylindrical silhouette offering effortless elegance and generous interior volume for daily essentials.',
    details: ['Supple Italian Leather', 'Drawstring Closure with Gold Toggle', 'Reinforced Structured Base', 'Removable Inner Pouch', 'Dimensions: 26cm x 28cm x 18cm']
  },
  {
    id: 'banana-island-bag',
    name: 'The Banana Island Signature Satchel',
    category: 'Crossbody',
    priceNGN: 390000,
    priceUSD: 500,
    image: '/src/assets/images/bag_victoria_crossbody_1798168522297.jpg',
    description: 'Exquisite structure and timeless poise. Crafted by master artisans in Lagos with imported Florentine hides.',
    details: ['Florentine Cowhide Leather', 'Signature Turn-lock Closure', 'Dual Compartment Interior', 'Key Leash & Phone Pocket', 'Dimensions: 30cm x 22cm x 12cm']
  }
];

export default function App() {
  const [currency, setCurrency] = useState<'NGN' | 'USD'>('NGN');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isWhatsAppChatOpen, setIsWhatsAppChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quizOccasion, setQuizOccasion] = useState('Work');
  const [quizStyle, setQuizStyle] = useState('Minimalist');
  const [quizResult, setQuizResult] = useState<Product | null>(null);

  const whatsappNumber = '2347046711721';
  const displayPhone = '0704 671 1721';

  const formatPrice = (ngn: number, usd: number) => {
    if (currency === 'USD') return `$${usd.toLocaleString()}`;
    return `₦${ngn.toLocaleString()}`;
  };

  const handleWhatsAppOrder = (productName?: string) => {
    const text = productName 
      ? `Hello Beautiful Luxury, I am interested in ordering "${productName}". Please share availability and payment details.`
      : `Hello Beautiful Luxury, I would like to inquire about your designer handbag collections.`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${whatsappNumber}?text=${encoded}`, '_blank');
  };

  const filteredProducts = selectedCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory);

  const handleRunQuiz = () => {
    if (quizOccasion === 'Work') setQuizResult(PRODUCTS[0]);
    else if (quizOccasion === 'Evening Gala') setQuizResult(PRODUCTS[2]);
    else if (quizOccasion === 'Weekend Getaway') setQuizResult(PRODUCTS[3]);
    else setQuizResult(PRODUCTS[1]);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#1C1A17] font-sans selection:bg-[#D4AF37]/20">
      
      {/* Top Announcement Bar */}
      <div className="bg-[#1C1A17] text-[#FAF9F5] text-xs py-2 px-4 text-center tracking-widest uppercase flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
        <span>Complimentary VIP Delivery Across Lagos State (Lekki, Ikoyi, Victoria Island & Ikeja)</span>
        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-[#FAF9F5]/90 backdrop-blur-md border-b border-[#E5E2D9]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
          
          {/* Zone 1: Brand Wordmark */}
          <a href="#" className="flex flex-col">
            <span className="font-serif text-2xl md:text-3xl font-bold tracking-wider text-[#1C1A17]">BEAUTIFUL LUXURY</span>
            <span className="text-[10px] tracking-[0.25em] text-[#706B63] uppercase -mt-1">Lagos, Nigeria</span>
          </a>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#524E48]">
            <a href="#collection" className="hover:text-[#1C1A17] transition-colors whitespace-nowrap shrink-0">Collection</a>
            <a href="#craftsmanship" className="hover:text-[#1C1A17] transition-colors whitespace-nowrap shrink-0">Craftsmanship</a>
            <a href="#stylist" className="hover:text-[#1C1A17] transition-colors whitespace-nowrap shrink-0">AI Stylist</a>
            <a href="#reviews" className="hover:text-[#1C1A17] transition-colors whitespace-nowrap shrink-0">VIP Clients</a>
            <a href="#faq" className="hover:text-[#1C1A17] transition-colors whitespace-nowrap shrink-0">Concierge</a>
          </nav>

          {/* Zone 3: Primary Action & Currency */}
          <div className="flex items-center gap-4 shrink-0">
            {/* Currency Selector */}
            <div className="hidden sm:flex items-center bg-[#EFECE4] rounded-full p-0.5 text-xs font-semibold">
              <button 
                onClick={() => setCurrency('NGN')}
                className={`px-3 py-1 rounded-full transition-all ${currency === 'NGN' ? 'bg-[#1C1A17] text-white shadow-sm' : 'text-[#706B63]'}`}
              >
                ₦ NGN
              </button>
              <button 
                onClick={() => setCurrency('USD')}
                className={`px-3 py-1 rounded-full transition-all ${currency === 'USD' ? 'bg-[#1C1A17] text-white shadow-sm' : 'text-[#706B63]'}`}
              >
                $ USD
              </button>
            </div>

            {/* WhatsApp Quick CTA Button - Stays fixed position after click */}
            <button 
              onClick={() => handleWhatsAppOrder()}
              className="hidden lg:flex items-center gap-2 bg-[#25D366] hover:bg-[#22bf5b] text-white px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all shadow-md hover:shadow-lg whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WhatsApp {displayPhone}</span>
            </button>

            {/* Mobile Menu Trigger */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#1C1A17]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-[#FAF9F5] border-b border-[#E5E2D9] px-6 py-4 space-y-4 shadow-xl"
          >
            <nav className="flex flex-col space-y-3 text-base font-medium">
              <a href="#collection" onClick={() => setMobileMenuOpen(false)} className="py-2 text-[#1C1A17]">Collection</a>
              <a href="#craftsmanship" onClick={() => setMobileMenuOpen(false)} className="py-2 text-[#1C1A17]">Craftsmanship</a>
              <a href="#stylist" onClick={() => setMobileMenuOpen(false)} className="py-2 text-[#1C1A17]">AI Stylist</a>
              <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="py-2 text-[#1C1A17]">VIP Clients</a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="py-2 text-[#1C1A17]">Concierge & FAQ</a>
            </nav>
            <div className="pt-2 flex items-center justify-between border-t border-[#E5E2D9]">
              <div className="flex items-center bg-[#EFECE4] rounded-full p-0.5 text-xs font-semibold">
                <button onClick={() => setCurrency('NGN')} className={`px-3 py-1 rounded-full ${currency === 'NGN' ? 'bg-[#1C1A17] text-white' : 'text-[#706B63]'}`}>₦ NGN</button>
                <button onClick={() => setCurrency('USD')} className={`px-3 py-1 rounded-full ${currency === 'USD' ? 'bg-[#1C1A17] text-white' : 'text-[#706B63]'}`}>$ USD</button>
              </div>
              <button 
                onClick={() => handleWhatsAppOrder()}
                className="flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-full text-xs font-semibold"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>WhatsApp</span>
              </button>
            </div>
          </motion.div>
        )}
      </header>

      {/* ================= SECTION 1: HERO SECTION ================= */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#1C1A17]">
        {/* Background Image with Scrim */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/hero_luxury_bags_lagos_1798168521838.jpg" 
            alt="Beautiful Luxury Lagos Showroom" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-55 scale-105 animate-pulse duration-[10000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A17] via-[#1C1A17]/60 to-transparent" />
        </div>

        {/* Text on top of the image */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center py-20 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#FAF9F5] text-xs uppercase tracking-[0.3em] mb-6 backdrop-blur-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Lagos State's Premier Luxury House</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#FAF9F5] mb-6 leading-[1.1] max-w-4xl"
          >
            Timeless Elegance, <span className="italic font-normal text-[#D4AF37]">Crafted in Lagos</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-[#E5E2D9] max-w-2xl font-light mb-10 leading-relaxed"
          >
            Exquisite handcrafted leather handbags designed for the sophisticated woman. Rooted in Victoria Island craftsmanship, delivered with white-glove concierge care.
          </motion.p>

          {/* Action buttons with stable positioning */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <a 
              href="#collection"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#FAF9F5] hover:bg-[#E5E2D9] text-[#1C1A17] px-8 py-4 rounded-full text-sm font-semibold tracking-wide transition-all shadow-xl group"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <button 
              onClick={() => handleWhatsAppOrder()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#22bf5b] text-white px-8 py-4 rounded-full text-sm font-semibold tracking-wide transition-all shadow-xl"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Order via WhatsApp ({displayPhone})</span>
            </button>
          </motion.div>

          {/* Trust Metrics Strip below hero */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 mt-20 pt-10 border-t border-white/10 text-center w-full max-w-4xl"
          >
            <div>
              <p className="font-serif text-3xl font-bold text-[#D4AF37]">100%</p>
              <p className="text-xs text-[#A8A29E] uppercase tracking-wider mt-1">Italian Calfskin</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-[#D4AF37]">Lagos</p>
              <p className="text-xs text-[#A8A29E] uppercase tracking-wider mt-1">Victoria Island Showroom</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-[#D4AF37]">24hr</p>
              <p className="text-xs text-[#A8A29E] uppercase tracking-wider mt-1">Lagos Doorstep Delivery</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-[#D4AF37]">5-Star</p>
              <p className="text-xs text-[#A8A29E] uppercase tracking-wider mt-1">VIP Client Rating</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= SECTION 2: FEATURED COLLECTION & CATALOG ================= */}
      <section id="collection" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#706B63] mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Curated Masterpieces</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1C1A17]">The Signature Collection</h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 bg-[#EFECE4] p-1.5 rounded-full text-xs font-medium">
            {['All', 'Totes', 'Crossbody', 'Evening', 'Travel'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full transition-all ${selectedCategory === cat ? 'bg-[#1C1A17] text-white shadow-sm' : 'text-[#524E48] hover:text-[#1C1A17]'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <motion.div 
              key={product.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="group bg-[#FAF9F5] rounded-2xl overflow-hidden border border-[#E5E2D9] hover:border-[#D4AF37] transition-all duration-300 flex flex-col shadow-sm hover:shadow-xl"
            >
              {/* Product Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EFECE4]">
                <img 
                  src={product.image} 
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-[#FAF9F5]/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold text-[#1C1A17]">
                  {product.category}
                </div>
                <button 
                  onClick={() => setActiveProduct(product)}
                  className="absolute bottom-4 right-4 bg-[#1C1A17] text-white px-4 py-2 rounded-full text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                >
                  Quick View
                </button>
              </div>

              {/* Product Info */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#1C1A17] mb-2 group-hover:text-[#D4AF37] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-[#706B63] line-clamp-2 mb-4 font-light">
                    {product.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5E2D9] flex items-center justify-between">
                  <span className="font-serif text-2xl font-bold text-[#1C1A17] tabular-nums">
                    {formatPrice(product.priceNGN, product.priceUSD)}
                  </span>
                  
                  <button 
                    onClick={() => handleWhatsAppOrder(product.name)}
                    className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#22bf5b] text-white px-4 py-2 rounded-full text-xs font-semibold transition-all shadow-sm"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-white" />
                    <span>Order via WhatsApp</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= SECTION 3: CRAFTSMANSHIP & LAGOS HERITAGE ================= */}
      <section id="craftsmanship" className="py-24 bg-[#EFECE4] border-y border-[#E5E2D9]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#706B63] mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Artisanal Excellence</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1C1A17] mb-6 leading-tight">
              Rooted in Lagos Heritage, <span className="italic font-normal text-[#D4AF37]">Crafted for the World</span>
            </h2>
            <p className="text-base text-[#524E48] mb-6 leading-relaxed">
              Based in the vibrant heart of Lagos State, Beautiful Luxury marries traditional leatherworking heritage with modern minimalist silhouettes. Every handbag is meticulously handcrafted by master artisans in our Victoria Island studio.
            </p>
            <p className="text-base text-[#524E48] mb-8 leading-relaxed">
              We source only the finest full-grain Italian hides and pair them with bespoke custom hardware that resists the West African climate, ensuring enduring elegance that stands the test of time.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 bg-[#FAF9F5] rounded-xl border border-[#E5E2D9]">
                <ShieldCheck className="w-6 h-6 text-[#D4AF37] mb-2" />
                <h4 className="font-serif text-lg font-bold text-[#1C1A17] mb-1">Lifetime Warranty</h4>
                <p className="text-xs text-[#706B63]">Guaranteed craftsmanship on stitching and hardware.</p>
              </div>
              <div className="p-4 bg-[#FAF9F5] rounded-xl border border-[#E5E2D9]">
                <Truck className="w-6 h-6 text-[#D4AF37] mb-2" />
                <h4 className="font-serif text-lg font-bold text-[#1C1A17] mb-1">Lagos Concierge</h4>
                <p className="text-xs text-[#706B63]">Direct white-glove doorstep delivery across Lagos.</p>
              </div>
            </div>
          </div>

          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="/src/assets/images/hero_luxury_bags_lagos_1798168521838.jpg" 
              alt="Lagos Studio Craftsmanship" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-8">
              <div className="text-white">
                <p className="font-serif text-2xl font-bold mb-1">Victoria Island Atelier</p>
                <p className="text-xs text-white/80 tracking-widest uppercase">Lagos State, Nigeria</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 4: AI BAG STYLIST & FINDER QUIZ ================= */}
      <section id="stylist" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="bg-[#1C1A17] text-[#FAF9F5] rounded-3xl p-8 md:p-16 relative overflow-hidden shadow-2xl">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl mx-auto text-center mb-12 relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-xs uppercase tracking-[0.2em] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Bag Stylist Assistant</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4">Find Your Perfect Luxury Companion</h2>
            <p className="text-[#A8A29E] text-sm md:text-base">Answer two quick questions, and our intelligent stylist will match you with your ideal Beautiful Luxury piece.</p>
          </div>

          <div className="max-w-xl mx-auto space-y-6 relative z-10">
            <div>
              <label className="block text-xs uppercase tracking-widest text-[#A8A29E] mb-2 font-medium">1. Select Your Primary Occasion</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {['Work', 'Evening Gala', 'Weekend Getaway', 'Casual Chic'].map((occ) => (
                  <button
                    key={occ}
                    onClick={() => setQuizOccasion(occ)}
                    className={`py-3 px-4 rounded-xl text-xs font-semibold transition-all border ${quizOccasion === occ ? 'bg-[#D4AF37] text-[#1C1A17] border-[#D4AF37] shadow-lg' : 'bg-white/5 text-white border-white/10 hover:border-white/30'}`}
                  >
                    {occ}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-[#A8A29E] mb-2 font-medium">2. Select Your Preferred Style Aesthetic</label>
              <div className="grid grid-cols-3 gap-3">
                {['Minimalist', 'Bold & Vibrant', 'Classic Heritage'].map((sty) => (
                  <button
                    key={sty}
                    onClick={() => setQuizStyle(sty)}
                    className={`py-3 px-4 rounded-xl text-xs font-semibold transition-all border ${quizStyle === sty ? 'bg-[#D4AF37] text-[#1C1A17] border-[#D4AF37] shadow-lg' : 'bg-white/5 text-white border-white/10 hover:border-white/30'}`}
                  >
                    {sty}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleRunQuiz}
              className="w-full bg-[#D4AF37] hover:bg-[#c29e2f] text-[#1C1A17] py-4 rounded-xl font-bold text-sm tracking-wider uppercase transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Get AI Recommendation</span>
            </button>

            {/* Quiz Result Display */}
            {quizResult && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-[#D4AF37]/30 flex flex-col sm:flex-row items-center gap-6"
              >
                <img 
                  src={quizResult.image} 
                  alt={quizResult.name} 
                  referrerPolicy="no-referrer"
                  className="w-28 h-28 object-cover rounded-xl border border-white/20"
                />
                <div className="flex-grow text-center sm:text-left">
                  <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold">Recommended For You</span>
                  <h4 className="font-serif text-2xl font-bold text-white mb-1">{quizResult.name}</h4>
                  <p className="text-xs text-[#A8A29E] mb-3">{quizResult.description}</p>
                  <button 
                    onClick={() => handleWhatsAppOrder(quizResult.name)}
                    className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-2 rounded-full text-xs font-semibold"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-white" />
                    <span>Inquire via WhatsApp</span>
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ================= SECTION 5: LAGOS VIP CLIENT REVIEWS ================= */}
      <section id="reviews" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] text-[#706B63] mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Testimonials</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1C1A17]">Loved by Lagos Society</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              quote: "The Lekki Executive Tote is my absolute daily staple. The leather quality rivals top European houses, and delivery in Victoria Island was prompt and professional.",
              author: "Dr. Funke Adeleke",
              role: "Managing Partner, Ikoyi",
              rating: 5
            },
            {
              quote: "I wore the Eko Evening Velvet Clutch to a high-society wedding in Eko Hotel, and I received countless compliments. Simply breathtaking craftsmanship!",
              author: "Amina Mohammed",
              role: "Fashion Curator, Banana Island",
              rating: 5
            },
            {
              quote: "Ordering via WhatsApp was seamless. They sent clear pictures and delivered right to my office in Ikeja GRA within hours. Exceptional service.",
              author: "Chinyere Okafor",
              role: "Tech Executive, Lekki Phase 1",
              rating: 5
            }
          ].map((rev, idx) => (
            <div key={idx} className="bg-[#FAF9F5] p-8 rounded-2xl border border-[#E5E2D9] flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center gap-1 text-[#D4AF37] mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                  ))}
                </div>
                <p className="font-serif text-lg text-[#1C1A17] italic mb-6 leading-relaxed">
                  "{rev.quote}"
                </p>
              </div>
              <div className="pt-4 border-t border-[#E5E2D9]">
                <p className="font-bold text-sm text-[#1C1A17]">{rev.author}</p>
                <p className="text-xs text-[#706B63] uppercase tracking-wider">{rev.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SECTION 6: CONCIERGE & FAQ ================= */}
      <section id="faq" className="py-24 bg-[#EFECE4] border-t border-[#E5E2D9]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] text-[#706B63] mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Assistance</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1C1A17]">Concierge & Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: "How does delivery work across Lagos State?",
                a: "We offer complimentary white-glove doorstep delivery across Lagos (Victoria Island, Ikoyi, Lekki Phase 1, Banana Island, Ikeja GRA, and environs). Same-day delivery is available for orders confirmed before 12 PM."
              },
              {
                q: "Can I visit a showroom in Lagos to inspect the bags?",
                a: "Yes! Our private showroom is located in Victoria Island, Lagos. Appointments can be scheduled instantly by messaging us on WhatsApp at 0704 671 1721."
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept secure bank transfers, US dollar wire transfers, and POS payments upon verified delivery within Lagos State."
              },
              {
                q: "Are the bags genuinely handcrafted with Italian leather?",
                a: "Every Beautiful Luxury bag is crafted from certified full-grain Italian calfskin and hides, assembled by master artisans combining European techniques with Nigerian precision."
              }
            ].map((faq, idx) => (
              <div key={idx} className="bg-[#FAF9F5] p-6 md:p-8 rounded-2xl border border-[#E5E2D9]">
                <h3 className="font-serif text-xl font-bold text-[#1C1A17] mb-3">{faq.q}</h3>
                <p className="text-sm text-[#524E48] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 7: VIP NEWSLETTER & FOOTER ================= */}
      <footer className="bg-[#1C1A17] text-[#FAF9F5] pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/10">
            
            {/* Col 1 */}
            <div>
              <span className="font-serif text-2xl font-bold tracking-wider block mb-4">BEAUTIFUL LUXURY</span>
              <p className="text-xs text-[#A8A29E] leading-relaxed mb-6">
                Exquisite handcrafted designer handbags rooted in Lagos State, Nigeria. Timeless elegance for the distinguished woman.
              </p>
              <div className="flex items-center gap-3 text-xs text-[#D4AF37]">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Victoria Island, Lagos State, Nigeria</span>
              </div>
            </div>

            {/* Col 2 */}
            <div>
              <h4 className="font-serif text-lg font-bold mb-4 text-[#D4AF37]">Quick Navigation</h4>
              <ul className="space-y-2.5 text-sm text-[#A8A29E]">
                <li><a href="#collection" className="hover:text-white transition-colors">Signature Collection</a></li>
                <li><a href="#craftsmanship" className="hover:text-white transition-colors">Our Craftsmanship</a></li>
                <li><a href="#stylist" className="hover:text-white transition-colors">AI Bag Stylist</a></li>
                <li><a href="#reviews" className="hover:text-white transition-colors">VIP Client Reviews</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">Concierge & FAQ</a></li>
              </ul>
            </div>

            {/* Col 3 */}
            <div>
              <h4 className="font-serif text-lg font-bold mb-4 text-[#D4AF37]">Direct Concierge</h4>
              <p className="text-xs text-[#A8A29E] mb-4">Connect directly with our Lagos styling concierge via WhatsApp.</p>
              <button 
                onClick={() => handleWhatsAppOrder()}
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#22bf5b] text-white px-5 py-2.5 rounded-full text-xs font-semibold transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>WhatsApp {displayPhone}</span>
              </button>
            </div>

            {/* Col 4 */}
            <div>
              <h4 className="font-serif text-lg font-bold mb-4 text-[#D4AF37]">VIP Newsletter</h4>
              <p className="text-xs text-[#A8A29E] mb-4">Subscribe for private collection previews and Lagos showroom invitations.</p>
              <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing to Beautiful Luxury VIP Club.'); }} className="space-y-3">
                <input 
                  type="email" 
                  required
                  placeholder="Enter your email address" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-[#A8A29E] focus:outline-none focus:border-[#D4AF37]"
                />
                <button 
                  type="submit"
                  className="w-full bg-[#D4AF37] hover:bg-[#c29e2f] text-[#1C1A17] py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all"
                >
                  Join VIP Club
                </button>
              </form>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#A8A29E]">
            <p>© {new Date().getFullYear()} Beautiful Luxury Leather Goods Ltd. Lagos, Nigeria. All rights reserved.</p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Showroom Etiquette</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ================= FLOATING WHATSAPP WIDGET ================= */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isWhatsAppChatOpen ? (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsWhatsAppChatOpen(true)}
            className="flex items-center gap-3 bg-[#25D366] text-white px-5 py-3.5 rounded-full shadow-2xl hover:bg-[#22bf5b] transition-all group cursor-pointer"
            aria-label="Open WhatsApp Chat"
          >
            <div className="relative">
              <MessageCircle className="w-6 h-6 fill-white" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full" />
            </div>
            <div className="text-left hidden sm:block">
              <p className="text-[10px] uppercase tracking-wider font-medium text-white/90">Chat with Lagos Concierge</p>
              <p className="text-xs font-bold">{displayPhone}</p>
            </div>
          </motion.button>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="bg-[#FAF9F5] border border-[#E5E2D9] rounded-3xl shadow-2xl w-80 sm:w-96 overflow-hidden"
          >
            {/* WhatsApp Header */}
            <div className="bg-[#075E54] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#25D366] rounded-full flex items-center justify-center font-bold text-white">
                  BL
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Beautiful Luxury Lagos</h4>
                  <p className="text-[10px] text-emerald-200">Typically replies instantly</p>
                </div>
              </div>
              <button 
                onClick={() => setIsWhatsAppChatOpen(false)}
                className="text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="p-4 bg-[#E5DDD5] h-64 overflow-y-auto space-y-3">
              <div className="bg-white p-3 rounded-2xl rounded-tl-sm text-xs text-[#1C1A17] max-w-[80%] shadow-sm">
                <p className="font-semibold text-[#075E54] mb-0.5">Beautiful Luxury Concierge</p>
                <p>Welcome to Beautiful Luxury Lagos! How may we assist you with our designer handbag collection today?</p>
                <span className="text-[9px] text-gray-400 block text-right mt-1">Just now</span>
              </div>
            </div>

            {/* Chat Input */}
            <div className="p-3 bg-[#FAF9F5] border-t border-[#E5E2D9] flex items-center gap-2">
              <input 
                type="text" 
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-grow bg-[#EFECE4] rounded-full px-4 py-2.5 text-xs text-[#1C1A17] focus:outline-none"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && chatMessage.trim()) {
                    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(chatMessage)}`, '_blank');
                    setChatMessage('');
                  }
                }}
              />
              <button 
                onClick={() => {
                  const text = chatMessage.trim() || 'Hello Beautiful Luxury, I would like to inquire about your bags.';
                  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
                }}
                className="bg-[#25D366] text-white p-2.5 rounded-full hover:bg-[#22bf5b] transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* ================= PRODUCT QUICK VIEW MODAL ================= */}
      <AnimatePresence>
        {activeProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#FAF9F5] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative border border-[#E5E2D9]"
            >
              <button 
                onClick={() => setActiveProduct(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-white/85 hover:bg-white rounded-full text-[#1C1A17] shadow-md transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="aspect-square bg-[#EFECE4]">
                  <img 
                    src={activeProduct.image} 
                    alt={activeProduct.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#706B63] font-semibold">{activeProduct.category}</span>
                    <h3 className="font-serif text-3xl font-bold text-[#1C1A17] mt-1 mb-3">{activeProduct.name}</h3>
                    <p className="font-serif text-2xl font-bold text-[#1C1A17] mb-4 tabular-nums">
                      {formatPrice(activeProduct.priceNGN, activeProduct.priceUSD)}
                    </p>
                    <p className="text-sm text-[#524E48] mb-6 leading-relaxed">{activeProduct.description}</p>
                    
                    <div className="space-y-2 mb-8">
                      <p className="text-xs uppercase tracking-wider font-semibold text-[#706B63]">Specifications</p>
                      <ul className="space-y-1.5 text-xs text-[#524E48]">
                        {activeProduct.details.map((detail, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      handleWhatsAppOrder(activeProduct.name);
                      setActiveProduct(null);
                    }}
                    className="w-full bg-[#25D366] hover:bg-[#22bf5b] text-white py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Order via WhatsApp ({displayPhone})</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
