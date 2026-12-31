/**
 * curriculum.js — Kurikulum 6 Bab Modul 05: Database Relasional & SQL Interaktif
 * Standar RPS + Bootcamp: Target Praktik, Materi Inti, Kesalahan Umum & Debugging,
 * 3 Preset Studi Kasus per bab, 3 Level Latihan Bertingkat (18 latihan), & 4 Soal Evaluasi per bab (24 soal).
 */

export const CHAPTERS_M5 = [
  {
    id: "bab1",
    num: 1,
    shortTitle: "Mengenal Database & SELECT",
    navDesc: "Tabel, Primary Key, SELECT, AS, DISTINCT & kalkulasi kolom",
    title: "Mengenal Database Relasional & SELECT",
    lead: "Database relasional menyimpan data bisnis dalam tabel-tabel yang saling terhubung. Langkah pertama menguasai SQL adalah mengambil kolom yang tepat menggunakan SELECT.",
    duration: "30 menit",
    focus: "Struktur Tabel & Query SELECT",
    outcomes: [
      "Memahami struktur tabel relasional: baris (<em>record</em>), kolom (<em>field</em>), <strong>Primary Key (PK)</strong>, dan <strong>Foreign Key (FK)</strong>.",
      "Mengambil kolom spesifik, memberi nama alias (<code>AS</code>), menghilangkan duplikat (<code>DISTINCT</code>), dan menghitung kolom turunan.",
      "Menjelajahi skema database 4 tabel (<code>pelanggan</code>, <code>produk</code>, <code>pesanan</code>, <code>item_pesanan</code>) langsung di tab Skema &amp; Data."
    ],
    materialHtml: `
      <article class="card">
        <h2>Tabel Relasional &amp; Perintah SELECT</h2>
        <p>
          Bayangkan database seperti kumpulan lembar spreadsheet yang rapi, tetapi jauh lebih kuat karena setiap tabel terhubung lewat kunci unik (<code class="inline">id</code>).
          Di SQL Lab di bawah, sudah tersedia 4 tabel toko online: <code class="inline">pelanggan</code>, <code class="inline">produk</code>, <code class="inline">pesanan</code>, dan <code class="inline">item_pesanan</code>.
        </p>
        <div class="concept-grid">
          <div class="concept-item">
            <div class="label">SELECT kolom FROM tabel</div>
            <p>Pilih hanya kolom yang kamu butuhkan (misalnya <code class="inline">SELECT nama, harga FROM produk</code>) agar hasil cepat dan rapi.</p>
          </div>
          <div class="concept-item">
            <div class="label">Alias (AS) &amp; Kalkulasi</div>
            <p>Kamu bisa menghitung langsung di SQL: <code class="inline">harga * stok AS nilai_aset</code>.</p>
          </div>
          <div class="concept-item">
            <div class="label">DISTINCT &amp; LIMIT</div>
            <p><code class="inline">SELECT DISTINCT kota</code> mengambil daftar nilai unik tanpa duplikat; <code class="inline">LIMIT 3</code> membatasi jumlah baris.</p>
          </div>
        </div>
      </article>
    `,
    pitfalls: [
      {
        title: "Terlalu sering memakai SELECT * di aplikasi produksi",
        wrong: `SELECT * FROM pelanggan;`,
        whyWrong: "Mengambil semua kolom termasuk data sensitif (seperti password/token) dan memboroskan bandwidth jaringan.",
        right: `SELECT id, nama, kota, tier FROM pelanggan;`,
        whyRight: "Sebutkan kolom secara eksplisit agar query aman, cepat, dan jelas dibaca tim."
      },
      {
        title: "Memakai tanda kutip ganda untuk teks biasa",
        wrong: `SELECT nama FROM pelanggan WHERE kota = "Bandung";`,
        whyWrong: "Dalam standar SQL (PostgreSQL/SQLite ketat), kutip ganda dipakai untuk nama kolom/tabel, bukan nilai teks.",
        right: `SELECT nama FROM pelanggan WHERE kota = 'Bandung';`,
        whyRight: "Selalu gunakan tanda kutip tunggal ('...') untuk nilai teks (string) di SQL."
      }
    ],
    presets: [
      {
        name: "Kasus 1: Daftar Produk & Nilai Aset Stok",
        sql: `-- Menghitung nilai total persediaan tiap produk
SELECT
  nama,
  kategori,
  harga,
  stok,
  harga * stok AS nilai_aset
FROM produk;`
      },
      {
        name: "Kasus 2: Daftar Kota Pelanggan Unik (DISTINCT)",
        sql: `-- Mengambil daftar kota unik tanpa duplikat
SELECT DISTINCT kota
FROM pelanggan
ORDER BY kota ASC;`
      },
      {
        name: "Kasus 3: Simulasi Harga Promo 10% (Alias & ROUND)",
        sql: `-- Menampilkan harga normal dan harga setelah diskon 10%
SELECT
  nama AS produk,
  harga AS harga_normal,
  ROUND(harga * 0.9, 0) AS harga_promo
FROM produk
LIMIT 5;`
      }
    ],
    tieredChallenges: [
      {
        badge: "Level 1 · Dasar",
        prompt: "Tampilkan kolom <code>nama</code>, <code>kota</code>, dan <code>tier</code> dari tabel <code>pelanggan</code>, dibatasi hanya <code>4</code> baris pertama.",
        hint: "Gunakan <code>SELECT nama, kota, tier FROM pelanggan LIMIT 4;</code>.",
        solutionSql: `SELECT nama, kota, tier
FROM pelanggan
LIMIT 4;`
      },
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus Inventaris: Tampilkan <code>nama</code> produk, <code>harga</code>, <code>stok</code>, serta kolom hitung <code>harga * stok AS total_nilai_stok</code> dari tabel <code>produk</code>.",
        hint: "Tulis ekspresi <code>harga * stok AS total_nilai_stok</code> di dalam daftar kolom <code>SELECT</code>.",
        solutionSql: `SELECT
  nama,
  harga,
  stok,
  harga * stok AS total_nilai_stok
FROM produk;`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Daftar Kategori & Harga PPN: Tampilkan daftar <code>DISTINCT kategori</code> dari tabel <code>produk</code> (urutkan A–Z), lalu coba ubah query kedua untuk menampilkan <code>nama</code>, <code>harga</code>, dan <code>ROUND(harga * 1.11, 0) AS harga_plus_ppn</code>.",
        hint: "Di SQL Lab kamu bisa menjalankan 1 query fokus; tampilkan <code>nama</code>, <code>kategori</code>, <code>harga</code>, dan <code>ROUND(harga * 1.11, 0) AS harga_plus_ppn</code> dari tabel <code>produk</code>.",
        solutionSql: `SELECT
  nama,
  kategori,
  harga,
  ROUND(harga * 1.11, 0) AS harga_plus_ppn
FROM produk
ORDER BY kategori ASC, harga DESC;`
      }
    ],
    quiz: [
      {
        q: "Apa peran Primary Key (PK) seperti kolom 'id' pada tabel pelanggan?",
        options: [
          "Mengurutkan nama pelanggan berdasarkan abjad",
          "Mengidentifikasi setiap baris data secara unik agar tidak tertukar dan bisa direlasikan ke tabel lain",
          "Menyembunyikan data dari pengguna",
          "Menghitung jumlah total kolom"
        ],
        explanation: "Primary Key menjamin tiap baris punya identitas unik yang stabil, meski dua pelanggan punya nama yang sama.",
        answer: 1
      },
      {
        q: "Kata kunci SQL apa yang digunakan untuk menghilangkan baris duplikat pada hasil SELECT?",
        options: ["UNIQUE", "DISTINCT", "FILTER", "ONLY"],
        explanation: "SELECT DISTINCT hanya menampilkan satu kali untuk setiap kombinasi nilai unik.",
        answer: 1
      },
      {
        q: "Apa fungsi kata kunci AS dalam 'SELECT harga * stok AS nilai_aset FROM produk'?",
        options: [
          "Mengubah struktur tabel produk secara permanen",
          "Memberi nama kolom hasil sementara (alias) yang lebih mudah dibaca",
          "Menyaring harga di atas 100.000",
          "Menggabungkan dua tabel"
        ],
        explanation: "AS memberi alias sementara pada kolom atau tabel di dalam hasil query tanpa mengubah skema asli.",
        answer: 1
      },
      {
        q: "Tanda kutip apa yang menjadi standar SQL untuk menuliskan nilai teks (string) seperti 'Bandung'?",
        options: ["Kutip tunggal ('Bandung')", "Kutip ganda (\"Bandung\")", "Backtick (`Bandung`)", "Tanpa tanda kutip"],
        explanation: "Standar SQL menggunakan tanda kutip tunggal ('...') untuk string literal.",
        answer: 0
      }
    ]
  },

  {
    id: "bab2",
    num: 2,
    shortTitle: "Menyaring & Mengurutkan (WHERE)",
    navDesc: "WHERE, AND/OR, IN, BETWEEN, LIKE, ORDER BY & LIMIT",
    title: "Menyaring & Mengurutkan Data (WHERE & ORDER BY)",
    lead: "Dalam database berisi jutaan baris, kamu jarang ingin melihat semuanya. Klausa WHERE menyaring data secara presisi, dan ORDER BY menyusunnya menjadi peringkat rapi.",
    duration: "35 menit",
    focus: "Filter Presisi & Ranking Data",
    outcomes: [
      "Menyaring baris menggunakan operator perbandingan (<code>=</code>, <code>!=</code>, <code>&gt;=</code>), <code>IN</code>, <code>BETWEEN</code>, dan pola teks <code>LIKE '%...%'</code>.",
      "Menggabungkan beberapa syarat secara aman dengan kurung <code>(...)</code> untuk menghindari jebakan prioritas <code>AND</code> vs <code>OR</code>.",
      "Mengurutkan hasil memakai <code>ORDER BY ... DESC</code> dan mengambil <em>Top-N</em> menggunakan <code>LIMIT</code>."
    ],
    materialHtml: `
      <article class="card">
        <h2>Alat Filter Andalan di Klausa WHERE</h2>
        <div class="concept-grid">
          <div class="concept-item">
            <div class="label">IN (...) &amp; BETWEEN</div>
            <p><code class="inline">kota IN ('Jakarta', 'Bandung')</code> lebih bersih daripada banyak <code class="inline">OR</code>; <code class="inline">harga BETWEEN 100000 AND 200000</code> menyaring rentang inklusif.</p>
          </div>
          <div class="concept-item">
            <div class="label">Pencarian Teks LIKE</div>
            <p>Tanda <code class="inline">%</code> mewakili teks apa saja. Contoh: <code class="inline">WHERE nama LIKE '%Mouse%'</code> menemukan semua produk yang mengandung kata Mouse.</p>
          </div>
          <div class="concept-item">
            <div class="label">ORDER BY &amp; LIMIT</div>
            <p><code class="inline">ORDER BY harga DESC LIMIT 3</code> menampilkan 3 produk termahal (<em>Top 3</em>).</p>
          </div>
        </div>
      </article>
    `,
    pitfalls: [
      {
        title: "Jebakan prioritas AND lebih kuat dari OR tanpa tanda kurung",
        wrong: `SELECT nama, kota, tier FROM pelanggan\nWHERE kota = 'Jakarta' OR kota = 'Bandung' AND tier = 'Gold';`,
        whyWrong: "SQL mengevaluasi AND dulu, sehingga semua pelanggan Jakarta (termasuk Silver/Bronze) ikut lolos!",
        right: `SELECT nama, kota, tier FROM pelanggan\nWHERE (kota = 'Jakarta' OR kota = 'Bandung') AND tier = 'Gold';`,
        whyRight: "Bungkus cabang OR dengan kurung ()—atau lebih rapi lagi pakai kota IN ('Jakarta', 'Bandung') AND tier = 'Gold'."
      },
      {
        title: "Membandingkan NULL dengan tanda '='",
        wrong: `WHERE pelanggan_id = NULL;`,
        whyWrong: "Dalam SQL, NULL berarti 'tidak diketahui', sehingga = NULL tidak pernah bernilai benar.",
        right: `WHERE pelanggan_id IS NULL;`,
        whyRight: "Selalu gunakan IS NULL atau IS NOT NULL untuk mengecek nilai kosong."
      }
    ],
    presets: [
      {
        name: "Kasus 1: Top 3 Produk Termahal",
        sql: `-- Mencari 3 produk dengan harga tertinggi
SELECT nama, kategori, harga, stok
FROM produk
ORDER BY harga DESC
LIMIT 3;`
      },
      {
        name: "Kasus 2: Filter Kategori & Rentang Harga (IN + BETWEEN)",
        sql: `-- Produk Elektronik/Aksesoris di rentang Rp100rb - Rp400rb
SELECT nama, kategori, harga
FROM produk
WHERE kategori IN ('Elektronik', 'Aksesoris')
  AND harga BETWEEN 100000 AND 400000
ORDER BY harga ASC;`
      },
      {
        name: "Kasus 3: Pencarian Produk dengan LIKE & Stok Kritis",
        sql: `-- Cari produk yang mengandung 'Mouse' atau stok <= 12
SELECT nama, kategori, stok, harga
FROM produk
WHERE nama LIKE '%Mouse%' OR stok <= 12
ORDER BY stok ASC;`
      }
    ],
    tieredChallenges: [
      {
        badge: "Level 1 · Dasar",
        prompt: "Tampilkan <code>nama</code>, <code>kota</code>, dan <code>tahun_daftar</code> dari tabel <code>pelanggan</code> khusus yang berasal dari <code>'Bandung'</code> atau <code>'Jakarta'</code>, urutkan dari <code>tahun_daftar</code> paling lama.",
        hint: "Gunakan <code>WHERE kota IN ('Bandung', 'Jakarta') ORDER BY tahun_daftar ASC;</code>.",
        solutionSql: `SELECT nama, kota, tahun_daftar
FROM pelanggan
WHERE kota IN ('Bandung', 'Jakarta')
ORDER BY tahun_daftar ASC;`
      },
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus Restock Cepat: Dari tabel <code>produk</code>, cari produk dengan <code>stok &lt; 15</code> DAN <code>harga &gt;= 140000</code>, lalu urutkan dari stok paling sedikit.",
        hint: "Gabungkan dua syarat dengan <code>AND</code> lalu tambahkan <code>ORDER BY stok ASC</code>.",
        solutionSql: `SELECT nama, kategori, harga, stok
FROM produk
WHERE stok < 15 AND harga >= 140000
ORDER BY stok ASC;`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Audit Pesanan Aktif: Dari tabel <code>pesanan</code>, tampilkan pesanan yang <code>status != 'Dibatalkan'</code> pada rentang tanggal <code>BETWEEN '2026-12-03' AND '2026-12-15'</code>, urutkan dari tanggal terbaru (<code>DESC</code>).",
        hint: "Format tanggal ISO (<code>YYYY-MM-DD</code>) bisa dibandingkan langsung dengan <code>BETWEEN</code> dan <code>ORDER BY tanggal DESC</code>.",
        solutionSql: `SELECT id, pelanggan_id, tanggal, status
FROM pesanan
WHERE status != 'Dibatalkan'
  AND tanggal BETWEEN '2026-12-03' AND '2026-12-15'
ORDER BY tanggal DESC;`
      }
    ],
    quiz: [
      {
        q: "Operator apa yang dipakai untuk mengecek apakah suatu kolom bernilai kosong (NULL)?",
        options: ["= NULL", "== NULL", "IS NULL", "LIKE NULL"],
        explanation: "NULL tidak bisa dibandingkan dengan '='; wajib gunakan IS NULL atau IS NOT NULL.",
        answer: 2
      },
      {
        q: "Apa arti pola LIKE 'K%' dalam klausa WHERE nama LIKE 'K%'?",
        options: [
          "Nama yang diakhiri huruf K",
          "Nama yang diawali huruf K diikuti karakter apa saja",
          "Nama yang panjangnya tepat 2 huruf",
          "Nama yang tidak mengandung huruf K"
        ],
        explanation: "Tanda '%' berarti nol atau lebih karakter bebas. 'K%' cocok dengan semua teks berawalan K.",
        answer: 1
      },
      {
        q: "Mengapa tanda kurung penting pada WHERE (kota = 'Jakarta' OR kota = 'Bandung') AND tier = 'Gold'?",
        options: [
          "Karena tanpa kurung SQL langsung SyntaxError",
          "Karena prioritas AND lebih tinggi dari OR, sehingga tanpa kurung hasil filter menjadi melenceng",
          "Agar hasil diurutkan otomatis",
          "Agar huruf kapital diabaikan"
        ],
        explanation: "AND selalu dievaluasi lebih dulu dibanding OR. Gunakan kurung () atau operator IN (...) agar maksud logikamu eksplisit.",
        answer: 1
      },
      {
        q: "Urutan penulisan klausa yang benar dalam query SELECT adalah...",
        options: [
          "SELECT -> ORDER BY -> WHERE -> FROM",
          "SELECT -> FROM -> WHERE -> ORDER BY -> LIMIT",
          "FROM -> SELECT -> LIMIT -> WHERE",
          "SELECT -> LIMIT -> FROM -> WHERE"
        ],
        explanation: "Urutan sintaks standar SQL: SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY -> LIMIT.",
        answer: 1
      }
    ]
  },

  {
    id: "bab3",
    num: 3,
    shortTitle: "Agregasi, GROUP BY & HAVING",
    navDesc: "COUNT, SUM, AVG, MIN/MAX, GROUP BY & perbedaan WHERE vs HAVING",
    title: "Agregasi & Pengelompokan (GROUP BY & HAVING)",
    lead: "Manajer bisnis jarang meminta 10.000 baris transaksi mentah—mereka meminta ringkasan: total omzet per kategori, rata-rata harga, atau jumlah pelanggan per kota.",
    duration: "40 menit",
    focus: "Laporan Agregat & WHERE vs HAVING",
    outcomes: [
      "Menghitung ringkasan angka memakai fungsi agregat: <code>COUNT(*)</code>, <code>SUM()</code>, <code>AVG()</code>, <code>MIN()</code>, dan <code>MAX()</code>.",
      "Mengelompokkan metrik berdasarkan dimensi (kategori, kota, status) dengan <code>GROUP BY</code>.",
      "Membedakan secara tepat kapan menyaring baris mentah (<code>WHERE</code>) vs menyaring hasil kelompok agregat (<code>HAVING</code>)."
    ],
    materialHtml: `
      <article class="card">
        <h2>Membuat Ringkasan Laporan dengan GROUP BY</h2>
        <p>
          Pikirkan <code class="inline">GROUP BY kategori</code> seperti memasukkan setiap produk ke keranjang berdasarkan kategorinya, lalu menghitung isi tiap keranjang memakai <code class="inline">COUNT</code>, <code class="inline">SUM</code>, atau <code class="inline">AVG</code>.
        </p>
        <div class="concept-grid">
          <div class="concept-item">
            <div class="label">5 Fungsi Agregat Utama</div>
            <p><code class="inline">COUNT(*)</code> (jumlah baris), <code class="inline">SUM()</code> (total), <code class="inline">AVG()</code> (rata-rata), <code class="inline">MIN()</code>, dan <code class="inline">MAX()</code>.</p>
          </div>
          <div class="concept-item">
            <div class="label">WHERE (Sebelum Grup)</div>
            <p>Menyaring baris mentah <strong>sebelum</strong> dikelompokkan, misalnya <code class="inline">WHERE status = 'Selesai'</code>.</p>
          </div>
          <div class="concept-item">
            <div class="label">HAVING (Sesudah Grup)</div>
            <p>Menyaring <strong>hasil agregasi</strong>, misalnya <code class="inline">HAVING COUNT(*) &gt;= 2</code> atau <code class="inline">HAVING total_stok &gt; 30</code>.</p>
          </div>
        </div>
      </article>
    `,
    mentalHtml: `
    <article class="mental-card">
      <h2>Urutan Eksekusi Klausa SQL di Belakang Layar</h2>
      <p class="mental-lead">Inilah alasan mengapa <code>WHERE</code> tidak bisa memakai <code>COUNT()</code>, sedangkan <code>HAVING</code> dan <code>ORDER BY</code> bisa:</p>
      <div class="flow-strip">
        <div class="flow-step"><strong>1. FROM / JOIN</strong><span>Ambil &amp; gabungkan tabel</span></div>
        <span class="flow-arr">→</span>
        <div class="flow-step"><strong>2. WHERE</strong><span>Saring baris mentah</span></div>
        <span class="flow-arr">→</span>
        <div class="flow-step"><strong>3. GROUP BY + HAVING</strong><span>Kelompokkan &amp; saring grup</span></div>
        <span class="flow-arr">→</span>
        <div class="flow-step"><strong>4. SELECT → ORDER → LIMIT</strong><span>Hitung kolom, urutkan &amp; batasi</span></div>
      </div>
    </article>`,
    pitfalls: [
      {
        title: "Menaruh fungsi agregat (COUNT/SUM) di dalam WHERE",
        wrong: `SELECT kategori, COUNT(*) AS jml\nFROM produk\nWHERE COUNT(*) >= 2\nGROUP BY kategori;`,
        whyWrong: "WHERE dieksekusi sebelum pengelompokan, sehingga COUNT(*) belum bisa dipakai di WHERE.",
        right: `SELECT kategori, COUNT(*) AS jml\nFROM produk\nGROUP BY kategori\nHAVING COUNT(*) >= 2;`,
        whyRight: "Gunakan HAVING untuk menyaring kondisi berbasis hasil agregasi."
      },
      {
        title: "Menghitung omzet tanpa memfilter pesanan yang Dibatalkan",
        wrong: `SELECT status, COUNT(*) FROM pesanan GROUP BY status; -- lalu langsung dijumlah semua`,
        whyWrong: "Pesanan berstatus 'Dibatalkan' tidak menghasilkan uang nyata dan akan menggelembungkan laporan omzet.",
        right: `SELECT COUNT(*) AS pesanan_sah FROM pesanan WHERE status = 'Selesai';`,
        whyRight: "Selalu saring baris tak valid di WHERE sebelum diagregasi."
      }
    ],
    presets: [
      {
        name: "Kasus 1: Statistik Produk per Kategori",
        sql: `-- Jumlah produk, rata-rata harga, dan total stok per kategori
SELECT
  kategori,
  COUNT(*) AS jumlah_produk,
  ROUND(AVG(harga), 0) AS rata_harga,
  SUM(stok) AS total_stok
FROM produk
GROUP BY kategori
ORDER BY rata_harga DESC;`
      },
      {
        name: "Kasus 2: Kota dengan Lebih dari 1 Pelanggan (HAVING)",
        sql: `-- Mencari kota yang punya minimal 2 pelanggan terdaftar
SELECT
  kota,
  COUNT(*) AS jumlah_pelanggan
FROM pelanggan
GROUP BY kota
HAVING COUNT(*) >= 2
ORDER BY jumlah_pelanggan DESC, kota ASC;`
      },
      {
        name: "Kasus 3: Ringkasan Status Pesanan",
        sql: `-- Distribusi jumlah pesanan berdasarkan status
SELECT
  status,
  COUNT(*) AS jumlah_pesanan
FROM pesanan
GROUP BY status
ORDER BY jumlah_pesanan DESC, status ASC;`
      }
    ],
    tieredChallenges: [
      {
        badge: "Level 1 · Dasar",
        prompt: "Hitung total jumlah pelanggan per <code>tier</code> (<code>Gold</code>, <code>Silver</code>, <code>Bronze</code>) dari tabel <code>pelanggan</code> menggunakan <code>GROUP BY tier</code>.",
        hint: "Tulis <code>SELECT tier, COUNT(*) AS jumlah_pelanggan FROM pelanggan GROUP BY tier ORDER BY jumlah_pelanggan DESC, tier ASC;</code>.",
        solutionSql: `SELECT
  tier,
  COUNT(*) AS jumlah_pelanggan
FROM pelanggan
GROUP BY tier
ORDER BY jumlah_pelanggan DESC, tier ASC;`
      },
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus Gudang: Dari tabel <code>produk</code>, hitung <code>SUM(harga * stok) AS nilai_gudang</code> untuk setiap <code>kategori</code>, dan tampilkan hanya kategori dengan <code>nilai_gudang &gt; 5000000</code>.",
        hint: "Gunakan <code>GROUP BY kategori</code> lalu saring hasilnya dengan <code>HAVING SUM(harga * stok) > 5000000</code>.",
        solutionSql: `SELECT
  kategori,
  COUNT(*) AS jml_sku,
  SUM(harga * stok) AS nilai_gudang
FROM produk
GROUP BY kategori
HAVING SUM(harga * stok) > 5000000
ORDER BY nilai_gudang DESC;`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Produk Paling Banyak Terjual: Dari tabel <code>item_pesanan</code>, kelompokkan berdasarkan <code>produk_id</code>, hitung <code>SUM(qty) AS total_terjual</code> dan <code>SUM(qty * harga_satuan) AS total_omzet</code>, lalu tampilkan yang <code>total_terjual &gt;= 2</code> urut dari omzet tertinggi.",
        hint: "Kelompokkan dengan <code>GROUP BY produk_id</code>, saring dengan <code>HAVING SUM(qty) >= 2</code>, urutkan <code>ORDER BY total_omzet DESC</code>.",
        solutionSql: `SELECT
  produk_id,
  SUM(qty) AS total_terjual,
  SUM(qty * harga_satuan) AS total_omzet
FROM item_pesanan
GROUP BY produk_id
HAVING SUM(qty) >= 2
ORDER BY total_omzet DESC;`
      }
    ],
    quiz: [
      {
        q: "Apa perbedaan utama antara klausa WHERE dan HAVING?",
        options: [
          "WHERE menyaring baris mentah sebelum GROUP BY; HAVING menyaring kelompok setelah agregasi (COUNT/SUM/AVG)",
          "WHERE hanya untuk angka, HAVING hanya untuk teks",
          "HAVING selalu dijalankan sebelum FROM",
          "Keduanya identik dan bebas ditukar"
        ],
        explanation: "WHERE bekerja pada baris individual sebelum pengelompokan; HAVING bekerja pada hasil agregasi kelompok.",
        answer: 0
      },
      {
        q: "Jika tabel produk punya 7 baris dengan 3 kategori unik (Elektronik, Aksesoris, Buku), berapa baris hasil SELECT kategori, COUNT(*) FROM produk GROUP BY kategori?",
        options: ["7 baris", "3 baris", "1 baris", "10 baris"],
        explanation: "GROUP BY menghasilkan tepat 1 baris ringkasan untuk setiap nilai kategori yang unik.",
        answer: 1
      },
      {
        q: "Fungsi agregat mana yang digunakan untuk mencari harga produk paling tinggi?",
        options: ["TOP(harga)", "MAX(harga)", "HIGH(harga)", "SUM(harga)"],
        explanation: "MAX(kolom) mengembalikan nilai terbesar, sedangkan MIN(kolom) mengembalikan nilai terkecil.",
        answer: 1
      },
      {
        q: "Manakah query yang BENAR untuk mencari kategori dengan rata-rata harga di atas 200.000?",
        options: [
          "SELECT kategori FROM produk WHERE AVG(harga) > 200000 GROUP BY kategori",
          "SELECT kategori, AVG(harga) AS rata FROM produk GROUP BY kategori HAVING AVG(harga) > 200000",
          "SELECT kategori FROM produk GROUP BY AVG(harga) > 200000",
          "SELECT AVG(harga) FROM produk LIMIT 200000"
        ],
        explanation: "Kondisi pada AVG(harga) wajib diletakkan di klausa HAVING setelah GROUP BY.",
        answer: 1
      }
    ]
  },

  {
    id: "bab4",
    num: 4,
    shortTitle: "Menggabungkan Tabel (JOIN)",
    navDesc: "INNER JOIN, LEFT JOIN, relasi FK & menemukan data belum ada transaksi",
    title: "Menggabungkan Tabel Relasional (INNER & LEFT JOIN)",
    lead: "Kekuatan sejati SQL muncul saat kamu menggabungkan beberapa tabel lewat kunci relasi (Primary Key ↔ Foreign Key) menggunakan JOIN.",
    duration: "45 menit",
    focus: "INNER JOIN, LEFT JOIN & Multi-Table Relasi",
    outcomes: [
      "Menggabungkan tabel <code>pesanan</code> dengan <code>pelanggan</code> memakai <code>INNER JOIN ... ON</code> dan alias tabel singkat (<code>p</code>, <code>pl</code>).",
      "Membedakan hasil <code>INNER JOIN</code> (hanya yang cocok) vs <code>LEFT JOIN</code> (mempertahankan seluruh baris tabel kiri meski belum ada pasangan).",
      "Menerapkan pola analitik klasik <code>LEFT JOIN ... WHERE kanan.id IS NULL</code> untuk menemukan pelanggan pasif atau produk belum laku."
    ],
    materialHtml: `
      <article class="card">
        <h2>Menghubungkan Tabel Lewat Kunci Relasi</h2>
        <p>
          Perhatikan tab <strong>Skema &amp; Data</strong>: tabel <code class="inline">pesanan</code> tidak menyimpan nama pelanggan secara langsung—ia hanya menyimpan <code class="inline">pelanggan_id</code> (Foreign Key) yang menunjuk ke <code class="inline">pelanggan.id</code>.
          Dengan begitu, jika pelanggan pindah kota atau ganti nama, kita cukup mengubah 1 baris di tabel <code class="inline">pelanggan</code>!
        </p>
        <div class="concept-grid">
          <div class="concept-item">
            <div class="label">INNER JOIN</div>
            <p>Mengembalikan baris yang punya pasangan cocok di <strong>kedua tabel</strong>. Cocok untuk daftar transaksi lengkap.</p>
          </div>
          <div class="concept-item">
            <div class="label">LEFT JOIN</div>
            <p>Menampilkan <strong>semua baris tabel kiri</strong>. Jika tidak ada pasangan di tabel kanan, kolom kanan diisi <code class="inline">NULL</code>.</p>
          </div>
          <div class="concept-item">
            <div class="label">Alias Tabel (p, pr)</div>
            <p>Menulis <code class="inline">FROM pesanan p JOIN pelanggan pl ON p.pelanggan_id = pl.id</code> membuat query panjang tetap bersih dan menghindari kolom ambigu.</p>
          </div>
        </div>
      </article>
    `,
    mentalHtml: `
    <article class="mental-card">
      <h2>Perbandingan Cepat: INNER JOIN vs LEFT JOIN</h2>
      <div class="micro-table-wrap">
        <table class="micro-table">
          <thead><tr><th>Jenis JOIN</th><th>Pelanggan yang Punya Pesanan</th><th>Pelanggan Tanpa Pesanan (mis. Fajar)</th></tr></thead>
          <tbody>
            <tr><td><code>INNER JOIN</code></td><td>Muncul di hasil</td><td><strong>Tidak muncul</strong> (disaring keluar)</td></tr>
            <tr><td><code>LEFT JOIN</code></td><td>Muncul di hasil</td><td><strong>Tetap muncul</strong> dengan kolom pesanan = <code>NULL</code></td></tr>
          </tbody>
        </table>
      </div>
    </article>`,
    pitfalls: [
      {
        title: "Kolom 'id' atau 'nama' ambigu saat JOIN dua tabel",
        wrong: `SELECT id, nama, tanggal\nFROM pesanan\nJOIN pelanggan ON pesanan.pelanggan_id = pelanggan.id;`,
        whyWrong: "Baik pesanan maupun pelanggan sama-sama memiliki kolom bernama 'id'!",
        right: `SELECT p.id AS id_pesanan, pl.nama, p.tanggal\nFROM pesanan p\nJOIN pelanggan pl ON p.pelanggan_id = pl.id;`,
        whyRight: "Selalu beri prefiks alias tabel (p.id, pl.nama) setiap kali melakukan JOIN."
      },
      {
        title: "Memakai INNER JOIN padahal ingin mencari pelanggan yang BELUM pernah belanja",
        wrong: `SELECT pl.nama FROM pelanggan pl INNER JOIN pesanan p ON pl.id = p.pelanggan_id WHERE p.id IS NULL;`,
        whyWrong: "INNER JOIN sudah langsung membuang pelanggan tanpa pesanan, sehingga hasilnya selalu 0 baris!",
        right: `SELECT pl.nama, pl.kota FROM pelanggan pl LEFT JOIN pesanan p ON pl.id = p.pelanggan_id WHERE p.id IS NULL;`,
        whyRight: "LEFT JOIN mempertahankan pelanggan tanpa pesanan (kolom p.id bernilai NULL), lalu WHERE p.id IS NULL menyaring mereka."
      }
    ],
    presets: [
      {
        name: "Kasus 1: Daftar Pesanan Lengkap dengan Nama Pelanggan (INNER JOIN)",
        sql: `-- Menggabungkan tabel pesanan dan pelanggan
SELECT
  p.id AS id_pesanan,
  pl.nama AS pelanggan,
  pl.kota,
  p.tanggal,
  p.status
FROM pesanan p
INNER JOIN pelanggan pl ON p.pelanggan_id = pl.id
ORDER BY p.tanggal DESC;`
      },
      {
        name: "Kasus 2: Pelanggan yang Belum Pernah Belanja (LEFT JOIN + IS NULL)",
        sql: `-- Menemukan pelanggan yang belum memiliki pesanan sama sekali
SELECT
  pl.id,
  pl.nama,
  pl.kota,
  pl.tahun_daftar
FROM pelanggan pl
LEFT JOIN pesanan p ON pl.id = p.pelanggan_id
WHERE p.id IS NULL;`
      },
      {
        name: "Kasus 3: Rincian Item Pesanan + Nama Produk (Multi-JOIN)",
        sql: `-- Menggabungkan 3 tabel: pesanan -> item_pesanan -> produk
SELECT
  p.id AS id_pesanan,
  pr.nama AS produk,
  i.qty,
  i.qty * i.harga_satuan AS subtotal,
  p.status
FROM pesanan p
INNER JOIN item_pesanan i ON p.id = i.pesanan_id
INNER JOIN produk pr ON i.produk_id = pr.id
WHERE p.status = 'Selesai'
ORDER BY subtotal DESC;`
      }
    ],
    tieredChallenges: [
      {
        badge: "Level 1 · Dasar",
        prompt: "Gabungkan tabel <code>item_pesanan</code> (alias <code>i</code>) dan <code>produk</code> (alias <code>pr</code>) memakai <code>INNER JOIN</code> untuk menampilkan <code>i.pesanan_id</code>, <code>pr.nama</code>, <code>i.qty</code>, dan <code>i.qty * i.harga_satuan AS subtotal</code>.",
        hint: "Hubungkan kedua tabel lewat <code>ON i.produk_id = pr.id</code>.",
        solutionSql: `SELECT
  i.pesanan_id,
  pr.nama AS produk,
  i.qty,
  i.qty * i.harga_satuan AS subtotal
FROM item_pesanan i
INNER JOIN produk pr ON i.produk_id = pr.id
ORDER BY i.pesanan_id ASC;`
      },
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus Audit Stok Mati: Gunakan <code>LEFT JOIN</code> antara tabel <code>produk</code> dan <code>item_pesanan</code> untuk menemukan produk yang <strong>belum pernah terjual sama sekali</strong>.",
        hint: "Tulis <code>FROM produk pr LEFT JOIN item_pesanan i ON pr.id = i.produk_id WHERE i.id IS NULL</code>.",
        solutionSql: `SELECT
  pr.id,
  pr.nama,
  pr.kategori,
  pr.stok
FROM produk pr
LEFT JOIN item_pesanan i ON pr.id = i.produk_id
WHERE i.id IS NULL;`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Jumlah Pesanan Semua Pelanggan: Gunakan <code>LEFT JOIN</code> + <code>GROUP BY</code> antara <code>pelanggan</code> dan <code>pesanan</code> untuk menampilkan <strong>seluruh 6 pelanggan</strong> beserta jumlah pesanannya (<code>COUNT(p.id)</code>, sehingga pelanggan tanpa transaksi tetap muncul dengan angka <code>0</code>!).",
        hint: "Perhatikan bedanya <code>COUNT(p.id)</code> (menghitung 0 jika NULL) vs <code>COUNT(*)</code> (menghitung 1 baris!).",
        solutionSql: `SELECT
  pl.nama,
  pl.kota,
  COUNT(p.id) AS total_pesanan
FROM pelanggan pl
LEFT JOIN pesanan p ON pl.id = p.pelanggan_id
GROUP BY pl.id, pl.nama, pl.kota
ORDER BY total_pesanan DESC, pl.nama ASC;`
      }
    ],
    quiz: [
      {
        q: "Pelanggan 'Fajar Nugroho' belum pernah membuat pesanan. Saat kita menjalankan SELECT pl.nama, COUNT(p.id) FROM pelanggan pl LEFT JOIN pesanan p ON pl.id = p.pelanggan_id GROUP BY pl.id, pl.nama, berapa angka yang muncul untuk Fajar?",
        options: ["1", "0", "NULL", "Fajar tidak muncul sama sekali"],
        explanation: "COUNT(p.id) mengabaikan nilai NULL dari LEFT JOIN sehingga menghasilkan 0 dengan akurat (berbeda dengan COUNT(*) yang akan menghitung 1!).",
        answer: 1
      },
      {
        q: "Kapan sebaiknya memilih INNER JOIN dibanding LEFT JOIN?",
        options: [
          "Ketika kita hanya ingin menampilkan baris yang benar-benar memiliki pasangan di kedua tabel",
          "Ketika kita ingin mencari data yang tidak punya pasangan",
          "Ketika kita ingin menghapus baris duplikat",
          "Ketika tabel hanya ada satu"
        ],
        explanation: "INNER JOIN menyaring otomatis baris yang tidak cocok di salah satu tabel.",
        answer: 0
      },
      {
        q: "Mengapa kolom 'pelanggan_id' di tabel pesanan disebut Foreign Key (FK)?",
        options: [
          "Karena berasal dari luar negeri",
          "Karena merujuk ke Primary Key ('id') di tabel lain (pelanggan) untuk menjaga relasi data",
          "Karena nilainya boleh berupa teks acak",
          "Karena selalu bernilai unik"
        ],
        explanation: "Foreign Key adalah jembatan yang menghubungkan satu tabel dengan Primary Key di tabel lain.",
        answer: 1
      },
      {
        q: "Pola SQL mana yang paling standar untuk menemukan produk yang BELUM pernah masuk ke tabel item_pesanan?",
        options: [
          "INNER JOIN ... WHERE i.id = 0",
          "LEFT JOIN ... WHERE i.id IS NULL",
          "SELECT DISTINCT produk_id FROM item_pesanan",
          "ORDER BY stok DESC"
        ],
        explanation: "Anti-join menggunakan LEFT JOIN diikuti WHERE kolom_kanan IS NULL adalah pola SQL paling penting untuk audit data kosong.",
        answer: 1
      }
    ]
  },

  {
    id: "bab5",
    num: 5,
    shortTitle: "Mengubah Data (INSERT, UPDATE, DELETE)",
    navDesc: "Menambah, memperbarui, menghapus data & aturan keselamatan WHERE",
    title: "Mengubah Data dengan Aman (INSERT, UPDATE, DELETE)",
    lead: "Selain membaca data (SELECT), aplikasi nyata juga menambah, memperbarui, dan menghapus data. Di bab ini kamu belajar DML sekaligus kebiasaan keselamatan agar tidak merusak database produksi.",
    duration: "35 menit",
    focus: "CRUD (INSERT/UPDATE/DELETE) & Keamanan Query",
    outcomes: [
      "Menambahkan baris baru dengan <code>INSERT INTO tabel (kolom) VALUES (...)</code> dan membuat tabel baru dengan <code>CREATE TABLE</code>.",
      "Memperbarui kolom tertentu secara aman menggunakan <code>UPDATE ... SET ... WHERE ...</code>.",
      "Menerapkan aturan emas database: <strong>cek dulu dengan SELECT</strong> dan <strong>selalu sertakan WHERE</strong> sebelum menjalankan UPDATE atau DELETE."
    ],
    materialHtml: `
      <article class="card">
        <h2>Operasi CRUD &amp; Aturan Emas Keselamatan SQL</h2>
        <p>
          Di SQL Lab ini, kamu bebas mencoba <code class="inline">INSERT</code>, <code class="inline">UPDATE</code>, <code class="inline">DELETE</code>, dan <code class="inline">CREATE TABLE</code> pada database virtualmu.
          Kapan saja ingin mengembalikan data seperti semula, cukup klik tombol <strong>Reset DB</strong>!
        </p>
        <div class="concept-grid">
          <div class="concept-item">
            <div class="label">INSERT INTO</div>
            <p>Menambahkan baris baru: <code class="inline">INSERT INTO pelanggan (id, nama, kota, tier, tahun_daftar) VALUES (7, 'Gita', 'Semarang', 'Silver', 2026);</code></p>
          </div>
          <div class="concept-item">
            <div class="label">UPDATE ... SET ... WHERE</div>
            <p>Mengubah nilai kolom pada baris tertentu, misalnya menaikkan harga atau mengurangi stok setelah barang terjual.</p>
          </div>
          <div class="concept-item">
            <div class="label">DELETE FROM ... WHERE</div>
            <p>Menghapus baris yang cocok dengan syarat <code class="inline">WHERE</code> (misalnya menghapus pesanan uji coba atau dibatalkan).</p>
          </div>
        </div>
        <div class="callout warn">
          <strong>Aturan Emas Engineer Database</strong>
          Jangan pernah menjalankan <code class="inline">UPDATE</code> atau <code class="inline">DELETE</code> tanpa klausa <code class="inline">WHERE</code>! Tanpa <code class="inline">WHERE</code>, seluruh baris di dalam tabel akan tertimpa atau terhapus sekaligus.
        </div>
      </article>
    `,
    pitfalls: [
      {
        title: "Menjalankan UPDATE tanpa klausa WHERE (Bencana Produksi!)",
        wrong: `UPDATE produk SET harga = 50000;`,
        whyWrong: "SEMUA produk (termasuk Keyboard Rp450.000!) langsung berubah harganya jadi Rp50.000!",
        right: `UPDATE produk SET harga = 50000 WHERE id = 106;`,
        whyRight: "Selalu targetkan baris spesifik (idealnya lewat Primary Key id) dan uji dulu dengan SELECT."
      },
      {
        title: "Urutan nilai VALUES tidak cocok dengan daftar kolom",
        wrong: `INSERT INTO produk (id, nama, kategori, harga, stok)\nVALUES (108, 'Elektronik', 'Webcam HD', 320000, 10);`,
        whyWrong: "Kategori dan nama tertukar posisi sehingga data menjadi kacau.",
        right: `INSERT INTO produk (id, nama, kategori, harga, stok)\nVALUES (108, 'Webcam HD', 'Elektronik', 320000, 10);`,
        whyRight: "Pastikan urutan nilai dalam VALUES sama persis dengan urutan nama kolom di kurung pertama."
      }
    ],
    presets: [
      {
        name: "Kasus 1: Tambah Produk Baru & Cek Hasil (INSERT + SELECT)",
        sql: `-- Menambah 1 produk baru lalu langsung memverifikasinya
INSERT INTO produk (id, nama, kategori, harga, stok)
VALUES (108, 'Webcam Full HD', 'Elektronik', 320000, 10);

SELECT id, nama, kategori, harga, stok
FROM produk
ORDER BY id DESC;`
      },
      {
        name: "Kasus 2: Restock Produk Menipis (UPDATE + WHERE)",
        sql: `-- Menambah stok +10 khusus untuk produk dengan stok < 10
UPDATE produk
SET stok = stok + 10
WHERE stok < 10;

SELECT id, nama, stok
FROM produk
ORDER BY stok ASC;`
      },
      {
        name: "Kasus 3: Buat Tabel Baru & Isi Data (CREATE TABLE)",
        sql: `-- Membuat tabel voucher promo baru secara aman (bisa dijalankan ulang)
DROP TABLE IF EXISTS voucher;

CREATE TABLE voucher (
  kode TEXT PRIMARY KEY,
  diskon_persen INT,
  aktif INT
);

INSERT INTO voucher (kode, diskon_persen, aktif)
VALUES ('HEMAT10', 10, 1), ('BARU20', 20, 1);

SELECT * FROM voucher;`
      }
    ],
    tieredChallenges: [
      {
        badge: "Level 1 · Dasar",
        prompt: "Tambahkan pelanggan baru ke tabel <code>pelanggan</code> dengan <code>id = 7</code>, <code>nama = 'Gita Permata'</code>, <code>kota = 'Semarang'</code>, <code>tier = 'Silver'</code>, <code>tahun_daftar = 2026</code>, lalu tampilkan seluruh tabel <code>pelanggan</code>.",
        hint: "Gunakan <code>INSERT INTO pelanggan (id, nama, kota, tier, tahun_daftar) VALUES (...);</code> diikuti <code>SELECT * FROM pelanggan;</code>.",
        solutionSql: `INSERT INTO pelanggan (id, nama, kota, tier, tahun_daftar)
VALUES (7, 'Gita Permata', 'Semarang', 'Silver', 2026);

SELECT id, nama, kota, tier, tahun_daftar
FROM pelanggan
ORDER BY id ASC;`
      },
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus Upgrade Member: Naikkan <code>tier</code> menjadi <code>'Gold'</code> khusus untuk pelanggan yang mendaftar pada atau sebelum tahun <code>2024</code> (<code>tahun_daftar &lt;= 2024</code>), lalu tampilkan daftar pelanggan untuk verifikasi.",
        hint: "Tulis <code>UPDATE pelanggan SET tier = 'Gold' WHERE tahun_daftar <= 2024;</code> lalu <code>SELECT</code>.",
        solutionSql: `UPDATE pelanggan
SET tier = 'Gold'
WHERE tahun_daftar <= 2024;

SELECT id, nama, tier, tahun_daftar
FROM pelanggan
ORDER BY tahun_daftar ASC;`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Bersihkan Pesanan Dibatalkan & Promo Diskon: Hapus pesanan berstatus <code>'Dibatalkan'</code> dari tabel <code>pesanan</code>, turunkan harga kategori <code>'Buku'</code> sebesar <code>10000</code>, lalu tampilkan tabel <code>produk</code>.",
        hint: "Jalankan <code>DELETE FROM pesanan WHERE status = 'Dibatalkan';</code> lalu <code>UPDATE produk SET harga = harga - 10000 WHERE kategori = 'Buku';</code> diikuti <code>SELECT</code>.",
        solutionSql: `DELETE FROM pesanan
WHERE status = 'Dibatalkan';

UPDATE produk
SET harga = harga - 10000
WHERE kategori = 'Buku';

SELECT id, nama, kategori, harga
FROM produk
ORDER BY kategori ASC;`
      }
    ],
    quiz: [
      {
        q: "Apa akibatnya jika kamu menjalankan DELETE FROM pelanggan; tanpa klausa WHERE?",
        options: [
          "Hanya menghapus 1 baris terakhir",
          "Menghapus SELURUH baris yang ada di dalam tabel pelanggan",
          "SQL hanya menghapus pelanggan Bronze",
          "Tidak terjadi apa-apa"
        ],
        explanation: "Tanpa WHERE, DELETE berlaku untuk setiap baris di tabel. Biasakan selalu menguji syarat WHERE dengan SELECT terlebih dahulu.",
        answer: 1
      },
      {
        q: "Kebiasaan terbaik apa yang dilakukan developer sebelum menjalankan UPDATE atau DELETE di database nyata?",
        options: [
          "Langsung jalankan secepat mungkin",
          "Jalankan SELECT dengan syarat WHERE yang sama persis dulu untuk memastikan baris target sudah tepat",
          "Hapus seluruh tabel dulu",
          "Matikan semua Primary Key"
        ],
        explanation: "Pratinjau dengan SELECT * FROM tabel WHERE ... memastikan tidak ada baris tak bersalah yang ikut terkena dampak.",
        answer: 1
      },
      {
        q: "Perintah SQL manakah yang mengubah stok produk id 105 bertambah 5 unit?",
        options: [
          "UPDATE produk SET stok = 5 WHERE id = 105",
          "UPDATE produk SET stok = stok + 5 WHERE id = 105",
          "INSERT INTO produk SET stok + 5 WHERE id = 105",
          "CHANGE produk stok = stok + 5"
        ],
        explanation: "SET stok = stok + 5 menambahkan 5 ke nilai stok lama; SET stok = 5 akan menimpanya menjadi tepat 5.",
        answer: 1
      },
      {
        q: "Dalam singkatan CRUD (Create, Read, Update, Delete), perintah SQL apa yang mewakili huruf 'C' untuk menambah data baris baru?",
        options: ["SELECT", "INSERT INTO", "UPDATE", "JOIN"],
        explanation: "INSERT INTO membuat (Create) baris data baru, SELECT membaca (Read), UPDATE mengubah, dan DELETE menghapus.",
        answer: 1
      }
    ]
  },

  {
    id: "bab6",
    num: 6,
    shortTitle: "Proyek Mini Analitik Bisnis SQL",
    navDesc: "Multi-JOIN 4 tabel, CASE WHEN, laporan omzet & audit bisnis nyata",
    title: "Proyek Mini Analitik Bisnis E-Commerce (SQL End-to-End)",
    lead: "Saatnya berperan sebagai Data Analyst & Backend Engineer! Gabungkan seluruh 4 tabel, agregasi, CASE WHEN, dan pengurutan untuk menjawab pertanyaan bisnis nyata manajemen.",
    duration: "50 menit",
    focus: "Analitik Multi-Tabel & CASE WHEN",
    outcomes: [
      "Menulis query analitik lintas <strong>4 tabel sekaligus</strong> (<code>pelanggan</code> + <code>pesanan</code> + <code>item_pesanan</code> + <code>produk</code>).",
      "Membuat kategori dinamis di dalam laporan memakai <code>CASE WHEN ... THEN ... ELSE ... END</code>.",
      "Menyusun laporan siap presentasi: Top Pelanggan, Omzet per Kategori, dan Audit Retensi Pelanggan."
    ],
    materialHtml: `
      <article class="card">
        <h2>Pola Query Analitik Dunia Nyata</h2>
        <p>
          Dalam kerja nyata sebagai <em>Backend Engineer</em> atau <em>Data Analyst</em>, satu pertanyaan bisnis sering menggabungkan 4 hal sekaligus:
          <strong>JOIN lintas tabel</strong> → <strong>WHERE status sah</strong> → <strong>GROUP BY dimensi</strong> → <strong>CASE WHEN + ORDER BY</strong>.
        </p>
        <div class="concept-grid">
          <div class="concept-item">
            <div class="label">CASE WHEN ... END</div>
            <p>Membuat segmen langsung di SQL, misalnya melabeli belanja <code class="inline">&gt;= 1.000.000</code> sebagai <code class="inline">'VIP'</code> dan lainnya <code class="inline">'Reguler'</code>.</p>
          </div>
          <div class="concept-item">
            <div class="label">COUNT(DISTINCT ...)</div>
            <p>Menghitung jumlah pesanan unik (<code class="inline">COUNT(DISTINCT p.id)</code>) saat 1 pesanan memiliki beberapa baris item di <code class="inline">item_pesanan</code>.</p>
          </div>
          <div class="concept-item">
            <div class="label">Siap Dipakai di SQL Nyata</div>
            <p>Semua query di modul ini mengikuti standar SQL yang bisa langsung kamu jalankan di SQLite, PostgreSQL, maupun MySQL.</p>
          </div>
        </div>
      </article>
    `,
    pitfalls: [
      {
        title: "Menghitung jumlah pesanan dengan COUNT(*) setelah JOIN item_pesanan",
        wrong: `SELECT pl.nama, COUNT(*) AS jml_pesanan\nFROM pelanggan pl\nJOIN pesanan p ON pl.id = p.pelanggan_id\nJOIN item_pesanan i ON p.id = i.pesanan_id\nGROUP BY pl.id, pl.nama;`,
        whyWrong: "Satu pesanan berisi 2 item akan muncul 2 baris, sehingga COUNT(*) menghitung jumlah ITEM, bukan jumlah PESANAN!",
        right: `SELECT pl.nama, COUNT(DISTINCT p.id) AS jml_pesanan\nFROM pelanggan pl\nJOIN pesanan p ON pl.id = p.pelanggan_id\nJOIN item_pesanan i ON p.id = i.pesanan_id\nGROUP BY pl.id, pl.nama;`,
        whyRight: "COUNT(DISTINCT p.id) menjamin setiap ID pesanan hanya dihitung sekali."
      }
    ],
    presets: [
      {
        name: "Proyek 1: Top Pelanggan & Segmentasi Belanja (4 Tabel)",
        sql: `-- Laporan Top Pelanggan (hanya pesanan Selesai) + Segmen CASE WHEN
SELECT
  pl.nama,
  pl.kota,
  COUNT(DISTINCT p.id) AS jml_pesanan,
  SUM(i.qty * i.harga_satuan) AS total_belanja,
  CASE
    WHEN SUM(i.qty * i.harga_satuan) >= 1000000 THEN 'VIP'
    WHEN SUM(i.qty * i.harga_satuan) >= 500000 THEN 'Potensial'
    ELSE 'Reguler'
  END AS segmen
FROM pelanggan pl
INNER JOIN pesanan p ON pl.id = p.pelanggan_id
INNER JOIN item_pesanan i ON p.id = i.pesanan_id
WHERE p.status = 'Selesai'
GROUP BY pl.id, pl.nama, pl.kota
ORDER BY total_belanja DESC;`
      },
      {
        name: "Proyek 2: Performa Omzet & Unit Terjual per Kategori",
        sql: `-- Ringkasan performa penjualan tiap kategori produk (status Selesai)
SELECT
  pr.kategori,
  SUM(i.qty) AS unit_terjual,
  SUM(i.qty * i.harga_satuan) AS total_omzet
FROM produk pr
INNER JOIN item_pesanan i ON pr.id = i.produk_id
INNER JOIN pesanan p ON i.pesanan_id = p.id
WHERE p.status = 'Selesai'
GROUP BY pr.kategori
ORDER BY total_omzet DESC;`
      },
      {
        name: "Proyek 3: Klasifikasi Kesehatan Stok Gudang (CASE WHEN)",
        sql: `-- Audit seluruh katalog produk dengan label status stok otomatis
SELECT
  nama,
  kategori,
  stok,
  CASE
    WHEN stok <= 5 THEN 'KRITIS - Restock Segera'
    WHEN stok <= 15 THEN 'PERHATIAN'
    ELSE 'AMAN'
  END AS status_stok
FROM produk
ORDER BY stok ASC;`
      }
    ],
    tieredChallenges: [
      {
        badge: "Level 1 · Dasar",
        prompt: "Gunakan <code>CASE WHEN</code> pada tabel <code>produk</code> untuk memberi label <code>kelas_harga</code>: <code>'Premium'</code> jika <code>harga &gt;= 300000</code>, <code>'Menengah'</code> jika <code>harga &gt;= 150000</code>, selain itu <code>'Ekonomis'</code>.",
        hint: "Susun <code>CASE WHEN harga >= 300000 THEN 'Premium' WHEN harga >= 150000 THEN 'Menengah' ELSE 'Ekonomis' END AS kelas_harga</code>.",
        solutionSql: `SELECT
  nama,
  harga,
  CASE
    WHEN harga >= 300000 THEN 'Premium'
    WHEN harga >= 150000 THEN 'Menengah'
    ELSE 'Ekonomis'
  END AS kelas_harga
FROM produk
ORDER BY harga DESC;`
      },
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus Omzet per Kota: Gabungkan <code>pelanggan</code>, <code>pesanan</code>, dan <code>item_pesanan</code> (khusus <code>status = 'Selesai'</code>) untuk menghitung <code>total_omzet</code> per <code>kota</code>, urutkan dari kota dengan omzet terbesar.",
        hint: "Kelompokkan dengan <code>GROUP BY pl.kota</code> lalu hitung <code>SUM(i.qty * i.harga_satuan) AS total_omzet</code>.",
        solutionSql: `SELECT
  pl.kota,
  COUNT(DISTINCT p.id) AS jml_pesanan,
  SUM(i.qty * i.harga_satuan) AS total_omzet
FROM pelanggan pl
INNER JOIN pesanan p ON pl.id = p.pelanggan_id
INNER JOIN item_pesanan i ON p.id = i.pesanan_id
WHERE p.status = 'Selesai'
GROUP BY pl.kota
ORDER BY total_omzet DESC;`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Akhir Modul 05 — Leaderboard Produk Terlaris + Kontribusi Omzet: Gabungkan <code>produk</code>, <code>item_pesanan</code>, dan <code>pesanan</code> (<code>status = 'Selesai'</code>), tampilkan <code>pr.nama</code>, <code>pr.kategori</code>, <code>SUM(i.qty) AS unit_terjual</code>, dan <code>SUM(i.qty * i.harga_satuan) AS omzet</code>, khusus produk dengan <code>omzet &gt;= 300000</code> urut tertinggi.",
        hint: "Gunakan <code>GROUP BY pr.id, pr.nama, pr.kategori</code>, <code>HAVING SUM(i.qty * i.harga_satuan) >= 300000</code>, dan <code>ORDER BY omzet DESC</code>.",
        solutionSql: `SELECT
  pr.nama AS produk,
  pr.kategori,
  SUM(i.qty) AS unit_terjual,
  SUM(i.qty * i.harga_satuan) AS omzet
FROM produk pr
INNER JOIN item_pesanan i ON pr.id = i.produk_id
INNER JOIN pesanan p ON i.pesanan_id = p.id
WHERE p.status = 'Selesai'
GROUP BY pr.id, pr.nama, pr.kategori
HAVING SUM(i.qty * i.harga_satuan) >= 300000
ORDER BY omzet DESC;`
      }
    ],
    quiz: [
      {
        q: "Mengapa kita memakai COUNT(DISTINCT p.id) alih-alih COUNT(*) saat menghitung jumlah pesanan dari hasil JOIN pesanan dan item_pesanan?",
        options: [
          "Karena COUNT(*) dilarang saat JOIN",
          "Karena 1 pesanan yang memiliki 3 item muncul 3 kali setelah JOIN, sehingga COUNT(DISTINCT p.id) mencegah penghitungan ganda",
          "Agar hasil menjadi angka negatif",
          "Supaya pesanan dibatalkan ikut terhitung"
        ],
        explanation: "JOIN 1-ke-banyak menggandakan baris induk (pesanan). COUNT(DISTINCT p.id) memastikan tiap pesanan hanya dihitung 1 kali.",
        answer: 1
      },
      {
        q: "Klausa SQL apa yang digunakan untuk membuat kolom kategori kondisional (mirip if/elif/else) di dalam SELECT?",
        options: ["IF ... ENDIF", "CASE WHEN ... THEN ... ELSE ... END", "SWITCH ... DEFAULT", "MATCH ... WITH"],
        explanation: "Ekspresi CASE WHEN ... THEN ... ELSE ... END adalah standar SQL lintas semua database relasional.",
        answer: 1
      },
      {
        q: "Pada laporan omzet e-commerce, mengapa kita wajib menyertakan WHERE p.status = 'Selesai'?",
        options: [
          "Agar query lebih panjang",
          "Agar pesanan yang Dibatalkan atau masih Diproses tidak menggelembungkan angka pendapatan nyata",
          "Karena GROUP BY butuh status",
          "Karena SUM tidak bisa menjumlahkan pesanan lain"
        ],
        explanation: "Definisi metrik bisnis yang akurat (seperti hanya menghitung transaksi Selesai) sama pentingnya dengan sintaks SQL yang benar.",
        answer: 1
      },
      {
        q: "Jika sebuah query menggabungkan 4 tabel (pelanggan -> pesanan -> item_pesanan -> produk), minimal berapa klausa JOIN yang dibutuhkan?",
        options: ["1 JOIN", "2 JOIN", "3 JOIN", "4 JOIN"],
        explanation: "Untuk menghubungkan N tabel, dibutuhkan minimal N - 1 klausa JOIN (4 tabel = 3 JOIN).",
        answer: 2
      }
    ]
  }
];
