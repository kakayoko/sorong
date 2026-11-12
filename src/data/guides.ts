import { GuideMember } from '../types';

export const teamGuides: GuideMember[] = [
  {
    id: 'guide-1',
    name: 'Octovianus Kambu',
    role: {
      id: 'Ketua Pemandu & Tracker Hutan Malasigi',
      en: 'Lead Naturalist & Malasigi Forest Tracker',
    },
    specialty: {
      id: 'Observasi Burung Cenderawasih & Ekologi Klasow',
      en: 'Birds of Paradise & Klasow Jungle Ecology',
    },
    bio: {
      id: 'Putra asli suku Moi yang telah membimbing fotografer dan peneliti satwa internasional selama lebih dari 9 tahun di hutan belantara Sorong.',
      en: 'Indigenous Moi naturalist who has guided international wildlife photographers and researchers through Sorong rainforests for over 9 years.',
    },
    experienceYears: 9,
    languages: ['Bahasa Indonesia', 'Bahasa Moi', 'English (Conversational)'],
  },
  {
    id: 'guide-2',
    name: 'Yohanis "Anis" Mayor',
    role: {
      id: 'Koordinator Teman Jalan & City Navigator',
      en: 'Teman Jalan Coordinator & City Navigator',
    },
    specialty: {
      id: 'Kuliner Khas, Sejarah Pulau Doom & Fotografi HP',
      en: 'Local Gastronomy, Doom History & Phone Photography',
    },
    bio: {
      id: 'Pemuda ramah dan komunikatif yang siap menemani solo traveler kapan pun tanpa rasa canggung, memastikan Anda merasa aman seperti di kampung halaman sendiri.',
      en: 'Warm and articulate local companion dedicated to making solo travelers feel safe, welcomed, and entertained like an old friend.',
    },
    experienceYears: 6,
    languages: ['Bahasa Indonesia', 'Papuan Malay', 'English'],
  },
  {
    id: 'guide-3',
    name: 'Mikael Wanma',
    role: {
      id: 'Pemandu Bahari & Pilot Drone Berlisensi',
      en: 'Marine Guide & Certified Drone Pilot',
    },
    specialty: {
      id: 'Spot Snorkeling Pulau Um, Soop & Sinematografi Udara',
      en: 'Um & Soop Snorkeling Reefs & Aerial Cinematography',
    },
    bio: {
      id: 'Ahli navigasi laut Sorong Kepulauan sekaligus videografer berpengalaman yang siap mengabadikan pesona liburan Anda dengan visual terbaik.',
      en: 'Coastal marine navigator and seasoned aerial videographer dedicated to capturing your Sorong memories in cinematic quality.',
    },
    experienceYears: 7,
    languages: ['Bahasa Indonesia', 'English'],
  },
];
