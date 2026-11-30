import React, { useState, useEffect } from 'react';
import { 
  Leaf, Droplet, Snowflake, Heart, CheckCircle2, Package, Cake, 
  Gift, PartyPopper, Users, Coffee, Star, MessageCircle, Clock, 
  Truck, Banknote, Headphones, ChevronDown, ShieldCheck, Ban, 
  ChefHat, Sparkles, ChevronRight, XCircle, AlertCircle, 
  ThumbsUp, Shield, ArrowRight, Camera, Cookie, CircleDashed,
  Award, Milk, ShoppingBag, User, Phone, Mail, Home, MapPin, Building, Lock,
  Facebook, Instagram, Send, Menu, Croissant, X, Scale
} from 'lucide-react';

// --- Shared Components ---
const Divider = ({ text }: { text: string }) => (
  <div className="flex items-center justify-center space-x-4 my-12">
    <div className="h-px bg-slate-900/30 w-12 md:w-32 relative">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 border border-slate-300 rotate-45 bg-slate-50"></div>
    </div>
    <h2 className="text-lg md:text-2xl font-sans tracking-tight font-semibold text-slate-900 uppercase tracking-wider text-center px-2 md:px-4 leading-tight">
      {text}
    </h2>
    <div className="h-px bg-slate-900/30 w-12 md:w-32 relative">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 border border-slate-300 rotate-45 bg-slate-50"></div>
    </div>
  </div>
);

