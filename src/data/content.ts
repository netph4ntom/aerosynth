import type {
  ActivityItem,
  FocusItem,
  HeroContent,
  HistoryContent,
} from '@/types';

export const HERO_CONTENT: HeroContent = {
  title: 'Aerosynth',
  subtitle: 'Teknologi Rekayasa Komputer',
  tagline: 'Synthesizing Hardware & Software, Engineering the Future.',
};

export const HISTORY_CONTENT: HistoryContent = {
  title: 'Sejarah Singkat Kelas',
  description:
    'Dibentuk pada tahun 2024, Aerosynth adalah simbol sinergi (synth) mahasiswa Teknologi Rekayasa Komputer yang siap melesat tinggi (aero). Sempat kaku di awal semester satu, kami justru dipersatukan oleh kekocakan, gempuran tugas dan praktikum, serta rutinitas kumpul bareng di kos, kontrakan, hingga acara kelas. Meski dikenal santai dan penuh canda, setiap anggota tetap punya ambisi dan prestasi masing-masing dengan kekompakan yang paling terasa saat saling bantu dan menguatkan melewati stresnya Project-Based Learning (PBL).',
};

export const FOCUS_SECTION_TITLE = 'Bidang Fokus & Kompetensi';

export const FOCUS_AREAS: FocusItem[] = [
  {
    id: 'embedded-iot',
    label: 'Embedded Systems & IoT',
    icon: 'cpu',
  },
  {
    id: 'networks-security',
    label: 'Computer Networks & Security',
    icon: 'globe',
  },
  {
    id: 'software-engineering',
    label: 'Software Engineering',
    icon: 'software',
  },
  {
    id: 'robotics-automation',
    label: 'Robotics & Automation',
    icon: 'bot',
  },
];

export const ACTIVITY_SECTION_TITLE = 'Aktivitas & Kegiatan Kelas';

export const CLASS_ACTIVITIES: ActivityItem[] = [
  {
    id: 'praktikum-riset',
    title: 'Praktikum & Riset Lab',
    description: 'Hands-on circuit, IoT, and embedded dev',
    icon: 'flask',
  },
  {
    id: 'class-project',
    title: 'Class Project & Expo',
    description: 'Building innovation projects together',
    icon: 'calendar',
  },
  {
    id: 'makrab-gathering',
    title: 'Makrab & Gathering',
    description: 'Strengthening bonds outside the classroom',
    icon: 'users',
  },
];

