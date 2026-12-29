# A Birthday Tribute for Adit

Website ucapan ulang tahun interaktif untuk Adit, dibuat oleh assaqof dengan visual maskulin dan nuansa persaudaraan PSHT. Website ini sepenuhnya statis dan siap dipublikasikan melalui GitHub Pages.

## Struktur file

```text
birthday-adit/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── images/
│   │   ├── psht-emblem.jpg
│   │   └── persaudaraan.jpg
│   └── audio/
│       └── birthday-adit.mp3
└── README.md
```

## Menjalankan secara lokal

Website ini tidak membutuhkan backend. Buka `index.html` langsung di browser atau jalankan server statis sederhana:

```bash
python3 -m http.server 8080
```

Kemudian buka `http://localhost:8080`.

## Menempatkan aset

1. Letakkan dua gambar asli yang diberikan pada `assets/images/psht-emblem.jpg` dan `assets/images/persaudaraan.jpg`.
2. Letakkan file musik asli pada `assets/audio/birthday-adit.mp3`.
3. Jangan mengganti gambar atau audio dengan file pengganti tanpa izin.

Nama file dan jalur relatif harus persis seperti di atas agar tampil benar di GitHub Pages.

## Mengaktifkan GitHub Pages

1. Buat atau pilih repository GitHub.
2. Unggah seluruh isi folder `birthday-adit/` ke branch `main`, sehingga `index.html` berada di root repository.
3. Buka **Settings** > **Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/(root)`, lalu klik **Save**.
6. Tunggu proses deployment selesai dan buka URL GitHub Pages yang ditampilkan.
