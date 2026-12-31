/**
 * syllabus-extra.js — Pengayaan Silabus Praktis (RPS + Bootcamp) Modul 02: HTML & CSS Dasar
 */

export const SYLLABUS_EXTRA_M2 = {
  bab1: {
    duration: "30 menit",
    focus: "Hierarki HTML, Tautan & Daftar Terstruktur",
    outcomes: [
      "Menyusun dokumen HTML dengan hierarki judul (<code>&lt;h1&gt;</code>–<code>&lt;h3&gt;</code>) yang rapi dan aksesibel.",
      "Membedakan penggunaan daftar berurutan (<code>&lt;ol&gt;</code>) vs tak berurutan (<code>&lt;ul&gt;</code>) serta tautan aman.",
      "Memperbaiki bug umum HTML seperti tag tidak tertutup atau urutan bersarang (nesting) yang keliru."
    ],
    pitfalls: [
      {
        title: "Menggunakan <h1> berkali-kali hanya demi huruf besar",
        wrong: `<h1>Toko Kopi</h1>\n<h1>Menu Hari Ini</h1>\n<h1>Kontak Kami</h1>`,
        whyWrong: "Merusak struktur dokumen untuk pembaca layar (screen reader) dan SEO.",
        right: `<h1>Toko Kopi</h1>\n<h2>Menu Hari Ini</h2>\n<h2>Kontak Kami</h2>`,
        whyRight: "Gunakan satu <h1> untuk judul utama halaman, lalu <h2>/<h3> untuk subbagian. Ukuran diatur dengan CSS."
      },
      {
        title: "Tag bersarang silang atau lupa tag penutup",
        wrong: `<p>Belajar <strong>HTML itu seru</p></strong>`,
        whyWrong: "Tag yang dibuka terakhir harus ditutup lebih dulu agar struktur DOM tidak berantakan.",
        right: `<p>Belajar <strong>HTML itu seru</strong></p>`,
        whyRight: "Penutupan mengikuti pola LIFO (Last In, First Out)."
      }
    ],
    presets: [
      {
        label: "Kasus Nyata: Kartu Resep Masakan (ol & ul)",
        html: `<article class="resep">
  <span class="badge">15 Menit · Pemula</span>
  <h1>Nasi Goreng Kampung</h1>
  <p>Menu sarapan praktis dengan bahan sederhana yang ada di dapur.</p>

  <h2>Bahan Utama</h2>
  <ul>
    <li>2 piring nasi putih dingin</li>
    <li>2 butir telur ayam</li>
    <li>2 sdm kecap manis &amp; garam secukupnya</li>
  </ul>

  <h2>Langkah Memasak</h2>
  <ol>
    <li>Tumis bawang putih &amp; cabai hingga harum.</li>
    <li>Orak-arik telur lalu masukkan nasi putih.</li>
    <li>Tambahkan kecap, aduk rata, dan sajikan hangat.</li>
  </ol>
</article>`,
        css: `.resep { max-width: 440px; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; font-family: system-ui, sans-serif; color: #1e293b; }
.badge { display: inline-block; background: #fef3c7; color: #92400e; font-size: 12px; font-weight: 700; padding: 3px 10px; border-radius: 999px; }
h1 { margin: 8px 0 6px; font-size: 22px; }
h2 { margin: 16px 0 6px; font-size: 15px; color: #0f766e; }
ul, ol { margin: 0; padding-left: 20px; line-height: 1.6; }`
      },
      {
        label: "Kasus Nyata: Bio Link Kreator (Linktree Mini)",
        html: `<div class="bio-card">
  <div class="avatar">RP</div>
  <h1>Rani Putri</h1>
  <p>UI Designer &amp; Pembelajar Web dari Bandung</p>
  <ul class="links">
    <li><a href="#portofolio">Lihat Portofolio Desain →</a></li>
    <li><a href="#catatan">Catatan Belajar Coding →</a></li>
    <li><a href="#kontak">Hubungi via Email →</a></li>
  </ul>
</div>`,
        css: `.bio-card { max-width: 340px; margin: 0 auto; text-align: center; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px 20px; font-family: system-ui, sans-serif; }
.avatar { width: 58px; height: 58px; margin: 0 auto 10px; border-radius: 50%; background: #0f766e; color: #fff; font-weight: 800; display: grid; place-items: center; font-size: 20px; }
h1 { margin: 0 0 4px; font-size: 20px; color: #0f172a; }
p { margin: 0 0 16px; font-size: 13.5px; color: #64748b; }
.links { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
.links a { display: block; padding: 10px 14px; border-radius: 10px; background: #f1f5f9; color: #0f172a; text-decoration: none; font-weight: 600; font-size: 13.5px; }
.links a:hover { background: #0f766e; color: #ffffff; }`
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus FAQ Produk: Buat halaman <strong>Tanya Jawab (FAQ)</strong> berisi 1 judul <code>&lt;h1&gt;</code>, 3 pertanyaan memakai <code>&lt;h2&gt;</code> + jawaban <code>&lt;p&gt;</code>, serta 1 tautan bantuan di bagian bawah.",
        hint: "Susun 3 blok <code>&lt;section&gt;</code> atau <code>&lt;div class='faq-item'&gt;</code> yang masing-masing memuat <code>&lt;h2&gt;</code> dan <code>&lt;p&gt;</code>.",
        solutionHtml: `<div class="faq">
  <h1>Pertanyaan Umum (FAQ)</h1>
  <div class="faq-item">
    <h2>1. Apakah kursus ini gratis?</h2>
    <p>Ya, seluruh materi dasar dan lab praktik bisa diakses gratis langsung di browser.</p>
  </div>
  <div class="faq-item">
    <h2>2. Apakah perlu menginstal aplikasi?</h2>
    <p>Tidak perlu. Cukup gunakan browser di laptop atau HP untuk langsung menulis kode.</p>
  </div>
  <div class="faq-item">
    <h2>3. Bagaimana cara menyimpan progres?</h2>
    <p>Masuk dengan akun Google agar setiap bab yang selesai terekam otomatis.</p>
  </div>
  <a class="cta" href="#mulai">Mulai Belajar Sekarang →</a>
</div>`,
        solutionCss: `.faq { max-width: 460px; font-family: system-ui, sans-serif; color: #1e293b; }
h1 { font-size: 21px; margin: 0 0 14px; color: #0f766e; }
.faq-item { background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px 14px; margin-bottom: 10px; }
.faq-item h2 { font-size: 14.5px; margin: 0 0 4px; }
.faq-item p { font-size: 13.5px; margin: 0; color: #475569; }
.cta { display: inline-block; margin-top: 6px; padding: 9px 14px; background: #0f766e; color: #fff; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 13.5px; }`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Kartu Event Webinar: Buat pengumuman webinar teknologi lengkap dengan judul <code>&lt;h1&gt;</code>, daftar materi yang dipelajari (<code>&lt;ul&gt;</code>), agenda acara berurutan (<code>&lt;ol&gt;</code>), dan tombol daftar <code>&lt;a&gt;</code>.",
        hint: "Gabungkan <code>&lt;h1&gt;</code>, <code>&lt;h2&gt;</code>, <code>&lt;ul&gt;</code>, <code>&lt;ol&gt;</code>, dan tautan <code>&lt;a class='btn'&gt;</code> dalam satu kartu rapi.",
        solutionHtml: `<section class="event">
  <span class="tag">WEBINAR GRATIS · SABTU 19.00 WIB</span>
  <h1>Bangun Website Pertamamu dalam 2 Jam</h1>
  <p>Cocok untuk pemula total yang ingin membuat halaman profil sendiri dari nol.</p>

  <h2>Yang Akan Dipelajari</h2>
  <ul>
    <li>Menyusun struktur HTML bersih dan semantik</li>
    <li>Menata warna, tipografi, dan layout dengan CSS</li>
  </ul>

  <h2>Agenda Sesi</h2>
  <ol>
    <li>Pengenalan dasar web (20 menit)</li>
    <li>Praktik langsung membangun halaman (75 menit)</li>
    <li>Tanya jawab &amp; review karya peserta (25 menit)</li>
  </ol>

  <a class="btn" href="#daftar">Daftar Kursi Gratis →</a>
</section>`,
        solutionCss: `.event { max-width: 460px; background: #fff; border: 1px solid #cbd5e1; border-radius: 14px; padding: 20px; font-family: system-ui, sans-serif; color: #0f172a; }
.tag { display: inline-block; background: #ccfbf1; color: #0f766e; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 999px; }
h1 { font-size: 21px; margin: 10px 0 6px; line-height: 1.3; }
h2 { font-size: 14.5px; margin: 14px 0 6px; color: #0f766e; }
p { margin: 0; font-size: 13.5px; color: #475569; }
ul, ol { margin: 0; padding-left: 20px; font-size: 13.5px; line-height: 1.6; }
.btn { display: inline-block; margin-top: 16px; background: #0f766e; color: #fff; padding: 10px 16px; border-radius: 9px; text-decoration: none; font-weight: 700; font-size: 13.5px; }`
      }
    ],
    quiz: [
      {
        q: "Kapan sebaiknya memilih <ol> dibanding <ul>?",
        options: [
          "Ketika urutan langkah penting (seperti resep memasak atau peringkat juara)",
          "Ketika ingin menampilkan gambar",
          "Ketika ingin menghapus titik bullet",
          "Keduanya selalu identik"
        ],
        answer: 0,
        explain: "<ol> (Ordered List) memberi nomor urut 1, 2, 3 untuk daftar yang urutannya bermakna; <ul> (Unordered List) untuk daftar tanpa urutan wajib."
      },
      {
        q: "Atribut wajib pada tag <img> agar pengguna pembaca layar tetap tahu isi gambar jika gambar gagal dimuat adalah...",
        options: ["href", "alt", "placeholder", "target"],
        answer: 1,
        explain: "Atribut alt menyediakan deskripsi teks alternatif demi aksesibilitas dan kejelasan saat gambar tidak tampil."
      },
      {
        "q": "Mengapa sebaiknya hanya ada satu tag <h1> utama di sebuah halaman HTML?",
        "options": [
          "Browser melarang lebih dari satu <h1>",
          "Menjaga hierarki judul tetap jelas untuk aksesibilitas (screen reader) dan mesin pencari",
          "Tag <h2> tidak bisa diberi CSS",
          "Agar ukuran huruf lebih kecil"
        ],
        "answer": 1,
        "explain": "Satu <h1> menandai topik utama halaman, diikuti <h2> dan <h3> untuk subbagiannya."
      }
    ]
  },

  bab2: {
    duration: "35 menit",
    focus: "HTML Semantik & Formulir Aksesibel",
    outcomes: [
      "Mengganti tumpukan <code>&lt;div&gt;</code> generik dengan elemen semantik (<code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;footer&gt;</code>).",
      "Membangun formulir yang benar secara aksesibilitas dengan pasangan <code>&lt;label for&gt;</code> + <code>id</code> dan tipe input tepat.",
      "Menggunakan validasi HTML bawaan (<code>required</code>, <code>type='email'</code>, <code>min</code>) tanpa perlu JavaScript tambahan."
    ],
    pitfalls: [
      {
        title: "Mengandalkan placeholder saja tanpa <label>",
        wrong: `<input type="email" placeholder="Email Anda">`,
        whyWrong: "Begitu pengguna mulai mengetik, placeholder menghilang dan screen reader kesulitan mengenali kolomnya.",
        right: `<label for="email">Email Aktif</label>\n<input id="email" type="email" placeholder="nama@email.com" required>`,
        whyRight: "Pasangan <label for='...'> dan id membuat label selalu terlihat dan dapat diklik untuk fokus ke input."
      },
      {
        title: "Memakai <div> untuk tombol interaktif",
        wrong: `<div class="btn">Kirim Pesan</div>`,
        whyWrong: "<div> tidak bisa difokuskan dengan tombol Tab di keyboard dan tidak dikenali sebagai tombol.",
        right: `<button type="submit" class="btn">Kirim Pesan</button>`,
        whyRight: "Gunakan <button> untuk aksi di halaman, dan <a href> untuk berpindah alamat/halaman."
      }
    ],
    presets: [
      {
        label: "Kasus Nyata: Formulir Pendaftaran Workshop",
        html: `<form class="reg-form">
  <h2>Daftar Workshop Coding</h2>
  <div class="field">
    <label for="nama">Nama Lengkap</label>
    <input id="nama" type="text" placeholder="Contoh: Rani Putri" required />
  </div>
  <div class="field">
    <label for="email">Email Aktif</label>
    <input id="email" type="email" placeholder="rani@email.com" required />
  </div>
  <div class="field">
    <label for="jalur">Pilihan Jalur</label>
    <select id="jalur">
      <option>Frontend Web (HTML, CSS, JS)</option>
      <option>Python &amp; Otomatisasi Data</option>
    </select>
  </div>
  <button type="submit">Kirim Pendaftaran</button>
</form>`,
        css: `.reg-form { max-width: 380px; background: #fff; border: 1px solid #cbd5e1; border-radius: 14px; padding: 20px; font-family: system-ui, sans-serif; }
h2 { margin: 0 0 14px; font-size: 18px; color: #0f172a; }
.field { margin-bottom: 12px; }
label { display: block; font-size: 12.5px; font-weight: 700; color: #334155; margin-bottom: 4px; }
input, select { width: 100%; padding: 9px 11px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 13.5px; box-sizing: border-box; }
button { width: 100%; padding: 10px; border: none; border-radius: 9px; background: #0f766e; color: #fff; font-weight: 700; cursor: pointer; }`
      },
      {
        label: "Kasus Nyata: Halaman Artikel Blog Semantik",
        html: `<div class="page">
  <header class="top">
    <strong>Jurnal Dev</strong>
    <nav><a href="#artikel">Artikel</a> · <a href="#tentang">Tentang</a></nav>
  </header>
  <main>
    <article>
      <h1>Mengapa HTML Semantik Itu Penting?</h1>
      <time datetime="2026-12-25">25 Desember 2026 · 3 menit baca</time>
      <p>Tag semantik membantu mesin pencari, pembaca layar, dan sesama developer langsung memahami peran setiap bagian halaman.</p>
    </article>
  </main>
  <footer>© 2026 Jurnal Dev — Dibangun dengan HTML Semantik</footer>
</div>`,
        css: `.page { max-width: 480px; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; font-family: system-ui, sans-serif; color: #1e293b; }
.top { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: #f8fafc; border-bottom: 1px solid #e2e8f0; font-size: 13.5px; }
nav a { color: #0f766e; text-decoration: none; font-weight: 600; }
main { padding: 18px 16px; }
h1 { margin: 0 0 4px; font-size: 19px; }
time { display: block; font-size: 12px; color: #64748b; margin-bottom: 10px; }
p { margin: 0; font-size: 14px; line-height: 1.6; }
footer { padding: 10px 16px; font-size: 12px; color: #64748b; background: #f8fafc; border-top: 1px solid #e2e8f0; }`
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus Form Kontak: Buat <code>&lt;form&gt;</code> dengan 3 input berlabel lengkap (<code>Nama</code>, <code>Email</code>, dan <code>&lt;textarea&gt;</code> untuk <code>Pesan</code>) ditambah checkbox persetujuan dan tombol <code>&lt;button type='submit'&gt;</code>.",
        hint: "Hubungkan setiap <code>&lt;label for='...'&gt;</code> dengan atribut <code>id='...'</code> yang sama pada input dan textarea.",
        solutionHtml: `<form class="kontak">
  <h2>Hubungi Tim Kami</h2>
  <label for="k-nama">Nama</label>
  <input id="k-nama" type="text" required placeholder="Nama lengkap" />

  <label for="k-email">Email</label>
  <input id="k-email" type="email" required placeholder="nama@email.com" />

  <label for="k-pesan">Pesan</label>
  <textarea id="k-pesan" rows="3" required placeholder="Tulis pertanyaanmu..."></textarea>

  <label class="cek"><input type="checkbox" required /> Saya setuju dihubungi kembali via email</label>
  <button type="submit">Kirim Pesan</button>
</form>`,
        solutionCss: `.kontak { max-width: 380px; background: #fff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 18px; font-family: system-ui, sans-serif; }
h2 { margin: 0 0 12px; font-size: 18px; }
label { display: block; font-size: 12.5px; font-weight: 700; margin: 10px 0 4px; color: #334155; }
input[type="text"], input[type="email"], textarea { width: 100%; padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 8px; box-sizing: border-box; font-family: inherit; }
.cek { display: flex; align-items: center; gap: 8px; font-weight: 500; margin: 12px 0; }
button { width: 100%; padding: 10px; background: #0f766e; color: #fff; border: none; border-radius: 8px; font-weight: 700; cursor: pointer; }`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Halaman Produk Semantik: Susun <code>&lt;header&gt;</code> (nama toko &amp; <code>&lt;nav&gt;</code>), <code>&lt;main&gt;</code> berisi <code>&lt;article&gt;</code> produk + <code>&lt;form&gt;</code> pilih jumlah (<code>type='number' min='1'</code>) dan tombol Beli, serta <code>&lt;footer&gt;</code>.",
        hint: "Gunakan struktur <code>&lt;header&gt;</code> → <code>&lt;main&gt;&lt;article&gt;...&lt;form&gt;...&lt;/form&gt;&lt;/article&gt;&lt;/main&gt;</code> → <code>&lt;footer&gt;</code>.",
        solutionHtml: `<div class="shop">
  <header>
    <strong>Kopi Nusantara</strong>
    <nav><a href="#menu">Menu</a> · <a href="#promo">Promo</a></nav>
  </header>
  <main>
    <article>
      <span class="pill">Biji Pilihan · 250g</span>
      <h1>Arabika Gayo Roast Medium</h1>
      <p class="harga">Rp85.000</p>
      <p>Aroma cokelat lembut dengan sentuhan citrus segar, cocok untuk seduh manual V60 maupun espresso.</p>
      <form class="beli-form">
        <label for="qty">Jumlah Bungkus</label>
        <div class="row">
          <input id="qty" type="number" min="1" max="20" value="1" required />
          <button type="submit">Tambah ke Keranjang</button>
        </div>
      </form>
    </article>
  </main>
  <footer>Pengiriman setiap hari kerja · Garansi segar</footer>
</div>`,
        solutionCss: `.shop { max-width: 440px; background: #fff; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden; font-family: system-ui, sans-serif; color: #0f172a; }
header, footer { padding: 12px 16px; background: #f8fafc; font-size: 13px; }
header { display: flex; justify-content: space-between; border-bottom: 1px solid #e2e8f0; }
nav a { color: #0f766e; text-decoration: none; font-weight: 600; }
main { padding: 18px 16px; }
.pill { display: inline-block; background: #e6f4f1; color: #0f766e; font-size: 11px; font-weight: 700; padding: 3px 9px; border-radius: 999px; }
h1 { margin: 8px 0 4px; font-size: 20px; }
.harga { margin: 0 0 8px; font-size: 18px; font-weight: 800; color: #0f766e; }
p { margin: 0 0 12px; font-size: 13.5px; color: #475569; }
label { display: block; font-size: 12px; font-weight: 700; margin-bottom: 5px; }
.row { display: flex; gap: 8px; }
input { width: 72px; padding: 8px; border: 1px solid #cbd5e1; border-radius: 8px; }
button { flex: 1; padding: 9px 12px; background: #0f766e; color: #fff; border: none; border-radius: 8px; font-weight: 700; cursor: pointer; }
footer { border-top: 1px solid #e2e8f0; color: #64748b; font-size: 12px; }`
      }
    ],
    quiz: [
      {
        q: "Mengapa elemen <button> lebih baik daripada <div class='btn'> untuk tombol aksi?",
        options: [
          "Karena <div> tidak bisa diberi warna background",
          "Karena <button> otomatis mendukung fokus keyboard (Tab/Enter) dan dikenali pembaca layar sebagai tombol",
          "Karena <button> tidak perlu CSS sama sekali",
          "Karena <div> dilarang di dalam <form>"
        ],
        answer: 1,
        explain: "Elemen HTML semantik seperti <button> sudah membawa perilaku aksesibilitas bawaan tanpa kode tambahan."
      },
      {
        q: "Pasangan atribut apa yang menghubungkan <label> dengan <input> agar mengklik teks label langsung memfokuskan kolom input?",
        options: ["class dan name", "for dan id", "type dan value", "href dan target"],
        answer: 1,
        explain: "Nilai atribut 'for' pada <label> harus sama persis dengan nilai atribut 'id' pada <input>."
      },
      {
        "q": "Atribut HTML apa yang mencegah form dikirim jika kolom wajib masih kosong tanpa menulis JavaScript?",
        "options": [
          "placeholder",
          "required",
          "readonly",
          "checked"
        ],
        "answer": 1,
        "explain": "Atribut required mengaktifkan validasi bawaan browser secara otomatis."
      }
    ]
  },

  bab3: {
    duration: "35 menit",
    focus: "Spesifisitas CSS, Variabel Warna & Interaksi :hover",
    outcomes: [
      "Memahami urutan prioritas CSS (<strong>Spesifisitas</strong>: ID <code>#</code> &gt; Class <code>.</code> &gt; Tag) saat dua aturan saling bertabrakan.",
      "Menggunakan <strong>CSS Variables</strong> (<code>--warna-utama</code>) agar tema warna mudah diubah dari satu tempat.",
      "Menciptakan umpan balik visual interaktif yang halus dengan <code>:hover</code>, <code>:focus</code>, dan <code>transition</code>."
    ],
    mentalHtml: `
    <article class="mental-card">
      <h2>Tangga Prioritas CSS (Spesifisitas)</h2>
      <p class="mental-lead">Jika dua aturan CSS menarget elemen yang sama, aturan dengan bobot lebih tinggi yang menang:</p>
      <div class="flow-strip">
        <div class="flow-step"><strong>1. Tag (p, h1)</strong><span>Bobot 1 · Aturan dasar umum</span></div>
        <span class="flow-arr">&lt;</span>
        <div class="flow-step"><strong>2. Class (.btn)</strong><span>Bobot 10 · Paling disarankan dipakai</span></div>
        <span class="flow-arr">&lt;</span>
        <div class="flow-step"><strong>3. ID (#utama)</strong><span>Bobot 100 · Kalahkan class &amp; tag</span></div>
      </div>
    </article>`,
    pitfalls: [
      {
        title: "Bingung kenapa warna CSS tidak berubah (Kalah Spesifisitas)",
        wrong: `#judul { color: red; }\n.teks-hijau { color: green; }`,
        whyWrong: "Selektor ID (#judul) selalu menang melawan selektor class (.teks-hijau) meskipun class ditulis lebih bawah.",
        right: `.judul { color: red; }\n.judul.aktif { color: green; }`,
        whyRight: "Gunakan class secara konsisten agar spesifisitas tetap ringan, rapi, dan mudah ditimpa bila perlu."
      },
      {
        title: "Kontras warna teks terlalu tipis sehingga sulit dibaca",
        wrong: `color: #cbd5e1; background: #ffffff;`,
        whyWrong: "Abu-abu sangat muda di atas putih gagal standar keterbacaan (kontras rendah).",
        right: `color: #334155; background: #ffffff;`,
        whyRight: "Pastikan teks utama gelap kontras tinggi agar nyaman dibaca di layar HP maupun di luar ruangan."
      }
    ],
    presets: [
      {
        label: "Kasus Nyata: Kartu Harga SaaS dengan CSS Variable",
        html: `<div class="pricing">
  <span class="badge">Paling Populer</span>
  <h2>Paket Pro</h2>
  <div class="price">Rp99.000 <span>/bulan</span></div>
  <ul>
    <li>✓ Akses semua 4 modul &amp; lab</li>
    <li>✓ Sinkronisasi progres lintas perangkat</li>
    <li>✓ Sertifikat penyelesaian</li>
  </ul>
  <button class="btn-pro">Pilih Paket Pro</button>
</div>`,
        css: `:root { --brand: #0f766e; --brand-hover: #115e59; }
.pricing { max-width: 310px; background: #fff; border: 2px solid var(--brand); border-radius: 16px; padding: 22px; font-family: system-ui, sans-serif; color: #0f172a; }
.badge { display: inline-block; background: #ccfbf1; color: var(--brand); font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 999px; }
h2 { margin: 10px 0 4px; font-size: 20px; }
.price { font-size: 26px; font-weight: 800; color: var(--brand); margin-bottom: 12px; }
.price span { font-size: 13px; font-weight: 500; color: #64748b; }
ul { list-style: none; padding: 0; margin: 0 0 16px; display: grid; gap: 6px; font-size: 13.5px; color: #334155; }
.btn-pro { width: 100%; padding: 11px; border: none; border-radius: 10px; background: var(--brand); color: #fff; font-weight: 700; cursor: pointer; transition: background 0.18s ease, transform 0.18s ease; }
.btn-pro:hover { background: var(--brand-hover); transform: translateY(-2px); }`
      },
      {
        label: "Kasus Nyata: Variasi Status Badge & Tombol",
        html: `<div class="panel">
  <h3>Sistem Status UI</h3>
  <div class="row">
    <span class="pill ok">Aktif</span>
    <span class="pill warn">Menunggu</span>
    <span class="pill err">Ditolak</span>
  </div>
  <div class="row">
    <button class="btn primary">Simpan</button>
    <button class="btn outline">Batal</button>
  </div>
</div>`,
        css: `.panel { max-width: 380px; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; font-family: system-ui, sans-serif; }
h3 { margin: 0 0 12px; font-size: 16px; }
.row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }
.pill { padding: 4px 11px; border-radius: 999px; font-size: 12px; font-weight: 700; }
.pill.ok { background: #dcfce7; color: #166534; }
.pill.warn { background: #fef3c7; color: #92400e; }
.pill.err { background: #fee2e2; color: #991b1b; }
.btn { padding: 8px 14px; border-radius: 8px; font-weight: 600; cursor: pointer; transition: opacity 0.15s; }
.btn.primary { background: #0f766e; color: #fff; border: 1px solid #0f766e; }
.btn.outline { background: #fff; color: #0f172a; border: 1px solid #cbd5e1; }
.btn:hover { opacity: 0.85; }`
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus Tema Warna dengan CSS Variable: Ubah warna utama pada sebuah kartu profil memakai variabel <code>--accent</code> di <code>:root</code> (misal biru indigo <code>#4338ca</code>) dan tambahkan efek <code>:hover</code> terangkat (<code>transform: translateY(-3px)</code>) dengan <code>transition</code>.",
        hint: "Definisikan <code>:root { --accent: #4338ca; }</code> lalu pakai <code>var(--accent)</code> di tombol dan border kartu.",
        solutionHtml: `<div class="card">
  <span class="role">Frontend Developer</span>
  <h2>Bima Sakti</h2>
  <p>Membangun antarmuka web yang cepat, rapi, dan ramah pengguna.</p>
  <button class="cta">Lihat Karya</button>
</div>`,
        solutionCss: `:root { --accent: #4338ca; }
.card { max-width: 340px; background: #fff; border: 1px solid #e2e8f0; border-top: 4px solid var(--accent); border-radius: 12px; padding: 20px; font-family: system-ui, sans-serif; transition: transform 0.2s ease, box-shadow 0.2s ease; }
.card:hover { transform: translateY(-3px); box-shadow: 0 10px 24px rgba(15, 23, 42, 0.1); }
.role { font-size: 11.5px; font-weight: 700; color: var(--accent); text-transform: uppercase; letter-spacing: 0.05em; }
h2 { margin: 6px 0; font-size: 20px; color: #0f172a; }
p { margin: 0 0 14px; font-size: 13.5px; color: #475569; }
.cta { padding: 9px 15px; background: var(--accent); color: #fff; border: none; border-radius: 8px; font-weight: 700; cursor: pointer; }`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Kartu Testimoni Mode Gelap: Rancang kartu testimoni pelanggan bertema gelap (<code>#0f172a</code>) dengan kutipan menonjol, bintang rating kuning emas (<code>#f59e0b</code>), dan garis aksen kiri berwarna teal (<code>#2dd4bf</code>).",
        hint: "Gunakan <code>background: #0f172a; color: #e2e8f0; border-left: 4px solid #2dd4bf;</code> untuk kontras gelap yang tajam dan nyaman.",
        solutionHtml: `<blockquote class="testi">
  <div class="stars">★★★★★</div>
  <p>"Setelah mengikuti modul HTML &amp; CSS ini, saya akhirnya bisa membuat halaman portofolio sendiri dalam satu akhir pekan!"</p>
  <footer>
    <strong>Citra Dewi</strong> · Mahasiswa Sistem Informasi
  </footer>
</blockquote>`,
        solutionCss: `.testi { max-width: 420px; margin: 0; background: #0f172a; color: #e2e8f0; border-left: 4px solid #2dd4bf; border-radius: 12px; padding: 20px 22px; font-family: system-ui, sans-serif; }
.stars { color: #f59e0b; letter-spacing: 2px; font-size: 15px; margin-bottom: 8px; }
p { margin: 0 0 12px; font-size: 14.5px; line-height: 1.65; }
footer { font-size: 12.5px; color: #94a3b8; }
footer strong { color: #2dd4bf; }`
      }
    ],
    quiz: [
      {
        q: "Jika satu elemen <p id='utama' class='teks'> terkena 3 aturan CSS berbeda: p { color: black; }, .teks { color: blue; }, dan #utama { color: teal; }. Warna apa yang tampil?",
        options: ["black", "blue", "teal", "Campuran blue dan teal"],
        answer: 2,
        explain: "Selektor ID (#utama) memiliki spesifisitas paling tinggi dibanding class (.teks) maupun tag (p)."
      },
      {
        q: "Apa keuntungan utama menyimpan warna tema di CSS Variable (--brand: #0f766e)?",
        options: [
          "Membuat file HTML menjadi terenkripsi",
          "Mengganti satu nilai di :root otomatis memperbarui warna seluruh komponen yang memakainya",
          "CSS tidak bisa memakai warna hex tanpa variabel",
          "Menghapus kebutuhan selektor class"
        ],
        answer: 1,
        explain: "CSS Variables mempermudah konsistensi warna dan pembuatan mode Terang/Gelap."
      },
      {
        "q": "Properti CSS apa yang membuat perubahan warna background saat :hover terasa halus dan tidak patah?",
        "options": [
          "display",
          "transition",
          "position",
          "overflow"
        ],
        "answer": 1,
        "explain": "transition (misalnya transition: background 0.18s ease) menganimasikan perubahan properti secara halus."
      }
    ]
  },

  bab4: {
    duration: "35 menit",
    focus: "Box Model, box-sizing & Ritme Spasi UI",
    outcomes: [
      "Mengatur ruang dalam (<code>padding</code>), garis tepi (<code>border</code>), dan jarak luar (<code>margin</code>) secara presisi.",
      "Memahami mengapa <code>box-sizing: border-box</code> adalah aturan wajib di hampir semua proyek CSS modern.",
      "Menengahkan kontainer halaman dengan pola klasik <code>max-width</code> + <code>margin: 0 auto</code>."
    ],
    mentalHtml: `
    <article class="mental-card">
      <h2>Cara Cepat Membaca Shorthand Padding &amp; Margin</h2>
      <p class="mental-lead">Angka dibaca searah jarum jam dimulai dari <strong>Atas</strong>:</p>
      <div class="micro-table-wrap">
        <table class="micro-table">
          <thead><tr><th>Penulisan</th><th>Artinya</th></tr></thead>
          <tbody>
            <tr><td><code>padding: 16px;</code></td><td>Semua 4 sisi (Atas, Kanan, Bawah, Kiri) = 16px</td></tr>
            <tr><td><code>padding: 10px 18px;</code></td><td>Atas &amp; Bawah = 10px · Kiri &amp; Kanan = 18px</td></tr>
            <tr><td><code>margin: 8px 12px 16px 0;</code></td><td>Atas 8px · Kanan 12px · Bawah 16px · Kiri 0</td></tr>
          </tbody>
        </table>
      </div>
    </article>`,
    pitfalls: [
      {
        title: "Kotak melebar keluar layar karena lupa box-sizing: border-box",
        wrong: `.box { width: 100%; padding: 24px; border: 2px solid #ccc; }`,
        whyWrong: "Dengan content-box bawaan, lebar total menjadi 100% + 48px + 4px sehingga memicu scroll horizontal!",
        right: `* { box-sizing: border-box; }\n.box { width: 100%; padding: 24px; border: 2px solid #ccc; }`,
        whyRight: "border-box memasukkan padding dan border ke dalam total lebar 100%."
      },
      {
        title: "Tertukar antara padding dan margin",
        wrong: `/* Ingin tombol lebih gemuk tapi malah memberi margin */\nbutton { margin: 14px 22px; }`,
        whyWrong: "Margin mendorong elemen lain menjauh, bukan memperbesar area klik tombol.",
        right: `button { padding: 10px 18px; margin-top: 12px; }`,
        whyRight: "Padding memperluas ruang di dalam tombol; margin mengatur jarak tombol terhadap elemen di luar."
      }
    ],
    presets: [
      {
        label: "Kasus Nyata: Perbandingan content-box vs border-box",
        html: `<div class="demo">
  <div class="box content-mode">content-box (width: 240px + padding 20px = 280px!)</div>
  <div class="box border-mode">border-box (total lebar pas 240px)</div>
</div>`,
        css: `.demo { font-family: system-ui, sans-serif; font-size: 13px; }
.box { width: 240px; padding: 20px; border: 3px solid #0f766e; border-radius: 10px; margin-bottom: 12px; }
.content-mode { box-sizing: content-box; background: #fee2e2; border-color: #b91c1c; color: #7f1d1d; }
.border-mode { box-sizing: border-box; background: #dcfce7; border-color: #15803d; color: #14532d; }`
      },
      {
        label: "Kasus Nyata: Kartu Notifikasi Bertumpuk (Spasi Rapi)",
        html: `<div class="stack">
  <div class="alert info"><strong>Info Jadwal:</strong> Kelas live dimulai pukul 19.30 WIB.</div>
  <div class="alert ok"><strong>Berhasil:</strong> Tugas Modul 02 sudah diterima sistem.</div>
  <div class="alert warn"><strong>Pengingat:</strong> Lengkapi kuis Bab 4 sebelum lanjut.</div>
</div>`,
        css: `* { box-sizing: border-box; }
.stack { max-width: 420px; margin: 0 auto; font-family: system-ui, sans-serif; }
.alert { padding: 12px 15px; border-radius: 10px; border-left: 4px solid; margin-bottom: 10px; font-size: 13.5px; }
.info { background: #dbeafe; border-color: #1d4ed8; color: #1e3a8a; }
.ok { background: #dcfce7; border-color: #15803d; color: #14532d; }
.warn { background: #fef3c7; border-color: #b45309; color: #78350f; }`
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus Kontainer Artikel Terpusat: Buat kontainer artikel selebar maksimal <code>420px</code> yang selalu berada di tengah (<code>margin: 0 auto</code>), memakai <code>box-sizing: border-box</code>, <code>padding: 22px</code>, dan garis tepi lembut.",
        hint: "Terapkan <code>max-width: 420px; margin: 0 auto; padding: 22px; box-sizing: border-box;</code> pada pembungkus utama.",
        solutionHtml: `<article class="paper">
  <span class="kicker">CATATAN SINGKAT</span>
  <h1>Kenapa Spasi Membuat Desain Terlihat Mahal?</h1>
  <p>Ruang kosong (whitespace) dari padding dan margin membantu mata pembaca beristirahat sehingga informasi terasa jauh lebih terstruktur.</p>
</article>`,
        solutionCss: `* { box-sizing: border-box; }
.paper { max-width: 420px; margin: 0 auto; padding: 22px; background: #fff; border: 1px solid #cbd5e1; border-radius: 14px; font-family: system-ui, sans-serif; }
.kicker { font-size: 11px; font-weight: 700; color: #0f766e; letter-spacing: 0.06em; }
h1 { margin: 6px 0 10px; font-size: 19px; color: #0f172a; line-height: 1.3; }
p { margin: 0; font-size: 14px; color: #475569; line-height: 1.65; }`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Struk Pembayaran Digital: Bangun kartu struk digital selebar <code>320px</code> terpusat dengan bagian atas (status lunas), garis pemisah putus-putus (<code>border-top: 1px dashed</code>), rincian biaya dengan padding rapi, dan total menonjol.",
        hint: "Gunakan <code>padding</code> terpisah antara bagian header struk dan bagian total agar ritme jaraknya enak dilihat.",
        solutionHtml: `<div class="receipt">
  <div class="head">
    <div class="check">✓</div>
    <h1>Pembayaran Berhasil</h1>
    <p>INV-2026-0841 · 25 Des 2026</p>
  </div>
  <div class="body">
    <div class="line"><span>Kelas Frontend</span><strong>Rp150.000</strong></div>
    <div class="line"><span>Biaya Admin</span><strong>Rp2.500</strong></div>
    <div class="line total"><span>Total Dibayar</span><strong>Rp152.500</strong></div>
  </div>
</div>`,
        solutionCss: `* { box-sizing: border-box; }
.receipt { max-width: 320px; margin: 0 auto; background: #fff; border: 1px solid #cbd5e1; border-radius: 14px; overflow: hidden; font-family: system-ui, sans-serif; }
.head { text-align: center; padding: 20px 16px 16px; background: #f8fafc; }
.check { width: 42px; height: 42px; margin: 0 auto 8px; border-radius: 50%; background: #dcfce7; color: #15803d; display: grid; place-items: center; font-weight: 800; font-size: 20px; }
h1 { margin: 0 0 4px; font-size: 17px; color: #0f172a; }
p { margin: 0; font-size: 12px; color: #64748b; }
.body { padding: 16px; border-top: 2px dashed #cbd5e1; }
.line { display: flex; justify-content: space-between; font-size: 13.5px; margin-bottom: 8px; color: #334155; }
.line.total { margin-top: 12px; padding-top: 10px; border-top: 1px solid #e2e8f0; font-size: 15px; color: #0f766e; }`
      }
    ],
    quiz: [
      {
        q: "Sebuah kotak memiliki width: 200px, padding: 15px, border: 2px solid black, dan box-sizing: border-box. Berapa total lebar kotak yang dirender browser?",
        options: ["234px", "230px", "200px", "166px"],
        answer: 2,
        explain: "Dengan box-sizing: border-box, padding dan border masuk ke dalam hitungan width, sehingga total lebarnya tetap tepat 200px."
      },
      {
        q: "Properti mana yang memperbesar area klik di dalam tombol sekaligus menjaga warna background tombol ikut melebar?",
        options: ["margin", "padding", "outline", "z-index"],
        answer: 1,
        explain: "Padding berada di dalam border dan ikut terisi background tombol, sehingga sangat cocok untuk mengatur ukuran tombol."
      },
      {
        "q": "Bagaimana cara paling umum menengahkan kontainer blok yang memiliki max-width: 600px secara horizontal?",
        "options": [
          "padding: auto",
          "margin: 0 auto",
          "text-align: middle",
          "float: center"
        ],
        "answer": 1,
        "explain": "margin: 0 auto membagi ruang kosong kiri dan kanan secara sama rata pada elemen blok berlebar tertentu."
      }
    ]
  },

  bab5: {
    duration: "40 menit",
    focus: "Flexbox (1 Dimensi) vs CSS Grid (2 Dimensi)",
    outcomes: [
      "Menyusun navbar, bar aksi, dan kartu horizontal sejajar menggunakan <strong>Flexbox</strong> (<code>justify-content</code>, <code>align-items</code>, <code>gap</code>).",
      "Membangun galeri kartu yang otomatis menyesuaikan jumlah kolom menggunakan <strong>CSS Grid</strong> (<code>repeat(auto-fit, minmax(...))</code>).",
      "Memilih dengan tepat kapan harus memakai Flexbox (1 arah) vs Grid (baris &amp; kolom bersamaan)."
    ],
    mentalHtml: `
    <article class="mental-card">
      <h2>Kapan Pakai Flexbox vs CSS Grid?</h2>
      <div class="micro-table-wrap">
        <table class="micro-table">
          <thead><tr><th>Teknik</th><th>Dimensi</th><th>Paling Cocok Untuk</th></tr></thead>
          <tbody>
            <tr><td><code>display: flex</code></td><td>1 Arah (baris ATAU kolom)</td><td>Navbar, bar tombol, avatar + nama + aksi sejajar</td></tr>
            <tr><td><code>display: grid</code></td><td>2 Arah (baris DAN kolom)</td><td>Galeri produk, kartu KPI dashboard, layout 2 kolom</td></tr>
          </tbody>
        </table>
      </div>
    </article>`,
    pitfalls: [
      {
        title: "Item Flexbox meluber ke samping saat layar sempit",
        wrong: `.tags { display: flex; gap: 8px; }`,
        whyWrong: "Tanpa flex-wrap: wrap, item dipaksa dalam 1 baris hingga terpotong di layar HP.",
        right: `.tags { display: flex; flex-wrap: wrap; gap: 8px; }`,
        whyRight: "flex-wrap: wrap mengizinkan item turun ke baris berikutnya secara rapi."
      },
      {
        title: "Menulis margin kanan-kiri manual di setiap kartu Grid/Flex",
        wrong: `.card { margin-right: 12px; margin-bottom: 12px; }`,
        whyWrong: "Kartu paling kanan tetap punya margin sisa yang bikin rata kanan tidak pas.",
        right: `.grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }`,
        whyRight: "Properti gap memberi jarak merata hanya di antara item, tanpa sisa di tepi luar."
      }
    ],
    presets: [
      {
        label: "Kasus Nyata: Dashboard KPI 3 Kolom (CSS Grid)",
        html: `<div class="kpi-grid">
  <div class="kpi">
    <span>Pengguna Aktif</span>
    <strong>1.248</strong>
    <small class="up">+14% minggu ini</small>
  </div>
  <div class="kpi">
    <span>Bab Diselesaikan</span>
    <strong>4.920</strong>
    <small class="up">+22% minggu ini</small>
  </div>
  <div class="kpi">
    <span>Rata-rata Skor</span>
    <strong>88,5</strong>
    <small>Stabil</small>
  </div>
</div>`,
        css: `.kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(135px, 1fr)); gap: 10px; font-family: system-ui, sans-serif; }
.kpi { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px; display: flex; flex-direction: column; gap: 4px; }
.kpi span { font-size: 12px; color: #64748b; font-weight: 600; }
.kpi strong { font-size: 22px; color: #0f172a; }
.kpi small { font-size: 11.5px; color: #64748b; }
.kpi small.up { color: #15803d; font-weight: 600; }`
      },
      {
        label: "Kasus Nyata: Navbar Modern dengan Tombol CTA (Flexbox)",
        html: `<header class="nav">
  <div class="brand">⚡ ModulWeb</div>
  <nav class="menu">
    <a href="#modul">Modul</a>
    <a href="#proyek">Proyek</a>
    <a href="#masuk" class="btn">Masuk</a>
  </nav>
</header>`,
        css: `.nav { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 16px; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; font-family: system-ui, sans-serif; }
.brand { font-weight: 800; font-size: 15px; color: #0f766e; }
.menu { display: flex; align-items: center; gap: 12px; }
.menu a { text-decoration: none; color: #334155; font-size: 13.5px; font-weight: 600; }
.menu a.btn { background: #0f766e; color: #fff; padding: 6px 12px; border-radius: 8px; }`
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus Baris Profil & Aksi (Flexbox): Buat kartu daftar anggota tim dengan avatar bulat di kiri, nama + peran di tengah (<code>flex: 1</code>), dan tombol <code>Ikuti</code> di kanan sejajar secara vertikal (<code>align-items: center</code>).",
        hint: "Beri pembungkus <code>display: flex; align-items: center; gap: 12px;</code> dan beri blok nama <code>flex: 1;</code>.",
        solutionHtml: `<div class="member">
  <div class="av">DW</div>
  <div class="info">
    <strong>Dewi Lestari</strong>
    <span>Product Designer</span>
  </div>
  <button class="follow">Ikuti</button>
</div>`,
        solutionCss: `.member { display: flex; align-items: center; gap: 12px; max-width: 380px; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px 14px; font-family: system-ui, sans-serif; }
.av { width: 42px; height: 42px; border-radius: 50%; background: #0f766e; color: #fff; font-weight: 700; display: grid; place-items: center; flex-shrink: 0; }
.info { flex: 1; display: flex; flex-direction: column; }
.info strong { font-size: 14.5px; color: #0f172a; }
.info span { font-size: 12.5px; color: #64748b; }
.follow { padding: 7px 14px; border-radius: 999px; border: 1px solid #0f766e; background: #e6f4f1; color: #0f766e; font-weight: 700; cursor: pointer; }`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Katalog Menu Kafe (CSS Grid): Buat grid 4 kartu menu memakai <code>grid-template-columns: repeat(auto-fit, minmax(150px, 1fr))</code> dengan <code>gap: 12px</code>. Setiap kartu memuat nama menu, kategori, dan harga menonjol.",
        hint: "Coba ubah mode pratinjau antara <strong>Desktop</strong> dan <strong>HP (340px)</strong> untuk melihat jumlah kolom berubah otomatis!",
        solutionHtml: `<div class="menu-grid">
  <div class="item"><span class="cat">Kopi</span><h3>Es Kopi Susu</h3><strong>Rp22.000</strong></div>
  <div class="item"><span class="cat">Non-Kopi</span><h3>Matcha Latte</h3><strong>Rp28.000</strong></div>
  <div class="item"><span class="cat">Camilan</span><h3>Croissant Butter</h3><strong>Rp24.000</strong></div>
  <div class="item"><span class="cat">Kopi</span><h3>Americano Dingin</h3><strong>Rp19.000</strong></div>
</div>`,
        solutionCss: `.menu-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; font-family: system-ui, sans-serif; }
.item { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px; display: flex; flex-direction: column; gap: 6px; }
.cat { align-self: flex-start; font-size: 11px; font-weight: 700; background: #e6f4f1; color: #0f766e; padding: 2px 8px; border-radius: 999px; }
h3 { margin: 0; font-size: 15px; color: #0f172a; }
strong { color: #0f766e; font-size: 15px; }`
      }
    ],
    quiz: [
      {
        q: "Pada container dengan display: flex (arah default row), properti apa yang menyejajarkan item tepat di tengah secara VERTIKAL?",
        options: ["justify-content: center", "align-items: center", "text-align: center", "float: center"],
        answer: 1,
        explain: "Pada flex-direction: row, justify-content mengatur sumbu utama (horizontal) dan align-items mengatur sumbu silang (vertikal)."
      },
      {
        q: "Apa efek dari grid-template-columns: repeat(auto-fit, minmax(160px, 1fr))?",
        options: [
          "Memaksa selalu ada tepat 4 kolom meski di layar HP",
          "Otomatis menyesuaikan jumlah kolom sesuai lebar layar dengan lebar minimal 160px per kartu",
          "Menyembunyikan kartu di layar kecil",
          "Mengubah grid menjadi Flexbox"
        ],
        answer: 1,
        explain: "Pola auto-fit + minmax() adalah teknik favorit desain responsif modern karena sering kali bahkan tak butuh media query."
      },
      {
        "q": "Kapan sebaiknya memilih CSS Grid dibanding Flexbox?",
        "options": [
          "Saat hanya menata satu baris tombol",
          "Saat menyusun tata letak 2 dimensi (baris dan kolom sekaligus seperti galeri kartu atau dashboard)",
          "Saat ingin memberi warna teks",
          "Flexbox sudah tidak boleh dipakai"
        ],
        "answer": 1,
        "explain": "Flexbox unggul untuk 1 dimensi (baris atau kolom); CSS Grid unggul untuk grid 2 dimensi."
      }
    ]
  },

  bab6: {
    duration: "45 menit",
    focus: "Desain Responsif (@media) & Proyek Landing Page",
    outcomes: [
      "Menerapkan <strong>Media Query</strong> (<code>@media (max-width: 400px)</code>) untuk mengubah layout 2 kolom menjadi 1 kolom di layar HP.",
      "Menguji tampilan di mode <strong>Desktop vs HP (340px)</strong> dan memastikan tidak ada teks terpotong atau overflow horizontal.",
      "Membangun halaman portofolio/landing page mini yang layak dipublikasikan."
    ],
    mentalHtml: `
    <article class="mental-card">
      <h2>Alur Cepat Desain Responsif Anti-Jebol di HP</h2>
      <div class="flow-strip">
        <div class="flow-step"><strong>1. Fleksibel Dulu</strong><span>Pakai <code>width: 100%</code> + <code>max-width</code></span></div>
        <span class="flow-arr">→</span>
        <div class="flow-step"><strong>2. Breakpoint HP</strong><span>Tulis <code>@media (max-width: 400px)</code> di bawah</span></div>
        <span class="flow-arr">→</span>
        <div class="flow-step"><strong>3. Uji Toggle HP</strong><span>Klik tombol <strong>HP (340px)</strong> di Studio</span></div>
      </div>
    </article>`,
    pitfalls: [
      {
        title: "Menentukan lebar tetap (px) terlalu besar sehingga jebol di HP",
        wrong: `.hero { width: 700px; }`,
        whyWrong: "Di layar HP selebar 360px, kotak 700px memaksa pengguna menggulir ke kanan-kiri.",
        right: `.hero { width: 100%; max-width: 700px; }`,
        whyRight: "Kombinasi width: 100% + max-width menjaga kotak fleksibel di HP dan tetap proporsional di desktop."
      },
      {
        title: "Menaruh aturan @media di ATAS aturan default CSS",
        wrong: `@media (max-width: 400px) { .grid { grid-template-columns: 1fr; } }\n.grid { grid-template-columns: 1fr 1fr; }`,
        whyWrong: "Aturan .grid di bawah akan menimpa @media di atas sehingga tampilan HP tetap 2 kolom!",
        right: `.grid { grid-template-columns: 1fr 1fr; }\n@media (max-width: 400px) { .grid { grid-template-columns: 1fr; } }`,
        whyRight: "Aturan override @media harus diletakkan SETELAH aturan dasarnya."
      }
    ],
    presets: [
      {
        label: "Proyek 2: Landing Page Produk Responsif (Coba Toggle HP!)",
        html: `<div class="lp">
  <section class="hero">
    <div class="hero-copy">
      <span class="tag">APLIKASI CATATAN</span>
      <h1>Tulis Ide Lebih Cepat, Tanpa Distraksi</h1>
      <p>Sinkron otomatis di laptop dan HP untuk mahasiswa maupun pekerja kreatif.</p>
      <a class="cta" href="#coba">Coba Gratis</a>
    </div>
    <div class="hero-card">
      <strong>Catatan Hari Ini</strong>
      <ul>
        <li>✓ Selesaikan Modul 02</li>
        <li>✓ Uji tampilan di HP 340px</li>
        <li>○ Lanjut ke JavaScript!</li>
      </ul>
    </div>
  </section>
</div>`,
        css: `* { box-sizing: border-box; }
.lp { font-family: system-ui, sans-serif; color: #0f172a; }
.hero { display: grid; grid-template-columns: 1.2fr 1fr; gap: 16px; align-items: center; background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 20px; }
.tag { display: inline-block; background: #e6f4f1; color: #0f766e; font-size: 11px; font-weight: 700; padding: 3px 9px; border-radius: 999px; }
h1 { margin: 8px 0; font-size: 20px; line-height: 1.25; }
p { margin: 0 0 14px; font-size: 13.5px; color: #475569; }
.cta { display: inline-block; background: #0f766e; color: #fff; text-decoration: none; padding: 9px 15px; border-radius: 9px; font-weight: 700; font-size: 13.5px; }
.hero-card { background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 12px; padding: 14px; font-size: 13px; }
.hero-card ul { list-style: none; padding: 0; margin: 8px 0 0; display: grid; gap: 5px; color: #334155; }
@media (max-width: 400px) {
  .hero { grid-template-columns: 1fr; padding: 16px; }
  .cta { display: block; text-align: center; }
}`
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus Grid Fitur Responsif: Buat 2 kolom fitur di desktop (<code>grid-template-columns: 1fr 1fr</code>) yang berubah menjadi 1 kolom di layar <code>@media (max-width: 400px)</code> sekaligus memperkecil ukuran judul <code>h1</code>.",
        hint: "Tulis aturan default 2 kolom dulu, lalu tambahkan blok <code>@media (max-width: 400px) { .fitur { grid-template-columns: 1fr; } h1 { font-size: 18px; } }</code> di bagian bawah CSS.",
        solutionHtml: `<section class="wrap">
  <h1>Kenapa Belajar di Sini?</h1>
  <div class="fitur">
    <div class="box"><h3>Langsung Praktik</h3><p>Editor dan pratinjau langsung di browser tanpa instalasi.</p></div>
    <div class="box"><h3>Progres Tersimpan</h3><p>Lanjutkan belajar kapan saja di laptop maupun HP.</p></div>
  </div>
</section>`,
        solutionCss: `* { box-sizing: border-box; }
.wrap { font-family: system-ui, sans-serif; }
h1 { margin: 0 0 12px; font-size: 22px; color: #0f172a; }
.fitur { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.box { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px; }
.box h3 { margin: 0 0 4px; font-size: 15px; color: #0f766e; }
.box p { margin: 0; font-size: 13px; color: #475569; }
@media (max-width: 400px) {
  .fitur { grid-template-columns: 1fr; }
  h1 { font-size: 18px; }
}`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Akhir Modul 02 — Kartu Profil & Portofolio Responsif Penuh: Gabungkan header profil (avatar + nama + tombol kontak sejajar di desktop, bertumpuk di HP <code>&lt;= 400px</code>) dengan grid 2 proyek unggulan di bawahnya.",
        hint: "Gunakan Flexbox pada <code>.profil-head</code> dan ubah menjadi <code>flex-direction: column; text-align: center;</code> di dalam <code>@media (max-width: 400px)</code>.",
        solutionHtml: `<div class="folio">
  <header class="profil-head">
    <div class="av">AR</div>
    <div class="meta">
      <h1>Arif Rahman</h1>
      <p>Junior Web Developer · Jakarta</p>
    </div>
    <a class="btn" href="#kontak">Hubungi</a>
  </header>
  <div class="projects">
    <article class="proj"><span class="tag">HTML/CSS</span><h2>Web Kafe Lokal</h2><p>Landing page responsif dengan menu &amp; lokasi.</p></article>
    <article class="proj"><span class="tag">UI Layout</span><h2>Dashboard Tugas</h2><p>Tata letak kartu KPI dengan CSS Grid.</p></article>
  </div>
</div>`,
        solutionCss: `* { box-sizing: border-box; }
.folio { font-family: system-ui, sans-serif; color: #0f172a; }
.profil-head { display: flex; align-items: center; gap: 12px; background: #fff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 16px; margin-bottom: 12px; }
.av { width: 48px; height: 48px; border-radius: 50%; background: #0f766e; color: #fff; font-weight: 800; display: grid; place-items: center; flex-shrink: 0; }
.meta { flex: 1; }
.meta h1 { margin: 0; font-size: 18px; }
.meta p { margin: 2px 0 0; font-size: 12.5px; color: #64748b; }
.btn { background: #0f766e; color: #fff; text-decoration: none; padding: 8px 14px; border-radius: 8px; font-weight: 700; font-size: 13px; }
.projects { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.proj { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px; }
.tag { font-size: 10.5px; font-weight: 700; background: #e6f4f1; color: #0f766e; padding: 2px 8px; border-radius: 999px; }
.proj h2 { margin: 8px 0 4px; font-size: 15px; }
.proj p { margin: 0; font-size: 13px; color: #475569; }
@media (max-width: 400px) {
  .profil-head { flex-direction: column; text-align: center; }
  .btn { width: 100%; text-align: center; }
  .projects { grid-template-columns: 1fr; }
}`
      }
    ],
    quiz: [
      {
        q: "Mengapa aturan @media (max-width: 400px) sebaiknya diletakkan di bagian bawah file CSS?",
        options: [
          "Agar browser tidak error saat membaca CSS",
          "Karena CSS bersifat cascade (berurutan), sehingga aturan di bawah dapat menimpa aturan default desktop di atasnya",
          "Agar ukuran file CSS lebih kecil",
          "Karena @media tidak boleh dipakai di atas selektor class"
        ],
        answer: 1,
        explain: "Dalam CSS Cascade, jika spesifisitasnya sama, aturan yang ditulis lebih akhir akan menang."
      },
      {
        q: "Pendekatan mana yang paling mencegah scroll horizontal di layar HP?",
        options: [
          "Menggunakan width: 900px pada semua kartu",
          "Menggunakan width: 100% dikombinasikan dengan max-width serta box-sizing: border-box",
          "Menghapus semua padding",
          "Menyembunyikan teks dengan overflow: hidden"
        ],
        answer: 1,
        explain: "width: 100% + max-width membuat elemen menyusut mulus di layar sempit dan tetap terukur di layar lebar."
      },
      {
        "q": "Apa fungsi tag <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"> di <head>?",
        "options": [
          "Mengubah warna tema HP",
          "Memastikan lebar halaman menyesuaikan layar ponsel sehingga @media query bekerja akurat",
          "Mempercepat koneksi internet",
          "Menonaktifkan zoom di desktop"
        ],
        "answer": 1,
        "explain": "Tanpa meta viewport, browser ponsel akan mengecilkan tampilan desktop dan mengabaikan breakpoint mobile."
      }
    ]
  }
};
