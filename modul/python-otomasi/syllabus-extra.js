/**
 * syllabus-extra.js — Pengayaan Silabus Praktis (RPS + Bootcamp) Modul 04: Python & Otomatisasi Dasar
 * Semua preset & solusi Level 2–3 dirancang 100% kompatibel dengan Python 3 standar (CPython 3.12)
 * maupun py-engine.js bawaan browser.
 */

export const SYLLABUS_EXTRA_M4 = {
  bab1: {
    duration: "30 menit",
    focus: "Variabel, Konversi Tipe & Format f-String",
    outcomes: [
      "Menulis skrip Python 3 bersih tanpa titik koma dengan penamaan <code>snake_case</code>.",
      "Mengonversi tipe data memakai <code>int()</code>, <code>float()</code>, dan <code>str()</code> serta membedakan <code>/</code>, <code>//</code>, dan <code>%</code>.",
      "Memformat angka uang, persentase, dan tabel rapi memakai <code>f-string</code> (<code>:,.0f</code>, <code>:.1f</code>, <code>:&lt;12</code>)."
    ],
    pitfalls: [
      {
        title: "Menggabungkan str dan int langsung dengan '+'",
        wrong: `umur = 21\nprint("Umur saya: " + umur)  # TypeError!`,
        whyWrong: "Berbeda dari JavaScript, Python menolak menjumlahkan str + int secara implisit.",
        right: `umur = 21\nprint(f"Umur saya: {umur}")`,
        whyRight: "Gunakan f-string (paling bersih) atau str(umur) untuk menggabungkan teks dan angka."
      },
      {
        title: "Lupa huruf 'f' di depan tanda kutip",
        wrong: `nama = "Rani"\nprint("Halo, {nama}!")  # mencetak literal {nama}`,
        whyWrong: "Tanpa prefiks f, kurung kurawal dianggap teks biasa.",
        right: `nama = "Rani"\nprint(f"Halo, {nama}!")`,
        whyRight: "Tambahkan huruf f tepat sebelum tanda kutip pembuka."
      }
    ],
    presets: [
      {
        name: "Kasus Nyata: Kalkulator Estimasi Biaya Listrik",
        code: `daya_watt = 450
jam_per_hari = 8
hari = 30
tarif_per_kwh = 1445

total_kwh = (daya_watt * jam_per_hari * hari) / 1000
biaya_bulanan = total_kwh * tarif_per_kwh

print("=== ESTIMASI LISTRIK AC/PC ===")
print(f"Konsumsi bulanan : {total_kwh:.1f} kWh")
print(f"Estimasi biaya   : Rp{biaya_bulanan:,.0f}")`,
        files: {}
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus Konversi Kurs & Biaya Admin: Diberikan <code>usd = 125</code>, <code>kurs = 16200</code>, dan biaya admin <code>1.5%</code>. Hitung nominal rupiah kotor, biaya admin, dan rupiah bersih yang diterima dalam format <code>Rp...</code> rapi.",
        hint: "Hitung <code>kotor = usd * kurs</code>, <code>admin = kotor * 0.015</code>, dan <code>bersih = kotor - admin</code>.",
        solutionCode: `usd = 125
kurs = 16200
persen_admin = 1.5

kotor = usd * kurs
admin = kotor * (persen_admin / 100)
bersih = kotor - admin

print(f"Nominal USD   : \${usd:,.2f}")
print(f"Rupiah Kotor  : Rp{kotor:,.0f}")
print(f"Admin (1.5%)  : Rp{admin:,.0f}")
print(f"Bersih Terima : Rp{bersih:,.0f}")`,
        solutionFiles: {}
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Pembagi Waktu & Sisa Hari: Diberikan <code>total_menit = 2050</code>. Hitung jumlah <code>hari</code> (1 hari = 1440 menit), sisa <code>jam</code>, dan sisa <code>menit</code> memakai operator <code>//</code> dan <code>%</code>, lalu tampilkan ringkasannya.",
        hint: "<code>hari = total_menit // 1440</code>, <code>sisa = total_menit % 1440</code>, lalu <code>jam = sisa // 60</code> dan <code>menit = sisa % 60</code>.",
        solutionCode: `total_menit = 2050

hari = total_menit // 1440
sisa = total_menit % 1440
jam = sisa // 60
menit = sisa % 60

print(f"Total waktu : {total_menit:,} menit")
print(f"Konversi    : {hari} hari, {jam} jam, {menit} menit")`,
        solutionFiles: {}
      }
    ],
    quiz: [
      {
        q: "Apa yang terjadi saat menjalankan kode Python: total = 100; print('Total: ' + total)?",
        options: [
          "Mencetak 'Total: 100'",
          "Menimbulkan TypeError karena Python tidak menggabungkan str dan int dengan '+'",
          "Mencetak 'Total: total'",
          "Menghasilkan angka 100"
        ],
        answer: 1,
        explanation: "Di Python, gabungkan str dan angka memakai f-string (f'Total: {total}') atau konversi str(total)."
      },
      {
        q: "Apa hasil dari format f-string f'{1500000:,.0f}'?",
        options: ["1500000", "1,500,000", "1.500.000,0", "1500000.0"],
        answer: 1,
        explanation: "Spesifikasi ',.0f' memberi pemisah koma ribuan dengan 0 digit desimal."
      }
    ]
  },

  bab2: {
    duration: "35 menit",
    focus: "Aturan Bisnis, Loop range() & Akumulasi",
    outcomes: [
      "Menyusun logika keputusan multi-syarat dengan <code>if/elif/else</code> dan rentang berantai Python (<code>75 &lt;= skor &lt;= 100</code>).",
      "Menggunakan <code>for</code>, <code>while</code>, <code>break</code>, dan <code>continue</code> untuk menyaring serta menyimulasikan alur berulang.",
      "Mendeteksi kesalahan indentasi (<code>IndentationError</code>) dan batas eksklusif pada <code>range()</code>."
    ],
    pitfalls: [
      {
        title: "Lupa batas atas range(1, 10) tidak menyertakan angka 10",
        wrong: `for i in range(1, 10):\n    print(i)  # berhenti di 9!`,
        whyWrong: "Parameter stop di range() bersifat eksklusif (berhenti sebelum angka tersebut).",
        right: `for i in range(1, 11):\n    print(i)  # 1 sampai 10`,
        whyRight: "Untuk menyertakan angka N, tulis range(1, N + 1)."
      },
      {
        title: "Baris terakhir tidak sejajar indentasinya",
        wrong: `if nilai >= 75:\n    status = "Lulus"\n  print(status)  # IndentationError!`,
        whyWrong: "Python menentukan cakupan blok semata-mata dari jumlah spasi indentasi.",
        right: `if nilai >= 75:\n    status = "Lulus"\n    print(status)`,
        whyRight: "Gunakan konsisten 4 spasi per tingkat blok."
      }
    ],
    presets: [
      {
        name: "Kasus Nyata: Simulasi Bunga Tabungan Majemuk",
        code: `saldo = 2000000
bunga_tahun = 0.06
tahun_simulasi = 5

print(f"Modal awal: Rp{saldo:,.0f}")
for tahun in range(1, tahun_simulasi + 1):
    bunga = saldo * bunga_tahun
    saldo += bunga
    print(f"Tahun {tahun}: bunga Rp{bunga:>9,.0f} -> saldo Rp{saldo:>11,.0f}")`,
        files: {}
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Kasus Validasi Batas Coba PIN: Diberikan daftar percobaan <code>percobaan = ['1111', '2222', '4829', '9999']</code> dan <code>pin_benar = '4829'</code>. Loop tiap percobaan, hentikan segera dengan <code>break</code> begitu PIN cocok, dan tampilkan di percobaan ke berapa berhasil masuk.",
        hint: "Gunakan <code>for idx, pin in enumerate(percobaan, start=1):</code> lalu cek <code>if pin == pin_benar: ... break</code>.",
        solutionCode: `pin_benar = "4829"
percobaan = ["1111", "2222", "4829", "9999"]
berhasil = False

for ke, pin in enumerate(percobaan, start=1):
    if pin == pin_benar:
        print(f"Percobaan #{ke}: PIN benar! Akses dibuka.")
        berhasil = True
        break
    else:
        print(f"Percobaan #{ke}: PIN '{pin}' salah.")

if not berhasil:
    print("Akun terkunci sementara.")`,
        solutionFiles: {}
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Tabel Diskon Grosir: Buat tabel harga grosir untuk jumlah pembelian <code>5, 10, 15, 20, 25, 30</code> unit (<code>harga_satuan = 35000</code>). Diskon 0% (&lt;10), 10% (10–19), 20% (&gt;=20). Cetak tabel sejajar rapi dengan f-string.",
        hint: "Gunakan <code>for qty in range(5, 31, 5):</code> dan tentukan <code>diskon</code> memakai <code>if/elif/else</code>.",
        solutionCode: `harga_satuan = 35000

print("Qty | Diskon | Total Bayar")
print("-" * 30)
for qty in range(5, 31, 5):
    if qty >= 20:
        diskon = 0.20
    elif qty >= 10:
        diskon = 0.10
    else:
        diskon = 0.0
    total = qty * harga_satuan * (1 - diskon)
    print(f"{qty:>3} | {diskon * 100:>5.0f}% | Rp{total:>10,.0f}")`,
        solutionFiles: {}
      }
    ],
    quiz: [
      {
        q: "Apa fungsi kata kunci 'continue' di dalam perulangan for?",
        options: [
          "Menghentikan seluruh loop secara permanen",
          "Melewati sisa baris pada iterasi saat ini dan langsung lanjut ke iterasi berikutnya",
          "Mengulang loop dari awal indeks 0",
          "Menghapus variabel penghitung"
        ],
        answer: 1,
        explanation: "continue melompati item saat ini (misal data kosong/tidak valid), sedangkan break menghentikan seluruh loop."
      },
      {
        q: "Apakah perbandingan berantai 75 <= nilai <= 100 sah di Python?",
        options: [
          "Ya, itu sintaks resmi Python yang setara dengan nilai >= 75 and nilai <= 100",
          "Tidak, selalu menghasilkan SyntaxError",
          "Hanya boleh untuk teks",
          "Hanya bekerja di dalam fungsi def"
        ],
        answer: 0,
        explanation: "Chained comparison adalah salah satu fitur khas Python yang membuat pengecekan rentang angka sangat mudah dibaca."
      }
    ]
  },

  bab3: {
    duration: "40 menit",
    focus: "Dictionary Aggregator, Comprehension & Fungsi Bersih",
    outcomes: [
      "Menggunakan <strong>Dictionary</strong> + <code>.get(kunci, 0)</code> untuk menghitung frekuensi dan mengelompokkan data per kategori.",
      "Mengolah koleksi secara ringkas dengan <strong>List Comprehension</strong> serta <code>sum()</code>, <code>min()</code>, <code>max()</code>, dan <code>sorted()</code>.",
      "Merancang fungsi <code>def</code> yang menerima parameter default dan mengembalikan nilai terstruktur."
    ],
    mentalHtml: `
    <article class="mental-card">
      <h2>Kapan Pakai List <code>[]</code> vs Dictionary <code>{}</code>?</h2>
      <div class="micro-table-wrap">
        <table class="micro-table">
          <thead><tr><th>Struktur</th><th>Cara Akses</th><th>Paling Cocok Untuk</th></tr></thead>
          <tbody>
            <tr><td><code>list = [80, 92, 74]</code></td><td>Nomor indeks <code>list[0]</code></td><td>Daftar berurutan (skor, antrean, daftar nama)</td></tr>
            <tr><td><code>dict = {"kopi": 22000}</code></td><td>Nama kunci <code>dict["kopi"]</code></td><td>Profil objek, rekap total per kategori/cabang</td></tr>
          </tbody>
        </table>
      </div>
    </article>`,
    pitfalls: [
      {
        title: "KeyError karena langsung menambah d[kunci] += 1 tanpa cek",
        wrong: `hitung = {}\nhitung["kopi"] += 1  # KeyError: 'kopi'`,
        whyWrong: "Kunci 'kopi' belum pernah dibuat di dalam dictionary hitung.",
        right: `hitung = {}\nhitung["kopi"] = hitung.get("kopi", 0) + 1`,
        whyRight: "Pola .get(kunci, 0) + 1 adalah idiom standar Python untuk menghitung frekuensi atau akumulasi."
      },
      {
        title: "Lupa return di dalam fungsi def",
        wrong: `def kuadrat(x):\n    hasil = x * x\nprint(kuadrat(4))  # None!`,
        whyWrong: "Fungsi Python tanpa return otomatis mengembalikan None.",
        right: `def kuadrat(x):\n    return x * x`,
        whyRight: "Selalu gunakan return bila hasil fungsi akan dicetak atau diolah di luar fungsi."
      }
    ],
    presets: [
      {
        name: "Kasus Nyata: Rekap Penjualan per Cabang (Dict Aggregator)",
        code: `transaksi = [
    {"cabang": "Jakarta", "omzet": 420000},
    {"cabang": "Bandung", "omzet": 310000},
    {"cabang": "Jakarta", "omzet": 530000},
    {"cabang": "Surabaya", "omzet": 290000},
    {"cabang": "Bandung", "omzet": 240000},
]

rekap = {}
for tx in transaksi:
    kota = tx["cabang"]
    rekap[kota] = rekap.get(kota, 0) + tx["omzet"]

for kota, total in sorted(rekap.items(), key=lambda x: x[1], reverse=True):
    print(f"{kota:<10} : Rp{total:>10,.0f}")`,
        files: {}
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Kasus Inventaris Toko: Diberikan list <code>produk = [{'nama': 'Kopi', 'stok': 12}, {'nama': 'Susu', 'stok': 3}, {'nama': 'Gula', 'stok': 2}, {'nama': 'Teh', 'stok': 18}]</code>. Buat list comprehension untuk mengambil nama produk dengan <code>stok &lt; 5</code> dan cetak peringatan restock.",
        hint: "Tulis <code>menipis = [p['nama'] for p in produk if p['stok'] < 5]</code>.",
        solutionCode: `produk = [
    {"nama": "Kopi", "stok": 12},
    {"nama": "Susu", "stok": 3},
    {"nama": "Gula", "stok": 2},
    {"nama": "Teh", "stok": 18},
]

menipis = [p["nama"] for p in produk if p["stok"] < 5]
total_stok = sum(p["stok"] for p in produk)

print(f"Total seluruh stok : {total_stok} unit")
print(f"Perlu restock (<5) : {', '.join(menipis)}")`,
        solutionFiles: {}
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Sistem Voting & Pemenang Otomatis: Diberikan list suara <code>suara = ['Python', 'JS', 'Python', 'SQL', 'JS', 'Python', 'SQL', 'Python']</code>. Buat fungsi <code>hitung_voting(daftar_suara)</code> yang mengembalikan dictionary rekap, lalu cetak peringkat dan pemenang terbanyak.",
        hint: "Di dalam fungsi pakai <code>rekap[s] = rekap.get(s, 0) + 1</code>, lalu urutkan <code>rekap.items()</code> dengan <code>sorted(..., key=lambda x: x[1], reverse=True)</code>.",
        solutionCode: `def hitung_voting(daftar_suara):
    rekap = {}
    for pilihan in daftar_suara:
        rekap[pilihan] = rekap.get(pilihan, 0) + 1
    return rekap

suara = ["Python", "JS", "Python", "SQL", "JS", "Python", "SQL", "Python"]
hasil = hitung_voting(suara)
peringkat = sorted(hasil.items(), key=lambda x: x[1], reverse=True)

print("=== HASIL VOTING TOPIK WORKSHOP ===")
for idx, (topik, jumlah) in enumerate(peringkat, start=1):
    persen = (jumlah / len(suara)) * 100
    print(f"{idx}. {topik:<8} : {jumlah} suara ({persen:.1f}%)")

print(f"Topik terpilih: {peringkat[0][0]}")`,
        solutionFiles: {}
      }
    ],
    quiz: [
      {
        q: "Apa hasil dari ekspresi sum(x['qty'] for x in [{'qty': 2}, {'qty': 5}, {'qty': 3}])?",
        options: ["[2, 5, 3]", "10", "3", "Error"],
        answer: 1,
        explanation: "Generator expression di dalam sum() menjumlahkan 2 + 5 + 3 = 10 secara ringkas dan hemat memori."
      },
      {
        q: "Method dictionary apa yang mengembalikan pasangan (kunci, nilai) agar mudah di-loop sebagai for k, v in ...?",
        options: [".keys()", ".values()", ".items()", ".get()"],
        answer: 2,
        explanation: ".items() mengembalikan pasangan tuple (kunci, nilai) untuk setiap entri dictionary."
      }
    ]
  },

  bab4: {
    duration: "35 menit",
    focus: "Data Cleaning, Parsing & Normalisasi String",
    outcomes: [
      "Membersihkan data kotor (spasi berlebih, kapitalisasi acak, simbol tak perlu) dengan <em>method chaining</em> string.",
      "Mengekstrak kolom informasi dari teks semi-terstruktur menggunakan <code>.split()</code> dan <code>.replace()</code>.",
      "Menerapkan validasi sederhana (<code>in</code>, <code>.startswith()</code>, <code>.isdigit()</code>) untuk menyaring data bermasalah."
    ],
    pitfalls: [
      {
        title: "Mengira method string mengubah variabel aslinya (String bersifat Immutable)",
        wrong: `nama = "  rani  "\nnama.strip()\nprint(nama)  # masih ada spasi!`,
        whyWrong: "String di Python tidak bisa diubah di tempat; .strip() mengembalikan string BARU.",
        right: `nama = "  rani  "\nnama = nama.strip().title()\nprint(nama)  # 'Rani'`,
        whyRight: "Selalu simpan kembali hasil method string ke variabel."
      },
      {
        title: "Membandingkan teks tanpa menyamakan huruf besar/kecil",
        wrong: `if "python" == "Python":  # False!`,
        whyWrong: "Perbandingan string peka terhadap kapitalisasi (case-sensitive).",
        right: `if teks.strip().lower() == "python":`,
        whyRight: "Normalkan dulu dengan .strip().lower() sebelum membandingkan atau mengelompokkan."
      }
    ],
    presets: [
      {
        name: "Kasus Nyata: Normalisasi Nomor HP & Format WA",
        code: `nomor_mentah = [
    " 0812-3456-7890 ",
    "+62 813 9988 7766",
    "0857.1122.3344",
    "nomor-salah-abc"
]

for raw in nomor_mentah:
    bersih = raw.strip().replace("-", "").replace(" ", "").replace(".", "")
    if bersih.startswith("0"):
        bersih = "62" + bersih[1:]
    elif bersih.startswith("+"):
        bersih = bersih[1:]

    if bersih.isdigit() and len(bersih) >= 10:
        print(f"[OK]    {raw.strip():<20} -> https://wa.me/{bersih}")
    else:
        print(f"[SKIP]  {raw.strip():<20} -> format tidak valid")`,
        files: {}
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Studi Kasus Ekstrak Domain Email: Diberikan daftar <code>emails = ['  Rani@Kampus.ac.id ', 'bima@GMAIL.com', 'citra@kampus.ac.id', 'doni@gmail.com']</code>. Bersihkan, ambil bagian domain setelah <code>@</code>, lalu hitung jumlah pengguna per domain memakai dictionary.",
        hint: "Gunakan <code>domain = e.strip().lower().split('@')[1]</code> lalu akumulasi ke dictionary <code>per_domain</code>.",
        solutionCode: `emails = [
    "  Rani@Kampus.ac.id ",
    "bima@GMAIL.com",
    "citra@kampus.ac.id",
    "doni@gmail.com"
]

per_domain = {}
for e in emails:
    bersih = e.strip().lower()
    domain = bersih.split("@")[1]
    per_domain[domain] = per_domain.get(domain, 0) + 1

for dom, jml in sorted(per_domain.items(), key=lambda x: x[1], reverse=True):
    print(f"{dom:<15} : {jml} pengguna")`,
        solutionFiles: {}
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Pembuat Slug URL Otomatis: Buat fungsi <code>buat_slug(judul)</code> yang mengubah judul artikel kotor seperti <code>'  Belajar Python 3: Otomatisasi File!  '</code> menjadi slug URL bersih <code>'belajar-python-3-otomatisasi-file'</code> (hapus tanda <code>:</code>, <code>!</code>, <code>?</code>, <code>,</code> lalu ubah spasi menjadi <code>-</code>).",
        hint: "Rangkai <code>.strip().lower()</code>, hapus tanda baca dengan loop <code>.replace(tanda, '')</code>, lalu <code>'-'.join(teks.split())</code> agar spasi ganda ikut rapi.",
        solutionCode: `def buat_slug(judul):
    teks = judul.strip().lower()
    for tanda in [":", "!", "?", ",", "."]:
        teks = teks.replace(tanda, "")
    return "-".join(teks.split())

daftar_judul = [
    "  Belajar Python 3: Otomatisasi File!  ",
    "Cara Cepat  Memahami   CSS Grid?",
    "Panduan Praktis, Dari Nol ke Web."
]

for j in daftar_judul:
    print(f"{j.strip()} -> /artikel/{buat_slug(j)}")`,
        solutionFiles: {}
      }
    ],
    quiz: [
      {
        q: "Mengapa '-'.join(teks.split()) lebih baik daripada teks.replace(' ', '-') saat membuat slug dari 'halo   dunia'?",
        options: [
          "Karena .replace() tidak mendukung tanda hubung",
          "Karena .split() tanpa argumen otomatis memecah spasi ganda menjadi satu, sehingga tidak menghasilkan 'halo---dunia'",
          "Karena .join() otomatis menghapus angka",
          "Keduanya menghasilkan output yang selalu sama"
        ],
        answer: 1,
        explanation: ".split() tanpa argumen membuang spasi berlebih sekaligus di awal, akhir, maupun di tengah teks."
      },
      {
        q: "Jika s = 'python', lalu kita jalankan s.upper() tanpa menugaskannya kembali, apa isi variabel s?",
        options: ["'PYTHON'", "'Python'", "'python'", "None"],
        answer: 2,
        explanation: "String bersifat immutable (tidak berubah di tempat). Kita wajib menulis s = s.upper() untuk memperbarui s."
      }
    ]
  },

  bab5: {
    duration: "40 menit",
    focus: "ETL File Virtual (Extract–Transform–Load) & Validasi Baris",
    outcomes: [
      "Menerapkan pola <strong>ETL Mini</strong>: membaca file mentah (Extract), membersihkan & menghitung (Transform), lalu menulis file laporan (Load).",
      "Menangani baris kosong atau data rusak di file CSV dengan aman menggunakan <code>continue</code> dan <code>try/except</code>.",
      "Mengunduh langsung file hasil otomatisasi (<code>.txt</code>/<code>.csv</code>) dari panel File Output."
    ],
    mentalHtml: `
    <article class="mental-card">
      <h2>Pola 3 Langkah Otomatisasi File (ETL Mini)</h2>
      <div class="flow-strip">
        <div class="flow-step"><strong>1. Extract (Baca)</strong><span><code>with open("data.csv", "r")</code></span></div>
        <span class="flow-arr">→</span>
        <div class="flow-step"><strong>2. Transform (Olah)</strong><span><code>.strip()</code>, <code>.split(",")</code>, hitung total</span></div>
        <span class="flow-arr">→</span>
        <div class="flow-step"><strong>3. Load (Tulis)</strong><span><code>with open("laporan.txt", "w")</code></span></div>
      </div>
    </article>`,
    pitfalls: [
      {
        title: "Crash karena ada baris kosong atau kolom angka rusak di CSV",
        wrong: `for baris in baris_list[1:]:\n    nama, qty = baris.split(",")\n    total += int(qty)  # ValueError jika baris kosong/rusak!`,
        whyWrong: "Data CSV dari dunia nyata sering punya baris kosong di akhir atau typo angka.",
        right: `for baris in baris_list[1:]:\n    if not baris.strip():\n        continue\n    try:\n        nama, qty = baris.split(",")\n        total += int(qty)\n    except ValueError:\n        print("Lewati baris rusak:", baris)`,
        whyRight: "Kombinasi pengecekan baris kosong + try/except membuat skrip otomatisasi tangguh."
      }
    ],
    presets: [
      {
        name: "Kasus Nyata: Pembersih CSV Kotor -> CSV Bersih (ETL)",
        code: `with open("peserta_kotor.csv", "r") as f:
    baris_list = f.read().splitlines()

bersih_rows = ["nama,email,divisi"]
dilewati = 0

for baris in baris_list[1:]:
    if not baris.strip():
        continue
    kolom = baris.split(",")
    if len(kolom) != 3:
        dilewati += 1
        continue
    nama = kolom[0].strip().title()
    email = kolom[1].strip().lower()
    divisi = kolom[2].strip().upper()
    if "@" not in email:
        dilewati += 1
        continue
    bersih_rows.append(f"{nama},{email},{divisi}")

hasil_csv = "\\n".join(bersih_rows) + "\\n"
with open("peserta_bersih.csv", "w") as out:
    out.write(hasil_csv)

print(f"Berhasil dibersihkan : {len(bersih_rows) - 1} baris")
print(f"Baris rusak dilewati : {dilewati} baris")
print("Cek 'peserta_bersih.csv' di tab File Output!")`,
        files: {
          "peserta_kotor.csv": `nama,email,divisi
  rani putri , RANI@Kantor.id , produk
bima sakti,bima-bukan-email,tech
  CITRA dewi,citra@kantor.id,  design
,baris-rusak
  doni pratama , doni@kantor.id , tech`
        }
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Kasus Audit Stok Gudang: Baca <code>stok_gudang.csv</code>, cari semua barang yang <code>stok &lt;= minimum</code>, hitung berapa unit perlu dipesan (<code>minimum * 2 - stok</code>), lalu tulis daftar pesanan ke file <code>order_restock.txt</code>.",
        hint: "Ubah kolom stok & minimum ke <code>int()</code>, cek <code>if stok <= minimum:</code>, lalu tulis ke <code>order_restock.txt</code>.",
        solutionCode: `with open("stok_gudang.csv", "r") as f:
    baris_list = f.read().strip().splitlines()

pesanan = ["=== DAFTAR ORDER RESTOCK ==="]
total_item = 0

for baris in baris_list[1:]:
    nama, stok_s, min_s = baris.split(",")
    stok = int(stok_s)
    minimum = int(min_s)
    if stok <= minimum:
        beli = (minimum * 2) - stok
        total_item += 1
        pesanan.append(f"- {nama:<14} | Stok: {stok:>2} (Min {minimum:>2}) -> Pesan {beli} unit")

pesanan.append(f"Total jenis barang di-order: {total_item}")
teks = "\\n".join(pesanan) + "\\n"

with open("order_restock.txt", "w") as out:
    out.write(teks)

print(teks)`,
        solutionFiles: {
          "stok_gudang.csv": `barang,stok,minimum
Kertas A4,4,10
Tinta Hitam,15,5
Pulpen Gel,3,8
Map Folder,20,10
Spidol Papan,2,6`
        }
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Mini Konversi Log ke Laporan Statistik Level: Baca <code>log_app.txt</code>, hitung jumlah kejadian untuk masing-masing level (<code>INFO</code>, <code>WARN</code>, <code>ERROR</code>) dengan dictionary, lalu tulis ringkasan + daftar semua <code>ERROR</code> ke <code>audit_log.txt</code>.",
        hint: "Ekstrak level di antara <code>[</code> dan <code>]</code> atau cek dengan <code>if '[ERROR]' in b:</code>, simpan hitungan ke dict <code>hitung</code>.",
        solutionCode: `with open("log_app.txt", "r") as f:
    baris_list = f.read().strip().splitlines()

hitung = {"INFO": 0, "WARN": 0, "ERROR": 0}
daftar_error = []

for baris in baris_list:
    for lvl in ["INFO", "WARN", "ERROR"]:
        if f"[{lvl}]" in baris:
            hitung[lvl] += 1
            if lvl == "ERROR":
                daftar_error.append(baris)
            break

hasil = ["=== AUDIT LOG APLIKASI ==="]
for lvl, jml in hitung.items():
    hasil.append(f"- {lvl:<5} : {jml} baris")
hasil.append("\\nDetail Error:")
for idx, err in enumerate(daftar_error, start=1):
    hasil.append(f"{idx}. {err}")

laporan = "\\n".join(hasil) + "\\n"
with open("audit_log.txt", "w") as out:
    out.write(laporan)

print(laporan)`,
        solutionFiles: {
          "log_app.txt": `09:00 [INFO] Layanan dimulai
09:05 [WARN] Latensi API 920ms
09:10 [ERROR] Pembayaran #441 gagal: koneksi putus
09:12 [INFO] Retry pembayaran #441 berhasil
09:18 [ERROR] Gagal kirim email notifikasi
09:20 [INFO] Healthcheck OK`
        }
      }
    ],
    quiz: [
      {
        q: "Dalam alur ETL (Extract–Transform–Load), tahap membersihkan spasi dan mengubah string harga menjadi int termasuk tahap...",
        options: ["Extract", "Transform", "Load", "Backup"],
        answer: 1,
        explanation: "Extract = membaca data mentah, Transform = membersihkan/mengolah/menghitung, Load = menulis hasil ke file/database tujuan."
      },
      {
        q: "Mengapa kita menambahkan 'if not baris.strip(): continue' saat membaca file teks/CSV?",
        options: [
          "Agar file terhapus otomatis",
          "Untuk melewati baris kosong dengan aman sehingga .split(',') tidak error",
          "Untuk menghapus header file",
          "Agar huruf menjadi kapital semua"
        ],
        answer: 1,
        explanation: "Baris kosong sering muncul di akhir file CSV dan dapat menyebabkan ValueError saat unpacking kolom."
      }
    ]
  },

  bab6: {
    duration: "50 menit",
    focus: "Otomatisasi End-to-End & Laporan Bisnis Multi-File",
    outcomes: [
      "Merancang pipeline otomatisasi Python lengkap: <strong>baca CSV → validasi → agregasi dict → sorting → tulis laporan multi-file</strong>.",
      "Menulis kode modular dengan fungsi pembantu yang jelas sehingga mudah dipindahkan ke Python 3 di laptop/server nyata.",
      "Membangun 3 proyek otomatisasi portofolio (Nilai Kelas, Rekap Budget, dan Generator Slip/Sertifikat Massal)."
    ],
    pitfalls: [
      {
        title: "Menimpa file output yang sama dalam loop dengan mode 'w'",
        wrong: `for s in siswa:\n    with open("semua.txt", "w") as f:\n        f.write(s["nama"])  # hanya tersisa siswa terakhir!`,
        whyWrong: "Mode 'w' mengosongkan file setiap kali dibuka ulang di dalam loop.",
        right: `with open("semua.txt", "w") as f:\n    for s in siswa:\n        f.write(s["nama"] + "\\n")`,
        whyRight: "Buka file SEKALI di luar loop (atau susun teks dulu lalu tulis sekaligus)."
      }
    ],
    presets: [
      {
        name: "Proyek 3: Generator Email Sertifikat Kelulusan Otomatis",
        code: `BATAS_LULUS = 75

with open("peserta_ujian.csv", "r") as f:
    baris_list = f.read().strip().splitlines()

lulus_list = []
remedial_list = []

for baris in baris_list[1:]:
    nama_raw, email_raw, skor_s = baris.split(",")
    nama = nama_raw.strip().title()
    email = email_raw.strip().lower()
    skor = int(skor_s)
    if skor >= BATAS_LULUS:
        lulus_list.append((nama, email, skor))
    else:
        remedial_list.append((nama, email, skor))

draft_email = ["=== DRAFT EMAIL KELULUSAN OTOMATIS ==="]
for idx, (nama, email, skor) in enumerate(lulus_list, start=1):
    draft_email.append(f"\\n[{idx}] Kepada: {email}")
    draft_email.append(f"Subjek: Selamat {nama}, Anda Lulus Modul Coding!")
    draft_email.append(f"Isi   : Halo {nama}, nilai akhir Anda {skor}/100. Sertifikat Anda siap diunduh.")

with open("draft_email_lulus.txt", "w") as out:
    out.write("\\n".join(draft_email) + "\\n")

print(f"Lulus    : {len(lulus_list)} peserta -> draft dibuat di 'draft_email_lulus.txt'")
print(f"Remedial : {len(remedial_list)} peserta ({', '.join(x[0] for x in remedial_list)})")`,
        files: {
          "peserta_ujian.csv": `nama,email,skor
  rani putri ,rani@email.com,92
bima sakti,bima@email.com,68
citra dewi,citra@email.com,85
doni pratama,doni@email.com,74
eka saputra,eka@email.com,88`
        }
      }
    ],
    challenges: [
      {
        badge: "Level 2 · Menengah",
        prompt: "Kasus Laporan Multi-File (Lulus & Remedial Terpisah): Dari <code>peserta_ujian.csv</code>, hasilkan <strong>2 file output sekaligus</strong>: <code>daftar_lulus.txt</code> (skor &gt;= 75) dan <code>daftar_remedial.txt</code> (skor &lt; 75), lalu cek keduanya di tab File Output!",
        hint: "Gunakan dua blok <code>with open(..., 'w')</code> terpisah setelah menyaring data ke dua list.",
        solutionCode: `with open("peserta_ujian.csv", "r") as f:
    baris_list = f.read().strip().splitlines()

lulus = []
remedial = []

for baris in baris_list[1:]:
    nama, email, skor_s = baris.split(",")
    entri = f"- {nama.strip().title()} ({email.strip().lower()}) : {skor_s}"
    if int(skor_s) >= 75:
        lulus.append(entri)
    else:
        remedial.append(entri)

with open("daftar_lulus.txt", "w") as f1:
    f1.write("PESERTA LULUS\\n" + "\\n".join(lulus) + "\\n")

with open("daftar_remedial.txt", "w") as f2:
    f2.write("PESERTA REMEDIAL\\n" + "\\n".join(remedial) + "\\n")

print(f"Selesai! {len(lulus)} lulus, {len(remedial)} remedial. Cek 2 file di tab File Output.")`,
        solutionFiles: {
          "peserta_ujian.csv": `nama,email,skor
  rani putri ,rani@email.com,92
bima sakti,bima@email.com,68
citra dewi,citra@email.com,85
doni pratama,doni@email.com,74
eka saputra,eka@email.com,88`
        }
      },
      {
        badge: "Level 3 · Proyek Mini",
        prompt: "Proyek Akhir Modul 04 — Analisis Performa Penjualan per Sales & Bonus Otomatis: Baca <code>sales.csv</code> (<code>sales,omzet</code>), akumulasi total omzet per sales, hitung bonus <code>5%</code> untuk sales dengan total omzet <code>&gt;= 5.000.000</code> (selain itu 2%), urutkan dari omzet tertinggi, dan tulis ke <code>laporan_bonus.txt</code>.",
        hint: "Buat fungsi <code>hitung_bonus(total)</code>, gabungkan omzet per sales memakai <code>dict.get()</code>, urutkan dengan <code>sorted(..., reverse=True)</code>, lalu tulis file.",
        solutionCode: `def hitung_bonus(total):
    tarif = 0.05 if total >= 5000000 else 0.02
    return total * tarif, tarif * 100

with open("sales.csv", "r") as f:
    baris_list = f.read().strip().splitlines()

omzet_sales = {}
for baris in baris_list[1:]:
    nama_raw, nominal_s = baris.split(",")
    nama = nama_raw.strip().title()
    omzet_sales[nama] = omzet_sales.get(nama, 0) + int(nominal_s)

peringkat = sorted(omzet_sales.items(), key=lambda x: x[1], reverse=True)

hasil = ["=== LAPORAN PERFORMA & BONUS SALES ==="]
total_bonus = 0
for rank, (nama, total) in enumerate(peringkat, start=1):
    bonus, pct = hitung_bonus(total)
    total_bonus += bonus
    hasil.append(f"{rank}. {nama:<10} | Omzet Rp{total:>10,} | Bonus {pct:.0f}% = Rp{bonus:>8,.0f}")

hasil.append("-" * 58)
hasil.append(f"Total Anggaran Bonus: Rp{total_bonus:,.0f}")
laporan = "\\n".join(hasil) + "\\n"

with open("laporan_bonus.txt", "w") as out:
    out.write(laporan)

print(laporan)`,
        solutionFiles: {
          "sales.csv": `sales,omzet
andi,2400000
sinta,3200000
andi,3100000
budi,1900000
sinta,2800000
budi,1500000`
        }
      }
    ],
    quiz: [
      {
        q: "Apa bug yang terjadi jika kita menaruh with open('laporan.txt', 'w') di DALAM perulangan for?",
        options: [
          "File menjadi terlalu besar",
          "Setiap iterasi menimpa isi sebelumnya sehingga file akhirnya hanya berisi data iterasi terakhir",
          "Python menolak membuka file di dalam for",
          "File otomatis berubah menjadi CSV"
        ],
        answer: 1,
        explanation: "Mode 'w' selalu mengosongkan file saat dibuka. Buka file sekali di luar loop atau kumpulkan baris ke list dulu baru tulis sekali."
      },
      {
        q: "Apakah skrip Python yang kamu tulis di Modul 04 bisa langsung dijalankan di laptop dengan Python 3?",
        options: [
          "Tidak, karena ini bahasa buatan khusus",
          "Ya, seluruh sintaks (f-string, list/dict, def, with open) adalah Python 3 standar yang berjalan identik di komputer nyata",
          "Hanya bisa dijalankan di Windows",
          "Harus diubah ke JavaScript dulu"
        ],
        answer: 1,
        explanation: "Seluruh materi dan proyek di Modul 04 memakai Python 3 standar siap pakai."
      }
    ]
  }
};