// --- 1. Hero Section ---
const HeroSection = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <section className="relative w-full overflow-hidden bg-[#FDFBF7]" id="utama">
      {/* Mobile Menu Overlay - Glassmorphism */}
      <div 
        className={`fixed inset-0 z-[100] transition-all duration-500 ease-in-out ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop blur background */}
        <div className="absolute inset-0 bg-white/40 backdrop-blur-xl" onClick={() => setIsMenuOpen(false)}></div>
        
        {/* Menu Content Glass Panel */}
        <div 
          className={`absolute inset-0 sm:inset-4 md:inset-10 lg:inset-y-10 lg:inset-x-[25%] flex flex-col items-center p-6 sm:p-8 transition-transform duration-500 delay-100 ease-out bg-[#FCFAF5]/98 backdrop-blur-3xl sm:rounded-[2.5rem] border border-[#D4AF37]/30 shadow-[0_20px_60px_-15px_rgba(212,175,55,0.2)] overflow-y-auto ${
            isMenuOpen ? 'translate-y-0 scale-100' : 'translate-y-12 scale-95'
          }`}
        >
          <button 
            onClick={() => setIsMenuOpen(false)}
            className="absolute top-6 right-6 md:top-8 md:right-8 w-12 h-12 flex items-center justify-center rounded-full bg-white text-[#38261A] hover:bg-[#F0E6D5] transition-all duration-300 border border-[#E8E0D5] shadow-sm hover:shadow-md z-10"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
          
          <img 
            src="https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-14-2026-03_13_29-PM.png" 
            alt="Le Craquelin Logo" 
            className="h-24 md:h-32 w-auto object-contain mb-2 mt-4"
          />
          
          <div className="w-full flex items-center justify-center gap-2 mb-8">
            <div className="h-px bg-[#D4AF37]/40 w-12"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/60"></div>
            <div className="h-px bg-[#D4AF37]/40 w-12"></div>
          </div>
              
          <nav className="flex flex-col items-center gap-4 w-full max-w-sm mb-6">
            {[
              { label: 'UTAMA', sub: 'KEMBALI KE HALAMAN UTAMA', href: '#utama', Icon: Home, active: true },
              { label: 'KEISTIMEWAAN', sub: 'APA YANG MEMBUAT KAMI ISTIMEWA', href: '#keistimewaan', Icon: Sparkles },
              { label: 'PERBANDINGAN', sub: 'BANDINGKAN DAN PILIH TERBAIK', href: '#perbandingan', Icon: Scale },
              { label: 'PAKEJ', sub: 'PAKEJ PILIHAN TERBAIK', href: '#tempah', Icon: Package },
              { label: 'TEMPAHAN', sub: 'BUAT TEMPAHAN ANDA SEKARANG', href: '#borang-bayaran', Icon: MapPin },
            ].map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`w-full flex items-center p-3 rounded-3xl border transition-all duration-300 group ${
                  link.active 
                    ? 'bg-gradient-to-r from-[#F3E6CD] via-[#FCFAF5] to-white border-[#D4AF37]/50 shadow-[0_4px_15px_-3px_rgba(212,175,55,0.2)]' 
                    : 'bg-[#FCFAF5] border-[#E8E0D5] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] hover:bg-white hover:border-[#D4AF37]/40 hover:shadow-md'
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex flex-shrink-0 items-center justify-center mr-4 transition-colors ${
                  link.active ? 'bg-[#C29633] text-white shadow-inner' : 'bg-[#F9F4EB] text-[#C29633] group-hover:bg-[#F0E6D5]'
                }`}>
                  <link.Icon className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <div className="flex-grow flex flex-col justify-center">
                  <span className="font-serif font-bold text-[#38261A] text-[17px] leading-tight group-hover:text-[#B0862A] transition-colors">{link.label}</span>
                  <span className="text-[8px] font-bold tracking-widest text-[#B0862A] uppercase leading-tight mt-0.5">{link.sub}</span>
                </div>
                <ChevronRight className={`w-5 h-5 flex-shrink-0 mr-2 ${link.active ? 'text-[#B0862A]' : 'text-[#C29633]/50 group-hover:text-[#B0862A]'}`} />
              </a>
            ))}
          </nav>

          <div className="w-full flex items-center justify-center gap-2 mb-6">
            <div className="h-px bg-[#D4AF37]/40 w-16"></div>
            <div className="w-2 h-2 rounded-full border border-[#D4AF37]/60 flex items-center justify-center">
              <div className="w-0.5 h-0.5 bg-[#D4AF37]/60 rounded-full"></div>
            </div>
            <div className="h-px bg-[#D4AF37]/40 w-16"></div>
          </div>
              
          <a 
            href="https://wa.me/60123456789" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full max-w-sm bg-[#38261A] text-white rounded-[2rem] p-4 flex items-center justify-center gap-4 hover:bg-[#2A1C13] transition-all duration-300 border border-[#D4AF37]/30 shadow-xl group"
          >
            <MessageCircle className="w-8 h-8 text-[#D4AF37] group-hover:scale-110 transition-transform" strokeWidth={1.5} />
            <div className="flex flex-col items-start">
              <span className="font-bold tracking-widest text-sm md:text-base text-[#FAF8F5] leading-tight">WHATSAPP KAMI</span>
              <span className="text-[9px] text-[#D4AF37] tracking-wider uppercase font-medium mt-0.5">KAMI SEDIA MEMBANTU ANDA</span>
            </div>
          </a>

          <div className="mt-8 text-center pb-4">
             <p className="text-xs text-[#38261A] font-serif font-medium leading-tight mb-2">
               Rangup di luar. Lembut di dalam.<br/>
               <span className="italic text-[#B0862A]">Setiap suapan penuh kenikmatan!</span>
             </p>
             <div className="flex items-center justify-center gap-2">
                <div className="h-px bg-[#D4AF37]/30 w-8"></div>
                <Heart className="w-3 h-3 text-[#B0862A] stroke-1" />
                <div className="h-px bg-[#D4AF37]/30 w-8"></div>
             </div>
          </div>
        </div>
      </div>

      {/* Floating Menu Toggle Button */}
      <button 
        onClick={() => setIsMenuOpen(true)}
        className="fixed top-4 right-4 z-40 w-12 h-12 flex items-center justify-center rounded-full bg-white/90 backdrop-blur-md text-[#38261A] hover:bg-[#38261A] hover:text-white transition-all duration-300 border border-[#D4AF37]/40 shadow-lg hover:shadow-xl group"
        aria-label="Menu"
      >
        <Menu className="w-6 h-6 transition-transform group-hover:scale-110" />
      </button>

      {/* Hero Poster with Overlaid CTA Buttons */}
      <div className="w-full flex justify-center bg-[#FDFBF7]">
        <div className="relative w-full max-w-4xl">
          <img 
            src="https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-18-2026-11_15_55-PM.png" 
            alt="Le Craquelin" 
            className="w-full h-auto block object-contain shadow-sm"
          />

          {/* Subtle bottom gradient shadow overlay for enhanced contrast */}
          <div className="absolute inset-x-0 bottom-0 h-36 sm:h-48 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none"></div>

          {/* CTA Buttons placed directly on the poster */}
          <div className="absolute bottom-4 sm:bottom-8 md:bottom-12 left-0 right-0 px-4 z-20 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-xs sm:max-w-md md:max-w-xl mx-auto">
            <a 
              href="#tempah" 
              className="w-full sm:w-auto flex-1 flex items-center justify-between sm:justify-center gap-2.5 px-5 py-3 md:py-4 bg-gradient-to-r from-[#C29633] via-[#D4AF37] to-[#C29633] text-[#1A120C] rounded-full shadow-[0_10px_25px_rgba(0,0,0,0.5)] hover:shadow-[0_12px_30px_rgba(194,150,51,0.6)] hover:-translate-y-1 transition-all duration-300 group border border-[#FFF8E7]/40"
            >
              <Package className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" strokeWidth={1.5} />
              <span className="flex-grow text-center text-xs md:text-sm font-bold tracking-[0.15em] uppercase">DAPATKAN SEKARANG</span>
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform flex-shrink-0" />
            </a>
            
            <a 
              href="https://wa.me/60123456789" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-full sm:w-auto flex-1 flex items-center justify-between sm:justify-center gap-2.5 px-5 py-3 md:py-4 bg-[#FAF8F5]/95 backdrop-blur-md border-2 border-[#38261A] text-[#1A120C] rounded-full shadow-[0_10px_25px_rgba(0,0,0,0.4)] hover:bg-white hover:-translate-y-1 transition-all duration-300 group"
            >
              <svg className="w-5 h-5 md:w-6 md:h-6 fill-current flex-shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
              </svg>
              <span className="flex-grow text-center text-xs md:text-sm font-bold tracking-[0.15em] uppercase">WHATSAPP KAMI</span>
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform flex-shrink-0" />
            </a>
          </div>
        </div>
      </div>
  </section>
  );
};

// --- 4. Comparison Section / Comparison Table ---
const ComparisonSection = () => (
  <section className="pt-2 pb-20 bg-white" id="perbandingan">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <Divider text="Cream Puff Biasa VS Cream Puff Le Craquelin" />
      
      <div className="overflow-hidden bg-white rounded-2xl border border-[#E8E0D5] shadow-sm">
        <div className="grid grid-cols-3 border-b border-[#E8E0D5]">
          <div className="p-4 md:p-8 text-sm md:text-base font-bold text-[#A69B8D] uppercase tracking-wider hidden sm:block bg-[#FDFBF7]">Kriteria</div>
          <div className="p-4 md:p-8 text-sm md:text-base font-bold text-[#A69B8D] uppercase tracking-wider sm:hidden bg-[#FDFBF7]">Kriteria</div>
          <div className="p-4 md:p-8 text-center border-l border-[#E8E0D5] bg-red-50 flex items-center justify-center">
            <span className="text-sm md:text-lg font-bold text-red-800/80 uppercase tracking-wider block">Cream Puff Biasa</span>
          </div>
          <div className="p-4 md:p-8 text-center border-l border-[#C29633]/30 bg-gradient-to-br from-[#D4AF37] to-[#B58529] text-white flex items-center justify-center shadow-[inset_0_2px_10px_rgba(255,255,255,0.2)]">
            <span className="text-sm md:text-lg font-bold uppercase tracking-wider block drop-shadow-md">Le Craquelin</span>
          </div>
        </div>
        
        {[
          { label: "Tekstur Kulit", bad: "Lembik & Liat", good: "Rangup (Craquelin Crust)" },
          { label: "Kuantiti Inti", bad: "Sikit & Separuh Kosong", good: "Penuh Melimpah" },
          { label: "Tahap Kemanisan", bad: "Sangat Manis (Cepat Muak)", good: "Manis Seimbang (Less Sweet)" },
        ].map((row, idx) => (
          <div key={idx} className="grid grid-cols-3 border-b border-[#E8E0D5] last:border-0 hover:bg-[#FDFBF7] transition-colors">
            <div className="p-4 md:p-8 flex items-center text-base md:text-lg font-bold text-[#38261A] bg-[#FDFBF7]">
              {row.label}
            </div>
            <div className="p-4 md:p-8 border-l border-[#E8E0D5] bg-red-50/50 flex flex-col items-center justify-center text-center">
              <XCircle className="w-6 h-6 md:w-8 md:h-8 text-red-400 mb-2" strokeWidth={1.5} />
              <span className="text-sm md:text-base text-[#5C4B3E] font-medium">{row.bad}</span>
            </div>
            <div className="p-4 md:p-8 border-l border-[#C29633]/20 bg-[#D4AF37]/5 flex flex-col items-center justify-center text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-[#D4AF37]/10 to-transparent opacity-50 pointer-events-none"></div>
              <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 text-[#B58529] mb-2 relative z-10" strokeWidth={1.5} />
              <span className="text-sm md:text-base font-bold text-[#38261A] relative z-10">{row.good}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// --- 5. Product Introduction / Solution Section ---
const SolutionSection = () => (
  <section className="py-24 bg-gradient-to-br from-[#FDFBF7] via-[#F9F2E3] to-[#F0E4CE] relative overflow-hidden" id="keistimewaan">
    <div className="absolute inset-0 z-0 opacity-[0.03]">
      <img 
        src="https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-13-2026-08_09_11-PM.png" 
        alt="Le Craquelin Solution Background" 
        className="w-full h-full object-cover object-center mix-blend-multiply"
      />
    </div>
    
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
      <span className="text-[#38261A] font-bold tracking-widest uppercase text-xs mb-6 block">Bukan Sekadar Cream Puff Biasa</span>
      <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#1A120C] mb-8 leading-tight">
        Memperkenalkan Karya Seni Pastri,<br/>Le Craquelin Choux.
      </h2>
      <p className="text-[#38261A]/90 font-medium text-base md:text-lg mb-12 text-balance mx-auto">
        Lupakan cream puff yang mengecewakan. Kami mengambil masa berbulan-bulan untuk menyempurnakan resepi ini. Hasilnya? Gabungan kerak 'craquelin' yang rangup sempurna dengan inti kastard vanilla yang diadun lembut ibarat baldu.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12 w-full max-w-4xl mx-auto">
        {[
          "https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-13-2026-08_09_11-PM-1.png",
          "https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-13-2026-08_07_02-PM.png",
          "https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-13-2026-07_48_33-PM.png",
          "https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-13-2026-08_14_27-PM.png"
        ].map((img, idx) => (
          <div key={idx} className="group relative aspect-square overflow-hidden rounded-2xl bg-[#38261A]/10 border border-[#38261A]/20 shadow-lg">
            <img 
              src={img} 
              alt={`Galeri ${idx + 1}`} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        ))}
      </div>

      <a href="#borang-bayaran" className="inline-flex items-center justify-center bg-[#38261A] text-white hover:bg-[#1A120C] transition-colors duration-300 px-8 py-4 rounded-full font-bold shadow-[0_8px_25px_rgba(56,38,26,0.3)] text-base">
        Saya Nak Cuba Sekarang! <ArrowRight className="w-6 h-6 ml-3" />
      </a>
    </div>
  </section>
);

const ProductShowcaseSection = ({ onSelectPackage }: { onSelectPackage: (pkg: any) => void }) => {
  const packages = [
    { 
      id: "6pcs",
      title: "Cream Puff Le Craquelin 6 PCS", 
      name: "6 PCS",
      price: "RM23.90", 
      value: "23.90", 
      img: "https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-13-2026-07_55_41-PM.png", 
      paymentLink: ""
    },
    { 
      id: "12pcs",
      title: "Cream Puff Le Craquelin 12 PCS", 
      name: "12 PCS",
      price: "RM42.90", 
      value: "42.90", 
      img: "https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-13-2026-07_57_09-PM.png", 
      paymentLink: ""
    },
    { 
      id: "20pcs",
      title: "Cream Puff Le Craquelin 20 PCS", 
      name: "20 PCS",
      price: "RM69.90", 
      value: "69.90", 
      img: "https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-13-2026-07_58_33-PM.png", 
      paymentLink: ""
    }
  ];

  return (
    <section className="py-20 bg-[#FAF6F0] relative overflow-hidden" id="tempah">
      {/* Background radial gradient similar to image (subtle) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/40 via-transparent to-transparent pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-12 relative">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-[1px] w-12 bg-[#D4AF37]/50"></div>
            <div className="w-2 h-2 rotate-45 bg-[#D4AF37]"></div>
            <h2 className="text-lg md:text-xl font-serif tracking-widest font-bold text-[#4A3525] uppercase">
              SHOP
            </h2>
            <div className="w-2 h-2 rotate-45 bg-[#D4AF37]"></div>
            <div className="h-[1px] w-12 bg-[#D4AF37]/50"></div>
          </div>

          <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#38261A] mb-2 leading-tight">
            Pilihan Pakej
          </h3>
          <h4 className="text-3xl md:text-4xl font-serif font-bold text-[#B58529] mb-6">
            Cream Puff Le Craquelin
          </h4>

          <div className="flex items-center justify-center gap-4 opacity-80">
            <div className="flex items-center gap-1"><div className="w-1 h-1 rounded-full bg-[#B58529]"></div><div className="h-[1px] w-16 bg-[#B58529]"></div></div>
            <p className="text-[#5C4B3E] font-medium text-sm md:text-base">Rangup di luar, lembut & berkrim di dalam.</p>
            <div className="flex items-center gap-1"><div className="h-[1px] w-16 bg-[#B58529]"></div><div className="w-1 h-1 rounded-full bg-[#B58529]"></div></div>
          </div>

          {/* Freshly Made Badge */}
          <div className="absolute top-0 right-0 md:right-8 w-24 h-24 md:w-32 md:h-32 rounded-full border border-[#D4AF37]/30 bg-white/50 backdrop-blur-sm flex flex-col items-center justify-center shadow-sm -mt-4 md:-mt-8 hidden sm:flex">
            <span className="text-[#38261A] text-[10px] md:text-xs font-bold tracking-widest uppercase mb-1">Freshly</span>
            <ChefHat className="w-5 h-5 md:w-6 md:h-6 text-[#D4AF37] mb-1" strokeWidth={1.5} />
            <span className="text-[#38261A] text-[10px] md:text-xs font-bold tracking-widest uppercase mt-0.5">Made</span>
            <span className="text-[#38261A] text-[8px] md:text-[10px] font-bold tracking-widest uppercase">With Love</span>
            <div className="absolute top-1/2 left-3 w-1 h-1 rounded-full bg-[#D4AF37]"></div>
            <div className="absolute top-1/2 right-3 w-1 h-1 rounded-full bg-[#D4AF37]"></div>
          </div>
        </div>

        {/* Packages List */}
        <div className="space-y-10 mb-12">
          {packages.map((pkg, index) => (
            <div 
              key={pkg.id} 
              onClick={() => onSelectPackage(pkg)}
              className="bg-white rounded-[2rem] p-5 md:p-8 shadow-sm border border-[#E8E0D5] flex flex-col md:flex-row gap-8 md:gap-10 cursor-pointer hover:border-[#C29633] hover:shadow-md transition-all group"
            >
              
              {/* Left: Image */}
              <div className="md:w-[50%] relative rounded-2xl overflow-hidden bg-[#F3EEE5] aspect-[4/3]">
                <img 
                  src={pkg.img} 
                  alt={pkg.title} 
                  className="w-full h-full object-cover object-center absolute inset-0 hover:scale-105 transition-transform duration-700"
                />
                {/* Simpan Sejuk Image Badge */}
                <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur-md border border-[#D4AF37]/40 rounded-xl px-3 py-2 flex items-center gap-2 shadow-sm">
                  <Snowflake className="w-5 h-5 text-[#B58529]" />
                  <div className="flex flex-col text-left">
                    <span className="text-[#38261A] text-xs font-bold leading-tight">Simpan Sejuk</span>
                    <span className="text-[#5C4B3E] text-[10px] leading-tight">Lebih Sedap!</span>
                  </div>
                </div>
              </div>

              {/* Right: Details & Price */}
              <div className="md:w-[50%] flex flex-col items-center text-center justify-center">
                
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-[#38261A] mb-6">
                  {pkg.name}
                </h3>

                <div className="grid grid-cols-2 gap-4 md:gap-6 w-full mb-8">
                  {/* Feature 1 */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-[#FDF8F0] border border-[#E8E0D5] flex items-center justify-center flex-shrink-0 shadow-sm">
                      <Snowflake className="w-6 h-6 text-[#B58529]" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h5 className="text-[#38261A] font-bold text-sm leading-tight mb-0.5">Kulit Craquelin</h5>
                      <p className="text-[#5C4B3E] text-xs leading-tight">Rangup & karamel<br/>di setiap gigitan</p>
                    </div>
                  </div>

                  {/* Feature 2 */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-[#FDF8F0] border border-[#E8E0D5] flex items-center justify-center flex-shrink-0 shadow-sm">
                      <Droplet className="w-6 h-6 text-[#B58529]" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h5 className="text-[#38261A] font-bold text-sm leading-tight mb-0.5">Inti Berkrim</h5>
                      <p className="text-[#5C4B3E] text-xs leading-tight">Lembut, manis<br/>dan seimbang</p>
                    </div>
                  </div>

                  {/* Feature 3 */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-[#FDF8F0] border border-[#E8E0D5] flex items-center justify-center flex-shrink-0 shadow-sm">
                      <Award className="w-6 h-6 text-[#B58529]" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h5 className="text-[#38261A] font-bold text-sm leading-tight mb-0.5">Premium Quality</h5>
                      <p className="text-[#5C4B3E] text-xs leading-tight">Bahan pilihan,<br/>rasa premium</p>
                    </div>
                  </div>

                  {/* Feature 4 */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-[#FDF8F0] border border-[#E8E0D5] flex items-center justify-center flex-shrink-0 shadow-sm">
                      <Sparkles className="w-6 h-6 text-[#B58529]" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h5 className="text-[#38261A] font-bold text-sm leading-tight mb-0.5">Freshly Made</h5>
                      <p className="text-[#5C4B3E] text-xs leading-tight">Dibuat segar<br/>untuk anda</p>
                    </div>
                  </div>
                </div>

                {/* Price Tag */}
                <div className="mb-6 bg-gradient-to-br from-[#38261A] to-[#1A120C] rounded-2xl px-8 py-4 shadow-[0_4px_20px_rgba(194,150,51,0.3)] border border-[#C29633]/30 relative overflow-hidden flex items-end gap-1 justify-center w-fit mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#D4AF37]/10 to-transparent pointer-events-none"></div>
                  <span className="text-white text-3xl md:text-4xl font-serif font-bold leading-none tracking-tight">{pkg.price}</span>
                  <span className="text-white/80 text-sm font-medium leading-none pb-0.5">/ {pkg.name}</span>
                </div>

              </div>

            </div>
          ))}
        </div>

        {/* Bottom Features Bar */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-[#E8E0D5] p-5 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 md:divide-x divide-[#E8E0D5] shadow-sm mb-6">
          
          <div className="flex flex-col items-center justify-center text-center px-2">
            <Leaf className="w-7 h-7 text-[#B58529] mb-2" strokeWidth={1.5} />
            <h6 className="text-[#38261A] font-bold text-[13px] md:text-sm mb-0.5">Tiada Pengawet</h6>
            <p className="text-[#5C4B3E] text-[11px] md:text-xs">100% Selamat</p>
          </div>

          <div className="flex flex-col items-center justify-center text-center px-2">
            <Milk className="w-7 h-7 text-[#B58529] mb-2" strokeWidth={1.5} />
            <h6 className="text-[#38261A] font-bold text-[13px] md:text-sm mb-0.5">Krim Berkualiti</h6>
            <p className="text-[#5C4B3E] text-[11px] md:text-xs">Rasa Premium</p>
          </div>

          <div className="flex flex-col items-center justify-center text-center px-2">
            <Gift className="w-7 h-7 text-[#B58529] mb-2" strokeWidth={1.5} />
            <h6 className="text-[#38261A] font-bold text-[13px] md:text-sm mb-0.5">Sesuai Untuk</h6>
            <p className="text-[#5C4B3E] text-[11px] md:text-xs">Hadiah & Majlis</p>
          </div>

          <div className="flex flex-col items-center justify-center text-center px-2">
            <Snowflake className="w-7 h-7 text-[#B58529] mb-2" strokeWidth={1.5} />
            <h6 className="text-[#38261A] font-bold text-[13px] md:text-sm mb-0.5">Simpan Sejuk</h6>
            <p className="text-[#5C4B3E] text-[11px] md:text-xs">Lebih Sedap</p>
          </div>

        </div>

        <div className="text-center">
           <p className="text-[#38261A] text-xs md:text-sm font-medium">Stok Terhad – Cepat Dapat, Cepat Habis!</p>
        </div>

      </div>
    </section>
  );
};

const OrderFormSection = ({ selectedPackage }: { selectedPackage: any }) => {
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '',
    address: '',
    postcode: '',
    city: '',
    state: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPackage) {
      setError("Sila pilih pakej terlebih dahulu.");
      return;
    }
    setLoading(true);
    setError('');

    // Proses simulasi sementara sebelum link dimasukkan
    setTimeout(() => {
      if (selectedPackage.paymentLink && selectedPackage.paymentLink !== "") {
        window.location.href = selectedPackage.paymentLink;
      } else {
        alert(`Sistem tempahan untuk ${selectedPackage.title} sedia! Sila masukkan link Toyyibpay anda nanti.`);
        setLoading(false);
      }
    }, 800);
  };

  return (
    <section className="py-20 bg-[#FAF6F0]" id="borang-bayaran">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Area */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]"></div>
            <h4 className="text-[#38261A] font-bold text-xs tracking-widest uppercase">LANGKAH 2</h4>
            <div className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#38261A] mb-4">
            BUTIRAN TEMPAHAN
          </h2>
          {/* Decorative Swirl */}
          <div className="flex items-center justify-center gap-4">
            <div className="h-[1px] w-16 bg-[#D4AF37]/50"></div>
            <div className="text-[#D4AF37]">
               <svg width="40" height="12" viewBox="0 0 40 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                 <path d="M15 6C15 8.20914 13.2091 10 11 10C8.79086 10 7 8.20914 7 6C7 3.79086 8.79086 2 11 2C13.2091 2 15 3.79086 15 6ZM15 6H25M25 6C25 8.20914 26.7909 10 29 10C31.2091 10 33 8.20914 33 6C33 3.79086 31.2091 2 29 2C26.7909 2 25 3.79086 25 6ZM22 6C22 7.10457 21.1046 8 20 8C18.8954 8 18 7.10457 18 6C18 4.89543 18.8954 4 20 4C21.1046 4 22 4.89543 22 6Z" stroke="currentColor" strokeWidth="1.5"/>
               </svg>
            </div>
            <div className="h-[1px] w-16 bg-[#D4AF37]/50"></div>
          </div>
        </div>

        {/* Steps Progress */}
        <div className="flex items-center justify-between mb-12 relative max-w-xl mx-auto px-4">
          <div className="absolute left-0 top-6 w-full h-[1px] bg-[#E8E0D5] -z-10"></div>
          <div className="absolute left-1/2 top-6 w-1/2 h-[1px] bg-[#E8E0D5] -z-10"></div>

          {/* Step 1 */}
          <div className="flex flex-col items-center bg-[#FAF6F0]">
            <div className="w-12 h-12 rounded-full bg-[#FAF6F0] border border-[#E8E0D5] flex items-center justify-center text-[#A69B8D] font-serif text-xl mb-3">1</div>
            <span className="text-[10px] md:text-xs font-bold text-[#A69B8D] tracking-widest uppercase">PILIH PRODUK</span>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center bg-[#FAF6F0]">
            <div className="w-12 h-12 rounded-full bg-[#B58529] border-4 border-[#FAF6F0] flex items-center justify-center text-white font-serif text-xl mb-3 shadow-sm shadow-[#B58529]/30">2</div>
            <span className="text-[10px] md:text-xs font-bold text-[#38261A] tracking-widest uppercase">BUTIRAN TEMPAHAN</span>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center bg-[#FAF6F0]">
            <div className="w-12 h-12 rounded-full bg-[#FAF6F0] border border-[#E8E0D5] flex items-center justify-center text-[#A69B8D] font-serif text-xl mb-3">3</div>
            <span className="text-[10px] md:text-xs font-bold text-[#A69B8D] tracking-widest uppercase">PENGESAHAN</span>
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-[#FAF6F0] border border-[#E8E0D5] rounded-[32px] p-6 md:p-10 shadow-sm relative z-10 mb-8 max-w-2xl mx-auto">
          
          {/* Selected Package Summary */}
          {selectedPackage && (
            <div className="bg-gradient-to-r from-[#38261A] to-[#2A1D13] text-[#FAF6F0] rounded-2xl p-6 mb-8 flex flex-col sm:flex-row items-center justify-between shadow-[0_8px_25px_rgba(194,150,51,0.25)] border border-[#C29633]/30 gap-4">
              <div className="flex items-center gap-4 text-center sm:text-left w-full sm:w-auto flex-col sm:flex-row">
                <div className="w-14 h-14 rounded-full bg-[#D4AF37]/20 flex items-center justify-center shrink-0">
                  <Package className="w-7 h-7 text-[#D4AF37]" strokeWidth={1.5} />
                </div>
                <div>
                  <h5 className="text-[#D4AF37] font-bold text-xs tracking-widest uppercase mb-1">Pakej Pilihan</h5>
                  <h3 className="text-xl md:text-2xl font-serif font-bold leading-tight text-white">{selectedPackage.name}</h3>
                </div>
              </div>
              <div className="text-center sm:text-right shrink-0">
                <div className="text-2xl md:text-3xl font-serif font-bold text-[#D4AF37]">{selectedPackage.price}</div>
              </div>
            </div>
          )}

          {/* Notice Box */}
          <div className="bg-[#FDFBF7] border border-[#E8E0D5] rounded-2xl p-5 mb-8 flex flex-col md:flex-row items-center justify-between shadow-sm gap-4">
            <div className="flex items-center gap-4 w-full">
              <div className="relative shrink-0">
                <ShoppingBag className="w-8 h-8 text-[#B58529]" strokeWidth={1.5} />
                <Heart className="w-3 h-3 text-[#B58529] absolute bottom-2 left-1/2 -translate-x-1/2" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <h5 className="text-[#38261A] font-bold text-sm leading-tight mb-1">Sila isi maklumat di bawah dengan lengkap</h5>
                <p className="text-[#5C4B3E] text-xs leading-tight">untuk memastikan tempahan anda sampai dengan selamat.</p>
              </div>
              <Heart className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]/20 hidden sm:block shrink-0" />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Nama */}
            <div>
              <label className="block text-sm font-bold text-[#38261A] mb-2">Nama Penuh</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <div className="w-10 h-10 rounded-full bg-[#FDF8F0] border border-[#E8E0D5] flex items-center justify-center">
                    <User className="w-5 h-5 text-[#B58529]" strokeWidth={1.5} />
                  </div>
                </div>
                <input 
                  type="text" 
                  required 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full pl-16 pr-4 py-4 text-sm rounded-2xl border border-[#E8E0D5] focus:outline-none focus:border-[#C29633] focus:ring-1 focus:ring-[#C29633] bg-[#FDFBF7] text-[#38261A] placeholder-[#A69B8D] shadow-sm"
                  placeholder="Contoh: Ahmad Albab"
                />
              </div>
            </div>

            {/* Telefon */}
            <div>
              <label className="block text-sm font-bold text-[#38261A] mb-2">Nombor Telefon</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <div className="w-10 h-10 rounded-full bg-[#FDF8F0] border border-[#E8E0D5] flex items-center justify-center">
                    <Phone className="w-5 h-5 text-[#B58529]" strokeWidth={1.5} />
                  </div>
                </div>
                <input 
                  type="tel" 
                  required 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full pl-16 pr-14 py-4 text-sm rounded-2xl border border-[#E8E0D5] focus:outline-none focus:border-[#C29633] focus:ring-1 focus:ring-[#C29633] bg-[#FDFBF7] text-[#38261A] placeholder-[#A69B8D] shadow-sm"
                  placeholder="Contoh: 0123456789"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-[#25D366] fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-bold text-[#38261A] mb-2">Alamat E-mel</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <div className="w-10 h-10 rounded-full bg-[#FDF8F0] border border-[#E8E0D5] flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#B58529]" strokeWidth={1.5} />
                  </div>
                </div>
                <input 
                  type="email" 
                  required 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full pl-16 pr-4 py-4 text-sm rounded-2xl border border-[#E8E0D5] focus:outline-none focus:border-[#C29633] focus:ring-1 focus:ring-[#C29633] bg-[#FDFBF7] text-[#38261A] placeholder-[#A69B8D] shadow-sm"
                  placeholder="Contoh: email@anda.com"
                />
              </div>
            </div>

            {/* Alamat */}
            <div>
              <label className="block text-sm font-bold text-[#38261A] mb-2">Alamat Lengkap (Rumah/Pejabat)</label>
              <div className="relative">
                <div className="absolute top-3 left-3 pointer-events-none">
                  <div className="w-10 h-10 rounded-full bg-[#FDF8F0] border border-[#E8E0D5] flex items-center justify-center">
                    <Home className="w-5 h-5 text-[#B58529]" strokeWidth={1.5} />
                  </div>
                </div>
                <textarea 
                  required 
                  rows={4}
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  className="w-full pl-16 pr-4 py-5 text-sm rounded-2xl border border-[#E8E0D5] focus:outline-none focus:border-[#C29633] focus:ring-1 focus:ring-[#C29633] bg-[#FDFBF7] text-[#38261A] placeholder-[#A69B8D] shadow-sm resize-none"
                  placeholder="No. Rumah, Jalan, Taman/Kampung"
                ></textarea>
                <div className="absolute bottom-3 right-3 pointer-events-none text-[#A69B8D]">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M11 5L5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Poskod & Bandar */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-[#38261A] mb-2">Poskod</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <div className="w-10 h-10 rounded-full bg-[#FDF8F0] border border-[#E8E0D5] flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-[#B58529]" strokeWidth={1.5} />
                    </div>
                  </div>
                  <input 
                    type="text" 
                    required 
                    value={formData.postcode}
                    onChange={(e) => setFormData({...formData, postcode: e.target.value})}
                    className="w-full pl-16 pr-4 py-4 text-sm rounded-2xl border border-[#E8E0D5] focus:outline-none focus:border-[#C29633] focus:ring-1 focus:ring-[#C29633] bg-[#FDFBF7] text-[#38261A] placeholder-[#A69B8D] shadow-sm"
                    placeholder="Contoh: 40000"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-[#38261A] mb-2">Bandar</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <div className="w-10 h-10 rounded-full bg-[#FDF8F0] border border-[#E8E0D5] flex items-center justify-center">
                      <Building className="w-5 h-5 text-[#B58529]" strokeWidth={1.5} />
                    </div>
                  </div>
                  <input 
                    type="text" 
                    required 
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    className="w-full pl-16 pr-4 py-4 text-sm rounded-2xl border border-[#E8E0D5] focus:outline-none focus:border-[#C29633] focus:ring-1 focus:ring-[#C29633] bg-[#FDFBF7] text-[#38261A] placeholder-[#A69B8D] shadow-sm"
                    placeholder="Contoh: Shah Alam"
                  />
                </div>
              </div>
            </div>

            {error && (
              <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100">
                {error}
              </div>
            )}
          </form>
          
          <div className="my-10 border-t border-[#E8E0D5] border-dashed"></div>

          {/* Bottom Features Bar Inside Form area (as per reference, above button) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x divide-[#E8E0D5]">
            <div className="flex flex-col items-center justify-center text-center px-2">
              <div className="w-10 h-10 rounded-full border border-[#D4AF37] flex items-center justify-center mb-2">
                <ShieldCheck className="w-5 h-5 text-[#38261A]" strokeWidth={1.5} />
              </div>
              <h6 className="text-[#38261A] font-bold text-[11px] md:text-xs mb-0.5">Maklumat Selamat</h6>
              <p className="text-[#A69B8D] text-[10px]">Dijamin 100% selamat</p>
            </div>
            <div className="flex flex-col items-center justify-center text-center px-2">
              <div className="w-10 h-10 rounded-full border border-[#D4AF37] flex items-center justify-center mb-2">
                <Truck className="w-5 h-5 text-[#38261A]" strokeWidth={1.5} />
              </div>
              <h6 className="text-[#38261A] font-bold text-[11px] md:text-xs mb-0.5">Penghantaran Pantas</h6>
              <p className="text-[#A69B8D] text-[10px]">1-3 hari bekerja</p>
            </div>
            <div className="flex flex-col items-center justify-center text-center px-2">
              <div className="w-10 h-10 rounded-full border border-[#D4AF37] flex items-center justify-center mb-2">
                <Package className="w-5 h-5 text-[#38261A]" strokeWidth={1.5} />
              </div>
              <h6 className="text-[#38261A] font-bold text-[11px] md:text-xs mb-0.5">Pembungkusan Premium</h6>
              <p className="text-[#A69B8D] text-[10px]">Kekal segar & selamat</p>
            </div>
            <div className="flex flex-col items-center justify-center text-center px-2">
              <div className="w-10 h-10 rounded-full border border-[#D4AF37] flex items-center justify-center mb-2">
                <Headphones className="w-5 h-5 text-[#38261A]" strokeWidth={1.5} />
              </div>
              <h6 className="text-[#38261A] font-bold text-[11px] md:text-xs mb-0.5">Bantuan Pelanggan</h6>
              <p className="text-[#A69B8D] text-[10px]">Sedia membantu anda</p>
            </div>
          </div>

        </div>

        {/* Action Button & Note */}
        <div className="flex flex-col items-center max-w-sm mx-auto pb-8">
          <button 
            onClick={handleSubmit}
            disabled={!selectedPackage || loading}
            className="w-full bg-gradient-to-b from-[#38261A] to-[#2A1D13] hover:from-[#4A3525] hover:to-[#38261A] text-white transition-all shadow-lg shadow-[#38261A]/20 border-[3px] border-[#38261A] ring-2 ring-[#D4AF37] rounded-full py-4 px-6 flex items-center justify-center gap-4 group mb-4 disabled:opacity-70"
          >
            <Lock className="w-5 h-5 text-[#D4AF37]" strokeWidth={2} />
            <span className="text-sm md:text-base font-serif font-bold tracking-widest">
              {loading ? 'MEMPROSES...' : 'TERUSKAN TEMPAHAN'}
            </span>
            <ArrowRight className="w-5 h-5 text-white/90 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
          </button>
          
          <div className="flex items-center justify-center gap-2 text-center mt-2">
            <ShieldCheck className="w-4 h-4 text-[#B58529]" strokeWidth={2} />
            <p className="text-[#5C4B3E] text-[11px] font-medium leading-tight">
              Masukkan maklumat dengan yakin.<br/>Kami jaga privasi anda.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-[#1A120C] py-8 relative z-20 border-t border-[#D4AF37]/20">
    <div className="max-w-6xl mx-auto px-4 flex flex-col items-center">
      {/* Copyright */}
      <div className="text-center">
        <p className="text-[#FAF6F0]/40 text-xs uppercase tracking-widest">
          &copy; 2026 Le Craquelin Artisanal Choux.
        </p>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState<any>(null);

  const handleSelectPackage = (pkg: any) => {
    setSelectedPackage(pkg);
    const formElement = document.getElementById('borang-bayaran');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen selection:bg-slate-900/30 scroll-smooth">
      <HeroSection />
      <SolutionSection />
      <ComparisonSection />
      <ProductShowcaseSection onSelectPackage={handleSelectPackage} />
      <OrderFormSection selectedPackage={selectedPackage} />
      <Footer />
    </div>
  );
}
