```markdown
# NASA - Natural Nusantara (Website)

Versi ini adalah situs toko online single-page yang dirancang modern, elegan, dan responsif. Fokus pada warna hijau & putih, animasi halus, navbar yang selalu terlihat (sticky), serta fitur dasar toko: katalog, detail produk modal, dan keranjang belanja sederhana (client-side).

Struktur file:
- index.html
- css/style.css
- js/main.js
- assets/
  - logo.svg
  - hero-banner.svg
  - product1.svg
  - product2.svg
  - product3.svg
  - product4.svg

Fitur utama:
- Navbar sticky (tidak hilang saat di-scroll), dengan indikator keranjang.
- Smooth scroll ke section (menghitung offset sticky header).
- Reveal animation saat scroll (IntersectionObserver).
- Card produk modern dengan hover effect dan animasi gambar.
- Modal detail produk & kemampuan menambahkan ke keranjang.
- Keranjang sederhana (disimpan di localStorage) dengan update qty dan checkout yang mengisi form kontak.
- Desain mobile-first dan responsif.
- Semua file terpisah (HTML/CSS/JS) dan siap dipush ke GitHub Pages.

Cara deploy di GitHub Pages:
1. Buat repository baru di GitHub.
2. Push semua file dan folder (index.html di root).
3. Di Settings -> Pages, pilih branch `main` (atau `master`) dan folder `root`, lalu Save.
4. Tunggu beberapa menit hingga situs tersedia di https://<username>.github.io/<repo-name>/.

Catatan & rekomendasi:
- Gambar di folder assets adalah placeholder SVG. Ganti dengan foto produk (JPG/PNG) sesuai kebutuhan.
- Untuk membuat checkout nyata, integrasikan backend/payment gateway atau gunakan layanan CMS/e-commerce (WooCommerce, Shopify, Snipcart, dsb).
- Untuk formulir kontak bekerja tanpa backend, gunakan layanan seperti Formspree, Netlify Forms, atau Google Forms.
- Jika ingin, saya bisa bantu:
  - Menambahkan halaman produk terpisah,
  - Integrasi gateway pembayaran atau API order,
  - Migrasi styling ke Tailwind atau framework lain,
  - Menambahkan sistem autentikasi pelanggan,
  - Optimasi SEO/OG tags.
```