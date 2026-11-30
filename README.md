# Situs portofolio

[![SvelteKit](https://img.shields.io/badge/SvelteKit-3.1.1-ff3e00?logo=svelte&logoColor=white)](https://svelte.dev/docs/kit)
[![Svelte](https://img.shields.io/badge/Svelte-5.59.2-ff3e00?logo=svelte&logoColor=white)](https://svelte.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.5-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-f38020?logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/workers/)

Situs portofolio ini menggunakan SvelteKit dan berjalan di Cloudflare Workers. Direktori `src/` berisi halaman, data profil, kode server, dan aset CV. Pengunjung dapat melihat proyek dan publikasi, membaca riwayat pendidikan dan sertifikasi, lalu mengunduh CV PDF.

## Halaman dan fitur

| Halaman     | Isi                                                                                                                                                                                                             |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`         | Profil singkat dan status, fokus saat ini, proyek unggulan, alur belajar, pencapaian terbaru, serta kutipan.                                                                                                    |
| `/projects` | Menampilkan proyek dan publikasi. Pengunjung dapat memfilter berdasarkan kategori dan jumlah item. Kartu memuat deskripsi yang bisa diperluas, tag teknologi, serta tautan repositori atau rilis jika tersedia. |
| `/about`    | Biografi dan timeline proyek, pendidikan, sertifikasi, alat, minat, serta tautan kontak. Daftar isi menandai bagian yang sedang dibaca.                                                                         |

### Navigasi dan tampilan

- Tata letak menyesuaikan ukuran layar. Pada layar kecil, menu navigasi tampil ringkas.
- Header menyediakan tema terang, gelap, atau sistem. Pilihan pengguna tersimpan di `localStorage`, sementara tema sistem mengikuti perubahan preferensi perangkat.
- Tampilan header berubah saat halaman digulir. Tombol kembali ke atas menunjukkan posisi gulir dalam persen.
- Sertifikat bergambar dapat dibuka dalam modal untuk diperbesar, digeser, atau diunduh.
- Kartu proyek memakai gambar dari data proyek jika tersedia. Jika tidak, situs mencoba mengambil gambar Open Graph dari repositori GitHub.

### Endpoint dan metadata

| Rute                 | Fungsi                                                                                                                                                                                                                                                   |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/cv`            | Menyajikan CV PDF. Permintaan tanpa parameter menampilkan PDF; parameter `uuid` membuat respons sebagai berkas unduhan.                                                                                                                                  |
| `/og/{owner}/{repo}` | Mencari gambar Open Graph repositori GitHub, lalu mengalihkan ke gambar itu. Cache dianggap segar selama tujuh hari dan entri KV kedaluwarsa setelah 30 hari. Jika pengambilan gagal, situs memakai cache terakhir atau gambar Open Graph bawaan GitHub. |
| `/sitemap.xml`       | Mencantumkan halaman Beranda, Proyek, dan Tentang.                                                                                                                                                                                                       |
| `/robots.txt`        | Mengizinkan crawler mengakses situs dan mencantumkan URL sitemap.                                                                                                                                                                                        |
| `/llms.txt`          | Menyediakan teks biasa berisi ringkasan profil, alat, proyek, timeline, dan tautan navigasi.                                                                                                                                                             |

Setiap halaman menetapkan judul, deskripsi, URL kanonis, metadata Open Graph, dan kartu Twitter. Layout membuat data terstruktur Schema.org bertipe `Person` dari profil dan alat.

## Teknologi

| Teknologi                                | Penggunaan                                                                                                  |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| SvelteKit 3, Svelte 5, TypeScript        | Menangani routing, halaman, dan komponen antarmuka.                                                         |
| Tailwind CSS 4, Vite                     | Mengatur styling dan proses build.                                                                          |
| `@sveltejs/adapter-cloudflare`, Wrangler | Mengatur build dan pengembangan lokal Cloudflare Workers, memeriksa tipe binding, dan melakukan deployment. |
| Cloudflare KV                            | Menyimpan cache gambar Open Graph melalui binding `OG_CACHE`.                                               |
| `svelte-meta-tags`                       | Mengelola metadata halaman, Open Graph, Twitter, dan JSON-LD.                                               |
| `@sveltejs/enhanced-img`, Iconify        | Memproses gambar statis dan menyediakan ikon antarmuka.                                                     |
| Typst                                    | Menghasilkan CV PDF dari data portofolio.                                                                   |

## Struktur sumber

```text
src/
├── lib/
│   ├── assets/       # Template Typst, font, gambar, dan PDF CV
│   ├── components/  # Komponen layout dan UI yang digunakan ulang
│   ├── data/        # Profil, proyek, pendidikan, sertifikat, alat, dan tautan
│   ├── features/    # Komponen proyek, timeline, sertifikat, dan alat
│   ├── server/      # Pengambilan metadata repositori GitHub dan cache KV
│   ├── state/       # State tema
│   └── utils/       # Generator CV dan fungsi pendukung
└── routes/
    ├── about/       # Halaman Tentang
    ├── api/cv/      # Endpoint CV PDF
    ├── llms.txt/    # Ringkasan teks untuk pembaca otomatis
    ├── og/          # Endpoint gambar Open Graph repositori
    ├── projects/    # Katalog proyek
    ├── robots.txt/  # Aturan crawler
    └── sitemap.xml/ # Sitemap XML
```

Data halaman berada di `src/lib/data/`. Generator CV membaca data tersebut dan menyiapkan `.svelte-kit/cv-data.json`; `src/lib/assets/cv.typ` lalu menggunakannya untuk membuat PDF. `vite.config.ts` memasang adapter Cloudflare. `wrangler.jsonc` mengatur Worker, aset statis, dan binding KV.

## Menjalankan secara lokal

Pasang [Bun](https://bun.sh/) untuk mengelola dependensi dan menjalankan skrip proyek.

```bash
bun install
bun run dev
```

Jalankan `bun run dev` untuk memulai server pengembangan Vite. Skrip proyek lainnya:

| Perintah              | Fungsi                                                                                                                   |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `bun run check`       | Memeriksa tipe Wrangler dan menjalankan `svelte-check`.                                                                  |
| `bun run check:watch` | Menjalankan `svelte-check` sambil memantau perubahan.                                                                    |
| `bun run lint`        | Memeriksa format dengan Prettier, lalu menjalankan ESLint.                                                               |
| `bun run format`      | Memformat berkas dengan Prettier dan menulis perubahan ke berkas.                                                        |
| `bun run cv:generate` | Membuat data CV dan mengompilasi `src/lib/assets/cv.pdf` dengan Typst.                                                   |
| `bun run build`       | Membuat CV, memeriksa tipe Wrangler, lalu membangun aplikasi.                                                            |
| `bun run preview`     | Menjalankan hasil build dengan Wrangler pada port `4173`. Build harus tersedia lebih dulu.                               |
| `bun run build:all`   | Menjalankan format, lint, pemeriksaan tipe, lalu build. Langkah format dapat mengubah berkas.                            |
| `bun run gen`         | Membuat atau memperbarui deklarasi tipe Cloudflare dengan Wrangler.                                                      |
| `bun run clean`       | Menghapus output build dan cache lokal seperti `.svelte-kit`, `.wrangler`, `build`, `.output`, dan `node_modules/.vite`. |

## Deploy ke Cloudflare Workers

`wrangler.jsonc` mengatur binding KV bernama `OG_CACHE`. Pastikan akun Cloudflare tujuan memiliki namespace KV dengan ID yang tercantum di konfigurasi. Jika deploy ke akun lain, ganti ID tersebut dengan ID namespace akun itu.

Login ke Cloudflare, buat build produksi, lalu deploy Worker:

```bash
bunx wrangler login
bun run build
bunx wrangler deploy
```

Setelah `bun run build`, jalankan `bun run preview` untuk menguji Worker secara lokal. Baca [panduan adapter Cloudflare untuk SvelteKit](https://developers.cloudflare.com/workers/framework-guides/web-apps/sveltekit/) untuk detail platform dan adapter.

## Lisensi

[BSD 3-Clause](./LICENSE).
