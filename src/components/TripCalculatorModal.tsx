import React, { useState } from 'react';
import { Language } from '../types';
import { tourPackages } from '../data/packages';
import { translations, WHATSAPP_INTL } from '../data/translations';
import { X, Calculator, Plus, Minus, MessageCircle, Check, Info } from 'lucide-react';

interface TripCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const TripCalculatorModal: React.FC<TripCalculatorModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  if (!isOpen) return null;

  const t = translations[lang];

  const [selectedPackageId, setSelectedPackageId] = useState<string>('bird-watching-malasigi');
  const [pax, setPax] = useState<number>(4);
  const [addTemanJalan, setAddTemanJalan] = useState<boolean>(false);
  const [addDrone, setAddDrone] = useState<boolean>(false);
  const [addCarRental, setAddCarRental] = useState<boolean>(false);
  const [tripDate, setTripDate] = useState<string>('');

  const currentPkg = tourPackages.find((p) => p.id === selectedPackageId) || tourPackages[0];

  // Base price
  let baseCost = 0;
  if (selectedPackageId === 'teman-jalan') {
    baseCost = 150000;
  } else {
    baseCost = currentPkg.price * pax;
  }

  const companionCost = addTemanJalan ? 150000 : 0;
  const droneCost = addDrone ? 350000 : 0;
  const totalCost = baseCost + companionCost + droneCost;

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat(lang === 'id' ? 'id-ID' : 'en-US').format(amount);
  };

  const generateWhatsAppMessage = () => {
    const lines = [
      lang === 'id'
        ? `Halo visitsorong.com! Saya ingin reservasi / konsultasi estimasi paket trip berikut:`
        : `Hello visitsorong.com! I would like to reserve/inquire about the following trip estimation:`,
      `• Paket: ${currentPkg.title[lang]}`,
      `• Jumlah Pax: ${pax} Orang`,
      `• Tanggal Trip: ${tripDate || (lang === 'id' ? 'Menyesuaikan jadwal' : 'To be confirmed')}`,
      addTemanJalan ? `• Tambahan: Jasa Teman Jalan (+Rp 150.000)` : null,
      addDrone ? `• Tambahan: Dokumentasi Drone Foto & Video (+Rp 350.000)` : null,
      addCarRental
        ? lang === 'id'
          ? `• Layanan Tambahan: Rental Mobil / Carter Transport (Harga sesuai jenis mobil & tujuan)`
          : `• Additional Service: Car Rental / Charter Transport (Rates tailored to vehicle & destination)`
        : null,
      `• Total Estimasi: Rp ${formatPrice(totalCost)}`,
      lang === 'id'
        ? `Mohon konfirmasi ketersediaan slot tanggal dan info penjemputan. Terima kasih!`
        : `Please confirm slot availability and pickup details. Thank you!`,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(lines)}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 flex items-start justify-between gap-4 bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold text-teal-400 uppercase tracking-wider block">
                {t.calculator.title}
              </span>
              <p className="text-xs text-slate-400 mt-0.5">
                {t.calculator.subtitle}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Tutup modal kalkulator"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs sm:text-sm">
          {/* Select Package */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              1. {t.calculator.choosePackage}
            </label>
            <div className="space-y-2">
              {tourPackages.map((pkg) => (
                <label
                  key={pkg.id}
                  className={`flex items-start justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                    selectedPackageId === pkg.id
                      ? 'bg-teal-950/40 border-teal-500 text-white'
                      : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="radio"
                      name="selectedPackage"
                      value={pkg.id}
                      checked={selectedPackageId === pkg.id}
                      onChange={() => setSelectedPackageId(pkg.id)}
                      className="mt-1 accent-teal-500"
                    />
                    <div>
                      <div className="font-semibold text-white">{pkg.title[lang]}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {pkg.duration[lang]} · {pkg.minPax ? `Min ${pkg.minPax} pax` : 'Fleksibel'}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-teal-400 tabular-nums">
                      Rp {formatPrice(pkg.price)}
                    </div>
                    <div className="text-[10px] text-slate-500">{pkg.priceUnit[lang]}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Pax Counter */}
          {selectedPackageId !== 'teman-jalan' && (
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="font-semibold text-white block">
                  {t.calculator.paxCount}
                </span>
                <span className="text-[11px] text-slate-400">
                  {lang === 'id' ? 'Sesuaikan dengan rombongan Anda' : 'Adjust according to your group size'}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPax((p) => Math.max(1, p - 1))}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-white"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-base font-bold text-white tabular-nums w-6 text-center">
                  {pax}
                </span>
                <button
                  type="button"
                  onClick={() => setPax((p) => p + 1)}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-white"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Add-ons */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              2. {lang === 'id' ? 'Layanan Tambahan (Opsional)' : 'Optional Add-ons'}
            </label>

            <div className="space-y-2">
              {selectedPackageId !== 'teman-jalan' && (
                <label className="flex items-center justify-between p-3.5 rounded-xl border border-slate-800 bg-slate-950/70 cursor-pointer hover:border-slate-700">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={addTemanJalan}
                      onChange={(e) => setAddTemanJalan(e.target.checked)}
                      className="accent-teal-500 rounded"
                    />
                    <div>
                      <span className="font-medium text-white">{t.calculator.addTemanJalan}</span>
                      <span className="block text-[11px] text-slate-400">
                        {lang === 'id' ? 'Teman jalan lokal ramah untuk solo traveler / rombongan' : 'Friendly local companion for solo or group'}
                      </span>
                    </div>
                  </div>
                  <span className="font-semibold text-amber-400">+Rp 150.000</span>
                </label>
              )}

              <label className="flex items-center justify-between p-3.5 rounded-xl border border-slate-800 bg-slate-950/70 cursor-pointer hover:border-slate-700">
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={addDrone}
                    onChange={(e) => setAddDrone(e.target.checked)}
                    className="accent-teal-500 rounded"
                  />
                  <div>
                    <span className="font-medium text-white">{t.calculator.addDrone}</span>
                    <span className="block text-[11px] text-slate-400">
                      {lang === 'id' ? 'Dokumentasi video reel sinematik & foto udara' : 'Cinematic reel & aerial aerial shots'}
                    </span>
                  </div>
                </div>
                <span className="font-semibold text-amber-400">+Rp 350.000</span>
              </label>

              <label className="flex items-center justify-between p-3.5 rounded-xl border border-slate-800 bg-slate-950/70 cursor-pointer hover:border-slate-700">
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={addCarRental}
                    onChange={(e) => setAddCarRental(e.target.checked)}
                    className="accent-teal-500 rounded"
                  />
                  <div>
                    <span className="font-medium text-white">
                      {lang === 'id' ? 'Layanan Rental Mobil & Carter' : 'Car Rental & Charter Transport'}
                    </span>
                    <span className="block text-[11px] text-slate-400">
                      {lang === 'id'
                        ? 'Harga sesuai jenis mobil dan tujuan (Chat WA)'
                        : 'Rates tailored to vehicle type & destination (Chat WA)'}
                    </span>
                  </div>
                </div>
                <span className="font-semibold text-teal-400 text-xs">
                  {lang === 'id' ? 'Chat Kami' : 'Chat WA'}
                </span>
              </label>
            </div>
          </div>

          {/* Estimated Date */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              3. {lang === 'id' ? 'Rencana Tanggal Kunjungan' : 'Target Travel Date'}
            </label>
            <input
              type="date"
              value={tripDate}
              onChange={(e) => setTripDate(e.target.value)}
              className="w-full px-3.5 py-2 text-xs rounded-lg bg-slate-950 border border-slate-700 text-white focus:border-teal-500 focus:outline-none"
            />
          </div>

          {/* Total Breakdown */}
          <div className="p-4 rounded-xl bg-slate-950 border border-teal-500/40">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-xs text-slate-400">{t.calculator.totalEst}</span>
              <div className="text-right">
                <span className="text-xs text-teal-400 font-semibold mr-1">Rp</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                  {formatPrice(totalCost)}
                </span>
              </div>
            </div>
            <div className="text-[11px] text-slate-400 flex items-start gap-1.5 pt-2 border-t border-slate-800">
              <Info className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
              <span>
                {lang === 'id'
                  ? 'Harga dapat disesuaikan kembali dengan durasi dan preferensi khusus via chat WhatsApp.'
                  : 'Pricing can be fine-tuned according to duration and special preferences on WhatsApp.'}
              </span>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-4">
          <button
            onClick={onClose}
            className="text-xs text-slate-400 hover:text-white"
          >
            {lang === 'id' ? 'Tutup' : 'Close'}
          </button>

          <a
            href={generateWhatsAppMessage()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white shadow-md transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t.calculator.sendWAText}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
