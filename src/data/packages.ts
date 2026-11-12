import { TourPackage } from '../types';

export const tourPackages: TourPackage[] = [
  {
    id: 'bird-watching-malasigi',
    title: {
      id: 'Watching Bird Kampung Malasigi',
      en: 'Malasigi Rainforest Bird Watching',
    },
    tagline: {
      id: 'Habitat Asli Burung Cenderawasih & Jungle Trekking Otentik',
      en: 'Native Habitat of Birds of Paradise & Pristine Jungle Trek',
    },
    price: 2000000,
    priceUnit: {
      id: 'per orang (2 Hari 1 Malam)',
      en: 'per person (2 Days 1 Night)',
    },
    minPax: 4,
    duration: {
      id: '2 Hari 1 Malam',
      en: '2 Days 1 Night',
    },
    category: 'nature',
    image: '/src/assets/images/malasigi_bird_watching_1794470899489.jpg',
    highlights: {
      id: [
        'Observasi langsung Burung Cenderawasih Merah (Red Bird of Paradise) & Wilson',
        'Trekking kanopi hutan hujan primer Klasow Valley bersama tetua adat Malasigi',
        'Menginap di Eco-Lodge tradisional Kampung Malasigi berudara sejuk alami',
        'Makan malam kuliner tradisional khas rimba Papua',
        'Pemberdayaan masyarakat adat konservasi lokal',
      ],
      en: [
        'Live observation of Red Bird of Paradise & Wilson’s Bird of Paradise in the wild',
        'Primary rainforest canopy trek in Klasow Valley with indigenous elders',
        'Stay at the traditional Malasigi Eco-Lodge in fresh mountain air',
        'Authentic jungle dinner prepared with traditional Papuan ingredients',
        'Direct contribution to community indigenous rainforest conservation',
      ],
    },
    description: {
      id: 'Kampung Malasigi di Lembah Klasow adalah surga tersembunyi bagi pecinta satwa liar dunia. Dengan paket 2 Hari 1 Malam ini, Anda diajak menembus kanopi hutan hujan lebat bersama pemandu adat asli yang mengenali setiap kicauan burung surga. Nikmati ketenangan hening malam di eco-lodge dan saksikan atraksi tarian cenderawasih saat fajar menyingsing.',
      en: 'Malasigi Village in Klasow Valley is an international sanctuary for wildlife enthusiasts. In this 2D1N expedition, indigenous tracker guides will lead you through pristine jungle trails to observe the courtship dances of rare Birds of Paradise at dawn, sleep peacefully in a community eco-lodge, and experience genuine indigenous culture.',
    },
    whatsIncluded: {
      id: [
        'Akomodasi 1 malam di Eco-Lodge Kampung Malasigi',
        'Pemandu lokal & tracker adat ahli burung Cenderawasih',
        'Makan 4x (Sarapan, Makan Siang, Makan Malam tradisional)',
        'Izin masuk kawasan konservasi adat',
        'Air mineral & snack trekking hutan',
      ],
      en: [
        '1 Night accommodation at Malasigi Community Eco-Lodge',
        'Local indigenous tracker & certified birding guide',
        '4 Meals (Breakfast, Lunch, Dinner with local ingredients)',
        'Traditional conservation entry permit',
        'Mineral water and jungle trekking refreshments',
      ],
    },
    customRequestNote: {
      id: 'Paket lebih dari 2 hari (3H2M / 4H3M / ekspedisi fotografi) bisa langsung request by WhatsApp ke 082398581997.',
      en: 'Tours longer than 2 days (3D2N / 4D3N / photo expeditions) can be tailored upon request via WhatsApp to 082398581997.',
    },
    whatsAppTemplate: {
      id: 'Halo visitsorong.com, saya tertarik memesan Paket Watching Bird Kampung Malasigi (2H1M Rp 2.000.000/orang min 4pax). Mohon info ketersediaan tanggal dan penjemputan.',
      en: 'Hello visitsorong.com, I am interested in booking the Malasigi Bird Watching Package (2D1N IDR 2,000,000/pax min 4pax). Please inform available dates and pickup.',
    },
  },
  {
    id: 'sorong-kepulauan',
    title: {
      id: 'Sorong Kepulauan (Island Hopping)',
      en: 'Sorong Island Hopping & Snorkeling',
    },
    tagline: {
      id: 'Jelajah Pulau Doom, Pulau Soop, Pulau Jefman & Pulau Um',
      en: 'Discover Historic Doom, Soop, Jefman & Um Islands',
    },
    price: 200000,
    priceUnit: {
      id: 'per pax (One Day Trip)',
      en: 'per pax (One Day Trip)',
    },
    minPax: 10,
    duration: {
      id: '1 Hari Penuh (08.00 - 17.00 WIT)',
      en: 'Full Day (08:00 - 17:00 Eastern Indonesia Time)',
    },
    category: 'island',
    image: '/src/assets/images/sorong_island_snorkeling_1794470900283.jpg',
    highlights: {
      id: [
        'Pulau Doom: Kota tua kolonial Belanda, naik becak kayuh/listrik khas Doom',
        'Pulau Soop: Kampung nelayan ramah & pantai berpasir halus',
        'Pulau Jefman: Bekas bandara bersejarah era Perang Pasifik & perairan toska',
        'Pulau Um: Fenomena ribuan kelelawar bergantungan di siang hari & burung camar',
        'Snorkeling di terumbu karang alami yang masih sangat sehat',
        'Sesi foto underwater & dokumentasi perjalanan',
      ],
      en: [
        'Doom Island: Historical Dutch colonial town, ride historic electric becaks',
        'Soop Island: Friendly coastal fishing settlement & tranquil beaches',
        'Jefman Island: Historic WWII airstrip island with turquoise waters',
        'Um Island: Home to thousands of flying bats roosting in daytime and sea terns',
        'Snorkeling over thriving, colourful coral gardens',
        'Underwater photography session and tour documentation',
      ],
    },
    description: {
      id: 'Kepulauan di depan Kota Sorong menyimpan pesona ganda: perpaduan sejarah masa lampau dan surga bahari yang menakjubkan. Mulai dari Pulau Doom yang pernah menjadi pusat pemerintahan Belanda di Sorong dengan arsitektur antik, hingga Pulau Um yang dihuni ribuan kelelawar buah bergelantungan di pucuk pepohonan pantai. Sangat cocok untuk rombongan kantor, keluarga, atau komunitas!',
      en: 'The islands facing Sorong harbor offer a captivating combination of colonial history and pristine marine life. Explore Doom Island with its historic vintage settlements, then sail to Um Island surrounded by thousands of fruit bats roosting above white sands, with snorkeling spots teeming with tropical fish. Ideal for groups, families, and travel clubs!',
    },
    whatsIncluded: {
      id: [
        'Carter perahu longboat / speedboat keliling 4 pulau',
        'Set lengkap alat snorkeling (masker + snorkel + life jacket)',
        'Pemandu lokal berpengalaman & pengarah spot',
        'Dokumentasi foto-foto kegiatan & underwater',
        'Biaya sandar dermaga dan retribusi pulau',
      ],
      en: [
        'Charter boat / longboat island hopping to 4 islands',
        'Full snorkeling gear set (mask, snorkel, life vest)',
        'Experienced local marine guide & spot finder',
        'Photo documentation & underwater shots included',
        'Docking fees and island community admissions',
      ],
    },
    customRequestNote: {
      id: 'Jika kurang dari 10 pax, hubungi kami via WhatsApp untuk penyesuaian kapal carter privat!',
      en: 'For groups under 10 pax, contact us via WhatsApp for private boat adjustments!',
    },
    whatsAppTemplate: {
      id: 'Halo visitsorong.com, saya ingin memesan Paket Sorong Kepulauan (Doom, Soop, Jefman, Um) Snorkeling Rp 200.000/pax min 10pax. Mohon info ketersediaan tanggal.',
      en: 'Hello visitsorong.com, I would like to book the Sorong Islands Snorkeling Package (Doom, Soop, Jefman, Um) IDR 200,000/pax min 10pax. Please check date availability.',
    },
  },
  {
    id: 'pantai-sorong',
    title: {
      id: 'Pantai Sorong & Sunset Drone',
      en: 'Sorong Coastal Beaches & Drone Session',
    },
    tagline: {
      id: 'Tanjung Kaisarea, Tanjung Kasuari & Pantai Malaumkarta',
      en: 'Tanjung Kaisarea, Tanjung Kasuari & Malaumkarta Beach',
    },
    price: 350000,
    priceUnit: {
      id: 'per orang (Termasuk Foto Drone)',
      en: 'per person (Includes Drone Footage)',
    },
    minPax: 4,
    duration: {
      id: '1 Hari (10.00 - 18.30 WIT)',
      en: '1 Day (10:00 - 18:30 Eastern Indonesia Time)',
    },
    category: 'beach',
    image: '/src/assets/images/hero_sorong_islands_1794470898445.jpg',
    highlights: {
      id: [
        'Tanjung Kaisarea: Tebing karang eksotis dengan panorama laut lepas',
        'Tanjung Kasuari: Pasir putih lembut & deretan pohon kelapa ikonik',
        'Pantai Malaumkarta: Pantai kearifan lokal suku Moi dengan perairan tenang',
        'Dokumentasi foto & video udara menggunakan Drone profesional',
        'Menikmati kelapa muda segar langsung dari pohon di tepi pantai',
        'Golden hour sunset laut Samudera Pasifik yang memukau',
      ],
      en: [
        'Tanjung Kaisarea: Scenic coastal cliffs with sweeping open-sea vistas',
        'Tanjung Kasuari: Soft white sands and iconic swaying coconut palms',
        'Malaumkarta Beach: Indigenous Moi community beach with calm crystal water',
        'Professional aerial Drone photo and video documentation',
        'Fresh tender coconuts right on the beachfront',
        'Breathtaking Pacific Ocean golden hour sunset',
      ],
    },
    description: {
      id: 'Pilihan tepat bagi Anda yang ingin santai tanpa terburu-buru. Jelajahi pesisir utara Sorong dengan garis pantai eksotis yang berhadapan langsung dengan laut lepas. Kami sediakan pilot drone khusus untuk mengabadikan momen liburan Anda dengan kualitas sinematik kelas atas.',
      en: 'The perfect choice for travelers seeking a relaxed coastal escape. Explore Sorong’s northern coastline with dramatic headlands and quiet sandy bays. Includes a dedicated drone pilot to capture cinematic aerial footage and stunning vacation photos for your memories and social media.',
    },
    whatsIncluded: {
      id: [
        'Transportasi mobil AC private antar-jemput hotel/bandara',
        'Dokumentasi Drone profesional (file foto HD + video reel mentah)',
        'Kelapa muda segar di tepi pantai untuk setiap peserta',
        'Pemandu lokal ramah',
        'Tiket masuk seluruh kawasan pantai',
      ],
      en: [
        'Private AC transport with hotel/airport pickup and drop-off',
        'Professional Drone documentation (high-res photos + raw reel clip)',
        'Fresh young coconut for each participant on the beach',
        'Friendly local tour guide',
        'All beach location entrance and community permits',
      ],
    },
    whatsAppTemplate: {
      id: 'Halo visitsorong.com, saya ingin reservasi Paket Pantai Sorong (Tanjung Kaisarea, Tanjung Kasuari, Malaumkarta) + Drone foto. Mohon info slot tanggal.',
      en: 'Hello visitsorong.com, I want to reserve the Sorong Beach Tour (Kaisarea, Kasuari, Malaumkarta) + Drone session. Please check available slots.',
    },
  },
  {
    id: 'city-tour-sorong',
    title: {
      id: 'City Tour Sorong (Download Itinerary)',
      en: 'Sorong City Tour (With Doc Itinerary)',
    },
    tagline: {
      id: 'Pagoda Sapta Ratna, Tembok Berlin, Pasar Rufei & Abon Gulung Hawaii',
      en: 'Sapta Ratna Pagoda, Berlin Wall, Rufei Market & Hawaii Beef Rolls',
    },
    price: 250000,
    priceUnit: {
      id: 'per orang (min 2 pax)',
      en: 'per person (min 2 pax)',
    },
    minPax: 2,
    duration: {
      id: 'Setengah / 1 Hari Penuh (Fleksibel)',
      en: 'Half / Full Day (Flexible)',
    },
    category: 'city',
    image: '/src/assets/images/teman_jalan_sorong_1794470899954.jpg',
    hasItineraryDoc: true,
    highlights: {
      id: [
        'Pagoda Sapta Ratna: Pandangan 360 derajat lanskap Kota & Pelabuhan Sorong',
        'Tembok Berlin Sorong: Menikmati angin sore tepi laut & kuliner seafood',
        'Monumen Sorong / Tugu Minyak: Saksi sejarah kota penghasil minyak era Belanda',
        'Pusat Oleh-oleh Abon Gulung Hawaii: Oleh-oleh wajib legendaris khas Sorong',
        'Pasar Tradisional Modern Rufei: Sentra kerajinan noken, rempah & buah lokal',
        'File itinerary lengkap dapat didownload dan dibaca dalam format DOC',
      ],
      en: [
        'Sapta Ratna Pagoda: Panoramic 360-degree overlook of Sorong City and harbor',
        'Sorong Berlin Wall: Afternoon seaside breeze and fresh seafood stall stretch',
        'Sorong Oil Monument: Historical monument of Sorong as the Dutch-era oil center',
        'Hawaii Beef Roll Bakery: The iconic legendary delicacy of Sorong',
        'Rufei Modern Market: Center of authentic indigenous Noken weaving & spices',
        'Complete itinerary is available to view online or download as a DOC file',
      ],
    },
    description: {
      id: 'Bagi Anda yang sedang transit menunggu jadwal kapal atau penerbangan, atau pebisnis yang punya waktu luang, City Tour ini merangkum esensi terbaik Kota Sorong. Disertai itinerary rapi yang bisa Anda download langsung.',
      en: 'Ideal for travelers in transit awaiting ferry departures to Raja Ampat or flights, or business travelers with spare hours. This City Tour captures the true heartbeat, culture, and signature culinary spots of Sorong City.',
    },
    whatsIncluded: {
      id: [
        'Mobil ber-AC + supir ramah warga lokal Sorong',
        'File itinerary terstruktur lengkap (Word / DOC)',
        'Kunjungan belanja oleh-oleh bebas calo',
        'Pemandu lokal yang menceritakan sejarah kota Sorong',
        'Parkir dan tiket objek wisata kota',
      ],
      en: [
        'Private air-conditioned car with friendly local driver',
        'Structured digital itinerary document (.doc format)',
        'Direct shopping assistance with no tourist markups',
        'Local guide explaining Sorong’s oil-drilling history and landmarks',
        'All parking and attraction entrance fees',
      ],
    },
    whatsAppTemplate: {
      id: 'Halo visitsorong.com, saya ingin booking City Tour Sorong 1 hari dan ingin konsultasi jadwal transit. Mohon bantuannya.',
      en: 'Hello visitsorong.com, I would like to book the 1-day Sorong City Tour and discuss my transit schedule. Please assist me.',
    },
  },
  {
    id: 'teman-jalan',
    title: {
      id: 'Jasa "Teman Jalan" (Local Travel Buddy)',
      en: '"Teman Jalan" (Local Travel Buddy Service)',
    },
    tagline: {
      id: 'Solusi Bagi Anda yang Kesepian & Ingin Ditemani Jelajah Sorong',
      en: 'The Companion Solution for Solo Travelers & Newcomers in Sorong',
    },
    price: 150000,
    priceUnit: {
      id: 'per hari (Flat Rate)',
      en: 'per day (Flat Rate)',
    },
    minPax: 1,
    duration: {
      id: '1 Hari (Hingga 8-10 Jam Fleksibel)',
      en: '1 Day (Up to 8-10 Hours Flexible)',
    },
    category: 'companion',
    image: '/src/assets/images/teman_jalan_sorong_1794470899954.jpg',
    highlights: {
      id: [
        'Tarif terjangkau hanya Rp 150.000 / hari',
        'Menemani Anda yang jalan sendiri, kesepian, atau merasa canggung di kota baru',
        'Membantu mengambil foto dan video keren selama Anda jalan-jalan',
        'Teman ngobrol yang ramah, santun, menghibur, dan menghargai privasi Anda',
        'Rekomendasi warung kuliner lezat, kedai kopi lokal, dan spot santai',
        'Tanpa rasa khawatir & tanpa rasa takut tersesat di Kota Sorong',
      ],
      en: [
        'Affordable flat rate of only IDR 150,000 / day',
        'Accompany solo travelers who feel lonely, anxious, or unfamiliar in town',
        'Takes high-quality photos and videos of you throughout the day',
        'Friendly, respectful, and entertaining conversational companion',
        'Curates authentic food joints, local coffee spots, and peaceful viewpoints',
        'Zero fear and zero anxiety of navigating Sorong alone',
      ],
    },
    description: {
      id: 'Khusus untuk Anda yang datang sendirian ke Sorong, sedang dinas kantor, solo backpacking, atau transit dan bingung harus ke mana: kami siap temani Anda! Teman Jalan kami adalah warga lokal yang ramah, sopan, dan berwawasan luas. Kami siap mengantar, menemani ngopi, kulineran, maupun cari angin sore di tepi laut tanpa rasa canggung.',
      en: 'Specially created for solo adventurers, business travelers, or anyone visiting Sorong on their own who feels lonely or unsure where to wander. Our Teman Jalan buddies are warm, polite, and trustworthy locals who will gladly accompany you for coffee, street food, photo-taking, or scenic sunset walks with complete peace of mind.',
    },
    whatsIncluded: {
      id: [
        'Pendampingan penuh 1 hari (hingga 8-10 jam)',
        'Bantuan fotografi & dokumentasi menggunakan kamera HP Anda',
        'Pendampingan belanja oleh-oleh & komunikasi dengan penjual lokal',
        'Rasa aman dan nyaman selama di tempat umum',
      ],
      en: [
        'Full 1-day companion service (up to 8-10 flexible hours)',
        'Photo-taking assistance with your phone or camera',
        'Market translation and fair shopping navigation',
        'Safety and comfortable company in all public places',
      ],
    },
    customRequestNote: {
      id: 'Catatan: Biaya transportasi/bensin atau konsumsi selama pendampingan ditanggung oleh pelanggan.',
      en: 'Note: Local transport/fuel and personal meal expenses during the day are covered by the guest.',
    },
    whatsAppTemplate: {
      id: 'Halo visitsorong.com, saya solo traveler dan ingin menggunakan Jasa Teman Jalan (Tarif 1 Hari Rp 150.000). Mohon info buddy yang available untuk tanggal...',
      en: 'Hello visitsorong.com, I am a solo traveler and want to hire the Teman Jalan service (IDR 150,000/day). Please let me know buddy availability for date...',
    },
  },
];
