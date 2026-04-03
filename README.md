# Mengenal JavaScript DOM & Web API

## Apa itu DOM? 

**Definisi:** Antarmuka (interface) yang memungkinkan program (JavaScript) untuk mengubah struktur, gaya, dan isi dokumen web.

**Konsep:** DOM mengubah file HTML menjadi struktur Pohon (Tree).

![alt text](./assets/image-1.png)

## DOM Methods
Untuk memanipulasi elemen, kita harus "menangkapnya" terlebih dahulu:
- document.getElementById('id') : Mengambil satu elemen berdasarkan ID.
- document.getElementsByClassName('class’) : Mengambil banyak elemen dalam bentuk kumpulan (HTMLCollection).
- document.querySelector('.class / #id’) : Cara modern dan fleksibel (seperti CSS selector).
- document.querySelectorAll() : Mengambil semua elemen yang cocok.

Setelah ditangkap, kita bisa mengubahnya:
- .innerHTML : Mengubah konten teks dan tag HTML di dalamnya.
- .innerText / .textContent : Hanya mengubah teks saja.
- .style.property : Mengubah CSS (Contoh: .style.color = 'red').
- .setAttribute() : Menambah atau mengubah atribut (seperti src pada gambar).

![alt text](/assets/image.png)

## Perbedaan Window vs Document

- **Window: Objek paling besar (Global). Mewakili jendela browser.** Isinya: Riwayat browser (history), lokasi URL, dan tab yang terbuka.

- **Document: .** Objek di dalam Window. Mewakili file HTML/halaman yang sedang dibuka.

**Kesimpulan:** window adalah rumahnya, document adalah isi di dalam salah satu ruangannya.

## Event Propagation ?

Apa yang terjadi jika kita klik tombol di dalam sebuah div? Event akan merambat!

**1. Capturing Phase:** Event turun dari elemen paling atas (root) ke target.

**2. Target Phase:** Event sampai di elemen yang diklik.

**3. Bubbling Phase:** Event naik kembali dari target ke elemen induk teratas.

## Apa itu Fetch API?

**Fungsi:** Cara modern untuk mengambil data dari server atau API tanpa perlu me-refresh halaman.

**Cara kerja:** Menggunakan Promise, yang berarti kita menunggu respon dari server sebelum menjalankan perintah berikutnya.

![alt text](/assets/image-2.png)

### Dua metode paling umum dalam komunikasi data:

##### GET (Mengambil):
- Digunakan untuk meminta data dari server.
- Data dikirim melalui URL (terlihat oleh user).
- Contoh: Mencari film di kolom search.

##### POST (Mengirim):
- Digunakan untuk mengirim data baru ke server.
- Data dikirim di dalam "Body" (tidak terlihat di URL).
- Contoh: Form Login atau Upload Foto.

### Tabel Perbandingan GET vs POST.
![alt text](/assets/image-3.png)

## Penutup & Kesimpulan

- **DOM :** membuat web menjadi interaktif.
- **Window vs Document :** membedakan antara jendela browser dan konten halaman.
- **Event Propagation** menjelaskan bagaimana interaksi user merambat di elemen.
- **Fetch (GET/POST)** adalah cara aplikasi kita "berbicara" dengan database.