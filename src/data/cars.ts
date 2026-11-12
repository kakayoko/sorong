import { CarRentalFleet } from '../types';

export const carFleets: CarRentalFleet[] = [
  {
    id: 'avanza-veloz',
    name: 'Toyota Avanza / All New Veloz',
    categoryName: {
      id: 'MPV Nyaman & Hemat',
      en: 'Comfortable & Efficient MPV',
    },
    capacity: '4 - 6 Pax',
    luggage: '2 - 3 Koper',
    transmission: {
      id: 'Manual / Automatic',
      en: 'Manual / Automatic',
    },
    idealFor: {
      id: 'City tour santai keliling Kota Sorong, antar-jemput Bandara DEO / Pelabuhan Feri, dan kulineran keluarga kecil.',
      en: 'Leisurely city tours around Sorong, DEO Airport / Ferry Port transfers, and casual family dining outings.',
    },
    features: {
      id: [
        'Full AC dingin merata',
        'Audio Bluetooth & port charger USB',
        'Driver lokal ramah & hafal jalan pintas',
        'Kebersihan kabin terawat & wangi',
      ],
      en: [
        'Crisp double-blower AC',
        'Bluetooth audio & phone charging ports',
        'Friendly local driver with city route knowledge',
        'Sanitized, spotless & fresh cabin',
      ],
    },
    pricingNote: {
      id: 'Harga disesuaikan dengan jenis rute & durasi (Chat kami di WA)',
      en: 'Pricing tailored to route & duration (Chat with us on WA)',
    },
  },
  {
    id: 'innova-reborn',
    name: 'Toyota Innova Reborn / Zenix',
    categoryName: {
      id: 'Medium MPV Premium & Lapang',
      en: 'Premium & Spacious Medium MPV',
    },
    capacity: '6 - 7 Pax',
    luggage: '4 - 5 Koper',
    transmission: {
      id: 'Automatic / Manual',
      en: 'Automatic / Manual',
    },
    idealFor: {
      id: 'Perjalanan dinas kantor / instansi, tamu VIP, keluarga yang mengutamakan kenyamanan suspensi halus saat keliling Sorong.',
      en: 'Corporate business trips, VIP delegates, and families prioritizing smooth suspension and plush comfort.',
    },
    features: {
      id: [
        'Kabin senyap dengan legroom sangat lega',
        'Suspensi empuk untuk jalan bergelombang',
        'Driver berpakaian rapi, santun & tepat waktu',
        'Pilihan paket Full Day atau Half Day',
      ],
      en: [
        'Quiet cabin with generous legroom',
        'Plush suspension absorbs uneven road surfaces',
        'Punctual, smartly dressed & polite driver',
        'Available in Full Day or Half Day packages',
      ],
    },
    pricingNote: {
      id: 'Harga disesuaikan dengan jenis rute & durasi (Chat kami di WA)',
      en: 'Pricing tailored to route & duration (Chat with us on WA)',
    },
  },
  {
    id: 'fortuner-hilux-4x4',
    name: 'Toyota Fortuner / Hilux 4x4',
    categoryName: {
      id: 'SUV Tangguh & Medan Off-Road',
      en: 'Rugged 4x4 SUV for Tough Terrain',
    },
    capacity: '5 - 7 Pax',
    luggage: '4 - 6 Koper',
    transmission: {
      id: 'Automatic 4x4 / Manual',
      en: 'Automatic 4x4 / Manual',
    },
    idealFor: {
      id: 'Trek pedalaman Papua Barat Daya, perjalanan ke Kampung Malasigi, Klamono, Salawati, dan proyek luar kota.',
      en: 'Expeditions into rugged Southwest Papuan interiors, Malasigi rainforest treks, Klamono, and regional projects.',
    },
    features: {
      id: [
        'Penggerak 4-Wheel Drive (4WD/4x4) bertenaga',
        'Ground clearance tinggi aman di segala cuaca',
        'Driver berpengalaman menaklukkan jalur hutan & tanah basah',
        'Kondisi mesin & ban prima siap perjalanan jauh',
      ],
      en: [
        'Powerful 4-Wheel Drive (4WD/4x4) powertrain',
        'High ground clearance safe in all weather conditions',
        'Driver experienced in rugged rainforest mud & gravel roads',
        'Heavy-duty tires & peak mechanical readiness',
      ],
    },
    pricingNote: {
      id: 'Harga disesuaikan dengan tujuan luar kota (Chat kami di WA)',
      en: 'Pricing tailored to destination & mileage (Chat with us on WA)',
    },
  },
  {
    id: 'hiace-commuter',
    name: 'Toyota HiAce Commuter / Premio',
    categoryName: {
      id: 'Minibus Rombongan & Komunitas',
      en: 'Group Minibus for Teams & Families',
    },
    capacity: '12 - 14 Pax',
    luggage: '8 - 10 Koper',
    transmission: {
      id: 'Manual / Automatic',
      en: 'Manual / Automatic',
    },
    idealFor: {
      id: 'Rombongan kantor, komunitas diving transit ke Raja Ampat, reuni keluarga, dan delegasi acara di Kota Sorong.',
      en: 'Corporate teams, dive clubs in transit to Raja Ampat, large family gatherings, and event delegations in Sorong.',
    },
    features: {
      id: [
        'Kapasitas besar hingga 14 penumpang nyaman',
        'Atap tinggi (high-roof) memudahkan mobilitas di dalam',
        'AC kisi-kisi individual di setiap baris kursi',
        'Bagasi luas muat peralatan diving & koper besar',
      ],
      en: [
        'Seats up to 14 passengers in generous comfort',
        'High-roof design allows easy walk-in cabin movement',
        'Individual overhead AC vents for every row',
        'Expansive rear luggage bay for dive bags & big suitcases',
      ],
    },
    pricingNote: {
      id: 'Harga disesuaikan dengan rute rombongan (Chat kami di WA)',
      en: 'Pricing tailored to group itinerary (Chat with us on WA)',
    },
  },
];
