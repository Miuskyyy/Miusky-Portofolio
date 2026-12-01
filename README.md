# Miusky Project

Portfolio website milik Fahmi (miusky), diterbitkan menggunakan GitHub Pages.

Website:
https://miuskyyy.github.io/Miusky-Portofolio/

## Menambahkan karya ke Art & Animation Corner

Slot galeri mendukung karya milik sendiri; tidak harus memakai video dari internet.

- **Gambar:** letakkan PNG/JPG/WEBP di folder `assets/gallery/`, lalu gunakan elemen `<img>`.
- **Animasi:** GIF atau video WEBM/MP4 lokal dapat dipakai sebagai preview/loop.
- **Video:** MP4 dapat disimpan di repo dan ditampilkan dengan elemen `<video controls>`.
- **Video online:** YouTube/Vimeo dapat ditampilkan memakai embed iframe bila memang ingin memakai tautan publik.

Contoh gambar:

```html
<img src="./assets/gallery/karya-01.webp" alt="Judul karya">
```

Contoh GIF:

```html
<img src="./assets/gallery/animasi-01.gif" alt="Animasi karya">
```

Contoh video lokal:

```html
<video controls muted loop playsinline>
  <source src="./assets/gallery/video-01.mp4" type="video/mp4">
</video>
```

Letakkan file media di repo agar tetap tersedia bersama website. Untuk video berukuran besar, lebih hemat memakai layanan video hosting lalu menanamkan embed-nya.

## Background pixel (bisa dipakai ulang)

Background malam (langit, bulan, bintang, awan, pohon, kucing, tanah, fosil, harta karun) ada di `assets/pixel-world.js`.
Pakai di web lain: `<script src="./assets/pixel-world.js"></script>`, lalu
`const w = PixelWorld.create({canvas, scale:3}); w.render(timeSec, scrollRatio);`
Warna diatur di objek `CONFIG` dan `CATS` di dalam file itu.
