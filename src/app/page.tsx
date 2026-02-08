"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShoppingBag, X, Plus, Minus, Trash2, 
  Instagram, Facebook, Phone, Sparkles, 
  MapPin, Mail, Truck, Star,
  Menu, Heart, Search, ChevronRight, 
  Scissors, Ruler, Play, Send
} from 'lucide-react';

// --- Types & Interfaces ---
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  img: string;
  sizes: string[];
}

interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

// --- Sample Data ---
const PRODUCTS: Product[] = [
  { id: 1, name: "Ivory Bridal Lehenga", price: 155000, category: 'Bridal', sizes: ['S', 'M', 'L'], img: "https://images.unsplash.com/photo-1594473756659-13b303535451?q=80&w=800" },
  { id: 2, name: "Pastel Rose Gala", price: 45000, category: 'Party Wear', sizes: ['M', 'L', 'XL'], img: "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?q=80&w=800" },
  { id: 3, name: "Midnight Silk Kaftan", price: 28000, category: 'New Arrivals', sizes: ['S', 'M'], img: "https://images.unsplash.com/photo-1539109132381-31a15b22b8ae?q=80&w=800" },
  { id: 4, name: "Beige Organza Suit", price: 32000, category: 'Casual Wear', sizes: ['S', 'M', 'L', 'XL'], img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800" },
  { id: 5, name: "Crimson Velvet Jora", price: 85000, category: 'Bridal', sizes: ['M', 'L'], img: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=800" },
  { id: 6, name: "Floral Summer Lawn", price: 12000, category: 'Casual Wear', sizes: ['S', 'M', 'L'], img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800" },
  { id: 7, name: "Kids Silk Sherwani", price: 15000, category: 'Kids Wear', sizes: ['S', 'M'], img: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?q=80&w=800" },
  { id: 8, name: "Gold Dust Chiffon", price: 52000, category: 'Party Wear', sizes: ['M', 'L'], img: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800" },
];

export default function SaminaBukhariBoutique() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // --- Cart Logic ---
  const addToCart = (product: Product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1, selectedSize: 'M' }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: number) => setCart(prev => prev.filter(item => item.id !== id));
  
  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5] font-sans selection:bg-[#ff8da1] selection:text-white">
      
      {/* --- Floating WhatsApp --- */}
      <a href="https://wa.me/yournumber" className="fixed bottom-8 right-8 z-\[100\] bg-[#25D366] p-4 rounded-full shadow-2xl hover:scale-110 transition-transform">
        <Phone className="text-white w-6 h-6" />
      </a>

      {/* --- NAVBAR --- */}
      <nav className="fixed w-full z-\[90\] bg-black/60 backdrop-blur-xl border-b border-white/5 px-6 md:px-12 py-5 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <button onClick={() => setIsMenuOpen(true)} className="lg:hidden hover:text-pink-400 transition-colors">
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex flex-col">
             <span className="text-2xl font-serif font-bold tracking-tighter text-white">SAMINA <span className="text-pink-500">BUKHARI</span></span>
             <span className="text-[8px] uppercase tracking-[0.4em] text-pink-300 font-bold">Luxury Fashion Boutique</span>
          </div>
        </div>

        <div className="hidden lg:flex gap-8 text-[11px] uppercase tracking-widest font-bold text-gray-400">
          {['Home', 'Collections', 'Bridal', 'Party Wear', 'Custom Order', 'About'].map(link => (
            <a key={link} href={`#${link.toLowerCase().replace(' ', '')}`} className="hover:text-pink-400 transition-colors">{link}</a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <Search className="w-5 h-5 cursor-pointer hover:text-pink-400" />
          <div className="relative cursor-pointer" onClick={() => setIsCartOpen(true)}>
            <ShoppingBag className="w-6 h-6 hover:text-pink-400" />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-pink-600 text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cart.length}
              </span>
            )}
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1591360236480-9c6a4cb3a6de?q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-1000"
          alt="Boutique Hero"
        />
        <div className="absolute inset-0 bgbg-gradient-to-t  from-[#0a0a0a] via-transparent to-black/40" />
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <div className="inline-block px-4 py-1 mb-6 border border-pink-500/30 rounded-full bg-pink-500/10 backdrop-blur-md">
            <span className="text-pink-400 text-[10px] uppercase font-bold tracking-[0.3em]">New Season Collection 2026</span>
          </div>
          <h1 className="text-6xl md:text-9xl font-serif italic mb-8 leading-tight">
            Elegance <br/> <span className="text-pink-500 not-italic font-bold">Redefined</span>
          </h1>
          <p className="text-gray-400 mb-12 text-lg italic font-light max-w-2xl mx-auto">
            Discover bespoke luxury wear handcrafted with tradition and finished with modern grace.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="bg-pink-600 text-white px-12 py-5 font-bold text-[11px] uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all shadow-[0_0_30px_rgba(219,39,119,0.3)]">Shop Collection</button>
            <button className="border border-white/20 backdrop-blur-md px-12 py-5 font-bold text-[11px] uppercase tracking-[0.3em] hover:bg-white/10 transition-all">Lookbook 2026</button>
          </div>
        </div>
      </section>

      {/* --- COLLECTIONS CATEGORIES --- */}
      <section id="collections" className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-serif italic mb-16 text-center">Curated Collections</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {['Bridal', 'Party Wear', 'Casual Wear', 'Kids Wear', 'New Arrivals'].map((cat, i) => (
            <div key={i} className="group relative aspect-\[4\/5\] overflow-hidden cursor-pointer rounded-sm">
              <img src={PRODUCTS[i].img} className="w-full h-full object-cover group-hover:scale-110 transition duration-700 opacity-60 group-hover:opacity-100" />
              <div className="absolute inset-0bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                <span className="text-[10px] uppercase font-bold tracking-[0.2em]">{cat}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- PRODUCT GRID --- */}
      <section className="py-24 px-6 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <p className="text-pink-500 text-[10px] font-bold uppercase tracking-[0.4em] mb-2">Signature Series</p>
              <h3 className="text-5xl font-serif italic">The Boutique Gallery</h3>
            </div>
            <div className="hidden md:flex gap-8 text-[10px] font-bold uppercase tracking-widest text-gray-500">
              {['All', 'Bridal', 'Party Wear', 'Casual'].map(t => (
                <button key={t} onClick={() => setActiveCategory(t)} className={`hover:text-pink-400 transition ${activeCategory === t ? 'text-pink-500' : ''}`}>{t}</button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {PRODUCTS.map((p) => (
              <div key={p.id} className="group">
                <div className="relative aspect-\[3\/4\] mb-6 overflow-hidden bg-zinc-900">
                  <img src={p.img} className="w-full h-full object-cover group-hover:scale-105 transition duration-700 opacity-80" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4">
                    <button onClick={() => addToCart(p)} className="bg-white text-black p-4 rounded-full hover:bg-pink-500 hover:text-white transition"><ShoppingBag className="w-5 h-5" /></button>
                    <button 
                      onClick={() => setWishlist(prev => prev.includes(p.id) ? prev.filter(id => id !== p.id) : [...prev, p.id])} 
                      className={`p-4 rounded-full transition ${wishlist.includes(p.id) ? 'bg-pink-500 text-white' : 'bg-white text-black hover:bg-pink-500 hover:text-white'}`}
                    >
                      <Heart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <p className="text-pink-400 text-[9px] font-bold uppercase tracking-widest mb-1">{p.category}</p>
                <h4 className="text-lg font-serif mb-2 italic group-hover:text-pink-300 transition">{p.name}</h4>
                <div className="flex gap-2 mb-4">
                  {p.sizes.map(s => <span key={s} className="text-[9px] border border-white/10 px-2 py-1 text-gray-500">{s}</span>)}
                </div>
                <p className="text-xl font-bold tracking-tighter">PKR {p.price.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CUSTOM STITCHING FORM --- */}
      <section id="customorder" className="py-32 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 text-pink-500/10 rotate-12"><Scissors className="w-64 h-64" /></div>
            <h3 className="text-6xl font-serif italic mb-8 relative z-10 leading-tight">Bespoke <br/> <span className="text-pink-500">Tailoring</span></h3>
            <p className="text-gray-400 mb-12 italic">Every body is unique. Provide your measurements for a perfect custom-stitched experience. Our master tailors ensure perfection in every inch.</p>
            
            <div className="bg-white/5 p-8 border border-white/10 rounded-lg">
               <div className="flex items-center gap-6 mb-8">
                  <div className="bg-pink-500/20 p-4 rounded-full"><Ruler className="text-pink-400" /></div>
                  <div>
                    <h5 className="font-bold uppercase text-xs tracking-widest">Measurement Guide</h5>
                    <p className="text-[10px] text-gray-500 mt-1">Ensure you measure snugly but not tight.</p>
                  </div>
               </div>
               <img src="https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?q=80&w=600" className="w-full h-48 object-cover rounded grayscale" alt="Measurement" />
            </div>
          </div>

          <form className="space-y-6 bg-white/5 p-12 backdrop-blur-md border border-white/10">
            <div className="grid grid-cols-2 gap-6">
              <input type="text" placeholder="Full Name" className="bg-transparent border-b border-white/20 py-4 focus:border-pink-500 outline-none text-sm" />
              <input type="text" placeholder="Phone Number" className="bg-transparent border-b border-white/20 py-4 focus:border-pink-500 outline-none text-sm" />
            </div>
            <div className="grid grid-cols-3 gap-6">
              <input type="text" placeholder="Chest (in)" className="bg-transparent border-b border-white/20 py-4 focus:border-pink-500 outline-none text-sm" />
              <input type="text" placeholder="Waist (in)" className="bg-transparent border-b border-white/20 py-4 focus:border-pink-500 outline-none text-sm" />
              <input type="text" placeholder="Length (in)" className="bg-transparent border-b border-white/20 py-4 focus:border-pink-500 outline-none text-sm" />
            </div>
            <select className="w-full bg-transparent border-b border-white/20 py-4 focus:border-pink-500 outline-none text-sm text-gray-400">
              <option>Select Fabric Choice</option>
              <option>Pure Silk</option>
              <option>Raw Silk</option>
              <option>Chiffon</option>
              <option>Velvet</option>
            </select>
            <textarea placeholder="Special Instructions/Notes" className="w-full bg-transparent border-b border-white/20 py-4 focus:border-pink-500 outline-none text-sm h-32"></textarea>
            <button className="w-full bg-pink-600 text-white py-6 font-bold uppercase tracking-[0.4em] text-[10px] hover:bg-white hover:text-black transition-all">Submit Custom Request</button>
          </form>
        </div>
      </section>

      {/* --- LOOKBOOK & VIDEO --- */}
      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-serif italic mb-4 text-pink-500">The Visual Diary</h3>
            <p className="text-gray-500 uppercase text-[10px] tracking-[0.4em]">Lookbook Winter 2026</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
             <div className="lg:col-span-2 aspect-video bg-zinc-900 relative group overflow-hidden">
               {/* Sample Video Embed */}
               <iframe className="w-full h-full opacity-70" src="https://www.youtube.com/embed/dQw4w9WgXcQ?controls=0" title="Fashion Film"></iframe>
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover:opacity-0 transition">
                  <Play className="w-20 h-20 text-white/20" />
               </div>
             </div>
             <div className="grid grid-cols-1 gap-6">
                <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800" className="w-full h-full object-cover grayscale" />
                <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=800" className="w-full h-full object-cover" />
             </div>
          </div>
        </div>
      </section>

      {/* --- REVIEWS --- */}
      <section className="py-24 px-6 bg-[#080808]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {[1, 2, 3].map(i => (
              <div key={i} className="p-10 border border-white/5 bg-white/5 rounded-sm hover:border-pink-500/30 transition">
                <div className="flex gap-1 text-pink-500 mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 fill-current" />)}
                </div>
                <p className="italic text-gray-400 mb-8 leading-relaxed">"The attention to detail in the bridal embroidery was breathtaking. Samina Bukhari truly understands luxury."</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-zinc-800" />
                  <div>
                    <h6 className="text-[10px] font-bold uppercase tracking-widest">Sana Malik</h6>
                    <p className="text-[8px] text-gray-500 uppercase">Verified Client</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CART SIDEBAR --- */}
      <div className={`fixed right-0 top-0 h-full w-full md\:w-\[500px\] bg-[#0d0d0d] z-\[100\] border-l border-white/5 transition-transform duration-700 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-12 flex flex-col h-full">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-serif italic">Your Bag</h2>
            <X className="cursor-pointer hover:rotate-90 transition w-8 h-8" onClick={() => setIsCartOpen(false)} />
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-8 pr-4 custom-scrollbar">
            {cart.length === 0 ? (
              <p className="text-center py-24 text-gray-600 italic">Your bag is currently empty.</p>
            ) : (
              cart.map(item => (
                <div key={item.id} className="flex gap-6 items-start">
                  <div className="w-24 h-32 bg-zinc-800 .flex-shrink-0">
                    <img src={item.img} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <h4 className="text-[10px] font-bold uppercase tracking-widest">{item.name}</h4>
                      <Trash2 className="w-4 h-4 text-gray-600 cursor-pointer hover:text-red-500" onClick={() => removeFromCart(item.id)} />
                    </div>
                    <p className="text-pink-500 text-xs font-serif italic mt-1">PKR {item.price.toLocaleString()}</p>
                    <div className="flex items-center gap-4 mt-4">
                       <button className="text-gray-500 hover:text-white"><Minus className="w-3 h-3"/></button>
                       <span className="text-xs">{item.quantity}</span>
                       <button className="text-gray-500 hover:text-white"><Plus className="w-3 h-3"/></button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="pt-8 border-t border-white/10 space-y-6">
              <div className="flex justify-between">
                <span className="text-xs uppercase tracking-widest text-gray-500">Subtotal</span>
                <span className="text-2xl font-serif italic text-pink-500">PKR {totalPrice.toLocaleString()}</span>
              </div>
              <button className="w-full bg-pink-600 text-white py-6 font-bold uppercase tracking-[0.4em] text-[10px] hover:bg-white hover:text-black transition-all">Checkout Now</button>
            </div>
          )}
        </div>
      </div>

      {/* --- FOOTER --- */}
      <footer id="footer" className="py-24 px-6 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="space-y-8">
            <h2 className="text-2xl font-serif font-bold tracking-tighter">SAMINA <span className="text-pink-500">BUKHARI</span></h2>
            <p className="text-gray-500 text-xs italic leading-relaxed">Elegance in every stitch. We craft luxury fashion for the modern woman who values tradition and grace.</p>
            <div className="flex gap-6">
              <Instagram className="w-5 h-5 text-gray-600 hover:text-pink-500 cursor-pointer" />
              <Facebook className="w-5 h-5 text-gray-600 hover:text-pink-500 cursor-pointer" />
            </div>
          </div>
          
          <div>
            <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-8">Collections</h5>
            <ul className="text-gray-600 text-[10px] space-y-4 uppercase tracking-widest font-bold">
              <li className="hover:text-pink-500 cursor-pointer transition">Bridal Couture</li>
              <li className="hover:text-pink-500 cursor-pointer transition">Luxury Pret</li>
              <li className="hover:text-pink-500 cursor-pointer transition">Custom Orders</li>
              <li className="hover:text-pink-500 cursor-pointer transition">Size Guide</li>
            </ul>
          </div>

          <div>
            <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-8">Support</h5>
            <ul className="text-gray-600 text-[10px] space-y-4 uppercase tracking-widest font-bold">
              <li className="hover:text-pink-500 cursor-pointer transition">Shipping Policy</li>
              <li className="hover:text-pink-500 cursor-pointer transition">Returns & Exchange</li>
              <li className="hover:text-pink-500 cursor-pointer transition">Privacy Policy</li>
              <li className="hover:text-pink-500 cursor-pointer transition">FAQs</li>
            </ul>
          </div>

          <div className="space-y-8">
            <h5 className="text-[10px] font-bold uppercase tracking-[0.3em]">Newsletter</h5>
            <div className="relative">
              <input type="email" placeholder="Your Email" className="w-full bg-transparent border-b border-white/10 py-3 text-xs focus:border-pink-500 outline-none" />
              <button className="absolute right-0 top-3 text-pink-500"><Send className="w-4 h-4"/></button>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[9px] text-gray-700 tracking-[0.4em] font-bold uppercase">
          <p>© 2026 SAMINA BUKHARI LUXURY BOUTIQUE</p>
          <div className="flex gap-8">
            <span>Crafted by Grace</span>
            <span>Handmade with Love</span>
          </div>
        </div>
      </footer>

      {/* --- MOBILE MENU OVERLAY --- */}
      <div className={`fixed inset-0 z-\[100\] bg-black transition-transform duration-700 ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="h-full flex flex-col p-12">
          <div className="flex justify-end"><X className="w-10 h-10 cursor-pointer" onClick={() => setIsMenuOpen(false)} /></div>
          <div className="flex-1 flex flex-col justify-center items-center gap-10 text-4xl font-serif italic">
            {['Home', 'Collections', 'Bridal', 'Custom Order', 'Contact'].map(link => (
              <a key={link} href={`#${link.toLowerCase().replace(' ', '')}`} onClick={() => setIsMenuOpen(false)} className="hover:text-pink-500 transition-all">{link}</a>
            ))}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar { width: 2px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #db2777; }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
}