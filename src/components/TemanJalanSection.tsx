import React from 'react';
import { Language } from '../types';
import { translations, WHATSAPP_INTL } from '../data/translations';
import { UserCheck, Shield, Camera, Utensils, HeartHandshake, MessageCircle, CheckCircle2 } from 'lucide-react';

interface TemanJalanSectionProps {
  lang: Language;
}

export const TemanJalanSection: React.FC<TemanJalanSectionProps> = ({ lang }) => {
  const t = translations[lang];

  const waBookingUrl = `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
    lang === 'id'
      ? 'Halo visitsorong.com! Saya ingin menggunakan Jasa Teman Jalan (Tarif 1 Hari Rp 150.000). Saya butuh teman jalan untuk tanggal: ... Mohon info ketersediaan buddy lokal yang ramah.'
      : 'Hello visitsorong.com! I want to book the Teman Jalan (Local Travel Buddy) service for IDR 150,000/day. I need a buddy for date: ... Please let me know buddy availability.'
  )}`;

  return (
    <section id="teman-jalan" className="py-16 sm:py-24 bg-slate-950 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Story & Visual */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900 group">
              <img
                src="/src/assets/images/teman_jalan_sorong_1794470899954.jpg"
                alt="Teman Jalan Sorong Local Buddy"
                className="w-full h-80 sm:h-96 object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

              {/* Price Tag Overlay */}
              <div className="absolute top-4 left-4 bg-amber-500 text-slate-950 font-bold px-3 py-1.5 rounded-md text-xs tracking-wide shadow-md">
                {lang === 'id' ? 'Tarif Pasti 1 Hari' : 'Flat Daily Rate'} · Rp 150.000
              </div>

              {/* Bottom Quote Card */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md p-4 rounded-xl border border-slate-800 text-xs text-slate-200">
                <p className="italic text-slate-300">
                  {lang === 'id'
                    ? '“Jangan biarkan rasa canggung atau takut sendiri menahan langkah Anda. Bersama kami, Anda punya kawan hangat di Kota Sorong.”'
                    : '“Never let feeling alone or anxious hold you back. With us, you always have a trusted friend in Sorong City.”'}
                </p>
                <div className="mt-2 flex items-center gap-2 text-[11px] text-teal-400 font-semibold">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>visitsorong.com Buddy Team</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Proposition & Points */}
          <div className="lg:col-span-7">
            {/* Header */}
            <div className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2">
              {t.temanJalan.tagline}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white font-['Outfit']" style={{ textWrap: 'balance' }}>
              {t.temanJalan.title}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              {t.temanJalan.subtitle}
            </p>

            {/* Price Highlight Banner */}
            <div className="mt-6 p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs text-slate-400 block">
                  {lang === 'id' ? 'Tarif Layanan Pendampingan' : 'Companion Service Fee'}
                </span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl sm:text-3xl font-extrabold text-amber-400 tabular-nums">
                    {t.temanJalan.price}
                  </span>
                  <span className="text-xs sm:text-sm text-slate-400 font-medium">
                    {t.temanJalan.priceUnit}
                  </span>
                </div>
              </div>
              <div className="text-xs text-slate-300 bg-slate-950 px-3 py-2 rounded-lg border border-slate-800">
                {lang === 'id' ? 'Durasi: hingga 8-10 jam santai' : 'Duration: up to 8-10 flexible hours'}
              </div>
            </div>

            {/* 4 Key Benefit Points */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.temanJalan.points.map((pt, idx) => {
                const icons = [HeartHandshake, Shield, Camera, Utensils];
                const IconComponent = icons[idx % icons.length];

                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 hover:border-slate-700 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-3">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1">{pt.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{pt.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* CTA & Trust note */}
            <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
              <a
                href={waBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-slate-950 fill-slate-950/20" />
                <span>{t.temanJalan.cta}</span>
              </a>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                <span>{t.temanJalan.guarantee}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
