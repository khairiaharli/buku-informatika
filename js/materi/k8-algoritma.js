window.MATERI_DATA['k8-algoritma'] = {
  judul: 'BAB III: Algoritma & Notasi Pseudocode',
  elemen: 'Berpikir Komputasional',
  tujuan:
    'Memahami konsep algoritma dan pola kerja Input–Process–Output (IPO), menuliskan aturan penamaan variabel, menerjemahkan rumus perhitungan matematika ke dalam notasi pseudocode (READ dan PRINT), serta membaca dan menyusun diagram alir (flowchart) sederhana.',

  blocks: [
    // ==================== 1. PENGANTAR & PETA KONSEP ====================
    {
      type: 'html',
      title: '1. Dari Rumus Matematika ke Bahasa Komputer',
      content: `
        <p><em>Bismillahirrahmaanirrahiim.</em> Dalam pelajaran Matematika, saat kamu diminta menghitung luas persegi panjang, kamu langsung teringat rumusnya:</p>

        <div style="text-align:center;margin:14px 0;padding:12px;background:var(--beige);border-radius:12px;border:1.5px solid var(--moss-green);font-size:18px;">
          $$L = p \\times l$$
        </div>

        <p>Bagi manusia, rumus singkat itu sudah cukup jelas. Namun, komputer tidak bisa menebak angka berapa yang menjadi $p$ dan $l$, tidak tahu dari mana angka itu berasal, dan tidak tahu apa yang harus dilakukan setelah hasil hitungannya ketemu.</p>
        <p>Komputer membutuhkan <strong>urutan langkah yang rinci, teratur, dan tidak membingungkan</strong>. Urutan langkah logis untuk menyelesaikan suatu masalah inilah yang disebut <strong>Algoritma</strong>.</p>

        <div class="callout">
          <div class="callout-title">📌 Pola Kerja Komputer: Input → Process → Output (IPO)</div>
          Sebelum menulis langkah perhitungan untuk komputer, biasakan memecah masalah menjadi tiga bagian:
          <ul style="margin-top:8px;margin-bottom:0;">
            <li><strong>Input (Masukan):</strong> Angka atau data apa saja yang perlu diberikan ke komputer?</li>
            <li><strong>Process (Proses):</strong> Rumus atau operasi hitung apa yang harus dikerjakan komputer?</li>
            <li><strong>Output (Keluaran):</strong> Hasil akhir apa yang perlu ditampilkan ke layar?</li>
          </ul>
        </div>

        <div class="mermaid" style="text-align:center;margin:16px 0;">
          flowchart TD
            A["Algoritma & Pseudocode"] --> B["Pemetaan IPO"]
            A --> C["Variabel & Operator"]
            A --> D["Notasi Pseudocode"]
            A --> E["Diagram Alir (Flowchart)"]
            B --> B1["Input → Process → Output"]
            C --> C1["Wadah Nilai & Simbol + - * / ( )"]
            D --> D1["ALGORITMA, READ, =, PRINT"]
            E --> E1["Mulai/Selesai, I/O, Proses"]
        </div>
      `
    },

    // ==================== 2. TAB MATERI INTI ====================
    {
      type: 'tabs',
      title: '2. Materi Inti: Variabel, Operator, Pseudocode & Flowchart',
      intro: 'Buka keempat tab berikut secara berurutan untuk memahami cara mengubah rumus hitungan menjadi algoritma yang rapi.',
      tabs: [
        {
          label: '📦 Variabel & Pola IPO',
          content: `
            <p>Bayangkan <strong>variabel</strong> seperti sebuah <strong>wadah atau kotak berlabel</strong> di dalam memori komputer yang digunakan untuk menyimpan sebuah nilai (angka). Label kotak itulah yang disebut <strong>nama variabel</strong>.</p>

            <div class="compare-grid">
              <div class="compare-card accent-moss">
                <h4>✅ Aturan Penamaan Variabel</h4>
                <ul>
                  <li>Gunakan <strong>huruf kecil</strong> yang langsung menggambarkan isinya (hindari hanya 1 huruf seperti <code class="inline-code">x</code> atau <code class="inline-code">y</code>).</li>
                  <li><strong>Tidak boleh ada spasi.</strong> Ganti spasi dengan tanda garis bawah (<code class="inline-code">_</code>).</li>
                  <li><strong>Tidak boleh diawali angka</strong> dan tidak boleh memakai tanda hubung (<code class="inline-code">-</code>) karena dianggap pengurangan.</li>
                </ul>
              </div>
              <div class="compare-card accent-rosy">
                <h4>🔍 Contoh Benar vs Salah</h4>
                <ul>
                  <li>✅ <code class="inline-code">panjang</code>, <code class="inline-code">luas_persegi_panjang</code>, <code class="inline-code">total_bayar</code>, <code class="inline-code">nilai_1</code></li>
                  <li>❌ <code class="inline-code">luas persegi</code> (ada spasi)</li>
                  <li>❌ <code class="inline-code">1_nilai</code> (diawali angka)</li>
                  <li>❌ <code class="inline-code">total-bayar</code> (memakai tanda minus)</li>
                </ul>
              </div>
            </div>

            <h4 style="margin:14px 0 8px;">Contoh Pemetaan IPO pada Kasus Hitungan</h4>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Kasus Hitungan</th>
                    <th>Input (Data Masuk)</th>
                    <th>Process (Rumus Hitung)</th>
                    <th>Output (Hasil)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Luas Persegi Panjang</td>
                    <td><code class="inline-code">panjang</code>, <code class="inline-code">lebar</code></td>
                    <td><code class="inline-code">luas_persegi_panjang = panjang * lebar</code></td>
                    <td><code class="inline-code">luas_persegi_panjang</code></td>
                  </tr>
                  <tr>
                    <td>Total Belanja Buku</td>
                    <td><code class="inline-code">harga_satuan</code>, <code class="inline-code">jumlah_beli</code></td>
                    <td><code class="inline-code">total_bayar = harga_satuan * jumlah_beli</code></td>
                    <td><code class="inline-code">total_bayar</code></td>
                  </tr>
                  <tr>
                    <td>Rata-rata 3 Nilai</td>
                    <td><code class="inline-code">nilai_1</code>, <code class="inline-code">nilai_2</code>, <code class="inline-code">nilai_3</code></td>
                    <td><code class="inline-code">rata_rata = (nilai_1 + nilai_2 + nilai_3) / 3</code></td>
                    <td><code class="inline-code">rata_rata</code></td>
                  </tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          label: '🧮 Kosakata & Operator Hitung',
          content: `
            <p><strong>Pseudocode</strong> adalah cara menuliskan algoritma menggunakan kosakata terbatas yang menyerupai bahasa pemrograman, tetapi tetap mudah dibaca manusia.</p>

            <h4 style="margin:12px 0 8px;">4 Kosakata Dasar Pseudocode yang Kita Gunakan</h4>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Perintah</th>
                    <th>Fungsi</th>
                    <th>Contoh Penulisan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code class="inline-code">ALGORITMA</code></td>
                    <td>Menuliskan judul langkah penyelesaian masalah.</td>
                    <td><code class="inline-code">ALGORITMA hitung_luas_segitiga</code></td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">READ</code></td>
                    <td>Meminta atau membaca nilai masukan (<em>Input</em>) lalu menyimpannya ke wadah variabel.</td>
                    <td><code class="inline-code">READ alas_segitiga</code></td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">=</code></td>
                    <td>Menyimpan hasil perhitungan di sisi kanan ke dalam variabel di sisi kiri.</td>
                    <td><code class="inline-code">luas_segitiga = 0.5 * alas_segitiga * tinggi_segitiga</code></td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">PRINT</code></td>
                    <td>Menampilkan isi variabel hasil akhir (<em>Output</em>) ke layar.</td>
                    <td><code class="inline-code">PRINT luas_segitiga</code></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 style="margin:16px 0 8px;">Konversi Simbol Matematika ke Operator Komputer</h4>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Operasi</th>
                    <th>Simbol Matematika</th>
                    <th>Operator Komputer</th>
                    <th>Contoh di Pseudocode</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Penjumlahan</td><td>$+$</td><td><code class="inline-code">+</code></td><td><code class="inline-code">jumlah = angka_1 + angka_2</code></td></tr>
                  <tr><td>Pengurangan</td><td>$-$</td><td><code class="inline-code">-</code></td><td><code class="inline-code">kembalian = uang_bayar - total_bayar</code></td></tr>
                  <tr><td>Perkalian</td><td>$\\times$ atau $\\cdot$</td><td><code class="inline-code">*</code> (bintang)</td><td><code class="inline-code">keliling_persegi = 4 * panjang_sisi</code></td></tr>
                  <tr><td>Pembagian</td><td>$\\div$ atau per ($\\frac{a}{b}$)</td><td><code class="inline-code">/</code> (garis miring)</td><td><code class="inline-code">harga_per_buah = total_harga / jumlah</code></td></tr>
                  <tr><td>Prioritas Hitung</td><td>Tanda kurung $(...)$</td><td><code class="inline-code">(...)</code></td><td><code class="inline-code">keliling = 2 * (panjang + lebar)</code></td></tr>
                </tbody>
              </table>
            </div>

            <div class="callout">
              <div class="callout-title">⚠️ Perhatikan Tanda Kurung dan Desimal!</div>
              <ul style="margin-bottom:0;">
                <li>Komputer selalu mengerjakan <strong>perkalian (<code class="inline-code">*</code>) dan pembagian (<code class="inline-code">/</code>) lebih dulu</strong> daripada penjumlahan (<code class="inline-code">+</code>) dan pengurangan (<code class="inline-code">-</code>). Gunakan tanda kurung <code class="inline-code">( )</code> untuk bagian yang wajib dijumlahkan terlebih dahulu.</li>
                <li>Bilangan pecahan seperti $\\frac{1}{2}$ ditulis dengan <strong>titik desimal</strong> (<code class="inline-code">0.5</code>), bukan koma (<code class="inline-code">0,5</code>).</li>
              </ul>
            </div>
          `
        },
        {
          label: '📝 Contoh Kasus Hitung',
          content: `
            <p>Pelajari keempat contoh kasus perhitungan berikut dari tingkat dasar hingga gabungan beberapa langkah hitung:</p>

            <div class="compare-grid">
              <div class="compare-card">
                <h4>Kasus 1: Luas Persegi Panjang</h4>
                <p style="font-size:13.5px;">Rumus: $L = p \\times l$</p>
                <pre class="code-block" style="margin:8px 0 0;font-size:12.5px;">ALGORITMA hitung_luas_persegi_panjang
READ panjang
READ lebar
luas_persegi_panjang = panjang * lebar
PRINT luas_persegi_panjang</pre>
              </div>

              <div class="compare-card accent-moss">
                <h4>Kasus 2: Luas Segitiga</h4>
                <p style="font-size:13.5px;">Rumus: $L = \\frac{1}{2} \\times a \\times t$</p>
                <pre class="code-block" style="margin:8px 0 0;font-size:12.5px;">ALGORITMA hitung_luas_segitiga
READ alas_segitiga
READ tinggi_segitiga
luas_segitiga = 0.5 * alas_segitiga * tinggi_segitiga
PRINT luas_segitiga</pre>
              </div>

              <div class="compare-card accent-rosy">
                <h4>Kasus 3: Belanja & Kembalian</h4>
                <p style="font-size:13.5px;">Dua tahap proses berurutan:</p>
                <pre class="code-block" style="margin:8px 0 0;font-size:12.5px;">ALGORITMA hitung_kembalian_belanja
READ harga_satuan
READ jumlah_beli
READ uang_bayar
total_bayar = harga_satuan * jumlah_beli
uang_kembalian = uang_bayar - total_bayar
PRINT total_bayar
PRINT uang_kembalian</pre>
              </div>

              <div class="compare-card">
                <h4>Kasus 4: Rata-Rata 3 Nilai</h4>
                <p style="font-size:13.5px;">Rumus: $\\text{Rata-rata} = \\frac{n_1 + n_2 + n_3}{3}$</p>
                <pre class="code-block" style="margin:8px 0 0;font-size:12.5px;">ALGORITMA hitung_rata_rata_nilai
READ nilai_1
READ nilai_2
READ nilai_3
rata_rata = (nilai_1 + nilai_2 + nilai_3) / 3
PRINT rata_rata</pre>
              </div>
            </div>
          `
        },
        {
          label: '🔀 Diagram Alir (Flowchart)',
          content: `
            <p><strong>Flowchart (Diagram Alir)</strong> adalah cara menyajikan algoritma menggunakan simbol-simbol bentuk bangun datar yang dihubungkan oleh anak panah. Setiap bentuk memiliki arti baku:</p>

            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Bentuk Simbol</th>
                    <th>Nama Simbol</th>
                    <th>Fungsi pada Algoritma Hitungan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><strong>Oval / Kapsul</strong></td><td>Terminator</td><td>Menandai titik <strong>Mulai</strong> dan <strong>Selesai</strong>.</td></tr>
                  <tr><td><strong>Jajargenjang</strong></td><td>Input / Output</td><td>Menuliskan perintah <strong>READ</strong> (masukan) dan <strong>PRINT</strong> (keluaran).</td></tr>
                  <tr><td><strong>Persegi Panjang</strong></td><td>Process (Proses)</td><td>Menuliskan <strong>rumus perhitungan</strong> dan penyimpanan ke variabel (<code class="inline-code">=</code>).</td></tr>
                  <tr><td><strong>Garis Panah</strong></td><td>Flowline (Alur)</td><td>Menunjukkan urutan arah jalannya langkah dari atas ke bawah.</td></tr>
                </tbody>
              </table>
            </div>

            <h4 style="margin:16px 0 8px;">Contoh Flowchart: Menghitung Luas Segitiga</h4>
            <div class="mermaid" style="text-align:center;margin:12px 0;">
              flowchart TD
                A(["Mulai"]) --> B[/"READ alas_segitiga, tinggi_segitiga"/]
                B --> C["luas_segitiga = 0.5 * alas_segitiga * tinggi_segitiga"]
                C --> D[/"PRINT luas_segitiga"/]
                D --> E(["Selesai"])
            </div>
          `
        }
      ]
    },

    // ==================== 3. SIMULATOR 1: EKSEKUSI PSEUDOCODE ====================
    {
      type: 'interactive',
      title: '3. Simulator Eksekusi Pseudocode (READ → Proses → PRINT)',
      intro: 'Pilih salah satu kasus hitungan, masukkan angka yang kamu inginkan, lalu klik "Jalankan Langkah demi Langkah" untuk melihat bagaimana komputer mengisi wadah variabel dan menghitung hasilnya.',
      html: `
        <div id="sim-case-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <button class="tab-btn active" data-sc="pp">▭ Luas Persegi Panjang</button>
          <button class="tab-btn" data-sc="segitiga">△ Luas Segitiga</button>
          <button class="tab-btn" data-sc="belanja">🛒 Belanja & Kembalian</button>
          <button class="tab-btn" data-sc="rata">📊 Rata-rata 3 Nilai</button>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:16px;align-items:start;">
          <!-- Kolom Kiri: Input & Pseudocode -->
          <div>
            <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:12px;padding:14px;margin-bottom:12px;">
              <div style="font-size:13px;font-weight:800;color:var(--midnight-green);margin-bottom:8px;">1. Masukkan Nilai Input (READ):</div>
              <div id="sim-inputs" style="display:flex;flex-wrap:wrap;gap:10px;"></div>
            </div>

            <div style="background:var(--dark-green);color:var(--beige);border-radius:12px;padding:14px 16px;font-family:'JetBrains Mono',monospace;font-size:12.5px;border-left:4px solid var(--rosy-brown);">
              <div style="font-size:11px;color:var(--rosy-brown);margin-bottom:8px;font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;">KODE PSEUDOCODE:</div>
              <div id="sim-code-lines" style="display:flex;flex-direction:column;gap:4px;"></div>
            </div>
          </div>

          <!-- Kolom Kanan: Memori Variabel & Layar Output -->
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div style="background:var(--beige-card);border:1.5px solid rgba(131,153,88,0.5);border-radius:12px;padding:14px;">
              <div style="font-size:13px;font-weight:800;color:var(--midnight-green);margin-bottom:8px;">2. Isi Wadah Variabel di Memori:</div>
              <div id="sim-memory" style="display:flex;flex-wrap:wrap;gap:8px;min-height:48px;align-items:center;">
                <span style="font-size:13px;opacity:0.7;">(Belum ada variabel terisi — klik Jalankan)</span>
              </div>
            </div>

            <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.35);border-radius:12px;padding:14px;">
              <div style="font-size:13px;font-weight:800;color:var(--midnight-green);margin-bottom:6px;">3. Penjelasan Langkah Aktif:</div>
              <div id="sim-trace" style="font-size:13.5px;min-height:44px;">Klik <strong>Jalankan Langkah</strong> atau <strong>Hitung Langsung</strong> di bawah untuk melihat proses komputer.</div>
            </div>

            <div style="background:var(--midnight-green);color:var(--beige);border-radius:12px;padding:14px 16px;border-bottom:4px solid var(--rosy-brown);">
              <div style="font-size:11.5px;text-transform:uppercase;letter-spacing:0.6px;color:var(--rosy-brown);font-weight:800;margin-bottom:4px;">🖥️ Layar Output (PRINT)</div>
              <div id="sim-output" style="font-family:'JetBrains Mono',monospace;font-size:15px;font-weight:600;min-height:26px;">—</div>
            </div>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;">
          <button id="sim-step-btn" class="btn-primary">▶ Jalankan 1 Langkah</button>
          <button id="sim-run-all" class="btn-accent">⚡ Hitung Langsung</button>
          <button id="sim-reset-btn" class="btn-outline">🔄 Reset</button>
        </div>
      `,
      onMount(el) {
        const formatNum = (n) => (Number.isInteger(n) ? String(n) : Number(n.toFixed(2)).toString());

        const cases = {
          pp: {
            inputs: [
              { key: 'panjang', label: 'panjang', def: 12 },
              { key: 'lebar', label: 'lebar', def: 5 }
            ],
            buildSteps(v) {
              const luas = v.panjang * v.lebar;
              return [
                { line: 'ALGORITMA hitung_luas_persegi_panjang', mem: {}, out: '—', note: 'Komputer memulai algoritma <strong>hitung_luas_persegi_panjang</strong>.' },
                { line: 'READ panjang', mem: { panjang: v.panjang }, out: '—', note: `Komputer membaca angka <strong>${v.panjang}</strong> dan menyimpannya ke wadah <code class="inline-code">panjang</code>.` },
                { line: 'READ lebar', mem: { panjang: v.panjang, lebar: v.lebar }, out: '—', note: `Komputer membaca angka <strong>${v.lebar}</strong> dan menyimpannya ke wadah <code class="inline-code">lebar</code>.` },
                { line: 'luas_persegi_panjang = panjang * lebar', mem: { panjang: v.panjang, lebar: v.lebar, luas_persegi_panjang: luas }, out: '—', note: `Proses hitung: <strong>${v.panjang} * ${v.lebar} = ${formatNum(luas)}</strong>, lalu disimpan ke <code class="inline-code">luas_persegi_panjang</code>.` },
                { line: 'PRINT luas_persegi_panjang', mem: { panjang: v.panjang, lebar: v.lebar, luas_persegi_panjang: luas }, out: formatNum(luas), note: `Komputer menampilkan isi variabel <code class="inline-code">luas_persegi_panjang</code> ke layar: <strong>${formatNum(luas)}</strong>.` }
              ];
            }
          },
          segitiga: {
            inputs: [
              { key: 'alas_segitiga', label: 'alas_segitiga', def: 10 },
              { key: 'tinggi_segitiga', label: 'tinggi_segitiga', def: 6 }
            ],
            buildSteps(v) {
              const luas = 0.5 * v.alas_segitiga * v.tinggi_segitiga;
              return [
                { line: 'ALGORITMA hitung_luas_segitiga', mem: {}, out: '—', note: 'Komputer memulai algoritma <strong>hitung_luas_segitiga</strong>.' },
                { line: 'READ alas_segitiga', mem: { alas_segitiga: v.alas_segitiga }, out: '—', note: `Nilai <strong>${v.alas_segitiga}</strong> dimasukkan ke variabel <code class="inline-code">alas_segitiga</code>.` },
                { line: 'READ tinggi_segitiga', mem: { alas_segitiga: v.alas_segitiga, tinggi_segitiga: v.tinggi_segitiga }, out: '—', note: `Nilai <strong>${v.tinggi_segitiga}</strong> dimasukkan ke variabel <code class="inline-code">tinggi_segitiga</code>.` },
                { line: 'luas_segitiga = 0.5 * alas_segitiga * tinggi_segitiga', mem: { alas_segitiga: v.alas_segitiga, tinggi_segitiga: v.tinggi_segitiga, luas_segitiga: luas }, out: '—', note: `Proses hitung: <strong>0.5 * ${v.alas_segitiga} * ${v.tinggi_segitiga} = ${formatNum(luas)}</strong>.` },
                { line: 'PRINT luas_segitiga', mem: { alas_segitiga: v.alas_segitiga, tinggi_segitiga: v.tinggi_segitiga, luas_segitiga: luas }, out: formatNum(luas), note: `Hasil <strong>${formatNum(luas)}</strong> ditampilkan ke layar.` }
              ];
            }
          },
          belanja: {
            inputs: [
              { key: 'harga_satuan', label: 'harga_satuan', def: 15000 },
              { key: 'jumlah_beli', label: 'jumlah_beli', def: 3 },
              { key: 'uang_bayar', label: 'uang_bayar', def: 50000 }
            ],
            buildSteps(v) {
              const total = v.harga_satuan * v.jumlah_beli;
              const kembali = v.uang_bayar - total;
              return [
                { line: 'ALGORITMA hitung_kembalian_belanja', mem: {}, out: '—', note: 'Komputer memulai algoritma perhitungan total belanja dan kembalian.' },
                { line: 'READ harga_satuan', mem: { harga_satuan: v.harga_satuan }, out: '—', note: `Harga 1 barang <strong>${v.harga_satuan}</strong> disimpan ke <code class="inline-code">harga_satuan</code>.` },
                { line: 'READ jumlah_beli', mem: { harga_satuan: v.harga_satuan, jumlah_beli: v.jumlah_beli }, out: '—', note: `Jumlah barang <strong>${v.jumlah_beli}</strong> disimpan ke <code class="inline-code">jumlah_beli</code>.` },
                { line: 'READ uang_bayar', mem: { harga_satuan: v.harga_satuan, jumlah_beli: v.jumlah_beli, uang_bayar: v.uang_bayar }, out: '—', note: `Uang pembeli <strong>${v.uang_bayar}</strong> disimpan ke <code class="inline-code">uang_bayar</code>.` },
                { line: 'total_bayar = harga_satuan * jumlah_beli', mem: { harga_satuan: v.harga_satuan, jumlah_beli: v.jumlah_beli, uang_bayar: v.uang_bayar, total_bayar: total }, out: '—', note: `Proses 1: <strong>${v.harga_satuan} * ${v.jumlah_beli} = ${formatNum(total)}</strong>.` },
                { line: 'uang_kembalian = uang_bayar - total_bayar', mem: { harga_satuan: v.harga_satuan, jumlah_beli: v.jumlah_beli, uang_bayar: v.uang_bayar, total_bayar: total, uang_kembalian: kembali }, out: '—', note: `Proses 2: <strong>${v.uang_bayar} - ${formatNum(total)} = ${formatNum(kembali)}</strong>.` },
                { line: 'PRINT total_bayar', mem: { harga_satuan: v.harga_satuan, jumlah_beli: v.jumlah_beli, uang_bayar: v.uang_bayar, total_bayar: total, uang_kembalian: kembali }, out: `total_bayar = ${formatNum(total)}`, note: `Menampilkan total yang harus dibayar: <strong>${formatNum(total)}</strong>.` },
                { line: 'PRINT uang_kembalian', mem: { harga_satuan: v.harga_satuan, jumlah_beli: v.jumlah_beli, uang_bayar: v.uang_bayar, total_bayar: total, uang_kembalian: kembali }, out: `total_bayar = ${formatNum(total)} | uang_kembalian = ${formatNum(kembali)}`, note: `Menampilkan uang kembalian pembeli: <strong>${formatNum(kembali)}</strong>.` }
              ];
            }
          },
          rata: {
            inputs: [
              { key: 'nilai_1', label: 'nilai_1', def: 80 },
              { key: 'nilai_2', label: 'nilai_2', def: 90 },
              { key: 'nilai_3', label: 'nilai_3', def: 85 }
            ],
            buildSteps(v) {
              const jumlah = v.nilai_1 + v.nilai_2 + v.nilai_3;
              const rata = jumlah / 3;
              return [
                { line: 'ALGORITMA hitung_rata_rata_nilai', mem: {}, out: '—', note: 'Komputer memulai algoritma hitung rata-rata 3 nilai ulangan.' },
                { line: 'READ nilai_1', mem: { nilai_1: v.nilai_1 }, out: '—', note: `Membaca <code class="inline-code">nilai_1</code> = <strong>${v.nilai_1}</strong>.` },
                { line: 'READ nilai_2', mem: { nilai_1: v.nilai_1, nilai_2: v.nilai_2 }, out: '—', note: `Membaca <code class="inline-code">nilai_2</code> = <strong>${v.nilai_2}</strong>.` },
                { line: 'READ nilai_3', mem: { nilai_1: v.nilai_1, nilai_2: v.nilai_2, nilai_3: v.nilai_3 }, out: '—', note: `Membaca <code class="inline-code">nilai_3</code> = <strong>${v.nilai_3}</strong>.` },
                { line: 'rata_rata = (nilai_1 + nilai_2 + nilai_3) / 3', mem: { nilai_1: v.nilai_1, nilai_2: v.nilai_2, nilai_3: v.nilai_3, rata_rata: rata }, out: '—', note: `Dalam kurung dihitung dulu: (${v.nilai_1} + ${v.nilai_2} + ${v.nilai_3}) = ${formatNum(jumlah)}, lalu dibagi 3 = <strong>${formatNum(rata)}</strong>.` },
                { line: 'PRINT rata_rata', mem: { nilai_1: v.nilai_1, nilai_2: v.nilai_2, nilai_3: v.nilai_3, rata_rata: rata }, out: formatNum(rata), note: `Menampilkan nilai rata-rata ke layar: <strong>${formatNum(rata)}</strong>.` }
              ];
            }
          }
        };

        let activeSc = 'pp';
        let currentStep = -1;

        const inputsEl = el.querySelector('#sim-inputs');
        const codeEl = el.querySelector('#sim-code-lines');
        const memEl = el.querySelector('#sim-memory');
        const traceEl = el.querySelector('#sim-trace');
        const outEl = el.querySelector('#sim-output');

        function getValues() {
          const vals = {};
          cases[activeSc].inputs.forEach((inp) => {
            const field = inputsEl.querySelector(`[data-in="${inp.key}"]`);
            vals[inp.key] = field ? Number(field.value) || 0 : inp.def;
          });
          return vals;
        }

        function renderInputs() {
          inputsEl.innerHTML = cases[activeSc].inputs
            .map(
              (inp) => `
              <div>
                <label style="display:block;font-size:12px;font-weight:700;font-family:'JetBrains Mono',monospace;margin-bottom:3px;">${inp.label}</label>
                <input type="number" data-in="${inp.key}" value="${inp.def}" style="width:108px;padding:6px 10px;border-radius:8px;border:1.5px solid var(--midnight-green);font-family:'JetBrains Mono',monospace;font-weight:600;font-size:13.5px;background:#fff;color:var(--dark-green);" />
              </div>
            `
            )
            .join('');

          inputsEl.querySelectorAll('input').forEach((field) => {
            field.addEventListener('input', () => {
              if (currentStep >= 0) renderStep(currentStep);
            });
          });
        }

        function renderStep(stepIdx) {
          const steps = cases[activeSc].buildSteps(getValues());
          currentStep = stepIdx;

          codeEl.innerHTML = steps
            .map((s, idx) => {
              const isActive = idx === currentStep;
              const isPast = idx < currentStep;
              return `
                <div style="padding:5px 8px;border-radius:6px;transition:all 0.2s;${
                  isActive
                    ? 'background:rgba(211,150,140,0.34);color:#fff;font-weight:700;border-left:3px solid var(--rosy-brown);'
                    : isPast
                    ? 'opacity:0.75;'
                    : 'opacity:0.95;'
                }">${isActive ? '▶ ' : '  '}${s.line}</div>
              `;
            })
            .join('');

          if (currentStep < 0) {
            memEl.innerHTML = '<span style="font-size:13px;opacity:0.7;">(Belum ada variabel terisi — klik Jalankan)</span>';
            traceEl.innerHTML = 'Klik <strong>Jalankan 1 Langkah</strong> atau <strong>Hitung Langsung</strong> untuk melihat proses komputer.';
            outEl.textContent = '—';
            return;
          }

          const cur = steps[currentStep];
          const entries = Object.entries(cur.mem);
          memEl.innerHTML =
            entries.length === 0
              ? '<span style="font-size:13px;opacity:0.7;">(Memori masih kosong)</span>'
              : entries
                  .map(
                    ([k, val]) => `
                <div style="background:var(--beige);border:1.5px solid var(--moss-green);border-radius:10px;padding:6px 10px;text-align:center;">
                  <div style="font-size:11px;font-family:'JetBrains Mono',monospace;color:var(--midnight-green);font-weight:700;">${k}</div>
                  <div style="font-size:15px;font-weight:800;color:var(--dark-green);">${formatNum(val)}</div>
                </div>
              `
                  )
                  .join('');

          traceEl.innerHTML = cur.note;
          outEl.textContent = cur.out;
        }

        el.querySelectorAll('#sim-case-tabs .tab-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#sim-case-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            activeSc = btn.dataset.sc;
            renderInputs();
            renderStep(-1);
          });
        });

        el.querySelector('#sim-step-btn').addEventListener('click', () => {
          const total = cases[activeSc].buildSteps(getValues()).length;
          if (currentStep + 1 < total) renderStep(currentStep + 1);
          else renderStep(0);
        });

        el.querySelector('#sim-run-all').addEventListener('click', () => {
          const total = cases[activeSc].buildSteps(getValues()).length;
          renderStep(total - 1);
        });

        el.querySelector('#sim-reset-btn').addEventListener('click', () => renderStep(-1));

        renderInputs();
        renderStep(-1);
      }
    },

    // ==================== 4. LATIHAN 2: SUSUN BARIS PSEUDOCODE ====================
    {
      type: 'interactive',
      title: '4. Latihan Susun Urutan Pseudocode',
      intro: 'Klik potongan baris yang diacak berikut secara berurutan dari langkah pertama sampai terakhir agar membentuk algoritma hitungan yang benar!',
      html: `
        <div id="ord-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <button class="tab-btn active" data-o="0">⬜ Kasus 1: Keliling Persegi</button>
          <button class="tab-btn" data-o="1">⏱️ Kasus 2: Jam ke Menit</button>
          <button class="tab-btn" data-o="2">⏢ Kasus 3: Luas Trapesium</button>
        </div>

        <div id="ord-brief" style="background:var(--beige-card);padding:13px 16px;border-radius:12px;border-left:4px solid var(--moss-green);margin-bottom:14px;font-size:14px;"></div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px;margin-bottom:14px;">
          <div>
            <div style="font-size:12.5px;font-weight:800;color:var(--midnight-green);margin-bottom:8px;">Potongan Baris (Klik untuk memindahkan):</div>
            <div id="ord-pool" style="display:flex;flex-direction:column;gap:7px;"></div>
          </div>
          <div>
            <div style="font-size:12.5px;font-weight:800;color:var(--midnight-green);margin-bottom:8px;">Susunan Jawabanmu (Klik baris untuk batal):</div>
            <div id="ord-answer" style="min-height:150px;background:var(--dark-green);color:var(--beige);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:6px;font-family:'JetBrains Mono',monospace;font-size:12.5px;"></div>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <button id="ord-check" class="btn-primary">✅ Periksa Urutan</button>
          <button id="ord-reset" class="btn-outline">🔄 Susun Ulang</button>
        </div>
        <div id="ord-fb" style="font-size:14px;"></div>
      `,
      onMount(el) {
        const puzzles = [
          {
            brief:
              '<strong>Kasus 1:</strong> Susun pseudocode untuk menghitung <strong>Keliling Persegi</strong> ($K = 4 \\times s$) menggunakan variabel <code class="inline-code">panjang_sisi</code> dan <code class="inline-code">keliling_persegi</code>.',
            correct: [
              'ALGORITMA hitung_keliling_persegi',
              'READ panjang_sisi',
              'keliling_persegi = 4 * panjang_sisi',
              'PRINT keliling_persegi'
            ],
            shuffled: [
              'keliling_persegi = 4 * panjang_sisi',
              'PRINT keliling_persegi',
              'ALGORITMA hitung_keliling_persegi',
              'READ panjang_sisi'
            ]
          },
          {
            brief:
              '<strong>Kasus 2:</strong> Susun pseudocode untuk mengubah satuan waktu dari <strong>Jam ke Menit</strong> ($1\\text{ jam} = 60\\text{ menit}$).',
            correct: [
              'ALGORITMA konversi_jam_ke_menit',
              'READ jumlah_jam',
              'jumlah_menit = jumlah_jam * 60',
              'PRINT jumlah_menit'
            ],
            shuffled: [
              'READ jumlah_jam',
              'PRINT jumlah_menit',
              'jumlah_menit = jumlah_jam * 60',
              'ALGORITMA konversi_jam_ke_menit'
            ]
          },
          {
            brief:
              '<strong>Kasus 3:</strong> Susun pseudocode menghitung <strong>Luas Trapesium</strong> dengan rumus $L = \\frac{(a + b) \\times t}{2}$. <em>(Urutan baris READ boleh ditukar antar-input).</em>',
            correct: [
              'ALGORITMA hitung_luas_trapesium',
              'READ sisi_atas',
              'READ sisi_bawah',
              'READ tinggi',
              'luas_trapesium = (sisi_atas + sisi_bawah) * tinggi / 2',
              'PRINT luas_trapesium'
            ],
            flexibleReadIndices: [1, 2, 3],
            shuffled: [
              'luas_trapesium = (sisi_atas + sisi_bawah) * tinggi / 2',
              'READ tinggi',
              'ALGORITMA hitung_luas_trapesium',
              'PRINT luas_trapesium',
              'READ sisi_atas',
              'READ sisi_bawah'
            ]
          }
        ];

        let cur = 0;
        let pool = [];
        let answer = [];

        const briefEl = el.querySelector('#ord-brief');
        const poolEl = el.querySelector('#ord-pool');
        const ansEl = el.querySelector('#ord-answer');
        const fbEl = el.querySelector('#ord-fb');

        function loadPuzzle(idx) {
          cur = idx;
          pool = [...puzzles[cur].shuffled];
          answer = [];
          briefEl.innerHTML = puzzles[cur].brief;
          fbEl.innerHTML = '';
          if (window.renderMathInElement) {
            renderMathInElement(briefEl, {
              delimiters: [{ left: '$', right: '$', display: false }],
              throwOnError: false
            });
          }
          renderLists();
        }

        function renderLists() {
          poolEl.innerHTML =
            pool.length === 0
              ? '<div style="font-size:13px;opacity:0.7;padding:8px;">Semua baris sudah dipindahkan. Klik "Periksa Urutan".</div>'
              : pool
                  .map(
                    (line, i) =>
                      `<button class="quiz-opt" data-pool="${i}" style="font-family:'JetBrains Mono',monospace;font-size:12.5px;padding:9px 12px;">${line}</button>`
                  )
                  .join('');

          ansEl.innerHTML =
            answer.length === 0
              ? '<div style="opacity:0.55;font-family:\'Plus Jakarta Sans\',sans-serif;">(Belum ada baris dipilih)</div>'
              : answer
                  .map(
                    (line, i) =>
                      `<button data-ans="${i}" style="text-align:left;background:rgba(247,244,213,0.14);color:var(--beige);border:1px solid rgba(211,150,140,0.45);border-radius:7px;padding:7px 10px;font-family:'JetBrains Mono',monospace;font-size:12.5px;cursor:pointer;">${i + 1}. ${line}</button>`
                  )
                  .join('');

          poolEl.querySelectorAll('[data-pool]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const i = Number(btn.dataset.pool);
              answer.push(pool.splice(i, 1)[0]);
              fbEl.innerHTML = '';
              renderLists();
            });
          });

          ansEl.querySelectorAll('[data-ans]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const i = Number(btn.dataset.ans);
              pool.push(answer.splice(i, 1)[0]);
              fbEl.innerHTML = '';
              renderLists();
            });
          });
        }

        el.querySelector('#ord-check').addEventListener('click', () => {
          const p = puzzles[cur];
          if (answer.length < p.correct.length) {
            fbEl.innerHTML =
              '<div class="callout" style="margin:0;">Pindahkan semua potongan baris terlebih dahulu sebelum memeriksa urutan.</div>';
            return;
          }

          let isRight = false;
          if (p.flexibleReadIndices) {
            const firstOk = answer[0] === p.correct[0];
            const lastTwoOk = answer[4] === p.correct[4] && answer[5] === p.correct[5];
            const expectedReads = [p.correct[1], p.correct[2], p.correct[3]].sort().join('|');
            const actualReads = [answer[1], answer[2], answer[3]].sort().join('|');
            isRight = firstOk && lastTwoOk && expectedReads === actualReads;
          } else {
            isRight = answer.every((line, i) => line === p.correct[i]);
          }

          if (isRight) {
            fbEl.innerHTML =
              '<div class="callout callout-moss" style="margin:0;"><strong>✅ Urutan tepat!</strong> Algoritma dimulai dari judul (<code class="inline-code">ALGORITMA</code>), membaca semua masukan (<code class="inline-code">READ</code>), menghitung rumus (<code class="inline-code">=</code>), lalu menampilkan hasil (<code class="inline-code">PRINT</code>).</div>';
          } else {
            fbEl.innerHTML =
              '<div class="callout" style="margin:0;"><strong>❌ Urutannya belum tepat.</strong> Pastikan urutannya selalu mengikuti pola: <strong>ALGORITMA → semua READ → proses hitung (=) → PRINT</strong>.</div>';
          }
        });

        el.querySelector('#ord-reset').addEventListener('click', () => loadPuzzle(cur));

        el.querySelectorAll('#ord-tabs .tab-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#ord-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            loadPuzzle(Number(btn.dataset.o));
          });
        });

        loadPuzzle(0);
      }
    },

    // ==================== 5. KARTU ISTILAH 3D ====================
    {
      type: 'flashcards',
      title: '5. Kartu Istilah Penting (Klik untuk Membalik)',
      intro: 'Klik setiap kartu untuk mengingat kembali pengertian istilah utama pada bab Algoritma dan Pseudocode.',
      cards: [
        {
          icon: '🧭',
          front: 'Algoritma',
          back: 'Urutan langkah yang logis, teratur, dan tidak membingungkan untuk menyelesaikan suatu masalah.'
        },
        {
          icon: '🔄',
          front: 'Pola IPO',
          back: '<strong>Input</strong> (data masuk) → <strong>Process</strong> (perhitungan/pengolahan) → <strong>Output</strong> (hasil yang ditampilkan).'
        },
        {
          icon: '📦',
          front: 'Variabel',
          back: 'Wadah berlabel di memori komputer untuk menyimpan nilai. Ditulis huruf kecil tanpa spasi (memakai garis bawah <code class="inline-code">_</code>).'
        },
        {
          icon: '⌨️',
          front: 'READ & PRINT',
          back: '<code class="inline-code">READ</code> membaca data masukan ke dalam variabel; <code class="inline-code">PRINT</code> menampilkan isi variabel hasil ke layar.'
        },
        {
          icon: '✖️',
          front: 'Operator * dan /',
          back: 'Dalam komputer, tanda perkalian ditulis dengan bintang (<code class="inline-code">*</code>) dan pembagian ditulis dengan garis miring (<code class="inline-code">/</code>).'
        },
        {
          icon: '🔀',
          front: 'Flowchart',
          back: 'Diagram alir yang menggambarkan urutan langkah algoritma memakai simbol oval, jajargenjang, persegi panjang, dan panah.'
        }
      ]
    },

    // ==================== 6. KESALAHAN UMUM, PYTHON & LATIHAN BUKU ====================
    {
      type: 'accordion',
      title: '6. Kesalahan Umum, Jembatan ke Python & Latihan Mandiri',
      intro: 'Klik setiap bagian berikut untuk menghindari kesalahan hitung yang sering terjadi dan mencoba latihan di buku catatan.',
      items: [
        {
          title: 'Kesalahan 1: Menghitung rumus sebelum perintah READ',
          content:
            'Menulis <code class="inline-code">luas = panjang * lebar</code> sebelum <code class="inline-code">READ panjang</code> membuat komputer bingung karena wadah <code class="inline-code">panjang</code> dan <code class="inline-code">lebar</code> masih kosong. Semua data masukan wajib dibaca terlebih dahulu.'
        },
        {
          title: 'Kesalahan 2: Lupa tanda kurung pada rumus rata-rata atau keliling',
          content:
            'Jika menulis <code class="inline-code">rata_rata = 80 + 90 + 70 / 3</code> tanpa tanda kurung, komputer akan membagi <code class="inline-code">70 / 3</code> terlebih dahulu sehingga hasilnya salah (<code class="inline-code">193.33</code>). Penulisan yang benar: <code class="inline-code">rata_rata = (80 + 90 + 70) / 3</code> sehingga hasilnya <code class="inline-code">80</code>.'
        },
        {
          title: 'Jembatan ke Pemrograman Python (Bisa Dicoba di Google Colab)',
          content:
            'Pseudocode yang kamu tulis dengan <code class="inline-code">READ</code> dan <code class="inline-code">PRINT</code> sangat dekat dengan kode bahasa pemrograman <strong>Python</strong>. Perhatikan perbandingannya pada kasus Luas Persegi Panjang:<pre class="code-block" style="margin-top:8px;">panjang = float(input("Masukkan panjang: "))\nlebar = float(input("Masukkan lebar: "))\nluas_persegi_panjang = panjang * lebar\nprint("Luas persegi panjang =", luas_persegi_panjang)</pre>'
        },
        {
          title: 'Latihan Mandiri di Buku Catatan (3 Kasus Hitungan)',
          content:
            'Tuliskan pemetaan <strong>IPO</strong> dan <strong>Pseudocode lengkap</strong> untuk tiga kasus berikut di buku catatanmu:<ol style="margin-top:6px;margin-bottom:0;"><li><strong>Keliling Persegi Panjang:</strong> Rumus $K = 2 \\times (p + l)$ dengan variabel <code class="inline-code">panjang</code>, <code class="inline-code">lebar</code>, dan <code class="inline-code">keliling_persegi_panjang</code>.</li><li><strong>Volume Balok:</strong> Rumus $V = p \\times l \\times t$ dengan variabel <code class="inline-code">panjang</code>, <code class="inline-code">lebar</code>, <code class="inline-code">tinggi</code>, dan <code class="inline-code">volume_balok</code>.</li><li><strong>Sisa Uang Saku Mingguan:</strong> Diketahui <code class="inline-code">uang_saku</code> dan <code class="inline-code">jajan_per_hari</code> selama 5 hari sekolah. Hitung <code class="inline-code">total_jajan</code> lalu tampilkan <code class="inline-code">sisa_uang</code>!</li></ol>'
        }
      ]
    },

    // ==================== 7. KUIS UJI PEMAHAMAN (8 SOAL) ====================
    {
      type: 'quiz',
      title: '7. Kuis Uji Pemahaman Bab III (8 Soal)',
      intro: 'Kerjakan soal pelacakan nilai variabel dan penyusunan rumus berikut. Skor dan pembahasan akan muncul langsung.',
      questions: [
        {
          question:
            'Perhatikan potongan pseudocode berikut:<br/><code>READ panjang</code> (diisi 8)<br/><code>READ lebar</code> (diisi 5)<br/><code>keliling = 2 * (panjang + lebar)</code><br/><code>PRINT keliling</code><br/>Berapakah angka yang akan ditampilkan di layar?',
          options: ['13', '21', '26', '40'],
          answer: 2,
          explanation:
            'Bagian di dalam kurung dihitung dulu: 8 + 5 = 13. Lalu dikalikan 2 sehingga 2 * 13 = 26.'
        },
        {
          question:
            'Manakah penulisan nama variabel yang BENAR sesuai aturan penamaan variabel pada pseudocode?',
          options: [
            'luas segitiga',
            '1_luas_segitiga',
            'luas_segitiga',
            'luas-segitiga'
          ],
          answer: 2,
          explanation:
            'Nama variabel tidak boleh mengandung spasi, tidak boleh diawali angka, dan tidak boleh memakai tanda minus (-). Pengganti spasi yang benar adalah garis bawah (_).'
        },
        {
          question:
            'Dalam pseudocode dan bahasa pemrograman, operator yang digunakan untuk operasi PERKALIAN dan PEMBAGIAN secara berurutan adalah...',
          options: ['x dan :', '* dan /', '+ dan -', '# dan %'],
          answer: 1,
          explanation:
            'Komputer menggunakan tanda bintang (*) untuk perkalian dan tanda garis miring (/) untuk pembagian.'
        },
        {
          question:
            'Mengapa urutan baris berikut KELIRU jika dijalankan komputer?<br/><code>luas = sisi * sisi</code><br/><code>READ sisi</code><br/><code>PRINT luas</code>',
          options: [
            'Karena perintah PRINT seharusnya berada di paling atas',
            'Karena komputer diminta menghitung sebelum menerima nilai masukan (READ sisi), sehingga wadah sisi masih kosong',
            'Karena rumus luas persegi seharusnya sisi + sisi',
            'Karena nama variabel sisi terlalu pendek'
          ],
          answer: 1,
          explanation:
            'Komputer menjalankan instruksi secara berurutan dari atas ke bawah. Nilai variabel harus dibaca dulu lewat READ sebelum dipakai menghitung.'
        },
        {
          question:
            'Seorang siswa ingin menghitung rata-rata dari nilai_1 = 80, nilai_2 = 90, dan nilai_3 = 70. Penulisan baris proses yang paling tepat agar menghasilkan angka 80 adalah...',
          options: [
            'rata_rata = nilai_1 + nilai_2 + nilai_3 / 3',
            'rata_rata = (nilai_1 + nilai_2 + nilai_3) / 3',
            'rata_rata = nilai_1 * nilai_2 * nilai_3 / 3',
            'rata_rata = 3 / (nilai_1 + nilai_2 + nilai_3)'
          ],
          answer: 1,
          explanation:
            'Tanda kurung wajib digunakan agar ketiga nilai dijumlahkan lebih dulu (80 + 90 + 70 = 240) sebelum dibagi 3 menjadi 80.'
        },
        {
          question:
            'Aisyah membeli buku tulis di koperasi sekolah. Jika dijalankan:<br/><code>harga_buku = 15000</code>, <code>jumlah_beli = 3</code>, <code>uang_bayar = 50000</code><br/><code>total_bayar = harga_buku * jumlah_beli</code><br/><code>kembalian = uang_bayar - total_bayar</code><br/><code>PRINT kembalian</code><br/>Berapakah nilai yang dicetak?',
          options: ['45000', '35000', '15000', '5000'],
          answer: 3,
          explanation:
            'total_bayar = 15000 * 3 = 45000. Kemudian kembalian = 50000 - 45000 = 5000.'
        },
        {
          question:
            'Diketahui rumus luas trapesium adalah L = ((sisi_atas + sisi_bawah) × tinggi) / 2. Penulisan baris proses yang benar dalam pseudocode adalah...',
          options: [
            'luas_trapesium = sisi_atas + sisi_bawah * tinggi / 2',
            'luas_trapesium = (sisi_atas + sisi_bawah) * tinggi / 2',
            'luas_trapesium = sisi_atas * sisi_bawah + tinggi / 2',
            'luas_trapesium = (sisi_atas + sisi_bawah) : 2 x tinggi'
          ],
          answer: 1,
          explanation:
            'Penjumlahan sisi_atas dan sisi_bawah diapit tanda kurung, lalu dikalikan (*) tinggi dan dibagi (/) 2.'
        },
        {
          question:
            'Pada diagram alir (Flowchart), bentuk simbol bangun datar apakah yang digunakan untuk menuliskan perintah READ dan PRINT?',
          options: [
            'Oval / Kapsul',
            'Persegi panjang',
            'Jajargenjang',
            'Lingkaran'
          ],
          answer: 2,
          explanation:
            'Simbol jajargenjang digunakan untuk Input (READ) dan Output (PRINT), sedangkan persegi panjang untuk proses hitung dan oval untuk Mulai/Selesai.'
        }
      ]
    }
  ]
};
