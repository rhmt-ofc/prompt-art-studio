

# Ramadhan Lantern 🌙
**Catatan Ibadah Harian Ramadhan** — Web app mobile-first dengan desain dark green premium & gold accent.

## Fase 1: Foundation & First Setup
- **Theme & Design System**: Dark green + gold accent color scheme sesuai screenshot, typography tegas, card rounded besar dengan shadow soft
- **First Setup Onboarding**: Full-screen modal saat pertama buka — input nama, validasi, simpan profil ke localStorage (`ramadhan_profile`)
- **Layout Global**: Header fixed (icon lentera + judul), Bottom Nav 5 slot (Dashboard, Riwayat, FAB+, Tools, Profil), Drawer menu slide dari kanan

## Fase 2: Dashboard
- **Welcome Card**: Greeting "Assalamu'alaikum, {nama}!" + tanggal Masehi & Hijriyah + chips status (Puasa, Sholat x/5, Ngaji x hal)
- **Section Puasa**: Pilihan status (Ramadhan/Sunnah/Tidak Uzur/Tidak Lainnya) + input alasan opsional, auto-save ke localStorage
- **Section Sholat Wajib**: 5 toggle (Subuh-Isya) dengan **Anti Bohong System** — disable sebelum waktu masuk, enable setelahnya, override manual 10 menit dengan modal konfirmasi
- **Motivasi Harian Card**: Kutipan Islami dari API

## Fase 3: Prayer Times API & Anti Bohong
- **Integrasi API Aladhan**: Fetch jadwal sholat berdasarkan geolokasi/kota, cache per hari di localStorage
- **Anti Bohong Logic**: Toggle sholat terkunci sebelum waktunya, unlock otomatis saat waktu masuk
- **Countdown Timer**: Hitung mundur ke waktu sholat berikutnya

## Fase 4: Fitur Tambahan
- **Quick Add (FAB+)**: Bottom sheet untuk input cepat — status puasa, checklist sholat, stepper halaman Quran, catatan singkat
- **Riwayat Page**: List record per tanggal descending, badge status puasa, ringkasan sholat & Quran, klik untuk edit
- **Tools Page**: Jadwal sholat hari ini & besok, reminder settings (toggle sahur/imsak/buka), motivasi harian

## Fase 5: Profil, About & Polish
- **Profil Page**: Edit nama, bio, goals (target halaman Quran, rakaat tarawih), upload foto profil (placeholder inisial jika kosong)
- **About Developer Page**: Foto developer (gold border), info "Rahmat Dev — Mobile Web Developer v1.0.0 2026", tombol Join WhatsApp Channel
- **Dark Mode Toggle**: Di drawer menu
- **Reset Data**: Modal konfirmasi ketik "RESET", clear localStorage, reload ke First Setup

## Fase 6: Reminder & PWA
- **Reminder System**: Notification API untuk sahur, imsak, buka puasa — fallback toast jika permission denied
- **Security**: Sanitasi input, JSON.parse dalam try/catch, AbortController untuk fetch, debounce tombol

## Detail Teknis
- **Tanpa backend** — semua data di localStorage
- **API**: Aladhan (jadwal sholat), motivasi Islam (proxy/direct)
- **Mobile-first** responsive design
- **Bahasa Indonesia** untuk seluruh UI

