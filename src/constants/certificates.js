/**
 * Impact-grouped certificate tiers for the About page.
 *
 * [CEK MANUAL]: Repository `Malikkun09/portofoliov1.5-update` saat ini belum memiliki data sertifikat.
 * Jangan mengarang data — tambahkan sertifikat asli Anda ke array `certificates` di bawah.
 * Section "Certifications & Credentials" di halaman `/about` akan otomatis tampil begitu minimal
 * satu item valid ditambahkan ke array `certificates`.
 *
 * Format seragam setiap item:
 * {
 *   id: 'unique-slug',
 *   group: 'core' | 'specialized' | 'supporting',
 *   title: 'Nama Sertifikat / Pelatihan',
 *   issuer: 'Nama Penerbit (mis. Dicoding / DBS Foundation / BNSP)',
 *   year: '2026',
 *   credentialUrl: 'https://...', // isi null jika tidak ada link kredensial publik
 * }
 */

export const CERTIFICATE_GROUPS = [
  {
    id: 'core',
    title: 'Core Competencies',
    description: 'Primary certifications and structured competency tracks directly validating full-stack and software engineering readiness.',
  },
  {
    id: 'specialized',
    title: 'Web, Backend & Security',
    description: 'Focused coursework covering frontend architecture, backend systems, databases, and application security fundamentals.',
  },
  {
    id: 'supporting',
    title: 'Supporting & Participation',
    description: 'Workshops, hackathons, seminars, and supplementary technical programs.',
  },
];

// [CEK MANUAL]: Isi daftar sertifikat asli Anda di sini menggunakan format di atas.
export const certificates = [
  // Contoh (hapus komentar & ganti dengan data asli):
  // {
  //   id: 'coding-camp-2026',
  //   group: 'core',
  //   title: 'Full-Stack Web Development Track',
  //   issuer: 'Coding Camp by DBS Foundation & Dicoding',
  //   year: '2026',
  //   credentialUrl: null,
  // },
];

export function groupCertificates(items = certificates) {
  const validItems = (Array.isArray(items) ? items : []).filter((item) => item && typeof item.title === 'string' && item.title.trim() && typeof item.issuer === 'string' && item.issuer.trim());

  const knownGroupIds = new Set(CERTIFICATE_GROUPS.map((group) => group.id));

  return CERTIFICATE_GROUPS.map((group) => {
    const groupItems = validItems
      .filter((item) => {
        const targetGroup = knownGroupIds.has(item.group) ? item.group : 'supporting';
        return targetGroup === group.id;
      })
      .sort((a, b) => Number(b.year || 0) - Number(a.year || 0));

    return {
      ...group,
      items: groupItems,
    };
  }).filter((group) => group.items.length > 0);
}

export default certificates;
