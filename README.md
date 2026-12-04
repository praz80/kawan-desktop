# Kawan Desktop

Pendamping keamanan Pi berbahasa Indonesia yang berjalan **lokal dan offline**
di komputer Anda sendiri — dibuat untuk para Pionir Pi.

## Isi aplikasi

- **Beranda** — penjelasan singkat: aplikasi ini lokal, tanpa akun, dan tidak
  mengirim data apa pun ke mana pun.
- **Perisai Penipuan** — lima modus penipuan Pi yang paling sering beredar
  (phishing passphrase, KYC palsu, jasa unlock palsu, pembeli marketplace palsu,
  admin gadungan) lengkap dengan tanda bahayanya, plus Aturan Emas soal passphrase.
- **Checklist Keamanan Wallet** — checklist interaktif 7 poin; centang tersimpan
  hanya di browser pada perangkat yang sama.
- **Direktori Link Resmi** — tautan resmi Pi saja, dengan peringatan soal domain
  mirip-miripan sebagai jalur phishing nomor satu.
- **Panduan Dasar Pi** — sesi mining, KYC, Mainnet Checklist, dan beda wallet
  vs bursa, dengan bahasa sehari-hari.

Seluruh aplikasi adalah HTML/CSS/JS statis polos: tanpa build step, tanpa CDN,
tanpa request keluar, tanpa kunci API. Buka `index.html` langsung pun bisa.

## Menjalankan dengan Docker

```bash
docker build -t kawan-desktop .
docker run -d -p 8080:80 kawan-desktop
# buka http://localhost:8080
```

Atau dengan Compose:

```bash
docker compose up --build
```

## Rencana distribusi

Image akan diterbitkan ke GitHub Container Registry sebagai
`ghcr.io/praz80/kawan-desktop`, lalu dipaketkan untuk **Pi SoloHost**
(Pi Desktop) dengan `docker-compose.yml` + `config_options.yml` dari skill
resmi SoloHost — tahap berikutnya, belum dilakukan di repo ini.

---

## English summary

**Kawan Desktop** is a small, offline, Indonesian-language Pi safety companion
for Pi Pioneers. It is a single static web app (plain HTML/CSS/JS, no build
step, no external requests, no API keys) covering common Pi scams and their
warning signs, an interactive wallet-security checklist, a directory of
official Pi links only, and plain-language Pi basics. It ships as a slim
nginx-based Docker image (`ghcr.io/praz80/kawan-desktop`) intended for later
packaging on Pi SoloHost / Pi Desktop. Community companion — not an official
Pi Core Team app.
