# VANNAEL RCH — Vox Visual Essay MP4 (Remotion 4 + GitHub Actions)

Proyek Remotion 4 siap render **1080x1920 @ 60fps MP4** bergaya editorial `/vox` untuk review web **VANNAEL RCH (`vannael-rch.vercel.app`)**.

## Isi Paket
- `public/voiceover.mp3` — Voiceover asli ElevenLabs (71,47 detik).
- `public/screenshots/*.webp` — 10 screenshot asli VANNAEL RCH yang sudah di-crop bersih tanpa status bar HP.
- `scripts/auto-sync.mjs` — Deteksi otomatis jeda bicara via `ffmpeg silencedetect` agar perpindahan scene & subtitle presisi.
- `.github/workflows/render-mp4.yml` — Pipeline GitHub Actions lengkap (FFmpeg + Headless Chrome + TypeCheck + H.264/AAC MP4 Artifact).

## Cara Render MP4 di GitHub
1. Buat repository baru di GitHub (contoh: `vannael-vox-mp4`).
2. Ekstrak ZIP ini lalu push seluruh isinya (termasuk folder `.github/`) ke branch `main`:
   ```bash
   git init
   git add .
   git commit -m "Render VANNAEL RCH Vox MP4"
   git branch -M main
   git remote add origin https://github.com/USERNAME/vannael-vox-mp4.git
   git push -u origin main
   ```
3. Buka tab **Actions** -> pilih workflow **Render VANNAEL RCH Vox MP4** -> setelah selesai (~3-5 menit), download MP4 dari **Artifacts -> `vannael-rch-vox-mp4`**.
