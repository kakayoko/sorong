import React from 'react';
import { Language } from '../types';
import { translations, WHATSAPP_INTL } from '../data/translations';
import { ShieldCheck, HeartHandshake, MapPin, Compass, ArrowRight, UserCheck, MessageCircle } from 'lucide-react';

interface HeroProps {
  lang: Language;
  onSelectCategory: (category: string) => void;
  onOpenCalculator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onSelectCategory, onOpenCalculator }) => {
  const t = translations[lang];

  const waConsultUrl = `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
    lang === 'id'
      ? 'Halo visitsorong.com! Saya sedang merencanakan trip ke Sorong tapi masih bingung mau ke mana dan butuh info/teman jalan. Bisa dibantu rekomendasi?'
      : 'Hello visitsorong.com! I am planning a trip to Sorong but unsure where to go and need info or a local buddy. Can you advise?'
  )}`;

  return (
    <section className="relative bg-slate-950 text-slate-100 overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-slate-800">
      {/* Background Image Scrim */}
      <div className="absolute inset-0 z-0 opacity-25">
        <img
          src="/src/assets/images/hero_sorong_islands_1794470898445.jpg"
          alt="Lanskap Kepulauan Sorong Papua Barat Daya"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Kicker - Zero Pill Text */}
        <div className="flex items-center gap-2 text-xs font-semibold text-teal-400 tracking-wider uppercase mb-4">
          <MapPin className="w-3.5 h-3.5" />
          <span>Kota Sorong · Papua Barat Daya · Indonesia</span>
        </div>

        {/* Main Headline */}
        <div className="max-w-3xl mb-6">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight font-['Outfit']" style={{ textWrap: 'balance' }}>
            <span className="text-slate-300 font-light block text-xl sm:text-2xl lg:text-3xl mb-1">
              {t.hero.titleHighlight}
            </span>
            <span className="text-white">
              {t.hero.titleMain}
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-white leading-relaxed max-w-2xl" style={{ color: '#ffffff' }}>
            {t.hero.description}
          </p>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex flex-wrap items-center gap-3.5 mb-12">
          <a
            href="#paket-wisata"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-teal-600 hover:bg-teal-500 text-white shadow-sm transition-colors whitespace-nowrap"
          >
            <span>{t.hero.ctaExplore}</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#teman-jalan"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-sm transition-colors whitespace-nowrap font-medium"
          >
            <UserCheck className="w-4 h-4 text-slate-950" />
            <span>{t.hero.ctaTemanJalan}</span>
          </a>

          <a
            href={waConsultUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-lg border border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-slate-200 transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>{t.hero.ctaQuickWA}</span>
          </a>
        </div>

        {/* Quick Problem-Solver Interactive Strip */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 sm:p-6 mb-12 shadow-xl backdrop-blur-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-3 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-400 uppercase tracking-wider">
                <Compass className="w-4 h-4" />
                <span>{t.quickPlanner.title}</span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {t.quickPlanner.subtitle}
              </p>
            </div>
            <button
              onClick={onOpenCalculator}
              className="self-start md:self-auto text-xs font-medium text-amber-400 hover:text-amber-300 transition-colors underline underline-offset-4"
            >
              {lang === 'id' ? 'Buka Kalkulator Estimasi Biaya' : 'Open Trip Cost Estimator'} →
            </button>
          </div>

          {/* Quick Filter Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            <a
              href="#teman-jalan"
              className="p-3 rounded-lg border border-amber-500/30 bg-amber-500/5 hover:bg-amber-500/15 text-left transition-all group"
            >
              <span className="block text-xs font-bold text-amber-300 group-hover:text-amber-200">
                1. Solo / Kesepian?
              </span>
              <span className="text-[11px] text-slate-300 block mt-1 leading-snug">
                {t.quickPlanner.optSolo}
              </span>
            </a>

            <a
              href="#paket-wisata"
              onClick={() => onSelectCategory('nature')}
              className="p-3 rounded-lg border border-slate-800 bg-slate-950/60 hover:border-teal-500/50 hover:bg-slate-800/80 text-left transition-all group"
            >
              <span className="block text-xs font-bold text-teal-400 group-hover:text-teal-300">
                2. Hutan Malasigi
              </span>
              <span className="text-[11px] text-slate-300 block mt-1 leading-snug">
                {t.quickPlanner.optNature}
              </span>
            </a>

            <a
              href="#paket-wisata"
              onClick={() => onSelectCategory('island')}
              className="p-3 rounded-lg border border-slate-800 bg-slate-950/60 hover:border-teal-500/50 hover:bg-slate-800/80 text-left transition-all group"
            >
              <span className="block text-xs font-bold text-teal-400 group-hover:text-teal-300">
                3. Doom & Um
              </span>
              <span className="text-[11px] text-slate-300 block mt-1 leading-snug">
                {t.quickPlanner.optIsland}
              </span>
            </a>

            <a
              href="#paket-wisata"
              onClick={() => onSelectCategory('beach')}
              className="p-3 rounded-lg border border-slate-800 bg-slate-950/60 hover:border-teal-500/50 hover:bg-slate-800/80 text-left transition-all group"
            >
              <span className="block text-xs font-bold text-teal-400 group-hover:text-teal-300">
                4. Pantai & Drone
              </span>
              <span className="text-[11px] text-slate-300 block mt-1 leading-snug">
                {t.quickPlanner.optBeach}
              </span>
            </a>

            <a
              href="#paket-wisata"
              onClick={() => onSelectCategory('city')}
              className="p-3 rounded-lg border border-slate-800 bg-slate-950/60 hover:border-teal-500/50 hover:bg-slate-800/80 text-left transition-all group"
            >
              <span className="block text-xs font-bold text-teal-400 group-hover:text-teal-300">
                5. City Tour Doc
              </span>
              <span className="text-[11px] text-slate-300 block mt-1 leading-snug">
                {t.quickPlanner.optCity}
              </span>
            </a>

            <a
              href="#rental-mobil"
              className="p-3 rounded-lg border border-teal-500/30 bg-teal-500/10 hover:border-teal-400 text-left transition-all group col-span-2 sm:col-span-1"
            >
              <span className="block text-xs font-bold text-teal-300 group-hover:text-teal-200">
                6. Rental Mobil & Car
              </span>
              <span className="text-[11px] text-slate-300 block mt-1 leading-snug">
                {lang === 'id' ? 'Armada City Tour & Bandara' : 'City Tour Fleet & Transfers'}
              </span>
            </a>
          </div>
        </div>

        {/* Proof / Trust Markers Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-800/80">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-teal-950/80 border border-teal-800/60 flex items-center justify-center shrink-0 text-teal-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">{t.hero.stat2}</h4>
              <p className="text-xs text-slate-400 mt-0.5">{t.hero.stat2Sub}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-teal-950/80 border border-teal-800/60 flex items-center justify-center shrink-0 text-teal-400">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">{t.hero.stat1}</h4>
              <p className="text-xs text-slate-400 mt-0.5">{t.hero.stat1Sub}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-teal-950/80 border border-teal-800/60 flex items-center justify-center shrink-0 text-teal-400">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">{t.hero.stat3}</h4>
              <p className="text-xs text-slate-400 mt-0.5">{t.hero.stat3Sub}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
