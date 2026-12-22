window.MATERI_DATA['k8-data-terstruktur'] = {
  judul: 'BAB I: Konsep Data Terstruktur',
  elemen: 'Analisis Data',
  tujuan:
    'Memahami perbedaan data tidak terstruktur dan data terstruktur, mengenali bagian antarmuka aplikasi lembar kerja (Google Sheets), menentukan alamat sel dan rentang (range), serta membedakan tipe data beserta aturan penulisannya agar siap diolah.',

  blocks: [
    // ==================== 1. PENGANTAR & PETA KONSEP ====================
    {
      type: 'html',
      title: '1. Mengapa Data Perlu Disusun Secara Terstruktur?',
      content: `
        <p><em>Bismillahirrahmaanirrahiim.</em> Dalam Surah Al-Baqarah ayat 282, Allah memerintahkan agar pencatatan muamalah dilakukan secara benar, teliti, dan adil. Di sekolah maupun kehidupan sehari-hari, kita juga sering mencatat berbagai data—seperti daftar hadir kelas, nilai ulangan, iuran kas, atau inventaris buku perpustakaan.</p>
        <p>Jika seluruh data itu hanya ditulis dalam bentuk paragraf panjang di buku catatan atau pesan chat, kita akan kesulitan mencari nilai tertinggi, menghitung total kas, atau mengurutkan nama siswa. Agar komputer dapat membaca dan menghitung data dengan cepat, data harus disusun dalam bentuk <strong>data terstruktur</strong> menggunakan aplikasi lembar kerja (<em>spreadsheet</em>) seperti <strong>Google Sheets</strong>.</p>

        <div class="compare-grid">
          <div class="compare-card accent-rosy">
            <h4>📄 Data Tidak Terstruktur</h4>
            <p>Data yang tidak memiliki pola baris dan kolom yang baku, sehingga sulit langsung dihitung oleh komputer.</p>
            <ul>
              <li>Catatan paragraf di pesan WhatsApp atau dokumen teks.</li>
              <li>Foto struk belanja, rekaman suara, atau video.</li>
            </ul>
          </div>
          <div class="compare-card accent-moss">
            <h4>🗂️ Data Terstruktur</h4>
            <p>Data yang ditata rapi ke dalam <strong>baris</strong> dan <strong>kolom</strong> dengan aturan jelas pada setiap kolomnya.</p>
            <ul>
              <li>Tabel daftar nilai siswa dan presensi di Google Sheets.</li>
              <li>Daftar harga barang kasir dan katalog perpustakaan.</li>
            </ul>
          </div>
        </div>

        <div class="mermaid" style="text-align:center;margin:16px 0;">
          flowchart TD
            A["Konsep Data Terstruktur"] --> B["Bentuk Data"]
            A --> C["Anatomi Google Sheets"]
            A --> D["Tipe Data"]
            A --> E["Aturan Tabel Rapi"]
            B --> B1["Tidak Terstruktur vs Terstruktur"]
            C --> C1["Kolom, Baris, Sel, Rentang (Range)"]
            D --> D1["Teks, Angka, Tanggal, Logika"]
            E --> E1["Konsisten & Bebas Merge Sembarangan"]
        </div>
      `
    },

    // ==================== 2. TAB MATERI INTI ====================
    {
      type: 'tabs',
      title: '2. Materi Inti: Struktur Tabel, Google Sheets, dan Tipe Data',
      intro: 'Buka keempat tab berikut secara berurutan untuk memahami dasar pengelolaan data di Google Sheets.',
      tabs: [
        {
          label: '📐 Struktur Tabel yang Baik',
          content: `
            <p>Tidak semua tabel yang dibuat di lembar kerja otomatis mudah diolah oleh komputer. Agar siap dianalisis menggunakan rumus, <em>Sort</em>, dan <em>Filter</em>, ikuti <strong>empat aturan tabel terstruktur</strong>:</p>
            <ol>
              <li><strong>Baris Pertama adalah Header (Judul Kolom):</strong> Setiap kolom memiliki satu nama yang jelas dan singkat (contoh: <code class="inline-code">No</code>, <code class="inline-code">Nama Siswa</code>, <code class="inline-code">Kelas</code>, <code class="inline-code">Nilai</code>).</li>
              <li><strong>Satu Baris = Satu Rekaman Data (Record):</strong> Semua informasi milik satu siswa atau satu barang diletakkan sejajar pada baris yang sama.</li>
              <li><strong>Satu Kolom = Satu Jenis Data:</strong> Kolom <code class="inline-code">Nilai</code> hanya boleh berisi angka. Jangan mencampur teks seperti <em>"85 (tuntas)"</em> atau <em>"tidak hadir"</em> di kolom angka.</li>
              <li><strong>Konsisten & Hindari Merge Cells di Tengah Data:</strong> Tuliskan kategori secara seragam (misalnya semua memakai <code class="inline-code">8A</code>, bukan campur antara <code class="inline-code">8A</code>, <code class="inline-code">8 A</code>, dan <code class="inline-code">VIII-A</code>), serta hindari menggabungkan sel di area isi tabel agar fitur pengurutan dan penyaringan berjalan lancar.</li>
            </ol>
          `
        },
        {
          label: '🖥️ Bagian Google Sheets',
          content: `
            <p>Kenali istilah baku yang selalu muncul saat bekerja di <strong>Google Sheets</strong>:</p>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Istilah</th>
                    <th>Penjelasan</th>
                    <th>Contoh</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Workbook (Buku Kerja)</strong></td>
                    <td>Keseluruhan satu file Google Sheets.</td>
                    <td>File <code class="inline-code">Data_Nilai_Kelas_8</code></td>
                  </tr>
                  <tr>
                    <td><strong>Worksheet / Sheet (Lembar)</strong></td>
                    <td>Halaman tab di bagian bawah file untuk mengelompokkan tabel berbeda.</td>
                    <td>Tab <code class="inline-code">Nilai_8A</code>, <code class="inline-code">Nilai_8B</code></td>
                  </tr>
                  <tr>
                    <td><strong>Kolom (Column)</strong></td>
                    <td>Susunan kotak vertikal yang ditandai dengan <strong>huruf</strong>.</td>
                    <td>Kolom <code class="inline-code">A</code>, <code class="inline-code">B</code>, <code class="inline-code">C</code>, ..., <code class="inline-code">AA</code></td>
                  </tr>
                  <tr>
                    <td><strong>Baris (Row)</strong></td>
                    <td>Susunan kotak horizontal yang ditandai dengan <strong>angka</strong>.</td>
                    <td>Baris <code class="inline-code">1</code>, <code class="inline-code">2</code>, <code class="inline-code">3</code>, dst.</td>
                  </tr>
                  <tr>
                    <td><strong>Sel (Cell)</strong></td>
                    <td>Satu kotak pertemuan antara kolom dan baris. Penulisannya selalu <strong>Huruf Kolom dulu, lalu Nomor Baris</strong>.</td>
                    <td><code class="inline-code">B3</code> (Kolom B, Baris 3)</td>
                  </tr>
                  <tr>
                    <td><strong>Rentang (Range)</strong></td>
                    <td>Sekumpulan beberapa sel yang dipilih bersamaan, dipisahkan tanda titik dua (<code class="inline-code">:</code>).</td>
                    <td><code class="inline-code">C2:C21</code> (sel C2 sampai C21)</td>
                  </tr>
                  <tr>
                    <td><strong>Name Box & Formula Bar</strong></td>
                    <td><strong>Name Box</strong> menampilkan alamat sel aktif; <strong>Formula Bar</strong> menampilkan isi asli atau rumus di dalam sel tersebut.</td>
                    <td>Name Box: <code class="inline-code">D5</code> | Formula Bar: <code class="inline-code">=B5*C5</code></td>
                  </tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          label: '🔢 4 Tipe Data Utama',
          content: `
            <p>Google Sheets secara otomatis mengenali tipe data yang kamu ketik dan menunjukkannya melalui <strong>perataan bawaan (default alignment)</strong> di dalam sel:</p>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Tipe Data</th>
                    <th>Isi Data</th>
                    <th>Perataan Otomatis</th>
                    <th>Contoh</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Teks (String)</strong></td>
                    <td>Huruf, kata, kalimat, atau gabungan huruf-angka. Tidak bisa dihitung matematika.</td>
                    <td><strong>Rata Kiri</strong></td>
                    <td><code class="inline-code">Aisyah Putri</code>, <code class="inline-code">8A</code>, <code class="inline-code">NIS001</code></td>
                  </tr>
                  <tr>
                    <td><strong>Angka (Number)</strong></td>
                    <td>Bilangan bulat, desimal, persen, atau nominal uang yang dapat dihitung dengan rumus.</td>
                    <td><strong>Rata Kanan</strong></td>
                    <td><code class="inline-code">88</code>, <code class="inline-code">92,5</code>, <code class="inline-code">15000</code></td>
                  </tr>
                  <tr>
                    <td><strong>Tanggal & Waktu (Date/Time)</strong></td>
                    <td>Format kalender atau jam yang dapat dihitung selisih hari atau diurutkan secara kronologis.</td>
                    <td><strong>Rata Kanan</strong></td>
                    <td><code class="inline-code">17/08/2026</code>, <code class="inline-code">07:30</code></td>
                  </tr>
                  <tr>
                    <td><strong>Logika (Boolean)</strong></td>
                    <td>Nilai kebenaran yang hanya memiliki dua kemungkinan: benar atau salah (juga dipakai pada kotak centang/<em>checkbox</em>).</td>
                    <td><strong>Rata Tengah</strong></td>
                    <td><code class="inline-code">TRUE</code>, <code class="inline-code">FALSE</code></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="callout">
              <div class="callout-title">⚠️ Aturan Penting Penulisan Angka & Rupiah</div>
              Jika ingin menuliskan harga <strong>Rp15.000</strong>, cukup ketik angkanya saja (<code class="inline-code">15000</code>) lalu ubah tampilannya lewat menu <strong>Format → Number → Currency (Rupiah)</strong>. Jika kamu mengetik huruf <code class="inline-code">Rp 15.000</code> secara manual, Google Sheets akan membacanya sebagai <strong>Teks</strong> sehingga gagal dijumlahkan!
            </div>
          `
        },
        {
          label: '⚙️ Format Tampilan & Locale',
          content: `
            <p>Kadang siswa bingung mengapa rumus atau angka desimal bermasalah saat dipindahkan antar-komputer. Penyebabnya sering kali ada pada pengaturan <strong>Locale (Wilayah)</strong> di menu <code class="inline-code">File → Settings</code>:</p>
            <div class="compare-grid">
              <div class="compare-card">
                <h4>🇮🇩 Setelan Wilayah Indonesia</h4>
                <ul>
                  <li>Pemisah desimal: <strong>koma (<code class="inline-code">,</code>)</strong> → contoh <code class="inline-code">85,5</code></li>
                  <li>Pemisah ribuan: <strong>titik (<code class="inline-code">.</code>)</strong> → contoh <code class="inline-code">15.000</code></li>
                  <li>Pemisah argumen rumus: <strong>titik koma (<code class="inline-code">;</code>)</strong></li>
                </ul>
              </div>
              <div class="compare-card accent-moss">
                <h4>🇺🇸 Setelan Wilayah United States</h4>
                <ul>
                  <li>Pemisah desimal: <strong>titik (<code class="inline-code">.</code>)</strong> → contoh <code class="inline-code">85.5</code></li>
                  <li>Pemisah ribuan: <strong>koma (<code class="inline-code">,</code>)</strong> → contoh <code class="inline-code">15,000</code></li>
                  <li>Pemisah argumen rumus: <strong>koma (<code class="inline-code">,</code>)</strong></li>
                </ul>
              </div>
            </div>
            <div class="callout callout-moss">
              <div class="callout-title">Tips Menyimpan Nomor HP / NISN Berawalan Nol (0)</div>
              Jika kamu mengetik <code class="inline-code">08123456789</code> di sel biasa, angka <code class="inline-code">0</code> di depan otomatis hilang karena dianggap angka biasa. Solusinya: awali dengan tanda <strong>petik satu (<code class="inline-code">'</code>)</strong> seperti <code class="inline-code">'08123456789</code> atau ubah format kolomnya menjadi <strong>Plain Text</strong>.
            </div>
          `
        }
      ]
    },

    // ==================== 3. VISUALISASI 1: ANATOMI GOOGLE SHEETS & TRANSFORMASI DATA ====================
    {
      type: 'interactive',
      title: '3. Visualisasi Interaktif: Anatomi Google Sheets & Transformasi Data',
      intro: 'Gunakan dua mode visual di bawah ini untuk mengenali bagian layar Google Sheets dan melihat bagaimana catatan mentah diubah menjadi tabel terstruktur.',
      html: `
        <div id="vis1-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">
          <button class="tab-btn active" data-mode="anatomi">🖥️ Visual 1: Anatomi Google Sheets</button>
          <button class="tab-btn" data-mode="transform">🔄 Visual 2: Teks Mentah → Tabel Terstruktur</button>
        </div>

        <!-- MODE A: ANATOMI INTERAKTIF -->
        <div id="vis-anatomi">
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;" id="ana-pills">
            <button type="button" class="filter-pill active" data-part="namebox" style="padding:6px 12px;font-size:12.5px;">Name Box</button>
            <button type="button" class="filter-pill" data-part="formula" style="padding:6px 12px;font-size:12.5px;">Formula Bar</button>
            <button type="button" class="filter-pill" data-part="col" style="padding:6px 12px;font-size:12.5px;">Header Kolom</button>
            <button type="button" class="filter-pill" data-part="row" style="padding:6px 12px;font-size:12.5px;">Header Baris</button>
            <button type="button" class="filter-pill" data-part="cell" style="padding:6px 12px;font-size:12.5px;">Sel Aktif (C3)</button>
            <button type="button" class="filter-pill" data-part="range" style="padding:6px 12px;font-size:12.5px;">Rentang (D2:D4)</button>
            <button type="button" class="filter-pill" data-part="tabs" style="padding:6px 12px;font-size:12.5px;">Tab Sheet</button>
          </div>

          <!-- Tiruan Visual Antarmuka Google Sheets -->
          <div style="background:#fff;border:2px solid var(--midnight-green);border-radius:14px;overflow:hidden;box-shadow:var(--shadow-sm);margin-bottom:14px;">
            <!-- Bar Judul -->
            <div style="background:var(--midnight-green);color:var(--beige);padding:9px 14px;display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:700;">
              <span>📗 Data_Nilai_Informatika_8A</span>
              <span style="font-size:11.5px;background:rgba(247,244,213,0.18);padding:3px 9px;border-radius:99px;">☁️ Tersimpan di Drive</span>
            </div>

            <!-- Bar Name Box & Formula Bar -->
            <div style="display:flex;border-bottom:1.5px solid #cbd5cf;background:#f4f7f5;font-family:'JetBrains Mono',monospace;font-size:13px;">
              <div id="ui-namebox" data-click-part="namebox" style="width:92px;padding:8px 10px;border-right:1.5px solid #cbd5cf;font-weight:800;text-align:center;cursor:pointer;transition:all 0.2s;">
                C3
              </div>
              <div id="ui-formula" data-click-part="formula" style="flex:1;padding:8px 12px;cursor:pointer;display:flex;align-items:center;gap:8px;transition:all 0.2s;">
                <span style="font-style:italic;font-weight:700;color:var(--midnight-green);">fx</span>
                <span>88</span>
              </div>
            </div>

            <!-- Grid Tabel Visual -->
            <div style="overflow-x:auto;">
              <table style="width:100%;border-collapse:collapse;font-size:13px;min-width:440px;">
                <thead>
                  <tr id="ui-col" data-click-part="col" style="background:#e9efe9;cursor:pointer;transition:all 0.2s;">
                    <th style="width:42px;border:1px solid #cbd5cf;padding:6px;text-align:center;"></th>
                    <th style="border:1px solid #cbd5cf;padding:6px;text-align:center;font-weight:800;">A</th>
                    <th style="border:1px solid #cbd5cf;padding:6px;text-align:center;font-weight:800;">B</th>
                    <th style="border:1px solid #cbd5cf;padding:6px;text-align:center;font-weight:800;">C</th>
                    <th style="border:1px solid #cbd5cf;padding:6px;text-align:center;font-weight:800;">D</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style="background:#e9efe9;border:1px solid #cbd5cf;padding:7px;text-align:center;font-weight:700;">1</td>
                    <td style="border:1px solid #cbd5cf;padding:7px;font-weight:800;background:#f8f6e5;">Nama Siswa</td>
                    <td style="border:1px solid #cbd5cf;padding:7px;font-weight:800;background:#f8f6e5;">Kelas</td>
                    <td style="border:1px solid #cbd5cf;padding:7px;font-weight:800;background:#f8f6e5;text-align:right;">Nilai Tugas</td>
                    <td style="border:1px solid #cbd5cf;padding:7px;font-weight:800;background:#f8f6e5;text-align:right;">Nilai Ujian</td>
                  </tr>
                  <tr>
                    <td style="background:#e9efe9;border:1px solid #cbd5cf;padding:7px;text-align:center;font-weight:700;">2</td>
                    <td style="border:1px solid #cbd5cf;padding:7px;">Aisyah Rahma</td>
                    <td style="border:1px solid #cbd5cf;padding:7px;">8A</td>
                    <td style="border:1px solid #cbd5cf;padding:7px;text-align:right;">90</td>
                    <td class="ui-range-cell" data-click-part="range" style="border:1px solid #cbd5cf;padding:7px;text-align:right;cursor:pointer;transition:all 0.2s;">92</td>
                  </tr>
                  <tr id="ui-row" data-click-part="row" style="cursor:pointer;transition:all 0.2s;">
                    <td style="background:#e9efe9;border:1px solid #cbd5cf;padding:7px;text-align:center;font-weight:700;">3</td>
                    <td style="border:1px solid #cbd5cf;padding:7px;">Nadia Zahra</td>
                    <td style="border:1px solid #cbd5cf;padding:7px;">8A</td>
                    <td id="ui-cell" data-click-part="cell" style="border:2px solid var(--midnight-green);padding:7px;text-align:right;font-weight:800;cursor:pointer;transition:all 0.2s;">88</td>
                    <td class="ui-range-cell" data-click-part="range" style="border:1px solid #cbd5cf;padding:7px;text-align:right;cursor:pointer;transition:all 0.2s;">85</td>
                  </tr>
                  <tr>
                    <td style="background:#e9efe9;border:1px solid #cbd5cf;padding:7px;text-align:center;font-weight:700;">4</td>
                    <td style="border:1px solid #cbd5cf;padding:7px;">Hana Salsabila</td>
                    <td style="border:1px solid #cbd5cf;padding:7px;">8A</td>
                    <td style="border:1px solid #cbd5cf;padding:7px;text-align:right;">84</td>
                    <td class="ui-range-cell" data-click-part="range" style="border:1px solid #cbd5cf;padding:7px;text-align:right;cursor:pointer;transition:all 0.2s;">90</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Bar Tab Sheet Bawah -->
            <div id="ui-tabs" data-click-part="tabs" style="background:#f4f7f5;border-top:1.5px solid #cbd5cf;padding:6px 12px;display:flex;gap:8px;font-size:12px;font-weight:700;cursor:pointer;transition:all 0.2s;">
              <span style="background:#fff;color:var(--midnight-green);padding:4px 10px;border-radius:6px;border:1px solid var(--moss-green);">Nilai_8A</span>
              <span style="padding:4px 10px;color:#555;">Nilai_8B</span>
              <span style="padding:4px 10px;color:#555;">Rekap_Rata2</span>
            </div>
          </div>

          <div id="ana-desc" class="callout callout-moss" style="margin:0;"></div>
        </div>

        <!-- MODE B: TRANSFORMASI DATA MENTAH -> TERSTRUKTUR -->
        <div id="vis-transform" style="display:none;">
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;align-items:stretch;margin-bottom:14px;">
            <div style="background:var(--beige-card);border:1.5px solid var(--rosy-brown);border-radius:12px;padding:16px;">
              <div style="font-size:13px;font-weight:800;color:#8c3d32;margin-bottom:8px;">📄 Data Mentah (Tidak Terstruktur)</div>
              <p style="font-size:13.5px;margin:0;line-height:1.65;">
                "Bu, laporan kas kelas hari Senin 14/09/2026: <strong>Aisyah</strong> kelas 8A bayar <strong>Rp10.000</strong> (Lunas). Terus <strong>Nadia</strong> dari 8A juga setor <strong>Rp10.000</strong> (Lunas), sedangkan <strong>Hana</strong> kelas 8A baru bayar <strong>Rp5.000</strong> (Belum Lunas)."
              </p>
            </div>

            <div style="background:var(--beige-card);border:1.5px solid var(--moss-green);border-radius:12px;padding:16px;display:flex;flex-direction:column;justify-content:center;">
              <div style="font-size:13px;font-weight:800;color:var(--midnight-green);margin-bottom:8px;">🗂️ Hasil Data Terstruktur (Siap Hitung)</div>
              <div id="tf-target">
                <div style="text-align:center;padding:20px 10px;font-size:13.5px;opacity:0.8;">
                  Klik tombol <strong>"Strukturkan ke Tabel"</strong> di bawah untuk melihat bagaimana teks di samping dipecah menjadi baris dan kolom yang siap diolah komputer.
                </div>
              </div>
            </div>
          </div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button id="btn-tf-run" class="btn-primary">✨ Strukturkan ke Tabel</button>
            <button id="btn-tf-reset" class="btn-outline">🔄 Kembalikan</button>
          </div>
        </div>
      `,
      onMount(el) {
        const partsInfo = {
          namebox: {
            title: 'Name Box (Kotak Nama)',
            desc: 'Menampilkan alamat sel yang sedang aktif (<code class="inline-code">C3</code>) atau alamat rentang yang sedang dipilih. Kamu juga bisa mengetik alamat sel di sini lalu tekan Enter untuk melompat cepat.'
          },
          formula: {
            title: 'Formula Bar (Bilah Rumus)',
            desc: 'Menampilkan isi asli dari sel aktif. Jika sel berisi rumus (misalnya <code class="inline-code">=SUM(C2:C4)</code>), layar sel menampilkan angka hasilnya sedangkan Formula Bar memperlihatkan rumusnya.'
          },
          col: {
            title: 'Header Kolom (Column Header: A, B, C, D...)',
            desc: 'Penanda urutan kotak vertikal dari atas ke bawah menggunakan <strong>huruf alfabet</strong>. Setiap kolom idealnya menampung satu jenis informasi yang sama.'
          },
          row: {
            title: 'Header Baris (Row Header: 1, 2, 3...)',
            desc: 'Penanda urutan kotak horizontal dari kiri ke kanan menggunakan <strong>angka</strong>. Baris 1 digunakan untuk judul kolom (<em>header</em>), sedangkan baris 2 ke bawah berisi rekaman data tiap siswa.'
          },
          cell: {
            title: 'Sel Aktif (Active Cell: C3)',
            desc: 'Satu kotak tunggal pertemuan antara <strong>Kolom C</strong> dan <strong>Baris 3</strong>. Ditandai bingkai tebal; angka <code class="inline-code">88</code> berada di sisi kanan kotak karena dikenali sebagai tipe data <strong>Angka</strong>.'
          },
          range: {
            title: 'Rentang Sel (Range: D2:D4)',
            desc: 'Kumpulan beberapa sel berdekatan yang disorot sekaligus—dimulai dari sel pojok kiri atas (<code class="inline-code">D2</code>) hingga sel pojok kanan bawah (<code class="inline-code">D4</code>), dipisahkan tanda titik dua (<code class="inline-code">:</code>).'
          },
          tabs: {
            title: 'Tab Sheet (Lembar Kerja)',
            desc: 'Memungkinkan kamu menyimpan beberapa tabel berbeda (misalnya <code class="inline-code">Nilai_8A</code>, <code class="inline-code">Nilai_8B</code>, dan <code class="inline-code">Rekap_Rata2</code>) secara rapi di dalam satu file Google Sheets.'
          }
        };

        const descEl = el.querySelector('#ana-desc');
        const pills = el.querySelectorAll('#ana-pills button');

        function highlightPart(part) {
          // Reset highlight
          ['#ui-namebox', '#ui-formula', '#ui-col', '#ui-row', '#ui-cell', '#ui-tabs'].forEach((sel) => {
            const node = el.querySelector(sel);
            if (node) {
              node.style.outline = 'none';
              node.style.background = '';
            }
          });
          el.querySelector('#ui-col').style.background = '#e9efe9';
          el.querySelector('#ui-tabs').style.background = '#f4f7f5';
          el.querySelector('#ui-cell').style.border = '2px solid var(--midnight-green)';
          el.querySelectorAll('.ui-range-cell').forEach((c) => {
            c.style.background = '';
            c.style.outline = 'none';
          });

          // Apply active highlight
          if (part === 'range') {
            el.querySelectorAll('.ui-range-cell').forEach((c) => {
              c.style.background = 'rgba(131,153,88,0.35)';
              c.style.outline = '2px solid var(--moss-green)';
            });
          } else {
            const target = el.querySelector('#ui-' + part);
            if (target) {
              target.style.background = 'rgba(211,150,140,0.42)';
              target.style.outline = '2.5px solid #a94438';
            }
          }

          pills.forEach((p) => p.classList.toggle('active', p.dataset.part === part));
          const info = partsInfo[part];
          descEl.innerHTML = `<div class="callout-title">📍 ${info.title}</div><div>${info.desc}</div>`;
        }

        pills.forEach((p) => p.addEventListener('click', () => highlightPart(p.dataset.part)));
        el.querySelectorAll('[data-click-part]').forEach((node) => {
          node.addEventListener('click', (e) => {
            e.stopPropagation();
            highlightPart(node.dataset.clickPart);
          });
        });

        highlightPart('namebox');

        // Switch visual mode
        el.querySelectorAll('#vis1-tabs .tab-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#vis1-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const m = btn.dataset.mode;
            el.querySelector('#vis-anatomi').style.display = m === 'anatomi' ? 'block' : 'none';
            el.querySelector('#vis-transform').style.display = m === 'transform' ? 'block' : 'none';
          });
        });

        // Transformasi Teks -> Tabel
        const tfTarget = el.querySelector('#tf-target');
        const defaultTfHtml = tfTarget.innerHTML;

        el.querySelector('#btn-tf-run').addEventListener('click', () => {
          tfTarget.innerHTML = `
            <div class="table-wrap" style="margin:0;">
              <table class="styled-table" style="font-size:12px;">
                <thead>
                  <tr>
                    <th>Tanggal</th>
                    <th>Nama</th>
                    <th>Kelas</th>
                    <th style="text-align:right;">Nominal</th>
                    <th style="text-align:center;">Lunas?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>14/09/2026</td><td>Aisyah</td><td>8A</td><td style="text-align:right;">10000</td><td style="text-align:center;">TRUE</td></tr>
                  <tr><td>14/09/2026</td><td>Nadia</td><td>8A</td><td style="text-align:right;">10000</td><td style="text-align:center;">TRUE</td></tr>
                  <tr><td>14/09/2026</td><td>Hana</td><td>8A</td><td style="text-align:right;">5000</td><td style="text-align:center;">FALSE</td></tr>
                </tbody>
              </table>
            </div>
            <div style="font-size:12.5px;margin-top:8px;color:var(--dark-green);">
              ✅ <strong>Siap diolah:</strong> Kolom <em>Nominal</em> murni angka (tanpa teks "Rp" manual) sehingga total kas (<strong>25000</strong>) bisa langsung dihitung rumus!
            </div>
          `;
        });

        el.querySelector('#btn-tf-reset').addEventListener('click', () => {
          tfTarget.innerHTML = defaultTfHtml;
        });
      }
    },

    // ==================== 4. VISUALISASI 2: LAB EKSPLORASI SEL, RANGE & DETEKTOR TIPE DATA ====================
    {
      type: 'interactive',
      title: '4. Lab Eksplorasi: Alamat Sel, Rentang (Range) & Detektor Tipe Data',
      intro: 'Klik sel mana saja pada tabel mini untuk memeriksa alamat dan tipe datanya, uji pilihan rentang (Range), lalu coba ketik contoh datamu sendiri di Detektor Tipe Data.',
      html: `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:16px;align-items:start;margin-bottom:18px;">
          <!-- Kiri: Grid Interaktif -->
          <div>
            <div style="font-size:13px;font-weight:800;color:var(--midnight-green);margin-bottom:8px;">1. Klik Sel atau Pilih Rentang (Range):</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;" id="rng-presets">
              <button type="button" class="filter-pill" data-rng="B2:B5" style="padding:4px 10px;font-size:12px;font-family:'JetBrains Mono',monospace;">Sorot B2:B5</button>
              <button type="button" class="filter-pill" data-rng="C2:D4" style="padding:4px 10px;font-size:12px;font-family:'JetBrains Mono',monospace;">Sorot C2:D4</button>
              <button type="button" class="filter-pill" data-rng="A1:D5" style="padding:4px 10px;font-size:12px;font-family:'JetBrains Mono',monospace;">Sorot A1:D5</button>
            </div>

            <div style="background:#fff;border:1.5px solid var(--midnight-green);border-radius:12px;overflow-x:auto;">
              <table id="lab-grid" style="width:100%;border-collapse:collapse;font-size:12.5px;"></table>
            </div>
          </div>

          <!-- Kanan: Panel Inspeksi Visual -->
          <div style="background:var(--beige-card);border:1.5px solid rgba(131,153,88,0.5);border-radius:12px;padding:16px;">
            <div style="font-size:13px;font-weight:800;color:var(--midnight-green);margin-bottom:10px;">🔎 Panel Inspeksi Sel / Rentang</div>
            <div id="lab-inspector" style="font-size:13.5px;line-height:1.6;"></div>
          </div>
        </div>

        <!-- Bagian Bawah: Detektor Tipe Data Interaktif -->
        <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.35);border-radius:14px;padding:16px;">
          <div style="font-size:13.5px;font-weight:800;color:var(--midnight-green);margin-bottom:6px;">2. Uji Detektor Tipe Data Google Sheets</div>
          <p style="font-size:13px;margin-bottom:10px;">Ketik sebuah nilai atau klik contoh di bawah untuk melihat bagaimana Google Sheets membaca dan meratakannya di dalam sel:</p>

          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <input type="text" id="dt-input" placeholder="Ketik contoh: 85000, Rp 85.000, 17/08/2026, TRUE..." autocomplete="off"
              style="flex:1;min-width:210px;padding:9px 12px;border-radius:10px;border:2px solid var(--midnight-green);font-family:'JetBrains Mono',monospace;font-size:14px;background:#fff;color:var(--dark-green);" />
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;" id="dt-samples">
            <button type="button" class="filter-pill" data-val="85000" style="padding:4px 10px;font-size:12px;">85000</button>
            <button type="button" class="filter-pill" data-val="Rp 85.000" style="padding:4px 10px;font-size:12px;">Rp 85.000</button>
            <button type="button" class="filter-pill" data-val="17/08/2026" style="padding:4px 10px;font-size:12px;">17/08/2026</button>
            <button type="button" class="filter-pill" data-val="TRUE" style="padding:4px 10px;font-size:12px;">TRUE</button>
            <button type="button" class="filter-pill" data-val="'08123456" style="padding:4px 10px;font-size:12px;">'08123456</button>
            <button type="button" class="filter-pill" data-val="=10+25" style="padding:4px 10px;font-size:12px;">=10+25</button>
          </div>

          <!-- Pratinjau Visual 1 Sel Google Sheets -->
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;align-items:center;">
            <div>
              <div style="font-size:11.5px;font-weight:700;color:var(--midnight-green);margin-bottom:4px;">Tampilan di Dalam Sel (Perataan Otomatis):</div>
              <div id="dt-cell-box" style="background:#fff;border:2px solid var(--midnight-green);border-radius:8px;padding:12px 14px;font-family:'JetBrains Mono',monospace;font-size:15px;font-weight:700;min-height:48px;">—</div>
            </div>
            <div id="dt-result" style="font-size:13.5px;"></div>
          </div>
        </div>
      `,
      onMount(el) {
        const cols = ['A', 'B', 'C', 'D'];
        const gridData = [
          [
            { v: 'Nama', t: 'Teks', align: 'left' },
            { v: 'Tanggal', t: 'Teks', align: 'left' },
            { v: 'Nilai', t: 'Teks', align: 'left' },
            { v: 'Tuntas', t: 'Teks', align: 'left' }
          ],
          [
            { v: 'Aisyah', t: 'Teks', align: 'left' },
            { v: '12/08/2026', t: 'Tanggal', align: 'right' },
            { v: '92', t: 'Angka', align: 'right' },
            { v: 'TRUE', t: 'Logika (Boolean)', align: 'center' }
          ],
          [
            { v: 'Nadia', t: 'Teks', align: 'left' },
            { v: '12/08/2026', t: 'Tanggal', align: 'right' },
            { v: '85', t: 'Angka', align: 'right' },
            { v: 'TRUE', t: 'Logika (Boolean)', align: 'center' }
          ],
          [
            { v: 'Salma', t: 'Teks', align: 'left' },
            { v: '13/08/2026', t: 'Tanggal', align: 'right' },
            { v: '70', t: 'Angka', align: 'right' },
            { v: 'FALSE', t: 'Logika (Boolean)', align: 'center' }
          ],
          [
            { v: 'Zahra', t: 'Teks', align: 'left' },
            { v: '13/08/2026', t: 'Tanggal', align: 'right' },
            { v: '88', t: 'Angka', align: 'right' },
            { v: 'TRUE', t: 'Logika (Boolean)', align: 'center' }
          ]
        ];

        const tableEl = el.querySelector('#lab-grid');
        const inspEl = el.querySelector('#lab-inspector');
        const rngBtns = el.querySelectorAll('#rng-presets button');

        let html = '<thead><tr style="background:#e9efe9;"><th style="border:1px solid #cbd5cf;padding:5px;width:28px;"></th>';
        cols.forEach((c) => {
          html += `<th style="border:1px solid #cbd5cf;padding:5px;text-align:center;font-weight:800;">${c}</th>`;
        });
        html += '</tr></thead><tbody>';

        gridData.forEach((row, rIdx) => {
          html += `<tr><td style="background:#e9efe9;border:1px solid #cbd5cf;padding:6px;text-align:center;font-weight:700;">${rIdx + 1}</td>`;
          row.forEach((cell, cIdx) => {
            const addr = cols[cIdx] + (rIdx + 1);
            html += `<td data-addr="${addr}" data-r="${rIdx}" data-c="${cIdx}" style="border:1px solid #cbd5cf;padding:6px 8px;text-align:${cell.align};cursor:pointer;${
              rIdx === 0 ? 'font-weight:800;background:#f8f6e5;' : ''
            }">${cell.v}</td>`;
          });
          html += '</tr>';
        });
        html += '</tbody>';
        tableEl.innerHTML = html;

        function clearHighlights() {
          tableEl.querySelectorAll('td[data-addr]').forEach((td) => {
            const r = Number(td.dataset.r);
            td.style.background = r === 0 ? '#f8f6e5' : '#fff';
            td.style.outline = 'none';
          });
          rngBtns.forEach((b) => b.classList.remove('active'));
        }

        function selectCell(r, c) {
          clearHighlights();
          const addr = cols[c] + (r + 1);
          const cell = gridData[r][c];
          const td = tableEl.querySelector(`td[data-addr="${addr}"]`);
          if (td) {
            td.style.background = 'rgba(131,153,88,0.32)';
            td.style.outline = '2px solid var(--midnight-green)';
          }
          const alignLabel = cell.align === 'left' ? 'Rata Kiri' : cell.align === 'right' ? 'Rata Kanan' : 'Rata Tengah';
          inspEl.innerHTML = `
            <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;">
              <span class="badge badge-kelas" style="font-family:'JetBrains Mono',monospace;font-size:13px;">Sel ${addr}</span>
              <span class="badge badge-sem">Kolom ${cols[c]} • Baris ${r + 1}</span>
            </div>
            <div><strong>Isi Sel:</strong> <code class="inline-code">${cell.v}</code></div>
            <div><strong>Tipe Data:</strong> ${cell.t}</div>
            <div><strong>Perataan Bawaan:</strong> ${alignLabel}</div>
            <div style="margin-top:6px;font-size:12.5px;opacity:0.85;">${
              r === 0
                ? 'Baris 1 berfungsi sebagai <strong>Header</strong> (judul kolom) yang menjelaskan isi data di bawahnya.'
                : cell.t === 'Angka'
                ? 'Tipe data <strong>Angka</strong> dapat langsung dihitung menggunakan rumus seperti SUM atau AVERAGE.'
                : cell.t === 'Tanggal'
                ? 'Tipe data <strong>Tanggal</strong> rata kanan dan dapat diurutkan dari paling lama ke paling baru.'
                : cell.t === 'Logika (Boolean)'
                ? 'Tipe data <strong>Boolean</strong> hanya bernilai TRUE atau FALSE.'
                : 'Tipe data <strong>Teks</strong> otomatis rata kiri dan tidak dapat dijumlahkan dengan rumus matematika.'
            }</div>
          `;
        }

        function selectRange(rngStr) {
          clearHighlights();
          const [start, end] = rngStr.split(':');
          const c1 = cols.indexOf(start[0]);
          const r1 = Number(start.slice(1)) - 1;
          const c2 = cols.indexOf(end[0]);
          const r2 = Number(end.slice(1)) - 1;

          let count = 0;
          for (let r = r1; r <= r2; r++) {
            for (let c = c1; c <= c2; c++) {
              const td = tableEl.querySelector(`td[data-r="${r}"][data-c="${c}"]`);
              if (td) {
                td.style.background = 'rgba(211,150,140,0.38)';
                td.style.outline = '1.5px solid #a94438';
                count++;
              }
            }
          }

          const colCount = c2 - c1 + 1;
          const rowCount = r2 - r1 + 1;
          inspEl.innerHTML = `
            <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;">
              <span class="badge badge-kelas" style="font-family:'JetBrains Mono',monospace;font-size:13px;">Rentang ${rngStr}</span>
              <span class="badge badge-done">${count} Sel Terpilih</span>
            </div>
            <div><strong>Sel Awal (Kiri Atas):</strong> <code class="inline-code">${start}</code></div>
            <div><strong>Sel Akhir (Kanan Bawah):</strong> <code class="inline-code">${end}</code></div>
            <div><strong>Dimensi Rentang:</strong> ${colCount} Kolom × ${rowCount} Baris = <strong>${count} sel</strong></div>
            <div style="margin-top:6px;font-size:12.5px;opacity:0.85;">
              Notasi <code class="inline-code">${rngStr}</code> digunakan di dalam rumus Google Sheets untuk memproses banyak sel sekaligus.
            </div>
          `;
        }

        tableEl.querySelectorAll('td[data-addr]').forEach((td) => {
          td.addEventListener('click', () => selectCell(Number(td.dataset.r), Number(td.dataset.c)));
        });

        rngBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            selectRange(btn.dataset.rng);
            btn.classList.add('active');
          });
        });

        selectCell(1, 2); // Default sorot C2 (92)

        // --- DETEKTOR TIPE DATA ---
        const dtInput = el.querySelector('#dt-input');
        const dtBox = el.querySelector('#dt-cell-box');
        const dtRes = el.querySelector('#dt-result');

        function inspectValue(raw) {
          const val = raw.trim();
          if (!val) {
            dtBox.style.textAlign = 'left';
            dtBox.textContent = '—';
            dtRes.innerHTML = 'Ketik data atau klik salah satu contoh di atas untuk melihat deteksi Google Sheets.';
            return;
          }

          if (val.startsWith("'")) {
            dtBox.style.textAlign = 'left';
            dtBox.textContent = val.slice(1);
            dtRes.innerHTML =
              '<strong>Tipe: Teks (Dipaksa dengan tanda petik)</strong><br/>Perataan: <strong>Rata Kiri</strong>. Angka nol di depan (<code class="inline-code">0</code>) tetap terjaga dan tidak terhapus.';
          } else if (val.startsWith('=')) {
            dtBox.style.textAlign = 'right';
            dtBox.textContent = val + '  (Rumus)';
            dtRes.innerHTML =
              '<strong>Tipe: Formula / Rumus</strong><br/>Diawali tanda <code class="inline-code">=</code>. Google Sheets akan menghitung operasi di belakangnya dan menampilkan hasilnya di sel.';
          } else if (/^(true|false)$/i.test(val)) {
            dtBox.style.textAlign = 'center';
            dtBox.textContent = val.toUpperCase();
            dtRes.innerHTML =
              '<strong>Tipe: Logika (Boolean)</strong><br/>Perataan: <strong>Rata Tengah</strong>. Digunakan untuk status benar/salah atau kotak centang.';
          } else if (/^\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}$/.test(val)) {
            dtBox.style.textAlign = 'right';
            dtBox.textContent = val;
            dtRes.innerHTML =
              '<strong>Tipe: Tanggal (Date)</strong><br/>Perataan: <strong>Rata Kanan</strong>. Dapat diurutkan secara kronologis dan dihitung selisih harinya.';
          } else if (/^-?\d+([.,]\d+)?%?$/.test(val)) {
            dtBox.style.textAlign = 'right';
            dtBox.textContent = val;
            dtRes.innerHTML =
              '✅ <strong>Tipe: Angka (Number)</strong><br/>Perataan: <strong>Rata Kanan</strong>. Murni numerik sehingga <strong>bisa langsung dihitung</strong> memakai rumus matematika!';
          } else {
            dtBox.style.textAlign = 'left';
            dtBox.textContent = val;
            const hasRp = /rp/i.test(val);
            dtRes.innerHTML =
              `<strong>Tipe: Teks (String)</strong><br/>Perataan: <strong>Rata Kiri</strong>. ${
                hasRp
                  ? '⚠️ <strong>Perhatian:</strong> Karena kamu mengetik huruf "Rp" secara manual, Google Sheets membacanya sebagai <strong>Teks</strong> sehingga <strong>tidak bisa dijumlahkan</strong>! Ketik angkanya saja lalu gunakan menu Format → Currency.'
                  : 'Digunakan untuk label, nama, atau keterangan (tidak bisa dijumlahkan secara matematika).'
              }`;
          }
        }

        dtInput.addEventListener('input', () => inspectValue(dtInput.value));
        el.querySelectorAll('#dt-samples button').forEach((btn) => {
          btn.addEventListener('click', () => {
            dtInput.value = btn.dataset.val;
            inspectValue(btn.dataset.val);
          });
        });

        dtInput.value = '85000';
        inspectValue('85000');
      }
    },

    // ==================== 5. KARTU ISTILAH 3D ====================
    {
      type: 'flashcards',
      title: '5. Kartu Istilah Penting (Klik untuk Membalik)',
      intro: 'Klik setiap kartu untuk mengingat kembali istilah dasar data terstruktur dan Google Sheets.',
      cards: [
        {
          icon: '🗂️',
          front: 'Data Terstruktur',
          back: 'Data yang disusun rapi dalam format <strong>baris dan kolom</strong> yang konsisten sehingga mudah dibaca dan dihitung komputer.'
        },
        {
          icon: '📍',
          front: 'Sel (Cell)',
          back: 'Satu kotak pertemuan antara <strong>Kolom (huruf)</strong> dan <strong>Baris (angka)</strong>, misalnya <code class="inline-code">B4</code>.'
        },
        {
          icon: '📐',
          front: 'Rentang (Range)',
          back: 'Kumpulan beberapa sel yang disorot bersamaan, ditulis memakai titik dua (<code class="inline-code">:</code>), contoh <code class="inline-code">A2:D10</code>.'
        },
        {
          icon: '🔎',
          front: 'Formula Bar',
          back: 'Bilah di bagian atas lembar kerja (<code class="inline-code">fx</code>) yang menampilkan isi asli atau rumus di dalam sel aktif.'
        },
        {
          icon: '🔢',
          front: 'Teks vs Angka',
          back: 'Secara bawaan di Google Sheets, tipe data <strong>Teks</strong> rata <strong>kiri</strong>, sedangkan <strong>Angka & Tanggal</strong> rata <strong>kanan</strong>.'
        },
        {
          icon: '📋',
          front: 'Header Kolom',
          back: 'Baris paling atas tabel (Baris 1) yang berisi nama pengenal setiap kolom agar isi data di bawahnya jelas.'
        }
      ]
    },

    // ==================== 6. KESALAHAN UMUM & LATIHAN PRAKTIK ====================
    {
      type: 'accordion',
      title: '6. Kesalahan Umum di Google Sheets & Tugas Praktik Lab',
      intro: 'Klik setiap bagian berikut untuk menghindari kesalahan saat menginput data serta melihat panduan praktik di laboratorium.',
      items: [
        {
          title: 'Kesalahan 1: Mengetik "Rp" atau satuan "kg" langsung bersama angka',
          content:
            'Mengetik <code class="inline-code">Rp 25.000</code> atau <code class="inline-code">5 kg</code> membuat sel terbaca sebagai <strong>Teks</strong> sehingga rumus penjumlahan gagal menghitungnya. Ketik angkanya saja (<code class="inline-code">25000</code> atau <code class="inline-code">5</code>), lalu tulis satuannya di judul kolom (misalnya <code class="inline-code">Berat (kg)</code>) atau pakai menu <strong>Format → Number → Currency</strong>.'
        },
        {
          title: 'Kesalahan 2: Penulisan kategori tidak seragam (Inkonsisten)',
          content:
            'Jika dalam satu kolom Kelas ada yang menulis <code class="inline-code">8A</code>, <code class="inline-code">8 A</code> (pakai spasi), dan <code class="inline-code">VIII-A</code>, komputer akan menganggap ketiganya adalah tiga kelas yang berbeda saat dilakukan penyaringan (<em>Filter</em>).'
        },
        {
          title: 'Kesalahan 3: Menggunakan Merge Cells di bagian tengah data tabel',
          content:
            'Menggabungkan sel (<em>Merge Cells</em>) boleh dipakai untuk judul besar di atas tabel, tetapi <strong>jangan dipakai di dalam baris data</strong> karena akan mengacaukan proses pengurutan (<em>Sort</em>) dan pemilihan rentang (<em>Range</em>).'
        },
        {
          title: 'Tugas Praktik Lab: Menyusun Dataset 20 Baris di Google Sheets',
          content:
            '<ol><li>Buka <strong>Google Sheets</strong> baru dan ubah nama filenya menjadi <code class="inline-code">Latihan1_DataTerstruktur_NamaKamu</code>.</li><li>Ganti nama tab bawah dari <code class="inline-code">Sheet1</code> menjadi <code class="inline-code">Data_Nilai</code>.</li><li>Buat baris <strong>Header</strong> di Baris 1 dengan 5 kolom: <code class="inline-code">No</code>, <code class="inline-code">Nama Siswa</code>, <code class="inline-code">Kelas</code>, <code class="inline-code">Tanggal Ujian</code>, dan <code class="inline-code">Nilai Informatika</code>.</li><li>Isi <strong>20 baris data siswa</strong> (baris 2 sampai 21) dengan penulisan kelas yang seragam dan nilai murni angka tanpa tambahan teks.</li><li>Periksa perataan otomatisnya (Nama rata kiri, Tanggal dan Nilai rata kanan), beri warna lembut pada baris Header, lalu bagikan tautan file ke guru dengan hak akses sesuai instruksi.</li></ol>'
        }
      ]
    },

    // ==================== 7. KUIS UJI PEMAHAMAN (8 SOAL) ====================
    {
      type: 'quiz',
      title: '7. Kuis Uji Pemahaman Bab I (8 Soal)',
      intro: 'Kerjakan soal evaluasi berikut untuk mengecek pemahamanmu terhadap konsep data terstruktur dan Google Sheets.',
      questions: [
        {
          question:
            'Manakah di antara contoh berikut yang merupakan DATA TERSTRUKTUR yang paling siap diolah oleh komputer?',
          options: [
            'Rekaman suara rapat pengurus OSIS',
            'Paragraf curhatan kegiatan ekstrakurikuler di pesan WhatsApp',
            'Tabel daftar nilai 20 siswa yang tersusun dalam kolom No, Nama, Kelas, dan Nilai di Google Sheets',
            'Foto tumpukan kuitansi pembayaran di meja guru'
          ],
          answer: 2,
          explanation:
            'Data terstruktur tersusun rapi ke dalam baris dan kolom dengan tipe data yang konsisten sehingga dapat langsung dihitung, diurutkan, dan disaring komputer.'
        },
        {
          question:
            'Pada Google Sheets, sebuah kotak data terletak tepat pada pertemuan Kolom D dan Baris 7. Penulisan alamat sel yang benar adalah...',
          options: ['7D', 'D7', 'D:7', '7-D'],
          answer: 1,
          explanation:
            'Penulisan alamat sel di aplikasi lembar kerja selalu menyebutkan huruf kolom terlebih dahulu diikuti nomor baris, yaitu D7.'
        },
        {
          question:
            'Notasi rentang (Range) B2:D4 pada Google Sheets mencakup berapa banyak sel secara keseluruhan?',
          options: ['3 sel', '6 sel', '9 sel', '12 sel'],
          answer: 2,
          explanation:
            'Kolom B sampai D terdiri dari 3 kolom (B, C, D), sedangkan Baris 2 sampai 4 terdiri dari 3 baris (2, 3, 4). Jadi totalnya 3 × 3 = 9 sel.'
        },
        {
          question:
            'Aisyah mengetikkan harga buku di sel C2 dengan tulisan "Rp 25.000" secara manual. Saat dilihat, tulisan itu otomatis merapat ke sisi KIRI sel. Apa artinya?',
          options: [
            'Google Sheets membacanya sebagai tipe data Angka siap hitung',
            'Google Sheets membacanya sebagai tipe data Teks (String) karena ada huruf "Rp", sehingga tidak bisa dihitung dengan rumus matematika',
            'Kolom C kurang lebar sehingga angkanya pindah ke kiri',
            'Rumus matematika hanya berlaku pada teks rata kiri'
          ],
          answer: 1,
          explanation:
            'Secara bawaan, Teks otomatis rata kiri sedangkan Angka rata kanan. Penambahan huruf "Rp" manual mengubah angka menjadi Teks.'
        },
        {
          question:
            'Untuk menuliskan nominal uang Rp50.000 di Google Sheets agar tampil berformat Rupiah sekaligus TETAP bisa dijumlahkan memakai rumus, langkah yang benar adalah...',
          options: [
            'Mengetik "Rp50.000" dengan huruf kapital semua',
            'Mengetik angkanya saja (50000), lalu menerapkan Format → Number → Currency (Rupiah)',
            'Mengetik tanda petik satu di depan angka (\'50000)',
            'Menuliskan "lima puluh ribu rupiah" dengan huruf'
          ],
          answer: 1,
          explanation:
            'Mengetik angka murni lalu mengatur format Currency menjaga isi asli sel tetap berupa tipe data Angka sementara tampilannya tetap rapi berformat Rupiah.'
        },
        {
          question:
            'Saat Salma mengetik nomor HP "081363001122" ke dalam sel Google Sheets, angka "0" di paling depan otomatis hilang menjadi "81363001122". Cara paling praktis agar angka nol di depan tidak hilang adalah...',
          options: [
            'Mengganti angka nol dengan huruf O besar',
            'Memberi spasi di setiap angka',
            'Menambahkan tanda petik satu (\') di awal nomor atau mengubah format sel menjadi Plain Text',
            'Memperbesar ukuran huruf menjadi 16 pt'
          ],
          answer: 2,
          explanation:
            'Tanda petik satu (\') di depan atau format Plain Text memberi tahu Google Sheets agar menyimpan deretan angka tersebut sebagai Teks sehingga nol di awal tidak dihapus.'
        },
        {
          question:
            'Bagian pada layar Google Sheets yang berfungsi menampilkan isi asli atau rumus di dalam sel yang sedang dipilih (ditandai ikon fx) disebut...',
          options: ['Tab Sheet', 'Formula Bar', 'Column Header', 'Merge Cells'],
          answer: 1,
          explanation:
            'Formula Bar (ditandai simbol fx) menampilkan teks mentah atau rumus lengkap yang tersimpan di dalam sel aktif.'
        },
        {
          question:
            'Mengapa dalam satu kolom "Kelas" kita harus menulis secara konsisten (misalnya semua memakai "8A"), tidak mencampur antara "8A", "8 A", dan "VIII A"?',
          options: [
            'Karena Google Sheets hanya bisa menyimpan maksimal 2 huruf per sel',
            'Agar warna latar belakang sel tidak berubah sendiri',
            'Karena komputer membedakan spasi dan huruf, sehingga penulisan yang tidak seragam akan dianggap sebagai tiga kelas yang berbeda saat disaring (Filter) atau direkap',
            'Karena angka Romawi tidak bisa diketik di komputer'
          ],
          answer: 2,
          explanation:
            'Komputer membaca teks secara persis karakter demi karakter. Konsistensi penulisan wajib dijaga agar fitur Filter, Sort, dan perhitungan rekap menghasilkan data yang akurat.'
        }
      ]
    }
  ]
};
