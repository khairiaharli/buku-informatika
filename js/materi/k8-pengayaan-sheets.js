window.MATERI_DATA['k8-pengayaan-sheets'] = {
  judul: 'Pengayaan 1: Google Sheets Lanjutan',
  elemen: 'Analisis Data',
  tujuan:
    'Mengelola tabel data berukuran besar dengan Freeze Panes, referensi absolut ($), dan Data Validation; menghitung rekap bersyarat dengan IF, SUMIF, COUNTIF, SUMIFS, dan COUNTIFS; mencari data secara otomatis dengan VLOOKUP/HLOOKUP/MATCH/INDEX; serta meringkas data menggunakan Pivot Table 1D dan 2D.',

  blocks: [
    // ==================== 1. PENGANTAR & PETA KONSEP ====================
    {
      type: 'html',
      title: '1. Mengolah Ratusan Baris Data Secara Otomatis & Akurat',
      content: `
        <p><em>Bismillahirrahmaanirrahiim.</em> Pada Semester 1, kamu sudah menguasai fungsi dasar Google Sheets seperti <code class="inline-code">SUM</code>, <code class="inline-code">AVERAGE</code>, <code class="inline-code">MIN</code>, <code class="inline-code">MAX</code>, <code class="inline-code">Sort</code>, <code class="inline-code">Filter</code>, dan pembuatan grafik. Fungsi-fungsi tersebut sangat cukup untuk tabel kecil berisi 10–20 baris.</p>
        <p>Namun, bayangkan kamu menjadi bendahara koperasi sekolah atau panitia riset Kelas 9 yang harus mengolah <strong>ratusan baris data transaksi atau responden</strong>: mencari harga barang dari kode secara otomatis, menjumlahkan donasi khusus kelas 8A di bulan tertentu, hingga merangkum nilai rata-rata seluruh kelas dalam hitungan detik. Di sinilah fitur <strong>Google Sheets Lanjutan</strong> berperan sebagai alat bantu kerja yang sangat efisien.</p>

        <div class="mermaid" style="text-align:center;margin:16px 0;">
          flowchart TD
            A["Google Sheets Lanjutan"] --> B["Manajemen Tabel"]
            A --> C["Fungsi Bersyarat"]
            A --> D["Pencarian Data"]
            A --> E["Peringkasan Data"]
            B --> B1["Freeze Panes, Absolut ($) & Validasi"]
            C --> C1["IF, SUMIF/COUNTIF & SUMIFS/COUNTIFS"]
            D --> D1["VLOOKUP, HLOOKUP, MATCH & INDEX"]
            E --> E1["Pivot Table 1 Dimensi & 2 Dimensi"]
        </div>
      `
    },

    // ==================== 2. TAB MATERI INTI ====================
    {
      type: 'tabs',
      title: '2. Materi Inti: Manajemen Tabel, Fungsi Bersyarat, Lookup & Pivot Table',
      intro: 'Buka keempat tab berikut secara berurutan untuk memahami konsep, rumus, dan kapan masing-masing fitur digunakan.',
      tabs: [
        {
          label: '📌 Freeze, Absolut ($) & Validasi',
          content: `
            <p>Sebelum menulis rumus lanjutan pada tabel yang panjang, ada tiga fitur dasar yang mencegah kesalahan input dan kesalahan penyalinan rumus:</p>
            <ol>
              <li><strong>Freeze Panes (Bekukan Baris/Kolom):</strong> Di menu <strong>View → Freeze</strong>, kamu bisa mengunci Baris 1 (<em>Header</em>) atau Kolom A agar judul tabel tetap terlihat di layar meski halaman digulir jauh ke bawah atau ke samping.</li>
              <li><strong>Referensi Sel Relatif vs Absolut (<code class="inline-code">$</code>):</strong>
                <ul>
                  <li><strong>Relatif (<code class="inline-code">B2</code>):</strong> Saat rumus disalin ke bawah, alamat sel otomatis ikut bergeser menjadi <code class="inline-code">B3</code>, <code class="inline-code">B4</code>, dst.</li>
                  <li><strong>Absolut (<code class="inline-code">$B$2</code>):</strong> Tanda dolar (<code class="inline-code">$</code>) <strong>mengunci kolom dan baris</strong> agar alamat sel <strong>tidak bergeser</strong> saat rumus disalin ke mana pun. Sangat wajib dipakai untuk mengunci tabel referensi atau sel total!</li>
                  <li><strong>Campuran / Mixed (<code class="inline-code">$B2</code> atau <code class="inline-code">B$2</code>):</strong> Hanya mengunci kolom saja atau baris saja.</li>
                </ul>
              </li>
              <li><strong>Data Validation & Remove Duplicates:</strong> Di menu <strong>Data → Data validation</strong>, kamu dapat membatasi input sel (misalnya nilai hanya boleh angka 0–100 atau pilihan <em>dropdown</em> kelas <code class="inline-code">8A, 8B, 8C</code>) agar tidak ada salah ketik. Untuk menghapus baris kembar, gunakan <strong>Data → Data cleanup → Remove duplicates</strong>.</li>
            </ol>
          `
        },
        {
          label: '🔀 IF, SUMIF/COUNTIF & SUMIFS/COUNTIFS',
          content: `
            <p>Fungsi bersyarat memungkinkan Google Sheets menghitung atau menampilkan hasil <strong>hanya untuk data yang memenuhi kriteria tertentu</strong>:</p>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Fungsi</th>
                    <th>Kegunaan</th>
                    <th>Contoh Rumus</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code class="inline-code">IF</code></td>
                    <td>Menguji satu syarat logika dan memilih hasil jika Benar atau Salah.</td>
                    <td><code class="inline-code">=IF(C2>=75; "Tuntas"; "Remedial")</code></td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">COUNTIF</code></td>
                    <td>Menghitung <strong>banyaknya sel</strong> yang memenuhi <strong>1 syarat</strong>.</td>
                    <td><code class="inline-code">=COUNTIF(B2:B20; "8A")</code></td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">SUMIF</code></td>
                    <td>Menjumlahkan angka yang memenuhi <strong>1 syarat</strong>.</td>
                    <td><code class="inline-code">=SUMIF(B2:B20; "8A"; C2:C20)</code></td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">COUNTIFS</code></td>
                    <td>Menghitung banyaknya data yang memenuhi <strong>2 syarat atau lebih</strong> (semua syarat harus terpenuhi / logika AND).</td>
                    <td><code class="inline-code">=COUNTIFS(B2:B20; "8A"; C2:C20; ">=80")</code></td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">SUMIFS</code></td>
                    <td>Menjumlahkan angka dengan <strong>banyak syarat</strong>. <em>Perhatikan:</em> pada <code class="inline-code">SUMIFS</code>, rentang yang dijumlahkan (<code class="inline-code">sum_range</code>) diletakkan <strong>di paling depan</strong>!</td>
                    <td><code class="inline-code">=SUMIFS(D2:D20; A2:A20; "Januari"; B2:B20; "8A")</code></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="callout callout-moss">
              <div class="callout-title">⚠️ Pemisah Argumen Rumus (Koma vs Titik Koma)</div>
              Jika Google Sheets memakai wilayah <strong>Indonesia</strong>, pemisah antarsyarat memakai <strong>titik koma (<code class="inline-code">;</code>)</strong>. Jika memakai wilayah <strong>United States</strong>, gunakan <strong>koma (<code class="inline-code">,</code>)</strong>.
            </div>
          `
        },
        {
          label: '🔎 VLOOKUP, HLOOKUP, MATCH & INDEX',
          content: `
            <p>Saat bekerja dengan tabel kode (misalnya kode barang koperasi, kode mata pelajaran, atau batas predikat nilai), kita memakai <strong>Fungsi Lookup & Reference</strong> agar tidak perlu mengetik ulang satu per satu:</p>

            <div class="compare-grid">
              <div class="compare-card">
                <h4>⬇️ VLOOKUP (Vertical Lookup)</h4>
                <p>Mencari data pada tabel referensi yang disusun <strong>vertikal (ke bawah)</strong>. Nilai kunci wajib berada di <strong>kolom paling kiri</strong> tabel referensi.</p>
                <pre class="code-block" style="margin:6px 0 0;font-size:12px;">=VLOOKUP(kunci; $tabel_ref; no_kolom; FALSE)</pre>
              </div>
              <div class="compare-card accent-moss">
                <h4>➡️ HLOOKUP (Horizontal Lookup)</h4>
                <p>Mencari data pada tabel referensi yang disusun <strong>horizontal (ke samping)</strong>. Nilai kunci wajib berada di <strong>baris paling atas</strong> tabel referensi.</p>
                <pre class="code-block" style="margin:6px 0 0;font-size:12px;">=HLOOKUP(kunci; $tabel_ref; no_baris; FALSE)</pre>
              </div>
            </div>

            <div class="table-wrap" style="margin-top:12px;">
              <table class="styled-table">
                <thead>
                  <tr><th>Parameter / Fungsi</th><th>Arti Penting</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code class="inline-code">FALSE</code> vs <code class="inline-code">TRUE</code></td>
                    <td><strong>FALSE</strong> mencari kecocokan <strong>persis sama</strong> (untuk kode barang/NISN; jika tidak ada muncul <code class="inline-code">#N/A</code>). <strong>TRUE</strong> mencari nilai <strong>mendekati</strong> pada rentang terurut (misal batas nilai 0, 65, 75, 85 untuk predikat).</td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">MATCH(cari; rentang; 0)</code></td>
                    <td>Mengembalikan <strong>nomor urut posisi</strong> suatu data di dalam satu kolom/baris (mulai dari 1).</td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">INDEX(tabel; baris; kolom)</code></td>
                    <td>Mengambil <strong>isi sel</strong> yang berada tepat pada perpotongan nomor baris dan nomor kolom tertentu.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          label: '📊 Pivot Table (1D & 2D)',
          content: `
            <p><strong>Pivot Table</strong> (di menu <strong>Insert → Pivot table</strong>) adalah alat peringkasan otomatis untuk merangkum ratusan atau ribuan baris data mentah menjadi tabel rekap tanpa perlu menulis rumus <code class="inline-code">SUMIFS</code> satu per satu.</p>
            <div class="compare-grid">
              <div class="compare-card">
                <h4>📋 Pivot Table 1 Dimensi</h4>
                <p>Meringkas data berdasarkan <strong>satu acuan kategori saja (Rows)</strong>. Contoh: total pemasukan kas per <em>Kelas</em> (8A, 8B, 8C).</p>
              </div>
              <div class="compare-card accent-rosy">
                <h4>🧮 Pivot Table 2 Dimensi</h4>
                <p>Meringkas data berdasarkan <strong>dua acuan sekaligus (Rows & Columns)</strong>. Contoh: total donasi per <em>Kelas</em> (baris) sekaligus per <em>Bulan</em> (kolom), dilengkapi <em>Grand Total</em> otomatis.</p>
              </div>
            </div>
            <div class="callout callout-midnight">
              <div class="callout-title">4 Area Utama Pengaturan Pivot Table</div>
              <strong>Rows</strong> (label baris) • <strong>Columns</strong> (label kolom) • <strong>Values</strong> (angka yang dihitung: SUM, AVERAGE, COUNT, MAX, MIN) • <strong>Filters</strong> (penyaring kategori tertentu).
            </div>
          `
        }
      ]
    },

    // ==================== 3. LAB 1: SIMULATOR VLOOKUP & SUMIF/COUNTIF/SUMIFS ====================
    {
      type: 'interactive',
      title: '3. Lab Interaktif: Simulator VLOOKUP & Fungsi Bersyarat (SUMIF/COUNTIF/SUMIFS)',
      intro: 'Beralihlah antara Mode VLOOKUP dan Mode Fungsi Bersyarat untuk melihat sel mana yang diperiksa komputer serta bunyi rumusnya di Formula Bar.',
      html: `
        <div id="adv-lab1-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <button type="button" class="tab-btn active" data-m="vlookup">🔎 Mode A: Simulator VLOOKUP</button>
          <button type="button" class="tab-btn" data-m="cond">🧮 Mode B: SUMIF, COUNTIF & SUMIFS</button>
        </div>

        <!-- PANEL VLOOKUP -->
        <div id="adv-panel-vlookup">
          <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:12px;padding:14px;margin-bottom:12px;">
            <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;">
              <div>
                <div style="font-size:13px;font-weight:800;color:var(--midnight-green);margin-bottom:4px;">Pilih Kode Barang & Kolom yang Ingin Diambil:</div>
                <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
                  <select id="vl-key" style="padding:6px 10px;border-radius:8px;border:1.5px solid var(--midnight-green);font-family:'JetBrains Mono',monospace;font-weight:700;background:#fff;">
                    <option value="BK01">BK01</option>
                    <option value="PN02">PN02</option>
                    <option value="PG03">PG03</option>
                    <option value="ST04">ST04</option>
                    <option value="XX99">XX99 (Tidak Ada)</option>
                  </select>
                  <select id="vl-col" style="padding:6px 10px;border-radius:8px;border:1.5px solid var(--midnight-green);font-family:inherit;font-size:13px;font-weight:700;background:#fff;">
                    <option value="2">Kolom ke-2 (Nama Barang)</option>
                    <option value="3">Kolom ke-3 (Harga Satuan)</option>
                  </select>
                </div>
              </div>
              <div style="background:var(--dark-green);color:var(--beige);padding:10px 14px;border-radius:10px;font-family:'JetBrains Mono',monospace;font-size:13px;">
                <span style="color:var(--rosy-brown);font-weight:800;">fx</span> <span id="vl-formula"></span>
              </div>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;align-items:start;">
            <div style="background:#fff;border:1.5px solid var(--midnight-green);border-radius:12px;overflow-x:auto;">
              <div style="background:#e9efe9;padding:6px 10px;font-size:12px;font-weight:800;color:var(--dark-green);border-bottom:1px solid #cbd5cf;">
                Tabel Referensi Koperasi ($A$2:$C$5)
              </div>
              <table id="vl-table" style="width:100%;border-collapse:collapse;font-size:13px;"></table>
            </div>

            <div style="display:flex;flex-direction:column;gap:10px;">
              <div style="background:var(--midnight-green);color:var(--beige);border-radius:12px;padding:14px 16px;border-bottom:4px solid var(--rosy-brown);">
                <div style="font-size:11.5px;color:var(--rosy-brown);font-weight:800;letter-spacing:0.5px;">HASIL VLOOKUP:</div>
                <div id="vl-result" style="font-family:'JetBrains Mono',monospace;font-size:20px;font-weight:800;margin-top:4px;">—</div>
              </div>
              <div id="vl-explain" class="callout callout-moss" style="margin:0;font-size:13px;"></div>
            </div>
          </div>
        </div>

        <!-- PANEL SUMIF / COUNTIF / SUMIFS -->
        <div id="adv-panel-cond" style="display:none;">
          <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:12px;padding:14px;margin-bottom:12px;">
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
              <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
                <select id="cd-fn" style="padding:6px 10px;border-radius:8px;border:1.5px solid var(--midnight-green);font-family:'JetBrains Mono',monospace;font-weight:700;background:#fff;">
                  <option value="SUMIF">SUMIF (1 Syarat: Kelas)</option>
                  <option value="COUNTIF">COUNTIF (1 Syarat: Kelas)</option>
                  <option value="SUMIFS">SUMIFS (2 Syarat: Kelas + Bulan)</option>
                  <option value="COUNTIFS">COUNTIFS (2 Syarat: Kelas + Bulan)</option>
                </select>
                <select id="cd-kls" style="padding:6px 10px;border-radius:8px;border:1.5px solid var(--midnight-green);font-weight:700;background:#fff;">
                  <option value="8A">Kelas: 8A</option>
                  <option value="8B">Kelas: 8B</option>
                </select>
                <select id="cd-bln" style="padding:6px 10px;border-radius:8px;border:1.5px solid var(--midnight-green);font-weight:700;background:#fff;display:none;">
                  <option value="Januari">Bulan: Januari</option>
                  <option value="Februari">Bulan: Februari</option>
                </select>
              </div>
              <div style="background:var(--dark-green);color:var(--beige);padding:9px 12px;border-radius:10px;font-family:'JetBrains Mono',monospace;font-size:12.5px;">
                <span style="color:var(--rosy-brown);font-weight:800;">fx</span> <span id="cd-formula"></span>
              </div>
            </div>
          </div>

          <div style="background:#fff;border:1.5px solid var(--midnight-green);border-radius:12px;overflow-x:auto;margin-bottom:12px;">
            <table id="cd-table" style="width:100%;border-collapse:collapse;font-size:13px;min-width:420px;"></table>
          </div>

          <div id="cd-explain" class="callout callout-moss" style="margin:0;font-size:13.5px;"></div>
        </div>
      `,
      onMount(el) {
        // --- MODE A: VLOOKUP ---
        const refData = [
          { row: 2, kode: 'BK01', nama: 'Buku Tulis 58 Lbr', harga: 4500 },
          { row: 3, kode: 'PN02', nama: 'Pulpen Gel Hitam', harga: 3000 },
          { row: 4, kode: 'PG03', nama: 'Penggaris 30 cm', harga: 5000 },
          { row: 5, kode: 'ST04', nama: 'Stabilo Pastel', harga: 7500 }
        ];

        const vlKey = el.querySelector('#vl-key');
        const vlCol = el.querySelector('#vl-col');
        const vlFormula = el.querySelector('#vl-formula');
        const vlTable = el.querySelector('#vl-table');
        const vlResult = el.querySelector('#vl-result');
        const vlExplain = el.querySelector('#vl-explain');

        function renderVlookup() {
          const key = vlKey.value;
          const colIdx = Number(vlCol.value);
          vlFormula.textContent = `=VLOOKUP("${key}"; $A$2:$C$5; ${colIdx}; FALSE)`;

          const found = refData.find((r) => r.kode === key);
          let html =
            '<thead><tr style="background:#f8f6e5;"><th style="border:1px solid #cbd5cf;padding:6px;">Kol 1 (A)</th><th style="border:1px solid #cbd5cf;padding:6px;">Kol 2 (B)</th><th style="border:1px solid #cbd5cf;padding:6px;text-align:right;">Kol 3 (C)</th></tr></thead><tbody>';
          refData.forEach((r) => {
            const isMatch = found && found.kode === r.kode;
            html += `<tr>
              <td style="border:1px solid #cbd5cf;padding:7px;font-family:'JetBrains Mono',monospace;font-weight:700;${
                isMatch ? 'background:rgba(211,150,140,0.38);' : ''
              }">${r.kode}</td>
              <td style="border:1px solid #cbd5cf;padding:7px;${
                isMatch && colIdx === 2 ? 'background:rgba(131,153,88,0.42);font-weight:800;outline:2px solid var(--midnight-green);' : isMatch ? 'background:rgba(131,153,88,0.14);' : ''
              }">${r.nama}</td>
              <td style="border:1px solid #cbd5cf;padding:7px;text-align:right;font-family:'JetBrains Mono',monospace;${
                isMatch && colIdx === 3 ? 'background:rgba(131,153,88,0.42);font-weight:800;outline:2px solid var(--midnight-green);' : isMatch ? 'background:rgba(131,153,88,0.14);' : ''
              }">${r.harga.toLocaleString('id-ID')}</td>
            </tr>`;
          });
          html += '</tbody>';
          vlTable.innerHTML = html;

          if (found) {
            const val = colIdx === 2 ? found.nama : 'Rp ' + found.harga.toLocaleString('id-ID');
            vlResult.textContent = val;
            vlExplain.className = 'callout callout-moss';
            vlExplain.innerHTML = `<strong>Langkah komputer:</strong> (1) Mencari <code class="inline-code">${key}</code> dari atas ke bawah di Kolom 1 (ketemu di <strong>Baris ${found.row}</strong>), lalu (2) bergeser ke kanan mengambil isi <strong>Kolom ke-${colIdx}</strong> yaitu <strong>${val}</strong>.`;
          } else {
            vlResult.textContent = '#N/A';
            vlExplain.className = 'callout';
            vlExplain.innerHTML = `<strong>Pesan #N/A (Not Available):</strong> Karena argumen terakhir bernilai <code class="inline-code">FALSE</code> (pencarian persis) dan kode <code class="inline-code">${key}</code> tidak ada di Kolom 1, Google Sheets menampilkan <strong>#N/A</strong>.`;
          }
        }

        vlKey.addEventListener('change', renderVlookup);
        vlCol.addEventListener('change', renderVlookup);
        renderVlookup();

        // --- MODE B: SUMIF / COUNTIF / SUMIFS / COUNTIFS ---
        const donasi = [
          { row: 2, nama: 'Aisyah', kelas: '8A', bulan: 'Januari', nominal: 15000 },
          { row: 3, nama: 'Nadia', kelas: '8B', bulan: 'Januari', nominal: 20000 },
          { row: 4, nama: 'Salma', kelas: '8A', bulan: 'Februari', nominal: 10000 },
          { row: 5, nama: 'Hana', kelas: '8A', bulan: 'Januari', nominal: 25000 },
          { row: 6, nama: 'Khansa', kelas: '8B', bulan: 'Februari', nominal: 15000 },
          { row: 7, nama: 'Zahra', kelas: '8B', bulan: 'Januari', nominal: 30000 }
        ];

        const cdFn = el.querySelector('#cd-fn');
        const cdKls = el.querySelector('#cd-kls');
        const cdBln = el.querySelector('#cd-bln');
        const cdFormula = el.querySelector('#cd-formula');
        const cdTable = el.querySelector('#cd-table');
        const cdExplain = el.querySelector('#cd-explain');

        function renderCond() {
          const fn = cdFn.value;
          const kls = cdKls.value;
          const bln = cdBln.value;
          const multi = fn === 'SUMIFS' || fn === 'COUNTIFS';
          cdBln.style.display = multi ? 'inline-block' : 'none';

          const matched = donasi.filter((d) => d.kelas === kls && (!multi || d.bulan === bln));
          const sum = matched.reduce((s, d) => s + d.nominal, 0);

          if (fn === 'SUMIF') cdFormula.textContent = `=SUMIF(B2:B7; "${kls}"; D2:D7)`;
          else if (fn === 'COUNTIF') cdFormula.textContent = `=COUNTIF(B2:B7; "${kls}")`;
          else if (fn === 'SUMIFS') cdFormula.textContent = `=SUMIFS(D2:D7; B2:B7; "${kls}"; C2:C7; "${bln}")`;
          else cdFormula.textContent = `=COUNTIFS(B2:B7; "${kls}"; C2:C7; "${bln}")`;

          let html =
            '<thead><tr style="background:#f8f6e5;"><th style="border:1px solid #cbd5cf;padding:6px;">Baris</th><th style="border:1px solid #cbd5cf;padding:6px;">A (Nama)</th><th style="border:1px solid #cbd5cf;padding:6px;text-align:center;">B (Kelas)</th><th style="border:1px solid #cbd5cf;padding:6px;text-align:center;">C (Bulan)</th><th style="border:1px solid #cbd5cf;padding:6px;text-align:right;">D (Donasi)</th></tr></thead><tbody>';
          donasi.forEach((d) => {
            const hit = matched.includes(d);
            html += `<tr style="${hit ? 'background:rgba(131,153,88,0.28);font-weight:700;' : 'opacity:0.55;'}">
              <td style="border:1px solid #cbd5cf;padding:6px;text-align:center;">${d.row}</td>
              <td style="border:1px solid #cbd5cf;padding:6px;">${hit ? '✓ ' : ''}${d.nama}</td>
              <td style="border:1px solid #cbd5cf;padding:6px;text-align:center;">${d.kelas}</td>
              <td style="border:1px solid #cbd5cf;padding:6px;text-align:center;">${d.bulan}</td>
              <td style="border:1px solid #cbd5cf;padding:6px;text-align:right;font-family:'JetBrains Mono',monospace;">${d.nominal.toLocaleString('id-ID')}</td>
            </tr>`;
          });
          html += '</tbody>';
          cdTable.innerHTML = html;

          const resDisplay =
            fn === 'SUMIF' || fn === 'SUMIFS' ? `Rp ${sum.toLocaleString('id-ID')}` : `${matched.length} transaksi`;
          cdExplain.innerHTML = `<strong>Hasil ${fn}: ${resDisplay}</strong> — Ditemukan <strong>${matched.length} baris</strong> yang cocok (${
            multi ? `Kelas = ${kls} DAN Bulan = ${bln}` : `Kelas = ${kls}`
          }), yaitu baris yang disorot hijau di atas.`;
        }

        cdFn.addEventListener('change', renderCond);
        cdKls.addEventListener('change', renderCond);
        cdBln.addEventListener('change', renderCond);
        renderCond();

        // Switch tabs Lab 1
        el.querySelectorAll('#adv-lab1-tabs .tab-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#adv-lab1-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const m = btn.dataset.m;
            el.querySelector('#adv-panel-vlookup').style.display = m === 'vlookup' ? 'block' : 'none';
            el.querySelector('#adv-panel-cond').style.display = m === 'cond' ? 'block' : 'none';
          });
        });
      }
    },

    // ==================== 4. LAB 2: STUDIO PIVOT TABLE (1D & 2D) & UJI ABSOLUT ($) ====================
    {
      type: 'interactive',
      title: '4. Studio Pivot Table (1D & 2D) & Uji Referensi Absolut ($)',
      intro: 'Coba ubah pengaturan Pivot Table untuk melihat data nilai 8 siswa diringkas otomatis dalam sekejap, lalu uji perbedaan menyalin rumus dengan dan tanpa tanda $.',
      html: `
        <div id="adv-lab2-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <button type="button" class="tab-btn active" data-m="pivot">📊 Mode A: Simulasi Pivot Table</button>
          <button type="button" class="tab-btn" data-m="abs">🔒 Mode B: Relatif vs Absolut ($)</button>
        </div>

        <!-- PANEL PIVOT TABLE -->
        <div id="adv-panel-pivot">
          <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:12px;padding:14px;margin-bottom:12px;">
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
              <label style="font-size:12.5px;font-weight:800;color:var(--midnight-green);">Bentuk Pivot:</label>
              <select id="pv-dim" style="padding:6px 10px;border-radius:8px;border:1.5px solid var(--midnight-green);font-weight:700;background:#fff;">
                <option value="1d-kls">1 Dimensi: Per Kelas (Rows = Kelas)</option>
                <option value="1d-mpl">1 Dimensi: Per Mapel (Rows = Mapel)</option>
                <option value="2d">2 Dimensi: Rows = Kelas × Columns = Mapel</option>
              </select>
              <label style="font-size:12.5px;font-weight:800;color:var(--midnight-green);">Ringkas Nilai (Values):</label>
              <select id="pv-agg" style="padding:6px 10px;border-radius:8px;border:1.5px solid var(--midnight-green);font-weight:700;background:#fff;">
                <option value="AVG">AVERAGE (Rata-rata)</option>
                <option value="SUM">SUM (Jumlah)</option>
                <option value="COUNT">COUNT (Banyak Data)</option>
              </select>
            </div>
          </div>

          <div id="pv-output" class="table-wrap" style="margin:0 0 10px;"></div>
          <div id="pv-note" class="callout callout-moss" style="margin:0;font-size:13px;"></div>
        </div>

        <!-- PANEL RELATIF VS ABSOLUT -->
        <div id="adv-panel-abs" style="display:none;">
          <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:12px;padding:14px;margin-bottom:12px;">
            <p style="font-size:13.5px;margin:0 0 10px;"><strong>Kasus:</strong> Menghitung persentase kontribusi tabungan tiap kelas terhadap <strong>Total keseluruhan di sel <code class="inline-code">B5</code> (Rp200.000)</strong>, lalu menyeret rumus ke bawah (<em>Fill Handle</em>).</p>
            <div style="display:flex;flex-wrap:wrap;gap:8px;" id="abs-mode-btns">
              <button type="button" class="filter-pill active" data-am="rel">❌ Tanpa $ (Relatif: =B2/B5)</button>
              <button type="button" class="filter-pill" data-am="abs">✅ Pakai $ (Absolut: =B2/$B$5)</button>
            </div>
          </div>
          <div id="abs-table-wrap" class="table-wrap" style="margin:0 0 10px;"></div>
          <div id="abs-note" style="font-size:13.5px;"></div>
        </div>
      `,
      onMount(el) {
        // --- PIVOT TABLE ---
        const rawScores = [
          { kelas: '8A', mapel: 'Informatika', nilai: 90 },
          { kelas: '8A', mapel: 'Informatika', nilai: 86 },
          { kelas: '8A', mapel: 'Matematika', nilai: 80 },
          { kelas: '8A', mapel: 'Matematika', nilai: 84 },
          { kelas: '8B', mapel: 'Informatika', nilai: 92 },
          { kelas: '8B', mapel: 'Informatika', nilai: 88 },
          { kelas: '8B', mapel: 'Matematika', nilai: 76 },
          { kelas: '8B', mapel: 'Matematika', nilai: 84 }
        ];

        const pvDim = el.querySelector('#pv-dim');
        const pvAgg = el.querySelector('#pv-agg');
        const pvOut = el.querySelector('#pv-output');
        const pvNote = el.querySelector('#pv-note');

        function calcAgg(arr, agg) {
          if (arr.length === 0) return '—';
          if (agg === 'COUNT') return arr.length;
          const sum = arr.reduce((a, b) => a + b, 0);
          if (agg === 'SUM') return sum;
          return Number((sum / arr.length).toFixed(1));
        }

        function renderPivot() {
          const dim = pvDim.value;
          const agg = pvAgg.value;
          const aggTitle = agg === 'AVG' ? 'Average of Nilai' : agg === 'SUM' ? 'Sum of Nilai' : 'Count of Nilai';

          if (dim === '1d-kls' || dim === '1d-mpl') {
            const field = dim === '1d-kls' ? 'kelas' : 'mapel';
            const keys = dim === '1d-kls' ? ['8A', '8B'] : ['Informatika', 'Matematika'];
            let rowsHtml = keys
              .map((k) => {
                const vals = rawScores.filter((r) => r[field] === k).map((r) => r.nilai);
                return `<tr><td><strong>${k}</strong></td><td style="text-align:right;font-family:'JetBrains Mono',monospace;font-weight:700;">${calcAgg(vals, agg)}</td></tr>`;
              })
              .join('');
            const allVals = rawScores.map((r) => r.nilai);
            pvOut.innerHTML = `
              <table class="styled-table">
                <thead><tr><th>Row Labels (${field === 'kelas' ? 'Kelas' : 'Mapel'})</th><th style="text-align:right;">${aggTitle}</th></tr></thead>
                <tbody>${rowsHtml}<tr style="background:rgba(131,153,88,0.22);"><td><strong>Grand Total</strong></td><td style="text-align:right;font-family:'JetBrains Mono',monospace;font-weight:800;">${calcAgg(allVals, agg)}</td></tr></tbody>
              </table>
            `;
            pvNote.innerHTML = `<strong>Pivot Table 1 Dimensi:</strong> 8 baris data mentah langsung diringkas berdasarkan satu kolom acuan (<strong>${field === 'kelas' ? 'Kelas' : 'Mapel'}</strong>) dengan fungsi <strong>${agg}</strong>.`;
          } else {
            const kelasList = ['8A', '8B'];
            const mapelList = ['Informatika', 'Matematika'];
            const rowsHtml = kelasList
              .map((k) => {
                const cells = mapelList
                  .map((m) => {
                    const vals = rawScores.filter((r) => r.kelas === k && r.mapel === m).map((r) => r.nilai);
                    return `<td style="text-align:right;font-family:'JetBrains Mono',monospace;">${calcAgg(vals, agg)}</td>`;
                  })
                  .join('');
                const rowAll = rawScores.filter((r) => r.kelas === k).map((r) => r.nilai);
                return `<tr><td><strong>${k}</strong></td>${cells}<td style="text-align:right;font-family:'JetBrains Mono',monospace;font-weight:800;">${calcAgg(rowAll, agg)}</td></tr>`;
              })
              .join('');
            const colTotals = mapelList
              .map((m) => {
                const vals = rawScores.filter((r) => r.mapel === m).map((r) => r.nilai);
                return `<td style="text-align:right;font-family:'JetBrains Mono',monospace;font-weight:800;">${calcAgg(vals, agg)}</td>`;
              })
              .join('');
            const grand = calcAgg(rawScores.map((r) => r.nilai), agg);

            pvOut.innerHTML = `
              <table class="styled-table">
                <thead><tr><th>Row Labels (Kelas)</th><th style="text-align:right;">Informatika</th><th style="text-align:right;">Matematika</th><th style="text-align:right;">Grand Total</th></tr></thead>
                <tbody>${rowsHtml}<tr style="background:rgba(131,153,88,0.22);"><td><strong>Grand Total</strong></td>${colTotals}<td style="text-align:right;font-family:'JetBrains Mono',monospace;font-weight:800;">${grand}</td></tr></tbody>
              </table>
            `;
            pvNote.innerHTML = `<strong>Pivot Table 2 Dimensi:</strong> Membandingkan <strong>Kelas (Rows)</strong> dan <strong>Mapel (Columns)</strong> secara silang sekaligus menampilkan <strong>Grand Total</strong> baris dan kolom otomatis.`;
          }
        }

        pvDim.addEventListener('change', renderPivot);
        pvAgg.addEventListener('change', renderPivot);
        renderPivot();

        // --- RELATIF VS ABSOLUT ---
        let absMode = 'rel';
        const absWrap = el.querySelector('#abs-table-wrap');
        const absNote = el.querySelector('#abs-note');

        function renderAbs() {
          const rows = [
            { r: 2, k: '8A', v: 100000, fRel: '=B2/B5', resRel: '50%', fAbs: '=B2/$B$5', resAbs: '50%' },
            { r: 3, k: '8B', v: 60000, fRel: '=B3/B6', resRel: '#DIV/0!', fAbs: '=B3/$B$5', resAbs: '30%' },
            { r: 4, k: '8C', v: 40000, fRel: '=B4/B7', resRel: '#DIV/0!', fAbs: '=B4/$B$5', resAbs: '20%' }
          ];
          const isAbs = absMode === 'abs';
          absWrap.innerHTML = `
            <table class="styled-table">
              <thead><tr><th>Baris</th><th>A (Kelas)</th><th style="text-align:right;">B (Tabungan)</th><th>C (Rumus Saat Diseret)</th><th style="text-align:right;">Hasil di Sel</th></tr></thead>
              <tbody>
                ${rows
                  .map(
                    (x) => `<tr>
                    <td>${x.r}</td>
                    <td><strong>${x.k}</strong></td>
                    <td style="text-align:right;">${x.v.toLocaleString('id-ID')}</td>
                    <td><code class="inline-code">${isAbs ? x.fAbs : x.fRel}</code></td>
                    <td style="text-align:right;font-weight:800;color:${!isAbs && x.r > 2 ? '#a94438' : 'var(--dark-green)'};">${isAbs ? x.resAbs : x.resRel}</td>
                  </tr>`
                  )
                  .join('')}
                <tr style="background:#f8f6e5;">
                  <td>5</td><td><strong>TOTAL</strong></td><td style="text-align:right;font-weight:800;">200.000</td><td><code class="inline-code">=SUM(B2:B4)</code></td><td style="text-align:right;font-weight:800;">100%</td>
                </tr>
              </tbody>
            </table>
          `;
          absNote.innerHTML = isAbs
            ? '<div class="callout callout-moss" style="margin:0;"><strong>✅ Tepat!</strong> Karena sel total dikunci menjadi <code class="inline-code">$B$5</code>, saat rumus diseret ke baris 3 dan 4, pembaginya tetap mengarah ke sel <code class="inline-code">B5</code> (200.000).</div>'
            : '<div class="callout" style="margin:0;"><strong>❌ Error #DIV/0!</strong> Tanpa tanda <code class="inline-code">$</code>, pembagi <code class="inline-code">B5</code> ikut bergeser ke <code class="inline-code">B6</code> dan <code class="inline-code">B7</code> yang kosong (bernilai 0), sehingga terjadi pembagian dengan nol!</div>';
        }

        el.querySelectorAll('#abs-mode-btns button').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#abs-mode-btns button').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            absMode = btn.dataset.am;
            renderAbs();
          });
        });
        renderAbs();

        // Switch tabs Lab 2
        el.querySelectorAll('#adv-lab2-tabs .tab-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#adv-lab2-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const m = btn.dataset.m;
            el.querySelector('#adv-panel-pivot').style.display = m === 'pivot' ? 'block' : 'none';
            el.querySelector('#adv-panel-abs').style.display = m === 'abs' ? 'block' : 'none';
          });
        });
      }
    },

    // ==================== 5. KARTU ISTILAH 3D ====================
    {
      type: 'flashcards',
      title: '5. Kartu Istilah Penting (Klik untuk Membalik)',
      intro: 'Klik setiap kartu untuk mengingat kembali fungsi dan fitur lanjutan Google Sheets.',
      cards: [
        {
          icon: '🔒',
          front: 'Referensi Absolut ($)',
          back: 'Penulisan alamat sel seperti <code class="inline-code">$B$5</code> untuk mengunci kolom dan baris agar tidak bergeser saat rumus disalin.'
        },
        {
          icon: '📌',
          front: 'Freeze Panes',
          back: 'Fitur mengunci baris judul atau kolom pertama agar tetap tampak saat halaman lembar kerja digulir.'
        },
        {
          icon: '🧮',
          front: 'SUMIF vs SUMIFS',
          back: '<code class="inline-code">SUMIF</code> menjumlahkan dengan <strong>1 syarat</strong>; <code class="inline-code">SUMIFS</code> menjumlahkan dengan <strong>banyak syarat</strong> (dan rentang jumlah ditaruh paling depan).'
        },
        {
          icon: '⬇️',
          front: 'VLOOKUP & HLOOKUP',
          back: '<strong>VLOOKUP</strong> mencari data secara vertikal (berdasarkan kolom terkiri); <strong>HLOOKUP</strong> mencari secara horizontal (berdasarkan baris teratas).'
        },
        {
          icon: '🎯',
          front: 'MATCH & INDEX',
          back: '<code class="inline-code">MATCH</code> mengembalikan nomor posisi data; <code class="inline-code">INDEX</code> mengambil isi sel berdasarkan nomor baris dan kolom.'
        },
        {
          icon: '📊',
          front: 'Pivot Table',
          back: 'Tabel ringkasan otomatis untuk merangkum dataset besar berdasarkan baris (1D) maupun baris & kolom (2D).'
        }
      ]
    },

    // ==================== 6. KESALAHAN UMUM & TUGAS PRAKTIK ====================
    {
      type: 'accordion',
      title: '6. Kesalahan Umum & Panduan Praktik (Pendamping Buku BOS VIII)',
      intro: 'Klik setiap bagian berikut untuk menghindari error rumus lanjutan serta melihat latihan praktik di kelas.',
      items: [
        {
          title: 'Kesalahan 1: Lupa mengunci tabel referensi ($) pada VLOOKUP',
          content:
            'Saat menulis <code class="inline-code">=VLOOKUP(A2; D2:F10; 2; FALSE)</code> tanpa tanda <code class="inline-code">$</code> lalu menyeretnya ke bawah, rentang tabel ikut bergeser menjadi <code class="inline-code">D3:F11</code>, <code class="inline-code">D4:F12</code>, sehingga data baris atas tidak lagi ditemukan (#N/A). Selalu kunci menjadi <code class="inline-code">$D$2:$F$10</code>.'
        },
        {
          title: 'Kesalahan 2: Tertukar urutan argumen antara SUMIF dan SUMIFS',
          content:
            'Pada <code class="inline-code">SUMIF(rentang_syarat; syarat; rentang_jumlah)</code>, kolom yang dijumlahkan ada di <strong>akhir</strong>. Sebaliknya, pada <code class="inline-code">SUMIFS(rentang_jumlah; rentang_syarat1; syarat1; ...)</code>, kolom yang dijumlahkan wajib ditaruh di <strong>paling depan</strong>.'
        },
        {
          title: 'Latihan Praktik: Rekap Sumbangan & Nilai Rapor di Google Sheets',
          content:
            '<ol style="margin-top:6px;margin-bottom:0;"><li>Buat tabel referensi <strong>Kode Barang Koperasi</strong> (5 item) di Sheet terpisah, lalu buat 15 baris catatan transaksi di Sheet utama.</li><li>Gunakan <code class="inline-code">VLOOKUP</code> (dengan referensi absolut <code class="inline-code">$</code>) untuk memunculkan Nama Barang dan Harga Satuan secara otomatis.</li><li>Hitung total transaksi per kelas memakai <code class="inline-code">SUMIF</code> dan jumlah transaksi khusus satu kelas di bulan tertentu memakai <code class="inline-code">COUNTIFS</code>.</li><li>Buat <strong>Pivot Table 2 Dimensi</strong> (Rows = Kelas, Columns = Nama Barang, Values = Sum of Total) melalui menu <strong>Insert → Pivot table</strong>.</li></ol>'
        }
      ]
    },

    // ==================== 7. KUIS UJI PEMAHAMAN (8 SOAL) ====================
    {
      type: 'quiz',
      title: '7. Kuis Uji Pemahaman Pengayaan 1 Kelas 8 (8 Soal)',
      intro: 'Kerjakan 8 soal berikut untuk menguji penguasaanmu pada fitur Google Sheets lanjutan.',
      questions: [
        {
          question:
            'Fitur di Google Sheets yang digunakan agar baris judul tabel (Baris 1) tetap terlihat di layar meskipun kita menggulir tabel hingga baris ke-200 adalah...',
          options: ['Data Validation', 'Freeze Panes', 'Remove Duplicates', 'HLOOKUP'],
          answer: 1,
          explanation:
            'Freeze Panes (View → Freeze) mengunci baris atau kolom tertentu agar tetap tampak saat lembar kerja digulir.'
        },
        {
          question:
            'Saat menyalin rumus =B2/B5 ke baris bawahnya (B3, B4), hasil di baris berikutnya berubah menjadi #DIV/0! karena pembagi B5 ikut bergeser ke B6 yang kosong. Cara memperbaikinya adalah mengubah rumus di baris pertama menjadi...',
          options: ['=B2/B5', '=$B$2/B5', '=B2/$B$5', '=SUM(B2:B5)'],
          answer: 2,
          explanation:
            'Tanda dolar pada $B$5 (referensi absolut) mengunci sel total agar tidak bergeser saat rumus disalin ke bawah.'
        },
        {
          question:
            'Kolom B (B2:B20) berisi nama Kelas ("8A" atau "8B") dan Kolom C (C2:C20) berisi nominal Donasi. Rumus yang tepat untuk menjumlahkan donasi KHUSUS kelas "8A" saja adalah...',
          options: [
            '=SUM(B2:B20; "8A")',
            '=COUNTIF(B2:B20; "8A")',
            '=SUMIF(B2:B20; "8A"; C2:C20)',
            '=VLOOKUP("8A"; B2:C20; 2; FALSE)'
          ],
          answer: 2,
          explanation:
            'SUMIF digunakan untuk menjumlahkan nilai pada rentang (C2:C20) yang memenuhi satu kriteria ("8A") pada rentang syarat (B2:B20).'
        },
        {
          question:
            'Manakah perbedaan penulisan yang PALING PENTING antara fungsi SUMIF dan SUMIFS di Google Sheets?',
          options: [
            'SUMIFS hanya bisa dipakai untuk teks, bukan angka',
            'Pada SUMIFS, rentang angka yang akan dijumlahkan (sum_range) diletakkan di argumen paling depan',
            'SUMIFS tidak boleh menggunakan tanda sama dengan (=)',
            'SUMIFS hanya dapat memeriksa maksimal 1 syarat saja'
          ],
          answer: 1,
          explanation:
            'Struktur SUMIFS meletakkan sum_range di urutan pertama: =SUMIFS(sum_range; criteria_range1; criteria1; ...).'
        },
        {
          question:
            'Sebuah tabel referensi daftar kode mata pelajaran dan nama lengkapnya disusun secara VERTIKAL ke bawah pada rentang $E$2:$F$10. Fungsi lookup yang tepat untuk mengambil nama lengkap mata pelajaran dari kolom ke-2 berdasarkan kode yang persis sama adalah...',
          options: [
            '=HLOOKUP(B2; $E$2:$F$10; 2; FALSE)',
            '=VLOOKUP(B2; $E$2:$F$10; 2; FALSE)',
            '=COUNTIF($E$2:$F$10; B2)',
            '=MATCH(B2; $E$2:$F$10; 2)'
          ],
          answer: 1,
          explanation:
            'Karena tabel referensi tersusun vertikal, digunakan VLOOKUP dengan indeks kolom 2 dan FALSE untuk kecocokan persis.'
        },
        {
          question:
            'Jika pada rumus =VLOOKUP("XX99"; $A$2:$C$5; 2; FALSE) kode "XX99" tidak ditemukan di kolom pertama tabel referensi, hasil apa yang ditampilkan Google Sheets?',
          options: ['0', '#DIV/0!', '#N/A', 'TRUE'],
          answer: 2,
          explanation:
            'Kode error #N/A (Not Available) muncul ketika nilai kunci pencarian tidak ditemukan pada mode pencarian persis (FALSE).'
        },
        {
          question:
            'Fungsi =MATCH("IPS"; A1:A5; 0) jika kata "IPS" berada pada sel A3 akan menghasilkan nilai...',
          options: ['IPS', '3', 'A3', 'TRUE'],
          answer: 1,
          explanation:
            'Fungsi MATCH mengembalikan nomor urut posisi (berupa angka, mulai dari 1) tempat data ditemukan dalam rentang.'
        },
        {
          question:
            'Sebuah tabel memuat 300 baris data nilai ujian seluruh siswa kelas 8A–8D untuk 5 mata pelajaran. Untuk merangkum nilai RATA-RATA tiap kelas (sebagai baris) sekaligus tiap mata pelajaran (sebagai kolom) secara cepat tanpa menulis banyak rumus manual, fitur paling tepat adalah...',
          options: [
            'Data Validation',
            'Pivot Table 2 Dimensi',
            'Remove Duplicates',
            'Protect Sheet'
          ],
          answer: 1,
          explanation:
            'Pivot Table 2 Dimensi meringkas data berdasarkan dua acuan kategori sekaligus (Rows = Kelas, Columns = Mapel, Values = Average).'
        }
      ]
    }
  ]
};
