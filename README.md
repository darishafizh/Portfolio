# Portfolio — Muhammad Daris Hafizh Permana

Website portfolio satu halaman yang di-scroll (Home, About, Experience) dengan menu melayang dan mode light / dark. Dibuat dengan React + Vite, front end saja.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
```

| Perintah          | Fungsi                               |
| ----------------- | ------------------------------------ |
| `npm run build`   | Build produksi ke folder `dist/`     |
| `npm run preview` | Menjalankan hasil build secara lokal |
| `npm run lint`    | Cek kode dengan ESLint               |

## Yang perlu diubah di mana

| Isi                        | File                        |
| -------------------------- | --------------------------- |
| Nama, peran, tautan sosial | `src/components/Hero.jsx`   |
| Daftar Experience          | `highlights` di `src/data/seed.js` |
| Foto                       | taruh di `public/images/`, lalu ubah `HERO_PHOTO` di `Hero.jsx` |
| Warna dan tata letak       | `src/index.css`             |

## Deploy

`npm run build` menghasilkan file statis di `dist/`. Untuk Vercel sudah diatur di `vercel.json`.
