window.MATERI_DATA['k8-analisis-data'] = {
  judul: 'BAB II: Analisis Data Lembar Kerja',
  elemen: 'Analisis Data',
  tujuan:
    'Menggunakan rumus dan fungsi dasar (SUM, AVERAGE, MIN, MAX, COUNT) di Google Sheets, menerapkan pengurutan (Sort) dan penyaringan (Filter) data secara tepat, memilih dan membaca visualisasi grafik (batang, garis, dan lingkaran), serta mengenali pesan kesalahan umum pada rumus.',

  blocks: [
    // ==================== 1. PENGANTAR & PETA KONSEP ====================
    {
      type: 'html',
      title: '1. Dari Tabel Data Menjadi Informasi yang Mudah Dipahami',
      content: `
        <p><em>Bismillahirrahmaanirrahiim.</em> Pada bab sebelumnya, kamu sudah belajar menyusun data ke dalam tabel yang rapi dan konsisten di Google Sheets. Namun, tabel berisi puluhan atau ratusan baris angka belum langsung menjawab pertanyaan penting—misalnya berapa rata-rata nilai kelas, siapa yang perlu didampingi belajar, atau kegiatan mana yang paling diminati siswa.</p>
        <p>Untuk menjawab pertanyaan tersebut dengan cepat dan akurat, kita melakukan <strong>analisis data</strong> melalui tiga tahapan utama: menghitung dengan <strong>rumus dan fungsi</strong>, menata tampilan dengan <strong>pengurutan (<em>Sort</em>) dan penyaringan (<em>Filter</em>)</strong>, lalu menyajikannya dalam bentuk <strong>visualisasi grafik</strong>.</p>

        <div class="mermaid" style="text-align:center;margin:16px 0;">
          flowchart TD
            A["Analisis Data Lembar Kerja"] --> B["Rumus & Fungsi Dasar"]
            A --> C["Sort & Filter"]
            A --> D["Visualisasi Grafik"]
            A --> E["Pesan Kesalahan Rumus"]
            B --> B1["SUM, AVERAGE, MIN, MAX, COUNT"]
            C --> C1["Mengurutkan & Menyaring Kriteria"]
            D --> D1["Batang, Garis, dan Lingkaran"]
            E --> E1["#NAME?, #VALUE!, #DIV/0!, #REF!"]
        </div>
      `
    },

    // ==================== 2. TAB MATERI INTI ====================
    {
      type: 'tabs',
      title: '2. Materi Inti: Fungsi Dasar, Sort & Filter, Grafik, dan Cek Error',
      intro: 'Buka keempat tab berikut secara berurutan untuk mempelajari konsep analisis data di Google Sheets.',
      tabs: [
        {
          label: '🧮 Rumus & Fungsi Dasar',
          content: `
            <p>Setiap perhitungan di Google Sheets <strong>wajib diawali tanda sama dengan (<code class="inline-code">=</code>)</strong>. Jika tanpa tanda <code class="inline-code">=</code>, komputer menganggapnya sekadar teks biasa.</p>
            <p>Untuk menjumlahkan 3 sel, kita masih bisa menulis <strong>formula manual</strong> seperti <code class="inline-code">=C2+C3+C4</code>. Namun jika ada 30 atau 100 baris siswa, cara tersebut terlalu lama dan rawan salah ketik. Karena itu, kita menggunakan <strong>fungsi bawaan</strong> dengan rentang sel (<code class="inline-code">Range</code>):</p>

            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Fungsi</th>
                    <th>Kegunaan</th>
                    <th>Contoh Penulisan</th>
                    <th>Penjelasan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code class="inline-code">SUM</code></td>
                    <td>Menjumlahkan seluruh angka dalam rentang.</td>
                    <td><code class="inline-code">=SUM(C2:C21)</code></td>
                    <td>Menghitung total nilai dari sel C2 sampai C21.</td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">AVERAGE</code></td>
                    <td>Menghitung nilai rata-rata.</td>
                    <td><code class="inline-code">=AVERAGE(C2:C21)</code></td>
                    <td>Membagi jumlah seluruh angka dengan banyaknya data angka.</td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">MAX</code></td>
                    <td>Mencari nilai paling besar (tertinggi).</td>
                    <td><code class="inline-code">=MAX(C2:C21)</code></td>
                    <td>Menemukan skor tertinggi di dalam kelas.</td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">MIN</code></td>
                    <td>Mencari nilai paling kecil (terendah).</td>
                    <td><code class="inline-code">=MIN(C2:C21)</code></td>
                    <td>Menemukan skor terendah yang perlu remedial.</td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">COUNT</code></td>
                    <td>Menghitung banyaknya sel yang berisi <strong>angka</strong>.</td>
                    <td><code class="inline-code">=COUNT(C2:C21)</code></td>
                    <td>Menghitung jumlah siswa yang sudah memiliki nilai angka (sel kosong/teks tidak dihitung).</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="callout callout-moss">
              <div class="callout-title">📌 Menyalin Rumus Cepat dengan Fill Handle</div>
              Jika kamu sudah menuliskan rumus di satu baris (misalnya <code class="inline-code">=B2*C2</code> di sel <code class="inline-code">D2</code>), arahkan kursor ke <strong>titik kotak kecil di pojok kanan bawah sel</strong> hingga berubah menjadi tanda tambah (<code class="inline-code">+</code>), lalu seret ke bawah. Google Sheets otomatis menyesuaikan nomor barisnya (<code class="inline-code">=B3*C3</code>, <code class="inline-code">=B4*C4</code>, dan seterusnya).
            </div>
          `
        },
        {
          label: '🔽 Pengurutan (Sort) & Penyaringan (Filter)',
          content: `
            <p>Saat bekerja dengan tabel yang panjang, dua fitur di menu <strong>Data</strong> Google Sheets ini sangat membantu menemukan informasi dengan cepat:</p>

            <div class="compare-grid">
              <div class="compare-card">
                <h4>↕️ Sort (Mengurutkan Data)</h4>
                <p>Mengubah susunan urutan seluruh baris data tanpa menyembunyikan satu pun baris:</p>
                <ul>
                  <li><strong>Ascending (A → Z / Terkecil → Terbesar):</strong> Mengurutkan nama sesuai abjad atau nilai dari terendah.</li>
                  <li><strong>Descending (Z → A / Terbesar → Terkecil):</strong> Mengurutkan nilai dari peringkat tertinggi ke terendah.</li>
                </ul>
              </div>
              <div class="compare-card accent-moss">
                <h4>🔍 Filter (Menyaring Data)</h4>
                <p>Menampilkan <strong>hanya baris yang memenuhi kriteria tertentu</strong> (misalnya hanya siswa kelas <code class="inline-code">8A</code> atau hanya nilai di bawah <code class="inline-code">75</code>).</p>
                <ul>
                  <li>Baris yang tidak cocok <strong>tidak terhapus</strong>, hanya disembunyikan sementara.</li>
                  <li>Begitu filter dimatikan, seluruh data tampil kembali secara utuh.</li>
                </ul>
              </div>
            </div>

            <div class="callout">
              <div class="callout-title">⚠️ Hati-hati Saat Mengurutkan (Sort)!</div>
              Selalu blok <strong>seluruh kolom tabel</strong> (atau aktifkan tombol <strong>Create a filter</strong> di baris Header) sebelum melakukan <em>Sort</em>. Jika kamu hanya memblok kolom Nilai saja lalu mengurutkannya, maka <strong>nilai milik seorang siswa akan tertukar ke nama siswa lain</strong>!
            </div>
          `
        },
        {
          label: '📊 Memilih Visualisasi Grafik',
          content: `
            <p>Manusia jauh lebih cepat menangkap pola dan perbandingan lewat gambar dibandingkan membaca deretan angka di tabel. Di Google Sheets, grafik dibuat lewat menu <strong>Insert → Chart</strong>. Pilih jenis grafik sesuai tujuan informasinya:</p>

            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Jenis Grafik</th>
                    <th>Paling Tepat Digunakan Untuk</th>
                    <th>Contoh Kasus di Sekolah</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Grafik Batang / Kolom (<em>Bar / Column Chart</em>)</strong></td>
                    <td><strong>Membandingkan besar nilai</strong> antar beberapa kategori yang terpisah.</td>
                    <td>Membandingkan jumlah peminjam buku tiap kelas (7A, 7B, 8A, 8B) atau rata-rata nilai tiap mata pelajaran.</td>
                  </tr>
                  <tr>
                    <td><strong>Grafik Garis (<em>Line Chart</em>)</strong></td>
                    <td>Menunjukkan <strong>perkembangan atau tren perubahan dari waktu ke waktu</strong>.</td>
                    <td>Perkembangan rata-rata nilai ujian dari bulan Januari sampai Mei, atau grafik jumlah pengunjung perpustakaan tiap minggu.</td>
                  </tr>
                  <tr>
                    <td><strong>Diagram Lingkaran (<em>Pie Chart</em>)</strong></td>
                    <td>Menunjukkan <strong>proporsi atau bagian persentase</strong> terhadap keseluruhan (<strong>total 100%</strong>). Idealnya maksimal 5–6 kategori saja agar tidak sempit.</td>
                    <td>Persentase pilihan ekstrakurikuler siswa (Pramuka, Tahfizh, Sains, Desain) dari total satu angkatan.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="callout callout-midnight">
              <div class="callout-title">4 Unsur Wajib Grafik yang Informatif</div>
              Setiap grafik yang baik perlu memiliki: (1) <strong>Judul grafik</strong> yang jelas, (2) <strong>Label sumbu X dan Y</strong> beserta satuannya (misal Rupiah, orang, atau skor), (3) <strong>Legenda</strong> bila ada lebih dari satu warna kategori, dan (4) <strong>Skala angka yang jujur</strong> (sumbu batang idealnya dimulai dari nol agar perbandingan tinggi batang tidak menipu mata).
            </div>
          `
        },
        {
          label: '⚠️ Membaca Pesan Error Rumus',
          content: `
            <p>Jika rumus yang kamu ketik bermasalah, Google Sheets akan menampilkan kode kesalahan berawalan tanda pagar (<code class="inline-code">#</code>). Kenali artinya agar kamu bisa memperbaikinya sendiri:</p>

            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Kode Error</th>
                    <th>Penyebab Umum</th>
                    <th>Cara Memperbaiki</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code class="inline-code">#NAME?</code></td>
                    <td>Salah ketik nama fungsi (misalnya menulis <code class="inline-code">=AVARAGE(C2:C10)</code> atau <code class="inline-code">=SUMM(C2:C10)</code>).</td>
                    <td>Periksa kembali ejaan bahasa Inggris nama fungsinya.</td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">#VALUE!</code></td>
                    <td>Mencampur tipe data teks ke dalam operasi hitung langsung (misal <code class="inline-code">=C2+10</code> padahal <code class="inline-code">C2</code> berisi teks <code class="inline-code">"Rp 5.000"</code>).</td>
                    <td>Pastikan semua sel yang dihitung berisi tipe data angka murni.</td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">#DIV/0!</code></td>
                    <td>Rumus melakukan pembagian dengan angka nol (<code class="inline-code">0</code>) atau sel kosong (misal <code class="inline-code">=B2/C2</code> saat <code class="inline-code">C2</code> bernilai 0).</td>
                    <td>Periksa sel pembagi dan pastikan nilainya tidak nol atau kosong.</td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">#REF!</code></td>
                    <td>Referensi sel yang dipakai dalam rumus sudah terhapus (misalnya baris/kolom sumbernya dihapus).</td>
                    <td>Perbarui rentang alamat sel pada rumus ke alamat yang masih ada.</td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">#ERROR!</code></td>
                    <td>Kesalahan tanda baca rumus (misal kurung buka belum ditutup atau pemisah <code class="inline-code">,</code> / <code class="inline-code">;</code> tidak sesuai wilayah).</td>
                    <td>Cek pasangan tanda kurung <code class="inline-code">( )</code> dan pemisah argumen sesuai pengaturan Locale.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },

    // ==================== 3. LAB 1: SIMULATOR RUMUS, SORT & FILTER ====================
    {
      type: 'interactive',
      title: '3. Simulator Lembar Kerja: Rumus Dasar, Sort & Filter',
      intro: 'Kamu bisa langsung mengedit angka Nilai di tabel, menyaring berdasarkan kelas (Filter), mengurutkan baris (Sort), lalu mengklik fungsi di bawahnya untuk melihat cara kerja Formula Bar dan hasil hitungannya.',
      html: `
        <!-- Kontrol Filter & Sort -->
        <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center;background:var(--beige-card);padding:12px 14px;border-radius:12px;border:1.5px solid rgba(16,86,102,0.28);margin-bottom:12px;">
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
            <span style="font-size:12.5px;font-weight:800;color:var(--midnight-green);">🔍 Filter Kelas:</span>
            <button type="button" class="filter-pill active" data-flt="all" style="padding:4px 11px;font-size:12px;">Semua (6)</button>
            <button type="button" class="filter-pill" data-flt="8A" style="padding:4px 11px;font-size:12px;">Kelas 8A</button>
            <button type="button" class="filter-pill" data-flt="8B" style="padding:4px 11px;font-size:12px;">Kelas 8B</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
            <span style="font-size:12.5px;font-weight:800;color:var(--midnight-green);">↕️ Urutkan (Sort):</span>
            <select id="sim-sort-sel" style="padding:5px 10px;border-radius:8px;border:1.5px solid var(--midnight-green);font-family:inherit;font-size:12.5px;font-weight:700;background:#fff;color:var(--dark-green);">
              <option value="default">Urutan Awal</option>
              <option value="desc">Nilai: Tertinggi → Terendah</option>
              <option value="asc">Nilai: Terendah → Tertinggi</option>
              <option value="name">Nama: A → Z</option>
            </select>
          </div>
        </div>

        <!-- Tiruan Formula Bar & Tabel Google Sheets -->
        <div style="background:#fff;border:2px solid var(--midnight-green);border-radius:14px;overflow:hidden;box-shadow:var(--shadow-sm);margin-bottom:14px;">
          <div style="display:flex;border-bottom:1.5px solid #cbd5cf;background:#f4f7f5;font-family:'JetBrains Mono',monospace;font-size:13px;">
            <div id="sh-namebox" style="width:76px;padding:8px 10px;border-right:1.5px solid #cbd5cf;font-weight:800;text-align:center;color:var(--dark-green);">C8</div>
            <div style="flex:1;padding:8px 12px;display:flex;align-items:center;gap:8px;">
              <span style="font-style:italic;font-weight:700;color:var(--midnight-green);">fx</span>
              <span id="sh-formulabar" style="font-weight:700;color:var(--dark-green);">=SUM(C2:C7)</span>
            </div>
          </div>

          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:13px;min-width:460px;">
              <thead>
                <tr style="background:#e9efe9;">
                  <th style="width:36px;border:1px solid #cbd5cf;padding:6px;text-align:center;"></th>
                  <th style="border:1px solid #cbd5cf;padding:6px;text-align:center;font-weight:800;">A</th>
                  <th style="border:1px solid #cbd5cf;padding:6px;text-align:center;font-weight:800;">B</th>
                  <th style="border:1px solid #cbd5cf;padding:6px;text-align:center;font-weight:800;">C</th>
                  <th style="border:1px solid #cbd5cf;padding:6px;text-align:center;font-weight:800;">D</th>
                </tr>
                <tr style="background:#f8f6e5;">
                  <td style="background:#e9efe9;border:1px solid #cbd5cf;padding:6px;text-align:center;font-weight:700;">1</td>
                  <td style="border:1px solid #cbd5cf;padding:7px 10px;font-weight:800;">Nama Siswa</td>
                  <td style="border:1px solid #cbd5cf;padding:7px 10px;font-weight:800;text-align:center;">Kelas</td>
                  <td style="border:1px solid #cbd5cf;padding:7px 10px;font-weight:800;text-align:right;">Nilai Ujian (Edit)</td>
                  <td style="border:1px solid #cbd5cf;padding:7px 10px;font-weight:800;text-align:center;">Status (KKM 75)</td>
                </tr>
              </thead>
              <tbody id="sh-tbody"></tbody>
              <tfoot>
                <tr style="background:rgba(131,153,88,0.22);">
                  <td id="sh-foot-row" style="background:#e9efe9;border:1px solid #cbd5cf;padding:7px;text-align:center;font-weight:700;">8</td>
                  <td colspan="2" id="sh-foot-label" style="border:1px solid #cbd5cf;padding:8px 10px;font-weight:800;color:var(--dark-green);">Hasil Fungsi SUM</td>
                  <td id="sh-foot-val" style="border:2px solid var(--midnight-green);padding:8px 10px;text-align:right;font-family:'JetBrains Mono',monospace;font-size:15px;font-weight:800;color:var(--dark-green);background:#fff;">0</td>
                  <td id="sh-foot-info" style="border:1px solid #cbd5cf;padding:7px 10px;font-size:12px;text-align:center;color:var(--midnight-green);font-weight:700;"></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        <!-- Tombol Pilih Fungsi -->
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;" id="fn-btns">
          <button type="button" class="tab-btn active" data-fn="SUM">=SUM(...)</button>
          <button type="button" class="tab-btn" data-fn="AVERAGE">=AVERAGE(...)</button>
          <button type="button" class="tab-btn" data-fn="MAX">=MAX(...)</button>
          <button type="button" class="tab-btn" data-fn="MIN">=MIN(...)</button>
          <button type="button" class="tab-btn" data-fn="COUNT">=COUNT(...)</button>
        </div>

        <div id="sh-explain" class="callout callout-moss" style="margin:0;font-size:13.5px;"></div>
      `,
      onMount(el) {
        const records = [
          { id: 1, nama: 'Aisyah Rahma', kelas: '8A', nilai: 92 },
          { id: 2, nama: 'Nadia Zahra', kelas: '8B', nilai: 78 },
          { id: 3, nama: 'Salma Putri', kelas: '8A', nilai: 68 },
          { id: 4, nama: 'Hana Salsabila', kelas: '8B', nilai: 88 },
          { id: 5, nama: 'Khansa Aulia', kelas: '8A', nilai: 85 },
          { id: 6, nama: 'Zahra Nabila', kelas: '8B', nilai: 95 }
        ];

        let activeFilter = 'all';
        let activeSort = 'default';
        let activeFn = 'SUM';

        const tbody = el.querySelector('#sh-tbody');
        const nameBox = el.querySelector('#sh-namebox');
        const formulaBar = el.querySelector('#sh-formulabar');
        const footRow = el.querySelector('#sh-foot-row');
        const footLabel = el.querySelector('#sh-foot-label');
        const footVal = el.querySelector('#sh-foot-val');
        const footInfo = el.querySelector('#sh-foot-info');
        const explainEl = el.querySelector('#sh-explain');

        function getVisibleRows() {
          let list = records.filter((r) => activeFilter === 'all' || r.kelas === activeFilter);
          if (activeSort === 'desc') list = [...list].sort((a, b) => b.nilai - a.nilai);
          else if (activeSort === 'asc') list = [...list].sort((a, b) => a.nilai - b.nilai);
          else if (activeSort === 'name') list = [...list].sort((a, b) => a.nama.localeCompare(b.nama));
          return list;
        }

        function updateFormulaSummary(visible) {
          const vals = visible.map((r) => r.nilai);
          const endRow = visible.length + 1;
          const resRow = visible.length + 2;
          const rangeText = visible.length > 0 ? `C2:C${endRow}` : 'C2:C2';

          let result = 0;
          let label = '';
          let detail = '';

          if (activeFn === 'SUM') {
            result = vals.reduce((a, b) => a + b, 0);
            label = 'Total Nilai (SUM)';
            detail = `Menjumlahkan seluruh angka pada rentang <code class="inline-code">${rangeText}</code>: ${vals.join(' + ')} = <strong>${result}</strong>.`;
          } else if (activeFn === 'AVERAGE') {
            const sum = vals.reduce((a, b) => a + b, 0);
            result = vals.length ? Number((sum / vals.length).toFixed(2)) : 0;
            label = 'Rata-rata Nilai (AVERAGE)';
            detail = `Total (${sum}) dibagi jumlah data (${vals.length}) = <strong>${result}</strong>.`;
          } else if (activeFn === 'MAX') {
            result = vals.length ? Math.max(...vals) : 0;
            label = 'Nilai Tertinggi (MAX)';
            detail = `Mencari angka paling besar di rentang <code class="inline-code">${rangeText}</code>, yaitu <strong>${result}</strong>.`;
          } else if (activeFn === 'MIN') {
            result = vals.length ? Math.min(...vals) : 0;
            label = 'Nilai Terendah (MIN)';
            detail = `Mencari angka paling kecil di rentang <code class="inline-code">${rangeText}</code>, yaitu <strong>${result}</strong>.`;
          } else if (activeFn === 'COUNT') {
            result = vals.length;
            label = 'Jumlah Data Angka (COUNT)';
            detail = `Menghitung banyaknya sel berisi angka pada rentang <code class="inline-code">${rangeText}</code>, yaitu <strong>${result} siswa</strong>.`;
          }

          nameBox.textContent = `C${resRow}`;
          formulaBar.textContent = `=${activeFn}(${rangeText})`;
          footRow.textContent = resRow;
          footLabel.textContent = label;
          footVal.textContent = result;
          footInfo.textContent =
            activeFilter === 'all'
              ? `Menampilkan semua (${visible.length} baris)`
              : `Filter aktif: ${visible.length} dari ${records.length} baris`;

          explainEl.innerHTML = `
            <strong>Rumus Aktif:</strong> <code class="inline-code">=${activeFn}(${rangeText})</code> — ${detail}
            ${
              activeFilter !== 'all'
                ? '<br/><span style="font-size:12.5px;"><em>Catatan: Data kelas lain tidak terhapus, hanya disembunyikan sementara oleh Filter.</em></span>'
                : ''
            }
          `;
        }

        function renderTable() {
          const visible = getVisibleRows();
          tbody.innerHTML = visible
            .map((r, idx) => {
              const rowNum = idx + 2;
              const tuntas = r.nilai >= 75;
              return `
                <tr>
                  <td style="background:#e9efe9;border:1px solid #cbd5cf;padding:6px;text-align:center;font-weight:700;">${rowNum}</td>
                  <td style="border:1px solid #cbd5cf;padding:6px 10px;font-weight:600;">${r.nama}</td>
                  <td style="border:1px solid #cbd5cf;padding:6px 10px;text-align:center;">${r.kelas}</td>
                  <td style="border:1px solid #cbd5cf;padding:4px 8px;text-align:right;background:rgba(131,153,88,0.14);">
                    <input type="number" min="0" max="100" value="${r.nilai}" data-rid="${r.id}"
                      style="width:74px;padding:4px 6px;text-align:right;border:1px solid var(--moss-green);border-radius:6px;font-family:'JetBrains Mono',monospace;font-weight:700;font-size:13px;background:#fff;color:var(--dark-green);" />
                  </td>
                  <td style="border:1px solid #cbd5cf;padding:6px 10px;text-align:center;">
                    <span class="badge ${tuntas ? 'badge-done' : 'badge-sem'}">${tuntas ? 'Tuntas' : 'Remedial'}</span>
                  </td>
                </tr>
              `;
            })
            .join('');

          tbody.querySelectorAll('input[data-rid]').forEach((inp) => {
            inp.addEventListener('input', () => {
              const id = Number(inp.dataset.rid);
              const rec = records.find((x) => x.id === id);
              let v = Number(inp.value);
              if (isNaN(v)) v = 0;
              if (v < 0) v = 0;
              if (v > 100) v = 100;
              if (rec) rec.nilai = v;

              // Update status badge di baris yang sama tanpa menghilangkan fokus input
              const badge = inp.closest('tr').querySelector('.badge');
              if (badge) {
                const ok = v >= 75;
                badge.className = `badge ${ok ? 'badge-done' : 'badge-sem'}`;
                badge.textContent = ok ? 'Tuntas' : 'Remedial';
              }
              updateFormulaSummary(getVisibleRows());
            });
          });

          updateFormulaSummary(visible);
        }

        el.querySelectorAll('[data-flt]').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('[data-flt]').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            activeFilter = btn.dataset.flt;
            renderTable();
          });
        });

        el.querySelector('#sim-sort-sel').addEventListener('change', (e) => {
          activeSort = e.target.value;
          renderTable();
        });

        el.querySelectorAll('#fn-btns .tab-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#fn-btns .tab-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            activeFn = btn.dataset.fn;
            updateFormulaSummary(getVisibleRows());
          });
        });

        renderTable();
      }
    },

    // ==================== 4. LAB 2: STUDIO VISUALISASI GRAFIK INTERAKTIF ====================
    {
      type: 'interactive',
      title: '4. Studio Visualisasi Data: Grafik Batang, Garis & Lingkaran',
      intro: 'Pilih dataset, ubah angka datanya dengan penggeser (slider), lalu bandingkan tampilan Grafik Batang, Grafik Garis, dan Diagram Lingkaran secara langsung!',
      html: `
        <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <div id="ch-dataset-tabs" style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" class="filter-pill active" data-ds="perpus" style="padding:5px 12px;font-size:12.5px;">📚 Peminjaman Buku (Bulanan)</button>
            <button type="button" class="filter-pill" data-ds="ekskul" style="padding:5px 12px;font-size:12.5px;">🎯 Minat Ekskul (Kategori)</button>
          </div>
          <div id="ch-type-tabs" style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" class="tab-btn active" data-ct="bar" style="padding:7px 12px;font-size:12.5px;">📊 Batang</button>
            <button type="button" class="tab-btn" data-ct="line" style="padding:7px 12px;font-size:12.5px;">📈 Garis</button>
            <button type="button" class="tab-btn" data-ct="pie" style="padding:7px 12px;font-size:12.5px;">🥧 Lingkaran</button>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;align-items:start;">
          <!-- Kiri: Pengatur Nilai Data -->
          <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.28);border-radius:14px;padding:15px;">
            <div id="ch-ds-title" style="font-size:13.5px;font-weight:800;color:var(--midnight-green);margin-bottom:10px;"></div>
            <div id="ch-sliders" style="display:flex;flex-direction:column;gap:10px;"></div>
            <div id="ch-stats" style="margin-top:14px;padding-top:10px;border-top:1px dashed rgba(131,153,88,0.5);display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12.5px;"></div>
          </div>

          <!-- Kanan: Area Visualisasi SVG -->
          <div style="background:#fff;border:1.5px solid rgba(16,86,102,0.32);border-radius:14px;padding:16px;">
            <div id="ch-canvas" style="width:100%;min-height:245px;display:flex;align-items:center;justify-content:center;"></div>
            <div id="ch-fit-note" style="margin-top:12px;padding:10px 12px;border-radius:10px;font-size:13px;"></div>
          </div>
        </div>
      `,
      onMount(el) {
        const palette = ['#105666', '#839958', '#D3968C', '#0A3323', '#B88940'];

        const datasets = {
          perpus: {
            title: 'Jumlah Buku Dipinjam per Bulan (Jan–Mei)',
            unit: 'buku',
            bestChart: 'line',
            items: [
              { label: 'Jan', value: 42 },
              { label: 'Feb', value: 55 },
              { label: 'Mar', value: 48 },
              { label: 'Apr', value: 72 },
              { label: 'Mei', value: 88 }
            ]
          },
          ekskul: {
            title: 'Jumlah Peserta Ekstrakurikuler Kelas 8',
            unit: 'siswa',
            bestChart: 'pie',
            items: [
              { label: 'Tahfizh', value: 30 },
              { label: 'Pramuka', value: 24 },
              { label: 'Sains', value: 18 },
              { label: 'Desain', value: 20 },
              { label: 'Jurnalistik', value: 8 }
            ]
          }
        };

        let activeDs = 'perpus';
        let activeType = 'bar';

        const titleEl = el.querySelector('#ch-ds-title');
        const slidersEl = el.querySelector('#ch-sliders');
        const statsEl = el.querySelector('#ch-stats');
        const canvasEl = el.querySelector('#ch-canvas');
        const fitNoteEl = el.querySelector('#ch-fit-note');

        function renderSliders() {
          const ds = datasets[activeDs];
          titleEl.textContent = `Ubah Data: ${ds.title}`;
          slidersEl.innerHTML = ds.items
            .map(
              (item, idx) => `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:3px;">
                  <span style="display:inline-flex;align-items:center;gap:6px;">
                    <span style="width:11px;height:11px;border-radius:3px;background:${palette[idx]};display:inline-block;"></span>
                    ${item.label}
                  </span>
                  <span id="sl-val-${idx}" style="font-family:'JetBrains Mono',monospace;color:var(--midnight-green);">${item.value} ${ds.unit}</span>
                </div>
                <input type="range" min="5" max="100" value="${item.value}" data-sl="${idx}" style="width:100%;accent-color:var(--midnight-green);cursor:pointer;" />
              </div>
            `
            )
            .join('');

          slidersEl.querySelectorAll('input[data-sl]').forEach((inp) => {
            inp.addEventListener('input', () => {
              const i = Number(inp.dataset.sl);
              datasets[activeDs].items[i].value = Number(inp.value);
              el.querySelector(`#sl-val-${i}`).textContent = `${inp.value} ${ds.unit}`;
              renderChart();
            });
          });
        }

        function renderChart() {
          const ds = datasets[activeDs];
          const items = ds.items;
          const total = items.reduce((s, x) => s + x.value, 0);
          const avg = (total / items.length).toFixed(1);
          const maxItem = items.reduce((a, b) => (b.value > a.value ? b : a), items[0]);
          const minItem = items.reduce((a, b) => (b.value < a.value ? b : a), items[0]);

          statsEl.innerHTML = `
            <div><strong>SUM:</strong> ${total} ${ds.unit}</div>
            <div><strong>AVERAGE:</strong> ${avg}</div>
            <div><strong>MAX:</strong> ${maxItem.label} (${maxItem.value})</div>
            <div><strong>MIN:</strong> ${minItem.label} (${minItem.value})</div>
          `;

          if (activeType === 'bar') {
            const maxVal = Math.max(...items.map((x) => x.value), 100);
            const W = 440, H = 225, padL = 38, padB = 34, padT = 24, padR = 16;
            const plotW = W - padL - padR;
            const plotH = H - padT - padB;
            const barW = 46;
            const gap = (plotW - barW * items.length) / (items.length + 1);

            let gridLines = '';
            [0, 25, 50, 75, 100].forEach((g) => {
              const y = padT + plotH - (g / maxVal) * plotH;
              gridLines += `
                <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e3e8e5" stroke-dasharray="3,3" />
                <text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#4b635a">${g}</text>
              `;
            });

            let bars = '';
            items.forEach((item, i) => {
              const x = padL + gap + i * (barW + gap);
              const bh = (item.value / maxVal) * plotH;
              const y = padT + plotH - bh;
              bars += `
                <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="6" fill="${palette[i]}" />
                <text x="${x + barW / 2}" y="${y - 6}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0A3323">${item.value}</text>
                <text x="${x + barW / 2}" y="${H - 12}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0A3323">${item.label}</text>
              `;
            });

            canvasEl.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:460px;height:auto;">
                ${gridLines}
                <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#105666" stroke-width="1.5" />
                <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#105666" stroke-width="1.5" />
                ${bars}
              </svg>
            `;
          } else if (activeType === 'line') {
            const maxVal = Math.max(...items.map((x) => x.value), 100);
            const W = 440, H = 225, padL = 38, padB = 34, padT = 24, padR = 26;
            const plotW = W - padL - padR;
            const plotH = H - padT - padB;
            const stepX = plotW / (items.length - 1);

            let gridLines = '';
            [0, 25, 50, 75, 100].forEach((g) => {
              const y = padT + plotH - (g / maxVal) * plotH;
              gridLines += `
                <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e3e8e5" stroke-dasharray="3,3" />
                <text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#4b635a">${g}</text>
              `;
            });

            const pts = items.map((item, i) => ({
              x: padL + i * stepX,
              y: padT + plotH - (item.value / maxVal) * plotH,
              item
            }));
            const poly = pts.map((p) => `${p.x},${p.y}`).join(' ');
            const area = `${padL},${padT + plotH} ${poly} ${pts[pts.length - 1].x},${padT + plotH}`;

            const dots = pts
              .map(
                (p, i) => `
                <circle cx="${p.x}" cy="${p.y}" r="5.5" fill="${palette[i]}" stroke="#fff" stroke-width="2" />
                <text x="${p.x}" y="${p.y - 10}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0A3323">${p.item.value}</text>
                <text x="${p.x}" y="${H - 12}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0A3323">${p.item.label}</text>
              `
              )
              .join('');

            canvasEl.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:460px;height:auto;">
                ${gridLines}
                <polygon points="${area}" fill="rgba(16,86,102,0.12)" />
                <polyline points="${poly}" fill="none" stroke="#105666" stroke-width="3" stroke-linejoin="round" />
                <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#105666" stroke-width="1.5" />
                <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#105666" stroke-width="1.5" />
                ${dots}
              </svg>
            `;
          } else {
            // Diagram Lingkaran (Conic Gradient + Legenda Persentase)
            let acc = 0;
            const stops = items.map((item, i) => {
              const pct = (item.value / total) * 100;
              const start = acc;
              acc += pct;
              return `${palette[i]} ${start.toFixed(2)}% ${acc.toFixed(2)}%`;
            });

            const legend = items
              .map((item, i) => {
                const pct = ((item.value / total) * 100).toFixed(1);
                return `
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12.5px;">
                    <span style="display:inline-flex;align-items:center;gap:6px;font-weight:700;">
                      <span style="width:11px;height:11px;border-radius:3px;background:${palette[i]};display:inline-block;"></span>
                      ${item.label}
                    </span>
                    <span style="font-family:'JetBrains Mono',monospace;">${pct}% (${item.value})</span>
                  </div>
                `;
              })
              .join('');

            canvasEl.innerHTML = `
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:22px;width:100%;padding:10px 0;">
                <div style="width:170px;height:170px;border-radius:50%;background:conic-gradient(${stops.join(', ')});box-shadow:var(--shadow-sm);position:relative;flex-shrink:0;">
                  <div style="position:absolute;inset:44px;border-radius:50%;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">
                    <span style="font-size:10.5px;color:#555;font-weight:700;">TOTAL</span>
                    <strong style="font-size:17px;color:var(--dark-green);">${total}</strong>
                  </div>
                </div>
                <div style="display:flex;flex-direction:column;gap:7px;min-width:165px;">
                  ${legend}
                </div>
              </div>
            `;
          }

          // Catatan kesesuaian grafik terhadap dataset
          let noteHtml = '';
          let isIdeal = false;
          if (activeDs === 'perpus') {
            if (activeType === 'line') {
              isIdeal = true;
              noteHtml = '✅ <strong>Sangat tepat!</strong> Karena data ini berurutan berdasarkan waktu (Januari–Mei), <strong>Grafik Garis</strong> paling jelas memperlihatkan tren kenaikan atau penurunan peminjaman buku.';
            } else if (activeType === 'bar') {
              isIdeal = true;
              noteHtml = '👍 <strong>Cocok!</strong> <strong>Grafik Batang</strong> juga mudah dipakai membandingkan jumlah buku antarbulan secara langsung.';
            } else {
              noteHtml = '⚠️ <strong>Kurang tepat untuk tren waktu:</strong> Diagram Lingkaran menunjukkan persentase bagian dari total, tetapi menyulitkan pembaca melihat naik-turunnya data dari bulan ke bulan.';
            }
          } else {
            if (activeType === 'pie') {
              isIdeal = true;
              noteHtml = '✅ <strong>Sangat tepat!</strong> <strong>Diagram Lingkaran</strong> langsung memperlihatkan porsi persentase masing-masing ekskul dari total 100% siswa.';
            } else if (activeType === 'bar') {
              isIdeal = true;
              noteHtml = '✅ <strong>Sangat tepat!</strong> <strong>Grafik Batang</strong> memudahkan kita membandingkan selisih jumlah peserta antarekskul secara akurat.';
            } else {
              noteHtml = '⚠️ <strong>Kurang tepat untuk kategori terpisah:</strong> Garis penghubung di antara nama ekskul (Tahfizh ke Pramuka ke Sains) tidak memiliki makna urutan waktu, sehingga sebaiknya gunakan Batang atau Lingkaran.';
            }
          }

          fitNoteEl.style.background = isIdeal ? 'rgba(131,153,88,0.18)' : 'rgba(211,150,140,0.28)';
          fitNoteEl.style.borderLeft = `4px solid ${isIdeal ? 'var(--moss-green)' : '#a94438'}`;
          fitNoteEl.innerHTML = noteHtml;
        }

        el.querySelectorAll('#ch-dataset-tabs button').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#ch-dataset-tabs button').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            activeDs = btn.dataset.ds;
            renderSliders();
            renderChart();
          });
        });

        el.querySelectorAll('#ch-type-tabs button').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#ch-type-tabs button').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            activeType = btn.dataset.ct;
            renderChart();
          });
        });

        renderSliders();
        renderChart();
      }
    },

    // ==================== 5. KARTU ISTILAH 3D ====================
    {
      type: 'flashcards',
      title: '5. Kartu Istilah Penting (Klik untuk Membalik)',
      intro: 'Klik setiap kartu untuk mengingat kembali fungsi dan konsep utama analisis data lembar kerja.',
      cards: [
        {
          icon: '➕',
          front: 'SUM & AVERAGE',
          back: '<code class="inline-code">=SUM()</code> menjumlahkan seluruh angka dalam rentang; <code class="inline-code">=AVERAGE()</code> menghitung nilai rata-ratanya.'
        },
        {
          icon: '🏆',
          front: 'MAX & MIN',
          back: '<code class="inline-code">=MAX()</code> mencari angka terbesar (tertinggi); <code class="inline-code">=MIN()</code> mencari angka terkecil (terendah).'
        },
        {
          icon: '🔢',
          front: 'COUNT',
          back: '<code class="inline-code">=COUNT()</code> menghitung berapa banyak sel di dalam rentang yang berisi <strong>angka</strong> (mengabaikan teks & sel kosong).'
        },
        {
          icon: '↕️',
          front: 'Sort vs Filter',
          back: '<strong>Sort</strong> mengubah urutan semua baris; <strong>Filter</strong> menyembunyikan sementara baris yang tidak sesuai kriteria tanpa menghapusnya.'
        },
        {
          icon: '📈',
          front: 'Grafik Garis vs Lingkaran',
          back: '<strong>Grafik Garis</strong> untuk tren perubahan dari waktu ke waktu; <strong>Diagram Lingkaran</strong> untuk proporsi persentase (total 100%).'
        },
        {
          icon: '⚠️',
          front: '#NAME? vs #VALUE!',
          back: '<code class="inline-code">#NAME?</code> terjadi karena salah eja nama fungsi; <code class="inline-code">#VALUE!</code> terjadi karena mencampur teks pada operasi hitung.'
        }
      ]
    },

    // ==================== 6. KESALAHAN UMUM & TUGAS PRAKTIK ====================
    {
      type: 'accordion',
      title: '6. Kesalahan Umum & Tugas Praktik Analisis Data di Google Sheets',
      intro: 'Klik setiap bagian berikut untuk menghindari kesalahan saat praktik di lab serta membaca panduan proyek akhir bab.',
      items: [
        {
          title: 'Kesalahan 1: Mengurutkan (Sort) satu kolom saja tanpa memblok kolom nama',
          content:
            'Jika kamu hanya memilih kolom Nilai (C2:C21) lalu menekan <em>Sort</em>, kolom Nilai berpindah urutan sedangkan kolom Nama tetap diam. Akibatnya seluruh nilai siswa menjadi tertukar! Selalu blok seluruh tabel atau aktifkan ikon <strong>Filter</strong> di baris judul sebelum mengurutkan.'
        },
        {
          title: 'Kesalahan 2: Mengira data yang hilang saat Filter aktif sudah terhapus',
          content:
            'Saat <em>Filter</em> aktif, nomor baris di pinggir kiri berubah warna (biasanya hijau/biru) dan melompat (misal baris 1, 2, 5, 8). Data di baris 3, 4, 6, 7 tetap aman di dalam file dan akan tampil kembali saat filter dikembalikan ke <strong>Select all</strong>.'
        },
        {
          title: 'Kesalahan 3: Menggunakan Grafik Garis untuk data kategori yang tidak berurutan waktu',
          content:
            'Garis yang menghubungkan dua titik menyiratkan adanya perubahan seiring waktu (seperti bulan ke bulan). Untuk membandingkan kategori terpisah seperti nama ekstrakurikuler atau nama kelas, gunakan <strong>Grafik Batang</strong> atau <strong>Diagram Lingkaran</strong>.'
        },
        {
          title: 'Tugas Praktik Lab: Laporan Analisis & Visualisasi Data di Google Sheets',
          content:
            'Lanjutkan file Google Sheets berisi 20 baris data siswa dari Bab I, lalu kerjakan 4 langkah berikut:<ol style="margin-top:6px;margin-bottom:0;"><li>Di bagian bawah tabel, tambahkan baris ringkasan memakai fungsi <code class="inline-code">=SUM()</code>, <code class="inline-code">=AVERAGE()</code>, <code class="inline-code">=MAX()</code>, <code class="inline-code">=MIN()</code>, dan <code class="inline-code">=COUNT()</code>.</li><li>Aktifkan <strong>Data → Create a filter</strong> di baris Header, lalu urutkan tabel dari nilai tertinggi ke terendah tanpa membuat nama siswa tertukar.</li><li>Buat satu tabel rekap kecil (misalnya jumlah siswa per kategori nilai atau per kelas), lalu buat <strong>1 Grafik Batang</strong> dan <strong>1 Diagram Lingkaran</strong> melalui menu <strong>Insert → Chart</strong> lengkap dengan judul grafik.</li><li>Tuliskan 2 kalimat kesimpulan singkat hasil pengamatan grafikmu di bawah tabel.</li></ol>'
        }
      ]
    },

    // ==================== 7. KUIS UJI PEMAHAMAN (8 SOAL) ====================
    {
      type: 'quiz',
      title: '7. Kuis Uji Pemahaman Bab II (8 Soal)',
      intro: 'Kerjakan soal evaluasi berikut untuk mengukur penguasaanmu pada rumus, pengurutan, penyaringan, dan visualisasi grafik.',
      questions: [
        {
          question:
            'Nilai ujian 5 siswa tersimpan pada sel C2 hingga C6 berturut-turut: 80, 90, 75, 85, dan 70. Rumus Google Sheets yang paling tepat untuk menghitung nilai RATA-RATA kelima siswa tersebut adalah...',
          options: [
            'AVERAGE(C2:C6)',
            '=SUM(C2:C6)',
            '=AVERAGE(C2:C6)',
            '=COUNT(C2:C6)'
          ],
          answer: 2,
          explanation:
            'Setiap rumus di Google Sheets wajib diawali tanda sama dengan (=), dan fungsi rata-rata adalah AVERAGE, sehingga penulisan yang benar adalah =AVERAGE(C2:C6).'
        },
        {
          question:
            'Berdasarkan data nilai pada sel C2 hingga C6 yaitu 80, 90, 75, 85, dan 70, berapakah hasil dari rumus =MAX(C2:C6) - MIN(C2:C6)?',
          options: ['10', '15', '20', '25'],
          answer: 2,
          explanation:
            'MAX(C2:C6) menghasilkan nilai tertinggi 90, sedangkan MIN(C2:C6) menghasilkan nilai terendah 70. Maka 90 - 70 = 20.'
        },
        {
          question:
            'Di rentang B2:B6 terdapat isi sel sebagai berikut: B2 = 85, B3 = 90, B4 = "Sakit", B5 = (kosong), B6 = 78. Berapakah angka yang dihasilkan oleh fungsi =COUNT(B2:B6)?',
          options: ['3', '4', '5', '253'],
          answer: 0,
          explanation:
            'Fungsi COUNT hanya menghitung sel yang berisi tipe data angka (85, 90, dan 78), sedangkan teks ("Sakit") dan sel kosong diabaikan. Hasilnya adalah 3.'
        },
        {
          question:
            'Nadia ingin melihat daftar siswa yang hanya berasal dari kelas 8A saja di tabel Google Sheets yang memuat seluruh siswa kelas 7, 8, dan 9, tanpa menghapus data kelas lainnya. Fitur apa yang paling tepat digunakan?',
          options: ['Delete Row', 'Filter', 'Merge Cells', 'Pie Chart'],
          answer: 1,
          explanation:
            'Fitur Filter menampilkan hanya baris yang sesuai kriteria tertentu dan menyembunyikan sementara baris lainnya tanpa menghapus data asli.'
        },
        {
          question:
            'Saat ingin mengurutkan peringkat siswa dari nilai tertinggi ke terendah di tabel berisi kolom Nama dan Nilai, seorang siswa hanya memblok kolom Nilai saja lalu menekan Sort Z → A. Dampak kesalahan tersebut adalah...',
          options: [
            'Seluruh nilai otomatis berubah menjadi rata-rata',
            'Data nilai berpindah urutan sementara kolom Nama tetap diam, sehingga nilai antarsiswa tertukar',
            'Google Sheets menampilkan error #DIV/0!',
            'File Google Sheets tidak bisa disimpan'
          ],
          answer: 1,
          explanation:
            'Mengurutkan satu kolom saja memisahkan pasangan data dalam satu baris sehingga nilai milik satu siswa tertukar ke nama siswa lain.'
        },
        {
          question:
            'Kepala perpustakaan ingin menampilkan grafik perkembangan jumlah pengunjung perpustakaan dari bulan Januari, Februari, Maret, April, hingga Juni agar tren naik-turunnya mudah diamati. Jenis grafik yang paling tepat adalah...',
          options: [
            'Diagram Lingkaran (Pie Chart)',
            'Grafik Garis (Line Chart)',
            'Tabel tanpa grafik',
            'Text Box'
          ],
          answer: 1,
          explanation:
            'Grafik Garis (Line Chart) adalah visualisasi paling tepat untuk memperlihatkan tren perubahan data secara berurutan dari waktu ke waktu.'
        },
        {
          question:
            'Pengurus OSIS ingin menunjukkan persentase pilihan ekstrakurikuler dari total 100% siswa kelas 8 yang terbagi ke dalam 4 cabang ekskul. Visualisasi paling sesuai untuk menunjukkan proporsi bagian terhadap keseluruhan adalah...',
          options: [
            'Diagram Lingkaran (Pie Chart)',
            'Grafik Garis (Line Chart)',
            'Fungsi MIN',
            'Formula Bar'
          ],
          answer: 0,
          explanation:
            'Diagram Lingkaran (Pie Chart) dirancang khusus untuk memperlihatkan kontribusi atau proporsi persentase setiap bagian terhadap total 100%.'
        },
        {
          question:
            'Zahra mengetikkan rumus =AVARAGE(C2:C10) di Google Sheets lalu muncul pesan kesalahan di sel tersebut. Pesan error apakah yang muncul dan apa penyebabnya?',
          options: [
            '#DIV/0! karena dibagi angka nol',
            '#NAME? karena salah eja nama fungsi (seharusnya AVERAGE)',
            '#REF! karena kolom C terhapus',
            '#VALUE! karena rentang terlalu panjang'
          ],
          answer: 1,
          explanation:
            'Kesalahan penulisan ejaan nama fungsi (AVARAGE seharusnya AVERAGE) membuat Google Sheets tidak mengenali perintahnya dan menampilkan kode error #NAME?.'
        }
      ]
    }
  ]
};
