# Belajar CPNS

Situs bacaan berbahasa Indonesia untuk mempelajari materi **Seleksi Kompetensi Dasar (SKD)** dan **Seleksi Kompetensi Bidang (SKB) Prakom** CPNS.

Materi disusun untuk pembaca umum: setiap Topik dimulai dari ringkasan, analogi sederhana, pembahasan bertahap, contoh, jebakan umum, dan daftar singkatan penting.

## Materi

- **SKD**
  - Tes Wawasan Kebangsaan (TWK)
  - Tes Intelegensia Umum (TIU)
  - Tes Karakteristik Pribadi (TKP)
- **SKB Prakom**
  - IT Enterprise
  - Manajemen Layanan TI
  - Pengelolaan Data
  - Manajemen Risiko TI
  - Infrastruktur TI
  - Sistem Informasi dan Multimedia

## Fitur

- Navigasi materi berdasarkan Komponen SKD dan Bidang SKB Prakom.
- Pencarian statis untuk menemukan istilah atau singkatan.
- Tampilan terang dan gelap yang responsif.
- Ringkasan aturan, strategi, contekan, latihan, dan checklist belajar.
- Metadata lengkap: Open Graph, Twitter card, canonical, manifest, dan favicon.
- Header keamanan untuk deployment Vercel melalui `vercel.json`.

## Teknologi

- [Astro](https://astro.build)
- [Fumadocs](https://fumadocs.dev)
- React dan Tailwind CSS
- TypeScript
- Bun sebagai package manager

## Menjalankan Secara Lokal

Pastikan Bun sudah terpasang.

```bash
bun install
bun run dev
```

Perintah lain yang tersedia:

```bash
bun run build
bun run preview
bun run types:check
bun run lint
bun run format:check
```

## Environment Variables

| Variabel   | Wajib | Keterangan                                                                                                                                                                                           |
| ---------- | ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL` | Tidak | URL publik situs, misalnya `https://domain-anda.web.id`, untuk canonical dan URL absolut Open Graph. Di Vercel, URL produksi diambil otomatis dari environment Vercel jika variabel ini tidak diisi. |

## Struktur Proyek

```text
content/
  docs/
    skd/          Materi TWK, TIU, dan TKP
    skb-prakom/   Materi enam Bidang SKB Prakom
public/           Favicon, ikon, manifest, dan aset statis
src/
  components/     Komponen React dan MDX
  layouts/        Layout Astro dan metadata halaman
  lib/            Helper, data Bidang dan Komponen SKD, terjemahan UI
  pages/          Route halaman, API pencarian, dan OG image
  styles/         Stylesheet global
  types/          Tipe TypeScript bersama
```

## Menulis Konten

- Halaman ditulis dalam format MDX di `content/docs/`.
- Frontmatter wajib memuat `title` dan `description`.
- Heading memakai Title Case.
- Jelaskan singkatan saat pertama muncul.
- Gunakan komponen Fumadocs seperti `Callout`, `Cards`, `Tabs`, `Steps`, dan `Accordions` bila relevan.
- Setiap Bidang atau Komponen SKD memiliki `index.mdx` dan `meta.json` untuk mengatur urutan Topik.

Istilah domain proyek dijelaskan di [CONTEXT.md](./CONTEXT.md).

## Deployment

Situs ini berupa situs statis dan dapat di-deploy ke Vercel. Hubungkan repositori ke Vercel, lalu atur `SITE_URL` bila memakai domain kustom. Header keamanan pada `vercel.json` akan diterapkan otomatis.

## Disclaimer

Materi di situs ini adalah ringkasan belajar mandiri, bukan soal resmi atau bocoran SKD maupun SKB. Selalu cocokkan dengan pengumuman dan sumber resmi dari instansi terkait.

## Lisensi

[MIT](./LICENSE) © 2026 Dito Rifki Irawan
