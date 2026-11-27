<?php
declare(strict_types=1);

const WHATSAPP_PHONE = '082398581997';
const WHATSAPP_INTL = '6282398581997';
const BRAND_NAME = 'travelerspapua.com';

function e(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function getCurrentLang(): string
{
    return (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'id';
}

$translations = [
    'id' => [
        'title' => 'travelerspapua.com - Jelajah & Tour Kota Sorong',
        'navPackages' => 'Paket Wisata',
        'navRecommendations' => 'Rekomendasi',
        'navGallery' => 'Galeri',
        'navReviews' => 'Ulasan',
        'navAbout' => 'Tentang Kami',
        'navBookWA' => 'Reservasi WhatsApp',
        'heroSub' => 'Mau ke Sorong tapi bingung',
        'heroMain' => 'Mau ke mana dan sama siapa?',
        'heroDesc' => 'travelerspapua.com siap menjadi sahabat perjalanan terpercaya mulai dari temani liburan, nongkrong, dan temani kalian makan malam guys, karena kami juga siap memberikan kalian experience baru di Kota Sorong.',
        'ctaExplore' => 'Lihat Paket & Solusi',
        'ctaWA' => 'Tanya Langsung via WA',
        'qpTitle' => 'Pencarian Cepat Kebutuhan Wisata Anda',
        'qpSubtitle' => 'Pilih tipe perjalanan yang Anda cari hari ini:',
        'pkgTitle' => 'Spot & Paket Wisata Unggulan',
        'pkgSubtitle' => 'Pilihan paket terbaik dengan pemandu lokal terverifikasi, harga transparan, dan pengalaman otentik di Kota Sorong dan sekitarnya.',
        'recTitle' => 'Rekomendasi Tempat & Panduan Kota Sorong',
        'galTitle' => 'Galeri Dokumentasi Wisata & Aktivitas',
        'revTitle' => 'Ulasan & Masukan Pelanggan',
        'aboutQuote' => '“Kami siap layani Anda kapan pun dan di mana pun tanpa rasa khawatir dan takut sendiri di Kota Sorong.”',
        'aboutDesc' => 'travelerspapua.com didirikan oleh perkumpulan pemuda dan pemandu wisata lokal asli Papua Barat Daya untuk memastikan Anda menikmati keindahan alam eksotis, kuliner lezat, dan keramahtamahan sejati masyarakat Sorong secara aman dan transparan.',
    ],
    'en' => [
        'title' => 'travelerspapua.com - Sorong City Tour & Local Guide',
        'navPackages' => 'Tour Packages',
        'navRecommendations' => 'Recommendations',
        'navGallery' => 'Gallery',
        'navReviews' => 'Reviews',
        'navAbout' => 'About Us',
        'navBookWA' => 'WhatsApp Booking',
        'heroSub' => 'Visiting Sorong but wondering',
        'heroMain' => 'Where to go and who to explore with?',
        'heroDesc' => 'travelerspapua.com is ready to be your trusted travel partner—from accompanying your vacation, hanging out, to joining you for dinner, guys! We are ready to bring you fresh, exciting experiences in Sorong City.',
        'ctaExplore' => 'Explore Packages & Solutions',
        'ctaWA' => 'Chat on WhatsApp',
        'qpTitle' => 'Quick Trip Finder',
        'qpSubtitle' => 'Select what fits your travel plans today:',
        'pkgTitle' => 'Featured Spots & Tour Packages',
        'pkgSubtitle' => 'Curated travel packages with verified local guides, upfront pricing, and authentic experiences across Sorong City and Southwest Papua.',
        'recTitle' => 'Curated Sorong Recommendations & Travel Guide',
        'galTitle' => 'Documentation Gallery & Tour Activities',
        'revTitle' => 'Customer Reviews & Feedback',
        'aboutQuote' => '“We are ready to serve and guide you anytime and anywhere without worry and without feeling alone in Sorong City.”',
        'aboutDesc' => 'travelerspapua.com was formed by indigenous Southwest Papuan tour guides and youth so you can enjoy rainforests, turquoise waters, and local warmth comfortably and transparently.',
    ],
];

$packages = [
    [
        'id' => 'bird-watching-malasigi',
        'category' => 'nature',
        'title' => ['id' => 'Watching Bird Kampung Malasigi', 'en' => 'Malasigi Rainforest Bird Watching'],
        'tagline' => ['id' => 'Habitat Asli Burung Cenderawasih & Jungle Trekking', 'en' => 'Native Habitat of Birds of Paradise'],
        'price' => 2000000,
        'unit' => ['id' => 'per orang (2H1M · min 4pax)', 'en' => 'per person (2D1N · min 4pax)'],
        'image' => '../src/assets/images/malasigi_bird_watching_1794470899489.jpg',
        'desc' => [
            'id' => 'Observasi langsung Burung Cenderawasih Merah & Wilson di Lembah Klasow bersama tetua adat Malasigi dan menginap di Eco-Lodge. Paket > 2 hari bisa request by WhatsApp 082398581997.',
            'en' => 'Observe Red Bird of Paradise & Wilson’s Bird of Paradise in Klasow Valley with indigenous trackers and stay at an eco-lodge. Custom >2 day trips available via WA 082398581997.',
        ],
        'highlights' => [
            'id' => ['Observasi Cenderawasih saat fajar', 'Menginap 1 malam Eco-Lodge Malasigi', 'Makan 4x & izin konservasi adat'],
            'en' => ['Dawn Bird of Paradise display', '1-night Malasigi Eco-Lodge stay', '4 meals & conservation permit'],
        ],
        'hasDoc' => false,
    ],
    [
        'id' => 'sorong-kepulauan',
        'category' => 'island',
        'title' => ['id' => 'Sorong Kepulauan / Hopping Island', 'en' => 'Sorong Island Hopping & Snorkeling'],
        'tagline' => ['id' => 'Pulau Doom, Pulau Soop, Pulau Jefman & Pulau Um', 'en' => 'Doom, Soop, Jefman & Um Islands'],
        'price' => 200000,
        'unit' => ['id' => 'per pax (min 10pax)', 'en' => 'per pax (min 10pax)'],
        'image' => '../src/assets/images/sorong_island_snorkeling_1794470900283.jpg',
        'desc' => [
            'id' => 'Paket snorkeling dan foto-foto jelajah 4 pulau eksotis di depan Kota Sorong termasuk Pulau Doom kolonial dan Pulau Um.',
            'en' => 'Snorkeling and photo hopping trip across 4 exotic islands facing Sorong including colonial Doom Island and Um Island.',
        ],
        'highlights' => [
            'id' => ['Snorkeling terumbu karang alami', 'Kota tua Pulau Doom & ribuan kelelawar Pulau Um', 'Alat snorkeling & dokumentasi foto'],
            'en' => ['Coral reef snorkeling', 'Doom Island colonial history & Um Island bats', 'Snorkel gear & photo documentation'],
        ],
        'hasDoc' => false,
    ],
    [
        'id' => 'pantai-sorong',
        'category' => 'beach',
        'title' => ['id' => 'Pantai dan Nongkrong + Foto Drone', 'en' => 'Sorong Beaches, Hangout & Drone'],
        'tagline' => ['id' => 'Tanjung Kaisarea, Tanjung Kasuari & Pantai Malaumkarta', 'en' => 'Tanjung Kaisarea, Kasuari & Malaumkarta'],
        'price' => 350000,
        'unit' => ['id' => 'per orang (Termasuk Drone)', 'en' => 'per person (Includes Drone)'],
        'image' => '../src/assets/images/hero_sorong_islands_1794470898445.jpg',
        'desc' => [
            'id' => 'Santai di pantai pasir putih, hangout menikmati kelapa muda, dan sesi foto-foto pakai drone profesional.',
            'en' => 'Relax on white sandy beaches, enjoy fresh coconuts, and capture aerial drone photography.',
        ],
        'highlights' => [
            'id' => ['Tanjung Kaisarea, Kasuari & Malaumkarta', 'Dokumentasi foto & video Drone profesional', 'Kelapa muda & sunset Samudera Pasifik'],
            'en' => ['Tanjung Kaisarea, Kasuari & Malaumkarta', 'Professional aerial Drone documentation', 'Young coconut & Pacific sunset'],
        ],
        'hasDoc' => false,
    ],
    [
        'id' => 'city-tour-sorong',
        'category' => 'city',
        'title' => ['id' => 'City Tour Sorong + Dokumentasi', 'en' => 'Sorong City Tour + Documentation'],
        'tagline' => ['id' => 'Pagoda Sapta Ratna, Tembok Berlin, Pasar Rufei & Abon Hawaii', 'en' => 'Sapta Ratna, Berlin Wall, Rufei Market & Hawaii Rolls'],
        'price' => 250000,
        'unit' => ['id' => 'per orang (Itinerary .DOC)', 'en' => 'per person (.DOC Itinerary)'],
        'image' => '../src/assets/images/teman_jalan_sorong_1794470899954.jpg',
        'desc' => [
            'id' => 'Keliling ikon Kota Sorong lengkap dengan dokumentasi perjalanan dan file itinerary resmi yang dapat didownload (.doc).',
            'en' => 'Explore Sorong City icons with travel documentation and a downloadable .doc itinerary.',
        ],
        'highlights' => [
            'id' => ['Pagoda Sapta Ratna & Monumen Sorong', 'Belanja Abon Gulung Hawaii & Pasar Rufei', 'File Itinerary format .doc siap download'],
            'en' => ['Sapta Ratna Pagoda & Sorong Monument', 'Hawaii Beef Rolls & Rufei Market', 'Downloadable .doc itinerary'],
        ],
        'hasDoc' => true,
    ],
];

$recommendations = [
    ['name' => 'Roti Abon Gulung Hawaii Sorong', 'cat' => 'Kuliner Khas', 'loc' => 'Jl. Bubara No. 1, Sorong', 'tip' => 'Beli sebelum sore agar pilihan rasa original, keju, dan tuna masih lengkap.'],
    ['name' => 'Papeda & Ikan Kuah Kuning', 'cat' => 'Kuliner Khas', 'loc' => 'Jl. Sam Ratulangi / Kampung Baru', 'tip' => 'Sajikan hangat dengan sambal colo-colo dan sayur bunga pepaya.'],
    ['name' => 'Kelapa Bakar Rempah Tembok Berlin', 'cat' => 'Kuliner & Hangout', 'loc' => 'Tanggul Tembok Berlin', 'tip' => 'Nikmati sore hari sambil menatap siluet Pulau Doom saat sunset.'],
    ['name' => 'Pulau Doom (Kota Tua)', 'cat' => 'Sejarah', 'loc' => '10 menit dari Pelabuhan Rakyat', 'tip' => 'Keliling pulau naik becak unik khas Pulau Doom.'],
    ['name' => 'Pagoda Sapta Ratna', 'cat' => 'Sejarah & Viewpoint', 'loc' => 'Bukit Kampung Baru', 'tip' => 'Spot foto 360 derajat terbaik menghadap Pelabuhan Sorong.'],
    ['name' => 'Pantai Tanjung Kasuari', 'cat' => 'Alam & Pantai', 'loc' => 'Distrik Sorong Barat', 'tip' => 'Pasir putih bersih dengan ombak tenang, cocok untuk piknik sore.'],
];

$galleryItems = [
    ['title' => 'Kepulauan Sorong dari Udara', 'loc' => 'Pulau Doom & Soop', 'img' => '../src/assets/images/hero_sorong_islands_1794470898445.jpg', 'cap' => 'Gugusan pulau eksotis di depan Kota Sorong.'],
    ['title' => 'Cenderawasih Merah Malasigi', 'loc' => 'Hutan Kampung Malasigi', 'img' => '../src/assets/images/malasigi_bird_watching_1794470899489.jpg', 'cap' => 'Pesona burung surga di kanopi Lembah Klasow.'],
    ['title' => 'Snorkeling Pulau Um', 'loc' => 'Pulau Um & Jefman', 'img' => '../src/assets/images/sorong_island_snorkeling_1794470900283.jpg', 'cap' => 'Terumbu karang alami di perairan Sorong.'],
    ['title' => 'City Tour & Dokumentasi Sorong', 'loc' => 'Tanjung Kasuari & Kota Sorong', 'img' => '../src/assets/images/teman_jalan_sorong_1794470899954.jpg', 'cap' => 'Jelajah sudut ikonik bersama pemandu travelerspapua.com.'],
];

$guides = [
    ['name' => 'Octovianus Kambu', 'role' => 'Ketua Pemandu & Tracker Hutan Malasigi', 'exp' => '9 Tahun Pengalaman', 'bio' => 'Putra asli suku Moi yang membimbing observasi Cenderawasih dan ekologi Klasow.'],
    ['name' => 'Yohanis "Anis" Mayor', 'role' => 'Koordinator City Tour & Navigator Lokal', 'exp' => '6 Tahun Pengalaman', 'bio' => 'Pemandu ramah yang siap memandu wisata sejarah, kuliner khas, dan dokumentasi di Sorong.'],
    ['name' => 'Mikael Wanma', 'role' => 'Pemandu Bahari & Pilot Drone', 'exp' => '7 Tahun Pengalaman', 'bio' => 'Ahli navigasi bahari Sorong Kepulauan dan sinematografi drone profesional.'],
];

$defaultReviews = [
    [
        'id' => 'rev-1',
        'name' => 'Dimas Wicaksono',
        'origin' => 'Jakarta Selatan',
        'packageTaken' => 'City Tour Sorong + Dokumentasi',
        'rating' => 5,
        'date' => '3 November 2026',
        'comment' => 'Awalnya ragu mau ke mana pas transit di Sorong. Untung pakai City Tour travelerspapua.com, pemandunya ramah, kulineran papeda dan dokumentasinya mantap!',
    ],
    [
        'id' => 'rev-2',
        'name' => 'Sarah & Liam Miller',
        'origin' => 'Melbourne, Australia',
        'packageTaken' => 'Watching Bird Kampung Malasigi (2H1M)',
        'rating' => 5,
        'date' => '28 Oktober 2026',
        'comment' => 'Unbelievable birding experience in Malasigi! Spotted Red Bird of Paradise within 40 minutes.',
    ],
    [
        'id' => 'rev-3',
        'name' => 'Ratna Kusuma Dewi',
        'origin' => 'Surabaya',
        'packageTaken' => 'Sorong Kepulauan (Doom & Um Snorkeling)',
        'rating' => 5,
        'date' => '15 Oktober 2026',
        'comment' => 'Rombongan kantor kami ambil paket 10 pax, snorkeling di Pulau Um jernih banget dan becak Pulau Doom seru!',
    ],
];

function loadPhpReviews(array $fallback): array
{
    $file = __DIR__ . '/storage/reviews.json';
    if (!is_file($file)) {
        return $fallback;
    }
    $raw = file_get_contents($file);
    if ($raw === false) {
        return $fallback;
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) && count($decoded) > 0 ? $decoded : $fallback;
}
