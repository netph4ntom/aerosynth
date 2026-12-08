import type { GalleryPhoto } from '@/types';

function galleryPath(filename: string): string {
  return encodeURI(`/images/gallery/${filename}`);
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'galeri-01',
    src: galleryPath('WhatsApp Image 2026-12-08 at 8.06.40 PM (1).jpeg'),
    alt: 'Foto bersama tim Aerosynth membawa laptop dan piagam penghargaan setelah presentasi proyek',
    date: 'Nov 2024',
  },
  {
    id: 'galeri-02',
    src: galleryPath('WhatsApp Image 2026-12-08 at 8.07.30 PM (1).jpeg'),
    alt: 'Presentasi dan demo proyek kelas di laboratorium komputer bersama dosen',
    date: 'Nov 2024',
  },
  {
    id: 'galeri-03',
    src: galleryPath('WhatsApp Image 2026-12-08 at 8.06.44 PM.jpeg'),
    alt: 'Suasana diskusi dan praktikum kelas bersama mahasiswa Aerosynth dengan laptop',
    date: 'Nov 2024',
  },
  {
    id: 'galeri-04',
    src: galleryPath('WhatsApp Image 2026-12-08 at 8.07.31 PM (1).jpeg'),
    alt: 'Anggota Aerosynth berseragam PDH menuju ruang laboratorium praktikum',
    date: 'Okt 2024',
  },
  {
    id: 'galeri-05',
    src: galleryPath('WhatsApp Image 2026-12-08 at 8.06.40 PM.jpeg'),
    alt: 'Kerja kelompok dan pengerjaan proyek akhir bersama di basecamp kelas',
    date: 'Okt 2024',
  },
  {
    id: 'galeri-06',
    src: galleryPath('WhatsApp Image 2026-12-08 at 8.07.21 PM.jpeg'),
    alt: 'Kebersamaan seluruh mahasiswa Aerosynth saat acara kumpul malam kelas',
    date: 'Okt 2024',
  },
  {
    id: 'galeri-07',
    src: galleryPath('WhatsApp Image 2026-12-08 at 8.07.21 PM (1).jpeg'),
    alt: 'Suasana santai malam keakraban dengan iringan gitar di teras terbuka',
    date: 'Okt 2024',
  },
  {
    id: 'galeri-08',
    src: galleryPath('WhatsApp Image 2026-12-08 at 8.07.29 PM.jpeg'),
    alt: 'Momen foto bersama malam keakraban angkatan TRK 2024',
    date: 'Okt 2024',
  },
  {
    id: 'galeri-09',
    src: galleryPath('WhatsApp Image 2026-12-08 at 8.07.30 PM.jpeg'),
    alt: 'Foto bersama seluruh peserta makrab dan buka bersama kelas Aerosynth',
    date: 'Sep 2024',
  },
  {
    id: 'galeri-10',
    src: galleryPath('WhatsApp Image 2026-12-08 at 8.07.20 PM.jpeg'),
    alt: 'Kebersamaan kelas Aerosynth di lapangan kampus dengan kaos kuning seragam',
    date: 'Sep 2024',
  },
  {
    id: 'galeri-11',
    src: galleryPath('WhatsApp Image 2026-12-08 at 8.06.43 PM.jpeg'),
    alt: 'Foto studio formal kelas Aerosynth mengenakan jas almamater kampus',
    date: 'Sep 2024',
  },
  {
    id: 'galeri-12',
    src: galleryPath('WhatsApp Image 2026-12-08 at 8.06.41 PM (1).jpeg'),
    alt: 'Foto studio kelas Aerosynth bernuansa putih dengan pose santai dan akrab',
    date: 'Sep 2024',
  },
  {
    id: 'galeri-13',
    src: galleryPath('WhatsApp Image 2026-12-08 at 8.06.41 PM.jpeg'),
    alt: 'Momen seru foto studio kelas dengan pose adu panco bersama teman sekelas',
    date: 'Sep 2024',
  },
  {
    id: 'galeri-14',
    src: galleryPath('WhatsApp Image 2026-12-08 at 8.06.42 PM.jpeg'),
    alt: 'Foto bersama kelas Aerosynth di studio dengan berbagai pose ekspresif',
    date: 'Sep 2024',
  },
  {
    id: 'galeri-15',
    src: galleryPath('WhatsApp Image 2026-12-08 at 8.07.32 PM (1).jpeg'),
    alt: 'Persiapan presentasi UAS dengan jas almamater bersama rekan satu tim',
    date: 'Des 2024',
  },
  {
    id: 'galeri-16',
    src: galleryPath('WhatsApp Image 2026-12-08 at 8.07.32 PM.jpeg'),
    alt: 'Tiga anggota tim Aerosynth bersiap mengikuti ujian akhir dengan almamater',
    date: 'Des 2024',
  },
  {
    id: 'galeri-17',
    src: galleryPath('WhatsApp Image 2026-12-08 at 8.07.31 PM.jpeg'),
    alt: 'Momen candid di sela jam kuliah dan tugas praktikum kelas',
    date: 'Des 2024',
  },
];
