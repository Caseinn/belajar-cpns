import { defineTranslations } from 'fumadocs-core/i18n';
import { uiTranslations } from 'fumadocs-ui/i18n';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName } from './shared';

/** Indonesian translations for the Fumadocs UI chrome. */
export const translations = defineTranslations().extend(uiTranslations()).add({
  displayName: 'Bahasa Indonesia',
  'Ask AI(AI chat button)': 'Tanya AI',
  'Back to Home(404 not found page)': 'Kembali ke Beranda',
  'Choose a language(language switcher)': 'Pilih Bahasa',
  'Close Banner(banner)(aria-label)': 'Tutup Banner',
  'Close Search(search dialog)(aria-label)': 'Tutup Pencarian',
  'Close Sidebar(aria-label)': 'Tutup Sidebar',
  'Close Sidebar(sidebar)(aria-label)': 'Tutup Sidebar',
  'Close(image zoom)(aria-label)': 'Tutup',
  'Collapse Sidebar(sidebar)(aria-label)': 'Ciutkan Sidebar',
  'Copied Anchor Link(heading anchor)(aria-label)': 'Tautan Bagian Disalin',
  'Copied Link(accordion)(aria-label)': 'Tautan Disalin',
  'Copied Markdown(page actions)': 'Markdown Disalin',
  'Copied Text(code block)(aria-label)': 'Teks Disalin',
  'Copy Anchor Link(heading anchor)(aria-label)': 'Salin Tautan Bagian',
  'Copy Link(accordion)(aria-label)': 'Salin Tautan',
  'Copy Markdown(page actions)': 'Salin Markdown',
  'Copy Text(code block)(aria-label)': 'Salin Teks',
  'Dark(theme switcher)(aria-label)': 'Gelap',
  'Default(type table)': 'Default',
  'Edit on GitHub(edit page)': 'Edit di GitHub',
  'Hide Sidebar(sidebar)': 'Sembunyikan Sidebar',
  'Image Thumbnails(image zoom)(aria-label)': 'Thumbnail Gambar',
  'Image Viewer(image zoom)(aria-label)': 'Penampil Gambar',
  'Images(image zoom)(aria-label)': 'Gambar',
  'Language(language switcher)': 'Bahasa',
  'Last updated on(page footer)': 'Terakhir Diperbarui',
  'Layout Tab(layout tab trigger)': 'Tab Tata Letak',
  'Light(theme switcher)(aria-label)': 'Terang',
  'Next Page(pagination)': 'Halaman Berikutnya',
  'No Headings(table of contents)': 'Tidak Ada Heading',
  'No results found(search dialog)': 'Tidak Ada Hasil',
  'On this page(table of contents)': 'Di Halaman Ini',
  'Open Search(search trigger)(aria-label)': 'Buka Pencarian',
  'Open Sidebar(aria-label)': 'Buka Sidebar',
  'Open Sidebar(sidebar)(aria-label)': 'Buka Sidebar',
  'Open in ChatGPT(page actions)': 'Buka di ChatGPT',
  'Open in Claude(page actions)': 'Buka di Claude',
  'Open in Cursor(page actions)': 'Buka di Cursor',
  'Open in GitHub(page actions)': 'Buka di GitHub',
  'Open in Scira AI(page actions)': 'Buka di Scira AI',
  'Open(page actions)': 'Buka',
  'Options(aria-label)': 'Opsi',
  'Page Not Found(404 not found page)': 'Halaman Tidak Ditemukan',
  'Parameters(type table)': 'Parameter',
  'Previous Page(pagination)': 'Halaman Sebelumnya',
  'Prop(type table)': 'Prop',
  'Read {url}, I want to ask questions about it.(page actions)':
    'Baca {url}, Saya Ingin Bertanya tentang Ini.',
  'Returns(type table)': 'Mengembalikan',
  'Search failed(search dialog)': 'Pencarian Gagal',
  'Search failed, showing results for {query}(search dialog)':
    'Pencarian Gagal, Menampilkan Hasil untuk {query}',
  'Search(search dialog)': 'Cari',
  'Search(search trigger)': 'Cari Materi...',
  'Show Sidebar(sidebar)': 'Tampilkan Sidebar',
  'Skip to Content(skip link)': 'Lewati ke Konten',
  'System(theme switcher)(aria-label)': 'Sistem',
  'Table of Contents(inline table of contents)': 'Daftar Isi',
  'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.(404 not found page)':
    'Halaman yang Anda Cari Mungkin Telah Dihapus, Diganti Namanya, atau Sementara Tidak Tersedia.',
  'Theme(site menu)': 'Tema',
  'Toggle Menu(home layout header)(aria-label)': 'Buka Menu',
  'Toggle Theme(theme switcher)(aria-label)': 'Ganti Tema',
  'Type(type table)': 'Tipe',
  'View as Markdown(page actions)': 'Lihat sebagai Markdown',
  'Zoom In(image zoom)(aria-label)': 'Perbesar',
  'Zoom Out(image zoom)(aria-label)': 'Perkecil',
  'carousel(image zoom)(aria-roledescription)': 'Karusel',
  'slide(image zoom)(aria-roledescription)': 'Slide',
  '{index} of {total}(image zoom)': '{index} dari {total}',
});

/**
 * Builds shared layout options for home and docs layouts.
 *
 * @returns Base layout configuration with site title.
 */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: appName,
    },
  };
}
