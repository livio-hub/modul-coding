/**
 * syllabus-extra.js — Pengayaan Silabus Praktis (RPS + Bootcamp) Modul 03: JavaScript Praktis untuk Web
 */

export const SYLLABUS_EXTRA_M3 = {
  bab1: {
    duration: "35 menit",
    focus: "Variabel Modern, Tipe Data & Debugging Konsol",
    outcomes: [
      "Memilih <code>const</code> secara default dan <code>let</code> hanya bila nilainya benar-benar berubah.",
      "Mengonversi tipe data teks ↔ angka dengan <code>Number()</code> agar operasi aritmatika tidak berubah menjadi penggabungan string.",
      "Menggunakan <code>console.log()</code> dan <em>template literal</em> untuk melacak nilai variabel secara cepat."
    ],
    pitfalls: [
      {
        title: "Menggabungkan input teks dengan angka menggunakan '+'",
        wrong: `const harga = "25000";\nconst total = harga + 5000; // "250005000"!`,
        whyWrong: "Di JavaScript, tanda '+' pada string otomatis menggabungkan teks, bukan menjumlahkan angka.",
        right: `const harga = Number("25000");\nconst total = harga + 5000; // 30000`,
        whyRight: "Konversi input teks ke angka memakai Number() sebelum dihitung."
      },
      {
        title: "Mencoba mengubah ulang variabel const",
        wrong: `const skor = 10;\nskor = skor + 5; // TypeError!`,
        whyWrong: "Variabel const tidak boleh di-assign ulang dengan '='.",
        right: `let skor = 10;\nskor += 5; // 15`,
        whyRight: "Gunakan let untuk nilai yang berubah seperti skor, penghitung, atau total."
      }
    ],
    presets: [
      {
        label: "Kasus Nyata: Format Harga Rupiah & Estimasi Cicilan",
        js: `const produk = "Laptop Kerja 14\\"";
const harga = 8400000;
const dp = 1200000;
const tenorBulan = 12;

const sisaPokok = harga - dp;
const cicilanPerBulan = Math.round(sisaPokok / tenorBulan);

console.log(\`Produk  : \${produk}\`);
console.log(\`Harga   : Rp\${harga.toLocaleString("id-ID")}\`);
console.log(\`Cicilan : Rp\${cicilanPerBulan.toLocaleString("id-ID")} / bulan (\${tenorBulan}x)\`);`,
        html: `<div class="box"><strong>Simulasi Cicilan</strong><p>Buka panel <b>Output Konsol</b> untuk melihat hasil format angka rupiah.</p></div>`,
        css: `.box { font-family: system-ui, sans-serif; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; background: #fff; font-size: 13.5px; }`
      },
      {
        label: "Debugging: Bug String vs Number dari Input Form",
        js: `// Di browser, nilai input form selalu bertipe STRING!
const inputHarga = "45000";
const inputQty = "3";

const salah = inputHarga + inputQty;
const benar = Number(inputHarga) * Number(inputQty);

console.log("Hasil tanpa konversi (BUG):", salah, "| tipe:", typeof salah);
console.log("Hasil setelah Number()    :", benar, "| tipe:", typeof benar);`,
        html: `<div class="box"><strong>Debugging Tipe Data</strong><p>Perhatikan perbedaan <code>typeof</code> di Output Konsol.</p></div>`,
        css: `.box { font-family: system-ui, sans-serif; padding: 14px; border: 1px solid #fecaca; border-radius: 10px; background: #fef2f2; color: #7f1d1d; font-size: 13.5px; }`
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus Kalkulator Tip Restoran: Diberikan <code>const tagihanStr = \"185000\"</code>, <code>const persenTip = 10</code>, dan <code>const jumlahOrang = 4</code>. Konversi <code>tagihanStr</code> ke angka, hitung total + tip, lalu cetak patungan per orang memakai <code>toLocaleString(\"id-ID\")</code>.",
        hint: "Ubah ke angka dengan <code>const tagihan = Number(tagihanStr)</code>, hitung <code>const total = tagihan + (tagihan * persenTip / 100)</code>, lalu bagi <code>jumlahOrang</code>.",
        solutionJs: `const tagihanStr = "185000";
const persenTip = 10;
const jumlahOrang = 4;

const tagihan = Number(tagihanStr);
const tip = tagihan * (persenTip / 100);
const total = tagihan + tip;
const perOrang = Math.round(total / jumlahOrang);

console.log(\`Tagihan : Rp\${tagihan.toLocaleString("id-ID")}\`);
console.log(\`Tip 10% : Rp\${tip.toLocaleString("id-ID")}\`);
console.log(\`Total   : Rp\${total.toLocaleString("id-ID")}\`);
console.log(\`Patungan: Rp\${perOrang.toLocaleString("id-ID")} / orang\`);`,
        solutionHtml: `<div class="box"><strong>Solusi Level 2: Kalkulator Tip</strong><p>Cek rincian angka rupiah di Output Konsol.</p></div>`,
        solutionCss: `.box { font-family: system-ui, sans-serif; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; background: #fff; font-size: 13.5px; }`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Generator Ringkasan Profil & Target Belajar: Simpan data profil (<code>nama</code>, <code>targetMenitHarian</code>, <code>hariAktif</code>, <code>sudahPro</code>). Hitung total jam belajar sebulan (<code>30 hari</code>) dibulatkan 1 desimal memakai <code>.toFixed(1)</code> dan tampilkan kartu teks rapi di konsol.",
        hint: "Hitung <code>const totalJam = ((targetMenitHarian * hariAktif) / 60).toFixed(1)</code> lalu tampilkan dengan template literal multi-baris.",
        solutionJs: `const nama = "Nadia";
const targetMenitHarian = 45;
const hariAktif = 22;
const sudahPro = true;

const totalMenit = targetMenitHarian * hariAktif;
const totalJam = (totalMenit / 60).toFixed(1);

console.log("=== RINGKASAN BELAJAR BULANAN ===");
console.log(\`Peserta   : \${nama} (\${sudahPro ? "Member Pro" : "Gratis"})\`);
console.log(\`Konsisten : \${hariAktif} hari x \${targetMenitHarian} menit\`);
console.log(\`Total Jam : \${totalJam} jam (\${totalMenit} menit)\`);`,
        solutionHtml: `<div class="box"><strong>Solusi Level 3: Ringkasan Belajar</strong><p>Cek hasil laporan di Output Konsol.</p></div>`,
        solutionCss: `.box { font-family: system-ui, sans-serif; padding: 14px; border: 1px solid #0f766e; border-radius: 10px; background: #f0fdfa; font-size: 13.5px; }`
      }
    ],
    quiz: [
      {
        q: "Apa output dari console.log(typeof (\"50\" + 10), \"50\" + 10) di JavaScript?",
        options: ["number 60", "string 5010", "number 5010", "Error"],
        answer: 1,
        explain: "Operator '+' ketika salah satu sisi berupa string akan melakukan penggabungan teks sehingga menghasilkan string '5010'."
      },
      {
        q: "Manakah praktik terbaik deklarasi variabel di JavaScript modern?",
        options: [
          "Selalu pakai var di semua tempat",
          "Gunakan const secara default, dan ganti ke let hanya jika nilainya memang akan diubah ulang",
          "Jangan pernah memakai const untuk object atau array",
          "Hindari template literal"
        ],
        answer: 1,
        explain: "Memakai const secara default mencegah perubahan nilai tak sengaja dan membuat kode lebih mudah dibaca."
      },
      {
        "q": "Apa hasil dari ekspresi JavaScript: Number(\"12000\") + 3000?",
        "options": [
          "\"120003000\"",
          "15000",
          "NaN",
          "Error"
        ],
        "answer": 1,
        "explain": "Number(\"12000\") mengubah string menjadi angka 12000 sehingga penjumlahan menghasilkan 15000."
      }
    ]
  },

  bab2: {
    duration: "35 menit",
    focus: "Perbandingan Ketat (===), Loop & Arrow Function",
    outcomes: [
      "Menghindari bug konversi otomatis dengan selalu memakai perbandingan ketat <code>===</code> dan <code>!==</code>.",
      "Menulis fungsi ringkas dan bersih menggunakan <strong>Arrow Function</strong> (<code>const f = (x) =&gt; ...</code>) dan parameter default.",
      "Menggunakan pola <em>early return</em> agar kode <code>if/else</code> tidak bersarang terlalu dalam."
    ],
    pitfalls: [
      {
        title: "Menggunakan == dibanding ===",
        wrong: `console.log(0 == "");      // true!\nconsole.log("5" == 5);     // true!`,
        whyWrong: "Operator == memaksa konversi tipe otomatis sehingga sering meloloskan data kosong atau salah tipe.",
        right: `console.log(0 === "");     // false\nconsole.log(Number("5") === 5); // true`,
        whyRight: "Selalu gunakan === agar nilai DAN tipe datanya sama-sama tervalidasi."
      },
      {
        title: "Lupa kata kunci return pada arrow function bertubuh { }",
        wrong: `const kaliDua = (x) => { x * 2; };\nconsole.log(kaliDua(5)); // undefined!`,
        whyWrong: "Jika memakai kurung kurawal { }, JavaScript mewajibkan kata kunci return.",
        right: `const kaliDua = (x) => x * 2;\n// atau: const kaliDua = (x) => { return x * 2; };`,
        whyRight: "Implicit return (tanpa { }) hanya berlaku untuk satu ekspresi langsung."
      }
    ],
    presets: [
      {
        label: "Kasus Nyata: Validasi Password Kuat (Early Return)",
        js: `const cekPassword = (pwd) => {
  if (pwd.length < 8) return "Lemah: minimal 8 karakter";
  if (!/[0-9]/.test(pwd)) return "Sedang: tambahkan minimal 1 angka";
  if (!/[A-Z]/.test(pwd)) return "Sedang: tambahkan huruf kapital";
  return "Kuat: password siap dipakai!";
};

for (const contoh of ["abc123", "rahasia123", "BelajarJS2026"]) {
  console.log(\`"\${contoh}" -> \${cekPassword(contoh)}\`);
}`,
        html: `<div class="box"><strong>Validator Password</strong><p>Lihat hasil evaluasi 3 contoh password di Output Konsol.</p></div>`,
        css: `.box { font-family: system-ui, sans-serif; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; background: #fff; font-size: 13.5px; }`
      },
      {
        label: "Debugging: Bandingkan == vs ===",
        js: `const kodeInput = "0";

console.log("kodeInput == 0   :", kodeInput == 0);
console.log("kodeInput === 0  :", kodeInput === 0);
console.log("kodeInput === '0':", kodeInput === "0");

// Praktik aman: konversi eksplisit lalu ===
console.log("Number(kodeInput) === 0:", Number(kodeInput) === 0);`,
        html: `<div class="box"><strong>Lab Perbandingan Ketat</strong><p>Bandingkan hasil <code>==</code> dan <code>===</code> di Konsol.</p></div>`,
        css: `.box { font-family: system-ui, sans-serif; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; background: #fff; font-size: 13.5px; }`
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Kasus Ongkir Kurir: Buat arrow function <code>hitungOngkir(jarakKm, layanan = \"reguler\")</code>. Tarif reguler Rp3.000/km (min Rp10.000), tarif <code>\"kilat\"</code> Rp5.000/km (min Rp18.000). Uji untuk 2 km reguler, 6 km reguler, dan 5 km kilat.",
        hint: "Gunakan <code>Math.max(minTarif, jarakKm * tarifKm)</code> agar batas minimum otomatis terjaga.",
        solutionJs: `const hitungOngkir = (jarakKm, layanan = "reguler") => {
  if (layanan === "kilat") {
    return Math.max(18000, jarakKm * 5000);
  }
  return Math.max(10000, jarakKm * 3000);
};

console.log("2 km reguler :", hitungOngkir(2));
console.log("6 km reguler :", hitungOngkir(6, "reguler"));
console.log("5 km kilat   :", hitungOngkir(5, "kilat"));`,
        solutionHtml: `<div class="box"><strong>Solusi Level 2: Tarif Kurir</strong><p>Lihat hasil 3 skenario di Output Konsol.</p></div>`,
        solutionCss: `.box { font-family: system-ui, sans-serif; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; background: #fff; font-size: 13.5px; }`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Evaluasi Batch Pesanan: Tulis fungsi <code>klasifikasiPesanan(total, adalahVip = false)</code> lalu jalankan dalam loop <code>for</code> untuk menguji daftar nominal <code>[45000, 120000, 350000, 800000]</code> dan cetak label prioritas serta cashback masing-masing.",
        hint: "Kembalikan string atau object dari fungsi, lalu loop array nominal dengan <code>for (const nominal of daftar)</code>.",
        solutionJs: `const klasifikasiPesanan = (total, adalahVip = false) => {
  let cashback = 0;
  if (total >= 500000) cashback = 50000;
  else if (total >= 200000) cashback = 20000;
  if (adalahVip) cashback += 10000;
  const label = total >= 500000 ? "PRIORITAS" : "REGULER";
  return \`[\${label}] Belanja Rp\${total.toLocaleString("id-ID")} -> Cashback Rp\${cashback.toLocaleString("id-ID")}\`;
};

const pesanan = [45000, 120000, 350000, 800000];
for (const nominal of pesanan) {
  console.log(klasifikasiPesanan(nominal, nominal >= 300000));
}`,
        solutionHtml: `<div class="box"><strong>Solusi Level 3: Batch Pesanan</strong><p>Cek daftar hasil di Output Konsol.</p></div>`,
        solutionCss: `.box { font-family: system-ui, sans-serif; padding: 14px; border: 1px solid #0f766e; border-radius: 10px; background: #f0fdfa; font-size: 13.5px; }`
      }
    ],
    quiz: [
      {
        q: "Apa hasil dari kode berikut? const tambah = (a, b = 10) => { a + b; }; console.log(tambah(5));",
        options: ["15", "undefined", "5", "NaN"],
        answer: 1,
        explain: "Karena memakai kurung kurawal { } tanpa kata kunci 'return', fungsi mengembalikan undefined!"
      },
      {
        q: "Mengapa pola 'early return' disukai pada fungsi validasi?",
        options: [
          "Membuat fungsi selalu mengembalikan angka 0",
          "Mengurangi if/else bersarang dalam sehingga tiap syarat gagal langsung keluar dengan jelas",
          "Menghapus kebutuhan tanda === di JavaScript",
          "Membuat loop berjalan lebih lambat"
        ],
        answer: 1,
        explain: "Early return membuat alur validasi rata ke kiri, mudah dibaca, dan lebih sedikit bug."
      },
      {
        "q": "Manakah perbandingan yang bernilai FALSE di JavaScript?",
        "options": [
          "5 === 5",
          "\"5\" == 5",
          "\"5\" === 5",
          "10 !== 5"
        ],
        "answer": 2,
        "explain": "Operator === memeriksa nilai sekaligus tipe data: string \"5\" tidak sama tipenya dengan angka 5."
      }
    ]
  },

  bab3: {
    duration: "40 menit",
    focus: "Pipeline Data (.filter, .map, .reduce) & Immutability",
    outcomes: [
      "Mengolah array of objects (seperti produk, keranjang, atau data peserta) dengan rantai <code>.filter()</code>, <code>.map()</code>, dan <code>.reduce()</code>.",
      "Menggunakan <em>destructuring</em> (<code>const { nama, harga } = item</code>) dan <em>spread</em> (<code>[...arr]</code>) agar data asli tidak rusak.",
      "Mencari item spesifik dengan <code>.find()</code> dan mengecek syarat dengan <code>.some()</code> / <code>.every()</code>."
    ],
    mentalHtml: `
    <article class="mental-card">
      <h2>Peta Alur Olah Data Array Modern</h2>
      <p class="mental-lead">Tiga method ini paling sering dirangkai saat mengolah data dari database/API:</p>
      <div class="flow-strip">
        <div class="flow-step"><strong>.filter()</strong><span>Saring item yang memenuhi syarat</span></div>
        <span class="flow-arr">→</span>
        <div class="flow-step"><strong>.map()</strong><span>Ubah bentuk tiap item (panjang sama)</span></div>
        <span class="flow-arr">→</span>
        <div class="flow-step"><strong>.reduce()</strong><span>Ringkas jadi 1 angka total / objek</span></div>
      </div>
    </article>`,
    pitfalls: [
      {
        title: "Mengubah array asli tanpa sadar saat memakai .sort()",
        wrong: `const asli = [30, 10, 20];\nconst urut = asli.sort((a, b) => a - b);\n// asli ikut berubah!`,
        whyWrong: ".sort() memodifikasi array asli secara langsung (mutasi in-place).",
        right: `const asli = [30, 10, 20];\nconst urut = [...asli].sort((a, b) => a - b);`,
        whyRight: "Salin dulu dengan spread [...asli] sebelum mengurutkan agar data asli tetap aman."
      },
      {
        title: "Lupa nilai awal (0) pada .reduce() untuk array of objects",
        wrong: `items.reduce((acc, x) => acc + x.harga);`,
        whyWrong: "Tanpa nilai awal 0, acc pada langkah pertama berupa object pertama sehingga hasilnya '[object Object]25000'!",
        right: `items.reduce((acc, x) => acc + x.harga, 0);`,
        whyRight: "Selalu beri nilai awal (misalnya 0) sebagai argumen kedua .reduce()."
      }
    ],
    presets: [
      {
        label: "Kasus Nyata: Pipeline Keranjang Belanja (.filter + .reduce)",
        js: `const keranjang = [
  { nama: "Keyboard Mekanik", harga: 450000, qty: 1, tersedia: true },
  { nama: "Mousepad XL", harga: 85000, qty: 2, tersedia: true },
  { nama: "Kabel USB-C", harga: 55000, qty: 1, tersedia: false }
];

const siapBayar = keranjang.filter((item) => item.tersedia);
const totalBayar = siapBayar.reduce((sum, { harga, qty }) => sum + harga * qty, 0);
const daftarNama = siapBayar.map((item) => \`\${item.nama} (x\${item.qty})\`);

console.log("Item tersedia:", daftarNama.join(", "));
console.log("Total bayar  : Rp" + totalBayar.toLocaleString("id-ID"));`,
        html: `<div class="box"><strong>Pipeline Data Array</strong><p>Lihat hasil <code>.filter()</code>, <code>.map()</code>, dan <code>.reduce()</code> di Konsol.</p></div>`,
        css: `.box { font-family: system-ui, sans-serif; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; background: #fff; font-size: 13.5px; }`
      },
      {
        label: "Kasus Nyata: Pencarian & Peringkat Peserta",
        js: `const peserta = [
  { nama: "Rani", nilai: 88, aktif: true },
  { nama: "Bima", nilai: 72, aktif: true },
  { nama: "Citra", nilai: 95, aktif: true },
  { nama: "Doni", nilai: 60, aktif: false }
];

const top2 = [...peserta]
  .filter((p) => p.aktif)
  .sort((a, b) => b.nilai - a.nilai)
  .slice(0, 2);

console.log("Top 2 Peserta Aktif:");
top2.forEach((p, idx) => console.log(\`#\${idx + 1} \${p.nama} — skor \${p.nilai}\`));`,
        html: `<div class="box"><strong>Sorting Tanpa Mutasi</strong><p>Array asli aman berkat spread <code>[...peserta]</code>.</p></div>`,
        css: `.box { font-family: system-ui, sans-serif; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; background: #fff; font-size: 13.5px; }`
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus Filter Produk Diskon: Dari daftar produk <code>[{ nama, harga, diskon }]</code>, saring hanya produk yang <code>diskon &gt; 0</code>, hitung harga akhirnya dengan <code>.map()</code>, lalu tampilkan ke konsol.",
        hint: "Rangkai <code>produk.filter(p => p.diskon > 0).map(p => ({ ...p, hargaAkhir: p.harga * (1 - p.diskon / 100) }))</code>.",
        solutionJs: `const produk = [
  { nama: "Headset", harga: 300000, diskon: 20 },
  { nama: "Webcam", harga: 450000, diskon: 0 },
  { nama: "Stand Laptop", harga: 150000, diskon: 10 }
];

const promo = produk
  .filter((p) => p.diskon > 0)
  .map((p) => ({
    nama: p.nama,
    hargaAkhir: p.harga - (p.harga * p.diskon) / 100
  }));

promo.forEach((item) => {
  console.log(\`\${item.nama}: Rp\${item.hargaAkhir.toLocaleString("id-ID")}\`);
});`,
        solutionHtml: `<div class="box"><strong>Solusi Level 2: Filter Produk Promo</strong><p>Cek hasil produk promo di Konsol.</p></div>`,
        solutionCss: `.box { font-family: system-ui, sans-serif; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; background: #fff; font-size: 13.5px; }`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Rekap Pengeluaran per Kategori: Diberikan array transaksi <code>[{ kategori, nominal }]</code>. Gunakan <code>.reduce()</code> untuk menghitung total semua pengeluaran DAN mengelompokkan subtotal tiap kategori ke dalam sebuah Object.",
        hint: "Di dalam <code>.reduce((grup, tx) => { grup[tx.kategori] = (grup[tx.kategori] || 0) + tx.nominal; return grup; }, {})</code>.",
        solutionJs: `const transaksi = [
  { kategori: "Makan", nominal: 45000 },
  { kategori: "Transport", nominal: 30000 },
  { kategori: "Makan", nominal: 65000 },
  { kategori: "Buku", nominal: 90000 },
  { kategori: "Transport", nominal: 25000 }
];

const perKategori = transaksi.reduce((grup, tx) => {
  grup[tx.kategori] = (grup[tx.kategori] || 0) + tx.nominal;
  return grup;
}, {});

const grandTotal = transaksi.reduce((sum, tx) => sum + tx.nominal, 0);

console.log("=== REKAP PER KATEGORI ===");
Object.entries(perKategori).forEach(([kat, total]) => {
  console.log(\`- \${kat}: Rp\${total.toLocaleString("id-ID")}\`);
});
console.log(\`TOTAL: Rp\${grandTotal.toLocaleString("id-ID")}\`);`,
        solutionHtml: `<div class="box"><strong>Solusi Level 3: Rekap Kategori</strong><p>Cek pengelompokan otomatis di Output Konsol.</p></div>`,
        solutionCss: `.box { font-family: system-ui, sans-serif; padding: 14px; border: 1px solid #0f766e; border-radius: 10px; background: #f0fdfa; font-size: 13.5px; }`
      }
    ],
    quiz: [
      {
        q: "Method array apa yang menghasilkan array baru dengan PANJANG YANG SAMA namun setiap elemennya sudah ditransformasi?",
        options: [".filter()", ".map()", ".find()", ".reduce()"],
        answer: 1,
        explain: ".map() selalu memetakan setiap elemen input menjadi elemen baru 1-ke-1 dengan panjang array yang sama."
      },
      {
        q: "Apa hasil [10, 2, 100].sort() di JavaScript jika TIDAK diberi fungsi pembanding (a, b) => a - b?",
        options: ["[2, 10, 100]", "[10, 100, 2]", "[100, 10, 2]", "Error"],
        answer: 1,
        explain: "Secara bawaan .sort() mengurutkan sebagai string abjad ('10', '100', '2'). Untuk angka, wajib tulis .sort((a, b) => a - b)!"
      },
      {
        "q": "Method array apa yang mengembalikan hanya SATU elemen pertama yang memenuhi syarat (bukan array)?",
        "options": [
          ".filter()",
          ".find()",
          ".map()",
          ".forEach()"
        ],
        "answer": 1,
        "explain": ".find() mengembalikan item pertama yang cocok (atau undefined jika tidak ada), sedangkan .filter() mengembalikan array."
      }
    ]
  },

  bab4: {
    duration: "40 menit",
    focus: "DOM Aman (textContent vs innerHTML) & Render Daftar",
    outcomes: [
      "Memilih elemen HTML secara presisi dengan <code>querySelector</code> / <code>querySelectorAll</code> dan mengubah tampilan dengan <code>classList</code>.",
      "Membangun elemen DOM baru secara aman dari data array menggunakan <code>document.createElement()</code> dan <code>textContent</code>.",
      "Memahami risiko keamanan XSS jika menaruh input pengguna mentah langsung ke <code>innerHTML</code>."
    ],
    mentalHtml: `
    <article class="mental-card">
      <h2>Pola 3 Langkah Manipulasi DOM yang Aman</h2>
      <div class="flow-strip">
        <div class="flow-step"><strong>1. Pilih Elemen</strong><span><code>document.querySelector("#id")</code></span></div>
        <span class="flow-arr">→</span>
        <div class="flow-step"><strong>2. Isi Aman</strong><span><code>el.textContent = ...</code> (hindari XSS)</span></div>
        <span class="flow-arr">→</span>
        <div class="flow-step"><strong>3. Pasang / Gaya</strong><span><code>classList.toggle()</code> / <code>append()</code></span></div>
      </div>
    </article>`,
    pitfalls: [
      {
        title: "Menyisipkan input pengguna langsung ke innerHTML (Risiko XSS)",
        wrong: `el.innerHTML = userInput; // Berbahaya jika userInput berisi <img onerror=...>`,
        whyWrong: "Browser akan mem-parsing teks sebagai tag HTML dan berpotensi menjalankan skrip berbahaya.",
        right: `el.textContent = userInput;`,
        whyRight: "textContent selalu memperlakukan input sebagai teks murni yang aman."
      },
      {
        title: "Lupa titik (.) atau pagar (#) di querySelector",
        wrong: `document.querySelector("judul"); // null!`,
        whyWrong: "Tanpa '#' atau '.', querySelector mencari tag HTML bernama <judul> yang tidak ada.",
        right: `document.querySelector("#judul"); // atau ".judul"`,
        whyRight: "querySelector memakai sintaks selektor CSS persis seperti di Modul 02."
      }
    ],
    presets: [
      {
        label: "Kasus Nyata: Render Daftar Produk Dinamis dari Array",
        js: `const menu = [
  { nama: "Kopi Susu Gula Aren", harga: 22000, stok: true },
  { nama: "Matcha Oat Latte", harga: 32000, stok: true },
  { nama: "Croissant Almond", harga: 26000, stok: false }
];

const list = document.querySelector("#katalog");
menu.forEach((item) => {
  const card = document.createElement("div");
  card.className = "item" + (item.stok ? "" : " habis");

  const title = document.createElement("strong");
  title.textContent = item.nama;

  const price = document.createElement("span");
  price.textContent = item.stok
    ? "Rp" + item.harga.toLocaleString("id-ID")
    : "Stok Habis";

  card.append(title, price);
  list.appendChild(card);
});
console.log("Berhasil merender", menu.length, "kartu menu ke DOM.");`,
        html: `<div class="wrap"><h3>Menu Hari Ini</h3><div id="katalog" class="grid"></div></div>`,
        css: `.wrap { font-family: system-ui, sans-serif; }
h3 { margin: 0 0 10px; font-size: 16px; }
.grid { display: grid; gap: 8px; }
.item { display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; font-size: 13.5px; }
.item span { font-weight: 700; color: #0f766e; }
.item.habis { opacity: 0.55; }
.item.habis span { color: #b91c1c; }`
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus Status Progress Bar Dinamis: Ubah lebar elemen <code>#barFill</code> menjadi <code>75%</code>, perbarui teks <code>#barLabel</code> menjadi <code>\"Progres: 75% (Hampir selesai!)\"</code>, dan tambahkan class <code>siap</code> pada kartu status.",
        hint: "Gunakan <code>barFill.style.width = \"75%\"</code>, <code>barLabel.textContent = ...</code>, dan <code>card.classList.add(\"siap\")</code>.",
        solutionJs: `const persen = 75;
const card = document.querySelector("#statusCard");
const fill = document.querySelector("#barFill");
const label = document.querySelector("#barLabel");

fill.style.width = persen + "%";
label.textContent = \`Progres: \${persen}% (Hampir selesai!)\`;
card.classList.add("siap");
console.log("Progress bar diperbarui ke", persen + "%");`,
        solutionHtml: `<div id="statusCard" class="card">
  <div id="barLabel">Progres: 0%</div>
  <div class="track"><div id="barFill" class="fill"></div></div>
</div>`,
        solutionCss: `.card { font-family: system-ui, sans-serif; padding: 16px; border: 1px solid #cbd5e1; border-radius: 12px; background: #fff; }
.card.siap { border-color: #0f766e; background: #f0fdfa; }
#barLabel { font-weight: 700; font-size: 14px; margin-bottom: 8px; }
.track { height: 10px; background: #e2e8f0; border-radius: 999px; overflow: hidden; }
.fill { height: 100%; width: 0%; background: #0f766e; transition: width 0.3s; }`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Tabel Peringkat Siswa dari Data Array: Gunakan <code>createElement(\"li\")</code> dan <code>textContent</code> untuk merender daftar 4 siswa ke <code>#papanSkor</code>, sambil memberi class <code>lulus</code> untuk skor <code>&gt;= 75</code> dan <code>remedial</code> untuk skor <code>&lt; 75</code>.",
        hint: "Loop array siswa, buat <code>&lt;li&gt;</code>, atur <code>li.className = s.skor >= 75 ? 'row lulus' : 'row remedial'</code>, lalu <code>appendChild</code>.",
        solutionJs: `const siswa = [
  { nama: "Citra", skor: 94 },
  { nama: "Rani", skor: 86 },
  { nama: "Bima", skor: 72 },
  { nama: "Eka", skor: 81 }
];

const papan = document.querySelector("#papanSkor");
siswa.forEach((s, idx) => {
  const li = document.createElement("li");
  const lulus = s.skor >= 75;
  li.className = "row " + (lulus ? "lulus" : "remedial");
  li.textContent = \`#\${idx + 1} \${s.nama} — Skor \${s.skor} (\${lulus ? "Lulus" : "Remedial"})\`;
  papan.appendChild(li);
});
console.log("Papan skor selesai dirender.");`,
        solutionHtml: `<div class="board"><h3>Papan Skor Kelas</h3><ul id="papanSkor"></ul></div>`,
        solutionCss: `.board { font-family: system-ui, sans-serif; }
h3 { margin: 0 0 10px; font-size: 16px; }
ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 7px; }
.row { padding: 9px 12px; border-radius: 9px; font-size: 13.5px; font-weight: 600; }
.row.lulus { background: #dcfce7; color: #166534; }
.row.remedial { background: #fee2e2; color: #991b1b; }`
      }
    ],
    quiz: [
      {
        q: "Mengapa textContent lebih aman daripada innerHTML saat menampilkan nama yang diketik oleh pengguna?",
        options: [
          "textContent otomatis menerjemahkan bahasa",
          "textContent menampilkan teks apa adanya tanpa mengeksekusi tag HTML/skrip berbahaya (mencegah XSS)",
          "innerHTML tidak didukung di Chrome",
          "textContent lebih cepat mengubah warna CSS"
        ],
        answer: 1,
        explain: "Memakai textContent adalah kebiasaan keamanan web mendasar untuk mencegah serangan Cross-Site Scripting (XSS)."
      },
      {
        q: "Apa yang dikembalikan document.querySelector('#tidak-ada') jika elemen tersebut tidak ditemukan di HTML?",
        options: ["undefined", "false", "null", "Array kosong []"],
        answer: 2,
        explain: "querySelector mengembalikan null jika tidak ada elemen yang cocok, sehingga mencoba mengakses .textContent padanya akan memicu TypeError."
      },
      {
        "q": "Method mana yang dipakai untuk menyalakan/mematikan satu class CSS pada elemen DOM secara bergantian?",
        "options": [
          "el.classList.toggle(\"aktif\")",
          "el.style.switch(\"aktif\")",
          "el.textContent.toggle(\"aktif\")",
          "el.setAttribute(\"toggle\")"
        ],
        "answer": 0,
        "explain": "classList.toggle() menambah class jika belum ada, dan menghapusnya jika sudah ada."
      }
    ]
  },

  bab5: {
    duration: "40 menit",
    focus: "Event Listener, Live Input & Form Submit",
    outcomes: [
      "Menghubungkan aksi pengguna (<code>click</code>, <code>input</code>, <code>submit</code>) ke fungsi JavaScript dengan <code>addEventListener</code>.",
      "Mencegah halaman reload otomatis saat form dikirim dengan <code>event.preventDefault()</code>.",
      "Membangun komponen interaktif responsif seperti penghitung karakter langsung (live counter) dan validasi instan."
    ],
    mentalHtml: `
    <article class="mental-card">
      <h2>Siklus Interaktivitas Aplikasi Web</h2>
      <div class="flow-strip">
        <div class="flow-step"><strong>1. Aksi User</strong><span>Klik tombol / ketik input / submit form</span></div>
        <span class="flow-arr">→</span>
        <div class="flow-step"><strong>2. Event Listener</strong><span><code>addEventListener("click", ...)</code></span></div>
        <span class="flow-arr">→</span>
        <div class="flow-step"><strong>3. Perbarui DOM</strong><span>Ubah teks, class, atau daftar di layar</span></div>
      </div>
    </article>`,
    pitfalls: [
      {
        title: "Langsung memanggil fungsi saat mendaftarkan event listener",
        wrong: `btn.addEventListener("click", tambah()); // Salah! Langsung jalan sebelum diklik`,
        whyWrong: "Tanda () membuat fungsi langsung dijalankan sekarang, bukan menunggu saat tombol diklik.",
        right: `btn.addEventListener("click", tambah);\n// atau: btn.addEventListener("click", () => tambah());`,
        whyRight: "Berikan referensi fungsinya tanpa () agar dipanggil hanya saat event terjadi."
      },
      {
        title: "Lupa e.preventDefault() di event submit form",
        wrong: `form.addEventListener("submit", () => { /* halaman ter-reload! */ });`,
        whyWrong: "Perilaku bawaan form HTML adalah memuat ulang halaman sehingga seluruh state JS hilang.",
        right: `form.addEventListener("submit", (e) => {\n  e.preventDefault();\n  // proses data dengan JS\n});`,
        whyRight: "e.preventDefault() menahan reload bawaan browser agar aplikasi JS tetap mulus."
      }
    ],
    presets: [
      {
        label: "Kasus Nyata: Live Character Counter & Batas Tweet",
        js: `const BATAS = 80;
const area = document.querySelector("#pesan");
const info = document.querySelector("#info");

area.addEventListener("input", () => {
  const panjang = area.value.length;
  const sisa = BATAS - panjang;
  info.textContent = sisa >= 0
    ? \`Sisa \${sisa} karakter (\${panjang}/\${BATAS})\`
    : \`Melebihi batas \${Math.abs(sisa)} karakter!\`;
  info.className = sisa < 0 ? "info err" : "info";
});
console.log("Coba ketik di kotak teks pratinjau!");`,
        html: `<div class="box">
  <label for="pesan">Status Singkat (maks 80 karakter)</label>
  <textarea id="pesan" rows="3" placeholder="Tulis kabar belajarmu hari ini..."></textarea>
  <div id="info" class="info">Sisa 80 karakter (0/80)</div>
</div>`,
        css: `.box { font-family: system-ui, sans-serif; }
label { display: block; font-weight: 700; font-size: 13px; margin-bottom: 6px; }
textarea { width: 100%; box-sizing: border-box; padding: 9px; border: 1px solid #cbd5e1; border-radius: 8px; font-family: inherit; }
.info { margin-top: 6px; font-size: 12.5px; color: #0f766e; font-weight: 600; }
.info.err { color: #b91c1c; }`
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus Tombol Suka (Like Toggle): Buat tombol <code>#btnLike</code> dengan penghitung <code>#likeCount</code>. Saat diklik, status berubah antara <code>Disukai ♥</code> (+1) dan <code>Suka ♡</code> (-1) sekaligus toggle class <code>aktif</code>.",
        hint: "Simpan <code>let sudahSuka = false; let jumlah = 12;</code> lalu balikkan <code>sudahSuka = !sudahSuka</code> di dalam handler klik.",
        solutionJs: `let sudahSuka = false;
let jumlah = 12;
const btn = document.querySelector("#btnLike");
const label = document.querySelector("#likeCount");

btn.addEventListener("click", () => {
  sudahSuka = !sudahSuka;
  jumlah += sudahSuka ? 1 : -1;
  btn.textContent = sudahSuka ? "♥ Disukai" : "♡ Suka";
  btn.classList.toggle("aktif", sudahSuka);
  label.textContent = \`\${jumlah} orang menyukai ini\`;
  console.log("Status suka:", sudahSuka, "| Total:", jumlah);
});`,
        solutionHtml: `<div class="card">
  <button id="btnLike" class="like-btn">♡ Suka</button>
  <span id="likeCount">12 orang menyukai ini</span>
</div>`,
        solutionCss: `.card { font-family: system-ui, sans-serif; display: flex; align-items: center; gap: 10px; padding: 14px; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; }
.like-btn { padding: 8px 14px; border-radius: 999px; border: 1px solid #cbd5e1; background: #fff; font-weight: 700; cursor: pointer; }
.like-btn.aktif { background: #fee2e2; border-color: #ef4444; color: #b91c1c; }
#likeCount { font-size: 13.5px; color: #475569; }`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Filter Pencarian Live: Diberikan daftar 5 kursus di HTML/JS, pasang event <code>input</code> pada kolom cari <code>#cari</code> untuk menyaring daftar secara real-time (tidak peka huruf besar/kecil) dan tampilkan jumlah hasil ditemukan.",
        hint: "Ubah kata kunci dan judul kursus ke <code>.toLowerCase()</code> lalu pakai <code>.includes(keyword)</code> di dalam fungsi <code>render(keyword)</code>.",
        solutionJs: `const kursus = [
  "Algoritma & Logika Dasar",
  "HTML & CSS Responsif",
  "JavaScript & Manipulasi DOM",
  "Python & Otomatisasi CSV",
  "Dasar Database & SQL"
];

const input = document.querySelector("#cari");
const list = document.querySelector("#hasil");
const meta = document.querySelector("#meta");

function render(q = "") {
  const key = q.trim().toLowerCase();
  const cocok = kursus.filter((k) => k.toLowerCase().includes(key));
  list.innerHTML = "";
  cocok.forEach((judul) => {
    const li = document.createElement("li");
    li.textContent = judul;
    list.appendChild(li);
  });
  meta.textContent = \`Menampilkan \${cocok.length} dari \${kursus.length} kursus\`;
}

input.addEventListener("input", () => render(input.value));
render();`,
        solutionHtml: `<div class="search-box">
  <input id="cari" type="search" placeholder="Cari kursus (mis. python, css)..." />
  <div id="meta" class="meta"></div>
  <ul id="hasil"></ul>
</div>`,
        solutionCss: `.search-box { font-family: system-ui, sans-serif; }
#cari { width: 100%; box-sizing: border-box; padding: 9px 11px; border: 1px solid #cbd5e1; border-radius: 9px; margin-bottom: 6px; }
.meta { font-size: 12px; color: #64748b; margin-bottom: 8px; }
ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 6px; }
li { padding: 8px 11px; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 13.5px; }`
      }
    ],
    quiz: [
      {
        q: "Kenapa btn.addEventListener('click', simpan()) merupakan bug di JavaScript?",
        options: [
          "Karena addEventListener hanya menerima event hover",
          "Karena tanda () langsung mengeksekusi simpan() saat halaman dimuat, bukan saat tombol diklik",
          "Karena nama fungsi tidak boleh dalam Bahasa Indonesia",
          "Karena harus memakai onclick"
        ],
        answer: 1,
        explain: "Pass referensi fungsi (simpan) atau bungkus dengan () => simpan() agar hanya dijalankan ketika event klik terjadi."
      },
      {
        q: "Event mana yang paling responsif untuk memperbarui hasil pencarian setiap kali pengguna mengetik satu huruf?",
        options: ["submit", "input", "load", "resize"],
        answer: 1,
        explain: "Event 'input' langsung terpanggil pada setiap perubahan isi kolom ketikan (termasuk mengetik, menghapus, atau paste)."
      },
      {
        "q": "Apa yang terjadi jika kita lupa memanggil e.preventDefault() pada event submit sebuah <form>?",
        "options": [
          "Form tidak bisa diketik",
          "Browser memuat ulang halaman secara bawaan sehingga state JavaScript hilang",
          "Console.log berhenti bekerja",
          "CSS halaman terhapus"
        ],
        "answer": 1,
        "explain": "e.preventDefault() menghentikan perilaku reload bawaan browser agar JavaScript bisa memproses form secara mulus."
      }
    ]
  },

  bab6: {
    duration: "50 menit",
    focus: "Arsitektur State → Render & Aplikasi Web Utuh",
    outcomes: [
      "Menerapkan pola arsitektur modern <strong>State → Render → Event → Update State</strong> seperti yang dipakai framework web profesional.",
      "Menggabungkan input form, manipulasi array, perhitungan dinamis, dan pembaruan DOM tanpa bug sinkronisasi tampilan.",
      "Membangun mini aplikasi web fungsional (To-Do List, Split Bill, dan Pencatat Pengeluaran) siap taruh di portofolio."
    ],
    mentalHtml: `
    <article class="mental-card">
      <h2>Arsitektur Aplikasi Web Modern: State → Render</h2>
      <p class="mental-lead">Pola yang sama dipakai oleh React, Vue, dan aplikasi produksi nyata:</p>
      <div class="flow-strip">
        <div class="flow-step"><strong>1. State (Data)</strong><span>Array <code>tugas</code> / <code>katalog</code></span></div>
        <span class="flow-arr">→</span>
        <div class="flow-step"><strong>2. Event</strong><span>User tambah / centang / hapus item</span></div>
        <span class="flow-arr">→</span>
        <div class="flow-step"><strong>3. render()</strong><span>Gambar ulang tampilan dari State</span></div>
      </div>
    </article>`,
    pitfalls: [
      {
        title: "Mengubah DOM manual di banyak tempat tanpa 1 sumber kebenaran (State)",
        wrong: `// Mengubah teks jumlah di 3 tempat terpisah saat tambah/hapus/toggle`,
        whyWrong: "Sangat mudah tidak sinkron (misal item sudah dihapus tapi angka total tidak ikut berkurang).",
        right: `// 1 array state + 1 fungsi render() yang selalu menggambar ulang dari state`,
        whyRight: "Satu sumber data (Single Source of Truth) menjamin tampilan selalu 100% cocok dengan data."
      },
      {
        title: "Mengizinkan form menambah data kosong atau nominal <= 0",
        wrong: `items.push({ nama: input.value }); // bisa masuk teks kosong ""`,
        whyWrong: "Pengguna bisa menekan Enter tanpa mengetik apa pun sehingga muncul baris kosong.",
        right: `const teks = input.value.trim();\nif (!teks) return;`,
        whyRight: "Selalu lakukan validasi .trim() dan pengecekan nilai sebelum mengubah state."
      }
    ],
    presets: [
      {
        label: "Proyek 3: Pencatat Pengeluaran Harian (State → Render)",
        js: `let pengeluaran = [
  { ket: "Kopi Pagi", nominal: 22000 },
  { ket: "Makan Siang", nominal: 38000 }
];

const form = document.querySelector("#txForm");
const ketInput = document.querySelector("#ket");
const nomInput = document.querySelector("#nom");
const listEl = document.querySelector("#txList");
const totalEl = document.querySelector("#txTotal");

function render() {
  listEl.innerHTML = "";
  const total = pengeluaran.reduce((s, x) => s + x.nominal, 0);
  totalEl.textContent = "Rp" + total.toLocaleString("id-ID");
  pengeluaran.forEach((item, idx) => {
    const li = document.createElement("li");
    const ketSpan = document.createElement("span");
    ketSpan.textContent = item.ket;
    const nomStrong = document.createElement("strong");
    nomStrong.textContent = "Rp" + item.nominal.toLocaleString("id-ID");
    const del = document.createElement("button");
    del.textContent = "×";
    del.className = "del";
    del.addEventListener("click", () => { pengeluaran.splice(idx, 1); render(); });
    li.append(ketSpan, nomStrong, del);
    listEl.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const ket = ketInput.value.trim();
  const nominal = Number(nomInput.value);
  if (!ket || nominal <= 0) return;
  pengeluaran.push({ ket, nominal });
  ketInput.value = "";
  nomInput.value = "";
  render();
});

render();`,
        html: `<div class="app">
  <div class="top"><span>Total Hari Ini</span><strong id="txTotal">Rp0</strong></div>
  <form id="txForm" class="row">
    <input id="ket" placeholder="Keterangan..." required />
    <input id="nom" type="number" min="500" placeholder="Rp" required />
    <button type="submit">+</button>
  </form>
  <ul id="txList"></ul>
</div>`,
        css: `.app { font-family: system-ui, sans-serif; }
.top { display: flex; justify-content: space-between; align-items: center; padding: 12px 14px; background: #0f766e; color: #fff; border-radius: 10px; margin-bottom: 10px; }
.row { display: grid; grid-template-columns: 1fr 90px 38px; gap: 6px; margin-bottom: 10px; }
input { padding: 8px; border: 1px solid #cbd5e1; border-radius: 8px; }
button[type="submit"] { border: none; border-radius: 8px; background: #0f766e; color: #fff; font-weight: 800; font-size: 16px; cursor: pointer; }
ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 6px; }
li { display: flex; align-items: center; gap: 8px; padding: 8px 10px; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 13.5px; }
li span { flex: 1; }
.del { border: none; background: #fee2e2; color: #b91c1c; border-radius: 6px; width: 24px; height: 24px; cursor: pointer; font-weight: 700; }`
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus Filter Status To-Do: Tambahkan 2 tombol filter (<code>Semua</code> dan <code>Belum Selesai</code>) pada daftar tugas sehingga pengguna bisa menyaring tampilan tanpa menghapus data asli di state.",
        hint: "Simpan <code>let filterAktif = \"semua\"</code>, lalu di dalam <code>render()</code> saring <code>const tampil = filterAktif === \"belum\" ? tugas.filter(t => !t.selesai) : tugas;</code>.",
        solutionJs: `let tugas = [
  { teks: "Selesaikan Modul 03", selesai: true },
  { teks: "Latihan Filter State", selesai: false },
  { teks: "Lanjut ke Modul 04 Python", selesai: false }
];
let modeFilter = "semua";

const listEl = document.querySelector("#list");
const btnSemua = document.querySelector("#fSemua");
const btnBelum = document.querySelector("#fBelum");

function render() {
  const data = modeFilter === "belum" ? tugas.filter((t) => !t.selesai) : tugas;
  listEl.innerHTML = "";
  data.forEach((item) => {
    const li = document.createElement("li");
    li.className = item.selesai ? "done" : "";
    li.textContent = (item.selesai ? "✓ " : "○ ") + item.teks;
    li.addEventListener("click", () => { item.selesai = !item.selesai; render(); });
    listEl.appendChild(li);
  });
  btnSemua.classList.toggle("on", modeFilter === "semua");
  btnBelum.classList.toggle("on", modeFilter === "belum");
}

btnSemua.addEventListener("click", () => { modeFilter = "semua"; render(); });
btnBelum.addEventListener("click", () => { modeFilter = "belum"; render(); });
render();`,
        solutionHtml: `<div class="box">
  <div class="tabs"><button id="fSemua" class="tab on">Semua</button><button id="fBelum" class="tab">Belum Selesai</button></div>
  <ul id="list"></ul>
</div>`,
        solutionCss: `.box { font-family: system-ui, sans-serif; }
.tabs { display: flex; gap: 6px; margin-bottom: 10px; }
.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #fff; border-radius: 999px; font-weight: 600; cursor: pointer; font-size: 12.5px; }
.tab.on { background: #0f766e; color: #fff; border-color: #0f766e; }
ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 6px; }
li { padding: 9px 12px; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px; cursor: pointer; font-size: 13.5px; }
li.done { background: #dcfce7; text-decoration: line-through; color: #166534; }`
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Akhir Modul 03 — Mini Keranjang Belanja Interaktif: Tampilkan 3 produk dengan tombol <code>+</code> dan <code>-</code> untuk mengubah jumlah beli masing-masing, lalu hitung otomatis total item dan total harga rupiah secara real-time.",
        hint: "Simpan array <code>produk</code> dengan properti <code>qty: 0</code>. Setiap tombol <code>+</code>/<code>-</code> mengubah <code>item.qty</code> (minimal 0) lalu memanggil <code>render()</code>.",
        solutionJs: `const katalog = [
  { nama: "Kopi Susu", harga: 22000, qty: 1 },
  { nama: "Roti Bakar", harga: 18000, qty: 0 },
  { nama: "Matcha Latte", harga: 28000, qty: 0 }
];

const listEl = document.querySelector("#cartList");
const sumEl = document.querySelector("#summary");

function render() {
  listEl.innerHTML = "";
  let totalItem = 0;
  let totalHarga = 0;

  katalog.forEach((p) => {
    totalItem += p.qty;
    totalHarga += p.qty * p.harga;

    const row = document.createElement("div");
    row.className = "row";

    const info = document.createElement("div");
    const namaEl = document.createElement("strong");
    namaEl.textContent = p.nama;
    const hargaEl = document.createElement("small");
    hargaEl.textContent = "Rp" + p.harga.toLocaleString("id-ID");
    info.append(namaEl, hargaEl);

    const ctrl = document.createElement("div");
    ctrl.className = "ctrl";

    const minBtn = document.createElement("button");
    minBtn.textContent = "-";
    minBtn.addEventListener("click", () => { if (p.qty > 0) { p.qty--; render(); } });

    const qtySpan = document.createElement("span");
    qtySpan.textContent = p.qty;

    const plusBtn = document.createElement("button");
    plusBtn.textContent = "+";
    plusBtn.addEventListener("click", () => { p.qty++; render(); });

    ctrl.append(minBtn, qtySpan, plusBtn);
    row.append(info, ctrl);
    listEl.appendChild(row);
  });

  sumEl.textContent = \`\${totalItem} item · Total Rp\${totalHarga.toLocaleString("id-ID")}\`;
}

render();`,
        solutionHtml: `<div class="shop">
  <h3>Keranjang Kafe Mini</h3>
  <div id="cartList" class="list"></div>
  <div id="summary" class="sum">0 item · Total Rp0</div>
</div>`,
        solutionCss: `.shop { font-family: system-ui, sans-serif; }
h3 { margin: 0 0 10px; font-size: 16px; }
.list { display: grid; gap: 8px; margin-bottom: 12px; }
.row { display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; }
.row strong { display: block; font-size: 14px; }
.row small { color: #64748b; font-size: 12px; }
.ctrl { display: flex; align-items: center; gap: 8px; }
.ctrl button { width: 28px; height: 28px; border-radius: 7px; border: 1px solid #cbd5e1; background: #f8fafc; font-weight: 700; cursor: pointer; }
.ctrl span { min-width: 18px; text-align: center; font-weight: 700; }
.sum { padding: 11px 14px; border-radius: 10px; background: #0f766e; color: #fff; font-weight: 700; text-align: center; font-size: 14px; }`
      }
    ],
    quiz: [
      {
        q: "Apa inti pola 'Single Source of Truth' (State → Render) pada aplikasi web interaktif?",
        options: [
          "Menyimpan data di dalam teks tombol HTML saja",
          "Menyimpan seluruh data di variabel/array state, lalu selalu memperbarui tampilan lewat satu fungsi render()",
          "Menulis ulang file HTML setiap kali klik",
          "Menghindari penggunaan array di JavaScript"
        ],
        answer: 1,
        explain: "Pola State → Render adalah fondasi utama React, Vue, dan aplikasi web modern agar UI selalu sinkron dengan data."
      },
      {
        q: "Mengapa kita perlu menulis const teks = input.value.trim(); if (!teks) return; sebelum menambah item baru?",
        options: [
          "Agar teks otomatis berubah menjadi angka",
          "Agar input kosong atau spasi saja tidak masuk sebagai data sampah ke dalam state",
          "Karena JavaScript melarang tanda spasi",
          "Untuk menghapus elemen input dari halaman"
        ],
        answer: 1,
        explain: "Validasi input di awal menjaga integritas state dan pengalaman pengguna."
      },
      {
        "q": "Jika sebuah aplikasi To-Do menyaring tampilan memakai tombol \"Belum Selesai\", bagaimana cara terbaik melakukannya?",
        "options": [
          "Menghapus permanen item selesai dari array asli",
          "Menyimpan mode filter di state lalu menyaring dengan .filter() saat render() tanpa menghapus data asli",
          "Membuat 2 halaman HTML terpisah",
          "Menyembunyikan seluruh halaman"
        ],
        "answer": 1,
        "explain": "Menyaring saat render() menjaga data asli tetap utuh saat pengguna kembali memilih filter \"Semua\"."
      }
    ]
  }
};
