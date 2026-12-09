# AI Crypto Mining V1.0 — Prototype

Dashboard PWA berbahasa Indonesia untuk memantau harga aset crypto dan menghitung estimasi kelayakan mining berdasarkan input pengguna.

## Fitur saat ini
- Harga BTC, ETH, XMR, LTC, RVN melalui endpoint publik CoinGecko (perlu internet; rate limit/availability bergantung penyedia).
- Kalkulator biaya listrik dan hasil bersih berdasarkan pendapatan kotor yang dimasukkan pengguna.
- Rekomendasi awal yang tidak mengklaim profitabilitas tanpa data perangkat.
- PWA installable untuk Android dan desktop melalui HTTPS.
- Tidak meminta wallet, private key, atau seed phrase.

## Menjalankan lokal
Jalankan server statis dari folder ini, misalnya:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`. Untuk instalasi PWA di Android, deploy ke hosting HTTPS.

## Batasan penting
- Ini dashboard pemantauan dan kalkulator, bukan miner. Tidak ada BTC/ETH/altcoin yang dihasilkan oleh aplikasi.
- Data harga bukan data mining profitability.
- Kalkulator memerlukan input pendapatan kotor yang berasal dari estimasi hashrate/pool yang sesuai.
- Profit aktual juga dipengaruhi difficulty/network hashrate, reward, pool fee, downtime, biaya perangkat, pajak, dan volatilitas harga.
- ETH memakai Proof of Stake dan tidak dapat ditambang.
- Jangan pernah memasukkan seed phrase/private key ke aplikasi.

## Tahap pengembangan selanjutnya
1. Form profil perangkat (model, hashrate per algoritma, watt, biaya listrik).
2. Integrasi sumber data mining profitability yang dapat diverifikasi.
3. Modul rekomendasi dengan sumber, timestamp, asumsi, dan confidence; persetujuan manual sebelum tindakan.
4. Integrasi miner lokal hanya setelah perangkat tersedia, dengan batas suhu/daya dan tombol stop.
5. Wallet tracking read-only menggunakan alamat publik saja.
