# booking-template — Studio Demo

Template sistem tempahan (booking) PWA untuk salun, barber, spa dan studio. 10 reka bentuk: 3 glassmorphism, 3 claymorphism, 4 clean.

**Versi demo:** data disimpan dalam pelayar (localStorage), tidak disegerakkan antara peranti.

## Fail
| Fail | Kegunaan |
|---|---|
| `index.html` | App pelanggan (Home, Servis, Temujanji, Ganjaran, Profil) |
| `services.js` | Data kedai: servis, staf, waktu operasi, tetapan slot, ganjaran |
| `manifest.webmanifest` · `sw.js` · `icons/` | PWA: pasang ke skrin utama & buka tanpa internet |
| `vercel.json` | Tetapan Vercel |

## Jalankan di komputer
```bash
python3 -m http.server 8765
# buka http://localhost:8765
```

## Tukar data kedai
Edit `services.js`. Selepas ubah mana-mana fail, naikkan `VERSION` dalam `sw.js`.

## Pratonton tema
Tambah `#nama-tema` pada URL: `frost` `aurora` `rose` `peach` `mint` `lilac` `white` `sage` `sand` `midnight`.

## Deploy
Vercel → Add New → Project → Import repo ini → Deploy. Tiada langkah build.

## Admin
Buka `/admin` (atau butang **Log masuk admin** dalam Profil app). PIN demo: **1234**.
- **Ringkasan**: temujanji hari ini, hasil 7 hari, kadar tidak hadir, servis teratas
- **Hari ini**: garis masa ikut staf; ketik kad untuk Hadir / Selesai / Tidak hadir; butang Walk-in
- **Tempahan**: penapis, carian, sahkan bayaran DuitNow, eksport CSV
- **Tetapan**: waktu operasi, slot, buffer, polisi batal, loyalti, cuti umum, set semula data demo

Enjin slot dan data demo dikongsi dalam `services.js` (`window.BK`).
