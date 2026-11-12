import React, { useState } from 'react';
import { Language } from '../types';
import { translations, WHATSAPP_INTL, WHATSAPP_PHONE } from '../data/translations';
import {
  Car,
  Plane,
  Ship,
  Compass,
  KeyRound,
  Calendar,
  Clock,
  Users,
  MapPin,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  Info,
} from 'lucide-react';

interface CarRentalSectionProps {
  lang: Language;
}

type TravelPackageType =
  | 'bandara-hotel'
  | 'bandara-pelabuhan'
  | 'city-tour'
  | 'lepas-kunci';

export const CarRentalSection: React.FC<CarRentalSectionProps> = ({ lang }) => {
  const t = translations[lang];

  // Selected package from the 4 requested packages
  const [selectedPackage, setSelectedPackage] = useState<TravelPackageType>('bandara-hotel');

  // Form input fields
  const [carType, setCarType] = useState<string>('Toyota Avanza / Veloz (4-6 Seat)');
  const [customerName, setCustomerName] = useState<string>('');
  const [pickupDate, setPickupDate] = useState<string>('');
  const [pickupTime, setPickupTime] = useState<string>('');
  const [pickupLocation, setPickupLocation] = useState<string>('');
  const [destinationLocation, setDestinationLocation] = useState<string>('');
  const [paxCount, setPaxCount] = useState<number>(2);
  const [luggageCount, setLuggageCount] = useState<number>(2);
  const [notes, setNotes] = useState<string>('');

  const packageOptions = [
    {
      id: 'bandara-hotel' as TravelPackageType,
      title: {
        id: 'Antar Jemput Bandara - Hotel',
        en: 'Airport - Hotel Transfer',
      },
      tagline: {
        id: 'Bandara DEO Sorong ↔ Hotel di Kota Sorong',
        en: 'DEO Airport Sorong ↔ City Hotels',
      },
      icon: Plane,
      defaultPickup: lang === 'id' ? 'Bandara DEO Sorong' : 'DEO Airport Sorong',
      defaultDestination: lang === 'id' ? 'Hotel di Kota Sorong' : 'Hotel in Sorong City',
    },
    {
      id: 'bandara-pelabuhan' as TravelPackageType,
      title: {
        id: 'Antar Jemput Bandara - Pelabuhan',
        en: 'Airport - Harbor Transfer',
      },
      tagline: {
        id: 'Bandara DEO ↔ Pelabuhan Rakyat (Feri Raja Ampat)',
        en: 'DEO Airport ↔ Raja Ampat Ferry Pier',
      },
      icon: Ship,
      defaultPickup: lang === 'id' ? 'Bandara DEO Sorong' : 'DEO Airport Sorong',
      defaultDestination: lang === 'id' ? 'Pelabuhan Rakyat (Dermaga Feri Raja Ampat)' : 'Raja Ampat Ferry Pier',
    },
    {
      id: 'city-tour' as TravelPackageType,
      title: {
        id: 'City Tour Sorong',
        en: 'Sorong City Tour',
      },
      tagline: {
        id: 'Keliling Sapta Ratna, Tembok Berlin, Kuliner & Oleh-oleh',
        en: 'Full/Half Day City Exploration & Souvenirs',
      },
      icon: Compass,
      defaultPickup: lang === 'id' ? 'Hotel / Titik Kumpul Bebas' : 'Hotel / Meeting Point',
      defaultDestination: lang === 'id' ? 'Keliling Objek Wisata Kota Sorong' : 'Sorong City Highlights Tour',
    },
    {
      id: 'lepas-kunci' as TravelPackageType,
      title: {
        id: 'Rental / Lepas Kunci',
        en: 'Self-Drive Car Rental',
      },
      tagline: {
        id: 'Sewa Mobil Mandiri (Syarat KTP & SIM Mudah)',
        en: 'Drive Yourself (Easy ID & Driver License Terms)',
      },
      icon: KeyRound,
      defaultPickup: lang === 'id' ? 'Diantar ke Lokasi Anda / Bandara' : 'Delivered to Your Hotel / Airport',
      defaultDestination: lang === 'id' ? 'Sesuai Kebutuhan Anda' : 'Flexible Destination',
    },
  ];

  const currentPkg = packageOptions.find((p) => p.id === selectedPackage) || packageOptions[0];

  const handleSelectPackage = (pkgId: TravelPackageType) => {
    setSelectedPackage(pkgId);
    const pkg = packageOptions.find((p) => p.id === pkgId);
    if (pkg) {
      if (!pickupLocation || pickupLocation === packageOptions[0].defaultPickup) {
        setPickupLocation(pkg.defaultPickup);
      }
      if (!destinationLocation || destinationLocation === packageOptions[0].defaultDestination) {
        setDestinationLocation(pkg.defaultDestination);
      }
    }
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    const lines = [
      lang === 'id'
        ? `Halo visitsorong.com! Saya ingin booking layanan transportasi mobil:`
        : `Hello visitsorong.com! I would like to book a car transport service:`,
      `• Paket Perjalanan: ${currentPkg.title[lang]}`,
      `• Jenis Mobil: ${carType}`,
      `• Nama Pemesan: ${customerName || (lang === 'id' ? 'Tamu' : 'Guest')}`,
      `• Tanggal: ${pickupDate || (lang === 'id' ? 'Menyesuaikan' : 'Flexible')}`,
      pickupTime ? `• Jam Penjemputan: ${pickupTime} WIT` : null,
      `• Titik Jemput: ${pickupLocation || currentPkg.defaultPickup}`,
      `• Titik Tujuan: ${destinationLocation || currentPkg.defaultDestination}`,
      `• Jumlah Penumpang: ${paxCount} Orang`,
      luggageCount ? `• Jumlah Koper: ${luggageCount} Koper` : null,
      notes ? `• Catatan Khusus: ${notes}` : null,
      `\n${lang === 'id' ? 'Mohon info estimasi harga dan konfirmasi ketersediaan unit. Terima kasih!' : 'Please inform estimated price and unit availability. Thank you!'}`,
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(lines)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="rental-mobil" className="py-16 sm:py-24 bg-slate-900/60 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-400 uppercase tracking-wider mb-2">
            <Car className="w-4 h-4" />
            <span>visitsorong.com · Form Layanan Transportasi</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white font-['Outfit']">
            {lang === 'id' ? 'Formulir Pemesanan Transportasi & Paket Perjalanan' : 'Transport & Travel Package Booking Form'}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
            {lang === 'id'
              ? 'Layanan antar jemput bandara, pelabuhan, city tour, dan rental lepas kunci terpercaya di Kota Sorong.'
              : 'Reliable airport transfers, port transfers, city tours, and self-drive car rentals in Sorong City.'}
          </p>

          {/* Pricing Policy Tag directly addressing user prompt */}
          <div className="mt-4 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-xs text-amber-200">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white font-bold block mb-0.5">
                {lang === 'id' ? 'Ketentuan Harga & Pemesanan:' : 'Pricing & Booking Notice:'}
              </strong>
              <span>
                {lang === 'id'
                  ? 'Harga sesuai jenis mobil dan tujuan yah, untuk booking transportasi bisa chat kami di WhatsApp.'
                  : 'Pricing varies depending on car model and destination. For transport bookings and quotes, please chat with us on WhatsApp.'}
              </span>
            </div>
          </div>
        </div>

        {/* The Travel Package Booking Form */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-2xl">
          <form onSubmit={handleSendWhatsApp} className="space-y-8">
            {/* Step 1: 4 Travel Packages (Paket-Paket Perjalanan) */}
            <div>
              <label className="block text-xs font-bold text-teal-400 uppercase tracking-wider mb-3">
                1. {lang === 'id' ? 'Pilih Paket Perjalanan Anda' : 'Select Your Travel Package'} *
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {packageOptions.map((pkg) => {
                  const Icon = pkg.icon;
                  const isSelected = selectedPackage === pkg.id;

                  return (
                    <button
                      type="button"
                      key={pkg.id}
                      onClick={() => handleSelectPackage(pkg.id)}
                      className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'bg-teal-950/60 border-teal-500 ring-2 ring-teal-500/30 text-white shadow-lg'
                          : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div
                            className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                              isSelected
                                ? 'bg-teal-500 text-slate-950'
                                : 'bg-slate-800 text-teal-400'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          {isSelected && (
                            <CheckCircle2 className="w-4 h-4 text-teal-400" />
                          )}
                        </div>

                        <h4 className="text-sm font-bold text-white mb-1">
                          {pkg.title[lang]}
                        </h4>
                        <p className="text-[11px] text-slate-400 leading-snug">
                          {pkg.tagline[lang]}
                        </p>
                      </div>

                      <div className="mt-3 pt-2 border-t border-slate-800/80 text-[10px] text-teal-400 font-medium">
                        {isSelected ? '✓ Terpilih' : 'Klik untuk pilih'}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Car Model & Category Selection */}
            <div>
              <label className="block text-xs font-bold text-teal-400 uppercase tracking-wider mb-3">
                2. {lang === 'id' ? 'Pilih Kategori / Jenis Mobil' : 'Select Car Category / Type'} *
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                {[
                  {
                    name: 'Toyota Avanza / Veloz (4-6 Seat)',
                    type: lang === 'id' ? 'MPV Hemat & Lincah' : 'Efficient MPV',
                    desc: lang === 'id' ? 'Kapasitas 4-6 Penumpang' : '4-6 Passengers',
                  },
                  {
                    name: 'Toyota Innova Reborn (6-7 Seat)',
                    type: lang === 'id' ? 'Medium MPV Premium' : 'Premium Medium MPV',
                    desc: lang === 'id' ? 'Kabin Luas & Suspensi Nyaman' : 'Spacious & Plush Comfort',
                  },
                  {
                    name: 'Toyota Fortuner / Hilux 4x4',
                    type: lang === 'id' ? 'SUV Tangguh / Off-Road' : 'Rugged 4x4 SUV',
                    desc: lang === 'id' ? 'Cocok Rute Luar Kota/Malasigi' : 'Built for Tough Terrain',
                  },
                  {
                    name: 'Toyota HiAce Commuter (12-14 Seat)',
                    type: lang === 'id' ? 'Minibus Rombongan' : 'Group Minibus',
                    desc: lang === 'id' ? 'Rombongan Kantor & Keluarga' : 'Large Groups & Events',
                  },
                ].map((car, idx) => (
                  <label
                    key={idx}
                    className={`p-3.5 rounded-xl border cursor-pointer flex flex-col justify-between transition-all ${
                      carType === car.name
                        ? 'bg-slate-900 border-teal-500 ring-1 ring-teal-500/40 text-white'
                        : 'bg-slate-900/40 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="radio"
                        name="carSelection"
                        value={car.name}
                        checked={carType === car.name}
                        onChange={() => setCarType(car.name)}
                        className="mt-1 accent-teal-500"
                      />
                      <div>
                        <span className="font-bold text-white block">{car.name}</span>
                        <span className="text-[11px] text-teal-400 block mt-0.5">{car.type}</span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">{car.desc}</span>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Step 3: Passenger & Trip Details Form Fields */}
            <div>
              <label className="block text-xs font-bold text-teal-400 uppercase tracking-wider mb-3">
                3. {lang === 'id' ? 'Detail Jadwal & Lokasi Penjemputan' : 'Schedule & Pickup Details'}
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                {/* Customer Name */}
                <div>
                  <label className="block text-slate-300 font-medium mb-1">
                    {lang === 'id' ? 'Nama Lengkap Pemesan' : 'Full Name'} *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={lang === 'id' ? 'Contoh: Bapak Hendra' : 'e.g. John Doe'}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-white focus:border-teal-500 focus:outline-none"
                  />
                </div>

                {/* Date */}
                <div>
                  <label className="block text-slate-300 font-medium mb-1 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-teal-400" />
                    <span>{lang === 'id' ? 'Tanggal Penjemputan' : 'Pickup Date'} *</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-white focus:border-teal-500 focus:outline-none"
                  />
                </div>

                {/* Time */}
                <div>
                  <label className="block text-slate-300 font-medium mb-1 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-teal-400" />
                    <span>{lang === 'id' ? 'Jam Penjemputan (WIT)' : 'Pickup Time (WIT)'}</span>
                  </label>
                  <input
                    type="time"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-white focus:border-teal-500 focus:outline-none"
                  />
                </div>

                {/* Pickup Location */}
                <div>
                  <label className="block text-slate-300 font-medium mb-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-teal-400" />
                    <span>{lang === 'id' ? 'Titik Penjemputan' : 'Pickup Location'} *</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    placeholder={currentPkg.defaultPickup}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-white focus:border-teal-500 focus:outline-none"
                  />
                </div>

                {/* Destination Location */}
                <div>
                  <label className="block text-slate-300 font-medium mb-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>{lang === 'id' ? 'Titik Tujuan' : 'Destination'} *</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={destinationLocation}
                    onChange={(e) => setDestinationLocation(e.target.value)}
                    placeholder={currentPkg.defaultDestination}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-white focus:border-teal-500 focus:outline-none"
                  />
                </div>

                {/* Pax & Luggage */}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-slate-300 font-medium mb-1 flex items-center gap-1">
                      <Users className="w-3 h-3 text-teal-400" />
                      <span>{lang === 'id' ? 'Pax' : 'Pax'}</span>
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={paxCount}
                      onChange={(e) => setPaxCount(Number(e.target.value))}
                      className="w-full px-3 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-white focus:border-teal-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-medium mb-1">
                      {lang === 'id' ? 'Koper' : 'Luggage'}
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={20}
                      value={luggageCount}
                      onChange={(e) => setLuggageCount(Number(e.target.value))}
                      className="w-full px-3 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-white focus:border-teal-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div className="mt-4">
                <label className="block text-slate-300 font-medium mb-1 text-xs">
                  {lang === 'id'
                    ? 'Catatan Tambahan (Nomor Penerbangan / Permintaan Khusus / Rental Lepas Kunci)'
                    : 'Additional Notes (Flight Number / Special Requests / Self-Drive Details)'}
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    selectedPackage === 'lepas-kunci'
                      ? (lang === 'id' ? 'Sebutkan durasi sewa (berapa hari) & lokasi serah terima kunci...' : 'Mention rental duration (how many days) & handover location...')
                      : (lang === 'id' ? 'Contoh: Flight Batik Air ID6142 landing jam 06.30 WIT, butuh bantuan angkat koper...' : 'e.g. Flight arrives 06:30 AM WIT, need luggage assistance...')
                  }
                  className="w-full px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white focus:border-teal-500 focus:outline-none text-xs"
                />
              </div>
            </div>

            {/* Submission Section with WhatsApp Dispatch */}
            <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs text-amber-300 font-semibold block">
                  {lang === 'id' ? '💬 Booking & Konfirmasi Tarif via WhatsApp' : '💬 Fast Booking & Rate Confirmation via WhatsApp'}
                </span>
                <span className="text-[11px] text-slate-400">
                  {lang === 'id'
                    ? 'Data form akan otomatis terformat rapi dan dikirim langsung ke WhatsApp 082398581997.'
                    : 'Form details will be automatically structured and sent directly to WhatsApp 082398581997.'}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-bold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-white/20" />
                  <span>{lang === 'id' ? 'Kirim Pemesanan ke WhatsApp' : 'Send Booking to WhatsApp'}</span>
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* 4 Guarantees Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-4 border-t border-slate-800/80 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
            <span>{lang === 'id' ? 'Unit Bersih & Terawat' : 'Clean & Sanitized Fleet'}</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
            <span>{lang === 'id' ? 'Driver Lokal Berpengalaman' : 'Experienced Local Drivers'}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-teal-400 shrink-0" />
            <span>{lang === 'id' ? 'Tepat Waktu di Bandara/Pelabuhan' : 'Punctual Transfers'}</span>
          </div>
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-teal-400 shrink-0" />
            <span>{lang === 'id' ? 'Syarat Lepas Kunci Mudah' : 'Easy Self-Drive Terms'}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
