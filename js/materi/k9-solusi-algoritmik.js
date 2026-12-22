window.MATERI_DATA['k9-solusi-algoritmik'] = {
  judul: 'BAB III: Proyek Solusi Algoritmik',
  elemen: 'Berpikir Komputasional',
  tujuan:
    'Menerapkan empat pilar berpikir komputasional (dekomposisi, pengenalan pola, abstraksi, dan perancangan algoritma), menyusun pseudocode percabangan (IF-THEN-ELSE) beserta operator perbandingan dan modulus (%), memahami alur perulangan (LOOP), serta menguji solusi algoritmik pada kasus perhitungan.',

  blocks: [
    // ==================== 1. PENGANTAR & PETA KONSEP ====================
    {
      type: 'html',
      title: '1. Merancang Solusi untuk Masalah yang Lebih Kompleks',
      content: `
        <p><em>Bismillahirrahmaanirrahiim.</em> Di Kelas 8, kamu telah belajar menyusun algoritma berurutan (<em>sekuensial</em>) untuk rumus sederhana—seperti menghitung luas persegi panjang atau total belanja. Setiap baris dijalankan lurus dari atas ke bawah tanpa syarat tambahan.</p>
        <p>Namun, di kehidupan nyata banyak perhitungan yang membutuhkan <strong>keputusan bersyarat</strong> dan <strong>pekerjaan berulang</strong>. Contohnya: kasir memberi diskon 10% <em>hanya jika</em> total belanja minimal Rp100.000, sistem rapor menentukan status <em>Lulus</em> atau <em>Remedial</em> berdasarkan batas KKM, atau aplikasi menghitung jumlah iuran dari 30 siswa secara berurutan.</p>
        <p>Untuk merancang penyelesaian masalah seperti itu secara runtut dan bebas dari kebingungan, kita menggunakan pendekatan <strong>Berpikir Komputasional (<em>Computational Thinking</em>)</strong> beserta struktur <strong>Percabangan</strong> dan <strong>Perulangan</strong>.</p>

        <div class="mermaid" style="text-align:center;margin:16px 0;">
          flowchart TD
            A["Solusi Algoritmik"] --> B["4 Pilar Berpikir Komputasional"]
            A --> C["Percabangan (IF-THEN-ELSE)"]
            A --> D["Perulangan (LOOP)"]
            A --> E["Implementasi ke Python"]
            B --> B1["Dekomposisi, Pola, Abstraksi, Algoritma"]
            C --> C1["Operator Perbandingan & Modulus (%)"]
            D --> D1["FOR & Tabel Jejak (Trace Table)"]
            E --> E1["Uji Coba di Google Colab"]
        </div>
      `
    },

    // ==================== 2. TAB MATERI INTI ====================
    {
      type: 'tabs',
      title: '2. Materi Inti: 4 Pilar, Percabangan, Perulangan & Python',
      intro: 'Buka keempat tab berikut secara berurutan untuk memahami konsep dan contoh kasus hitungannya.',
      tabs: [
        {
          label: '🧩 4 Pilar Berpikir Komputasional',
          content: `
            <p>Sebelum menulis satu baris pun pseudocode atau kode program, seorang perancang sistem memecahkan masalah menggunakan empat langkah berpikir berikut:</p>

            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Pilar</th>
                    <th>Pengertian</th>
                    <th>Contoh pada Kasus Kasir Koperasi Sekolah</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>1. Dekomposisi</strong></td>
                    <td>Memecah masalah besar menjadi beberapa submasalah kecil yang lebih mudah diselesaikan satu per satu.</td>
                    <td>Memecah tugas kasir menjadi: (a) hitung subtotal belanja, (b) cek syarat diskon, (c) hitung total akhir, (d) hitung uang kembalian.</td>
                  </tr>
                  <tr>
                    <td><strong>2. Pengenalan Pola</strong></td>
                    <td>Mencari kesamaan, keteraturan, atau rumus yang berulang dari beberapa contoh kasus.</td>
                    <td>Mengamati bahwa setiap perhitungan diskon memakai pola rumus sama: <code class="inline-code">potongan = persen * subtotal</code>.</td>
                  </tr>
                  <tr>
                    <td><strong>3. Abstraksi</strong></td>
                    <td>Memilih data yang <strong>penting saja</strong> dan mengabaikan detail yang tidak memengaruhi hasil perhitungan.</td>
                    <td>Hanya menyimpan <code class="inline-code">harga_satuan</code>, <code class="inline-code">jumlah_beli</code>, dan <code class="inline-code">uang_bayar</code>; mengabaikan warna sampul buku atau nama kasir.</td>
                  </tr>
                  <tr>
                    <td><strong>4. Algoritma</strong></td>
                    <td>Menyusun urutan langkah penyelesaian yang logis, jelas, dan dapat dijalankan komputer.</td>
                    <td>Menulis pseudocode lengkap dengan <code class="inline-code">READ</code>, kondisi <code class="inline-code">IF-THEN-ELSE</code>, dan <code class="inline-code">PRINT</code>.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          label: '🔀 Percabangan (IF-THEN-ELSE)',
          content: `
            <p><strong>Percabangan (<em>Conditionals</em>)</strong> digunakan saat komputer harus memilih satu jalur tindakan berdasarkan suatu syarat yang bernilai <strong>Benar (<em>True</em>)</strong> atau <strong>Salah (<em>False</em>)</strong>.</p>

            <h4 style="margin:12px 0 8px;">Operator Perbandingan & Modulus (<code class="inline-code">%</code>)</h4>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Simbol</th>
                    <th>Arti</th>
                    <th>Contoh Kondisi</th>
                    <th>Hasil</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><code class="inline-code">==</code></td><td>Sama dengan (untuk membandingkan)</td><td><code class="inline-code">10 == 10</code></td><td>Benar (<em>True</em>)</td></tr>
                  <tr><td><code class="inline-code">!=</code></td><td>Tidak sama dengan</td><td><code class="inline-code">8 != 5</code></td><td>Benar (<em>True</em>)</td></tr>
                  <tr><td><code class="inline-code">&gt;</code> / <code class="inline-code">&lt;</code></td><td>Lebih dari / Kurang dari</td><td><code class="inline-code">75 &gt; 75</code></td><td>Salah (<em>False</em>)</td></tr>
                  <tr><td><code class="inline-code">&gt;=</code> / <code class="inline-code">&lt;=</code></td><td>Lebih dari atau sama dengan / Kurang dari atau sama dengan</td><td><code class="inline-code">75 &gt;= 75</code></td><td>Benar (<em>True</em>)</td></tr>
                  <tr><td><code class="inline-code">%</code></td><td><strong>Modulus</strong> (menghasilkan <strong>sisa pembagian</strong>)</td><td><code class="inline-code">17 % 5</code> → <code class="inline-code">2</code></td><td>Sisa bagi 17 dibagi 5 adalah 2</td></tr>
                </tbody>
              </table>
            </div>

            <h4 style="margin:16px 0 8px;">Struktur Pseudocode & Contoh Kasus</h4>
            <div class="compare-grid">
              <div class="compare-card">
                <h4>Kasus A: Cek Genap / Ganjil</h4>
                <pre class="code-block" style="margin:8px 0 0;font-size:12.5px;">ALGORITMA cek_genap_ganjil
READ angka
sisa = angka % 2
IF sisa == 0 THEN
    PRINT "Bilangan Genap"
ELSE
    PRINT "Bilangan Ganjil"
ENDIF</pre>
              </div>
              <div class="compare-card accent-moss">
                <h4>Kasus B: Diskon Belanja 10%</h4>
                <pre class="code-block" style="margin:8px 0 0;font-size:12.5px;">ALGORITMA hitung_diskon
READ total_belanja
IF total_belanja >= 100000 THEN
    diskon = 0.1 * total_belanja
ELSE
    diskon = 0
ENDIF
total_bayar = total_belanja - diskon
PRINT total_bayar</pre>
              </div>
            </div>

            <h4 style="margin:16px 0 8px;">Flowchart Percabangan (Simbol Belah Ketupat / Decision)</h4>
            <div class="mermaid" style="text-align:center;margin:10px 0;">
              flowchart TD
                A(["Mulai"]) --> B[/"READ nilai"/]
                B --> C{"nilai >= 75 ?"}
                C -- Ya (Benar) --> D[/"PRINT 'Lulus'"/]
                C -- Tidak (Salah) --> E[/"PRINT 'Remedial'"/]
                D --> F(["Selesai"])
                E --> F
            </div>
          `
        },
        {
          label: '🔁 Perulangan (LOOP)',
          content: `
            <p>Bayangkan kamu diminta menjumlahkan angka dari $1$ sampai $100$ atau mencetak tabel perkalian $7 \\times 1$ sampai $7 \\times 10$. Jika ditulis manual satu per satu, kode menjadi sangat panjang dan mudah salah ketik.</p>
            <p><strong>Perulangan (<em>Looping</em>)</strong> memerintahkan komputer menjalankan blok instruksi yang sama berulang kali sampai batas tertentu terpenuhi.</p>

            <div class="compare-grid">
              <div class="compare-card">
                <h4>Struktur FOR (Jumlah Putaran Pasti)</h4>
                <p style="font-size:13.5px;">Menjumlahkan angka $1 + 2 + \\dots + N$:</p>
                <pre class="code-block" style="margin:8px 0 0;font-size:12.5px;">ALGORITMA jumlah_deret
READ batas
total = 0
FOR i = 1 TO batas DO
    total = total + i
ENDFOR
PRINT total</pre>
              </div>
              <div class="compare-card accent-rosy">
                <h4>Tabel Jejak (Jika batas = 4)</h4>
                <div class="table-wrap" style="margin-top:8px;">
                  <table class="styled-table" style="font-size:12.5px;">
                    <thead>
                      <tr><th>Putaran (i)</th><th>total lama</th><th>Proses (total + i)</th><th>total baru</th></tr>
                    </thead>
                    <tbody>
                      <tr><td>1</td><td>0</td><td>0 + 1</td><td><strong>1</strong></td></tr>
                      <tr><td>2</td><td>1</td><td>1 + 2</td><td><strong>3</strong></td></tr>
                      <tr><td>3</td><td>3</td><td>3 + 3</td><td><strong>6</strong></td></tr>
                      <tr><td>4</td><td>6</td><td>6 + 4</td><td><strong>10</strong></td></tr>
                    </tbody>
                  </table>
                </div>
                <p style="font-size:13px;margin:6px 0 0;">Setelah putaran ke-4 selesai, <code class="inline-code">PRINT total</code> mencetak angka <strong>10</strong>.</p>
              </div>
            </div>

            <div class="callout callout-midnight">
              <div class="callout-title">Mengapa Variabel <code class="inline-code">total</code> Harus Diisi <code class="inline-code">0</code> Sebelum Perulangan?</div>
              Variabel penampung jumlah (<em>akumulator</em>) wajib diberi nilai awal <code class="inline-code">0</code> sebelum loop berjalan agar wadahnya siap menerima penambahan pertama (<code class="inline-code">0 + 1</code>).
            </div>
          `
        },
        {
          label: '🐍 Jembatan ke Python (Google Colab)',
          content: `
            <p>Pseudocode <code class="inline-code">READ</code>, <code class="inline-code">IF-THEN-ELSE</code>, <code class="inline-code">FOR</code>, dan <code class="inline-code">PRINT</code> dapat langsung diterjemahkan ke bahasa <strong>Python</strong> untuk dijalankan di <strong>Google Colab</strong>. Perhatikan penggunaan tanda titik dua (<code class="inline-code">:</code>) dan spasi menjorok (<em>indentasi</em>) pada Python:</p>

            <h4 style="margin:12px 0 6px;">1. Python Percabangan: Hitung Diskon Belanja</h4>
            <pre class="code-block">total_belanja = float(input("Masukkan total belanja (Rp): "))

if total_belanja >= 100000:
    diskon = 0.1 * total_belanja
else:
    diskon = 0

total_bayar = total_belanja - diskon
print("Diskon       : Rp", diskon)
print("Total bayar  : Rp", total_bayar)</pre>

            <h4 style="margin:14px 0 6px;">2. Python Perulangan: Jumlah Deret 1 sampai N</h4>
            <pre class="code-block">batas = int(input("Masukkan batas angka N: "))
total = 0

for i in range(1, batas + 1):
    total = total + i

print("Jumlah 1 sampai", batas, "=", total)</pre>

            <div class="callout callout-moss">
              <div class="callout-title">Catatan Kecil tentang <code class="inline-code">range(1, batas + 1)</code> di Python</div>
              Fungsi <code class="inline-code">range(1, 5)</code> di Python berhenti sebelum angka 5 (menghasilkan 1, 2, 3, 4). Oleh karena itu, agar angka <code class="inline-code">batas</code> ikut dihitung, kita menuliskannya <code class="inline-code">range(1, batas + 1)</code>.
            </div>
          `
        }
      ]
    },

    // ==================== 3. SIMULATOR 1: PERCABANGAN IF-THEN-ELSE ====================
    {
      type: 'interactive',
      title: '3. Simulator Percabangan (IF-THEN-ELSE)',
      intro: 'Pilih salah satu kasus, masukkan angka uji (coba angka di bawah batas, tepat pada batas, dan di atas batas), lalu klik "Uji Kondisi" untuk melihat cabang mana yang dijalankan komputer.',
      html: `
        <div id="if-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <button class="tab-btn active" data-sc="kkm">🎓 Kasus 1: Kelulusan KKM (75)</button>
          <button class="tab-btn" data-sc="mod">➗ Kasus 2: Genap / Ganjil (%)</button>
          <button class="tab-btn" data-sc="diskon">🏷️ Kasus 3: Diskon Belanja</button>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:16px;align-items:start;">
          <!-- Kiri: Input & Pseudocode -->
          <div>
            <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:12px;padding:14px;margin-bottom:12px;">
              <label id="if-in-label" for="if-in-val" style="display:block;font-size:13px;font-weight:800;color:var(--midnight-green);margin-bottom:8px;"></label>
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <input type="number" id="if-in-val" style="width:140px;padding:8px 12px;border-radius:10px;border:2px solid var(--midnight-green);font-family:'JetBrains Mono',monospace;font-weight:700;font-size:15px;background:#fff;color:var(--dark-green);" />
                <button id="if-run-btn" class="btn-primary">▶ Uji Kondisi</button>
              </div>
              <div id="if-presets" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;"></div>
            </div>

            <div style="background:var(--dark-green);color:var(--beige);border-radius:12px;padding:14px 16px;font-family:'JetBrains Mono',monospace;font-size:12.5px;border-left:4px solid var(--rosy-brown);">
              <div style="font-size:11px;color:var(--rosy-brown);margin-bottom:8px;font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;">JALUR EKSEKUSI PSEUDOCODE:</div>
              <div id="if-code" style="display:flex;flex-direction:column;gap:4px;"></div>
            </div>
          </div>

          <!-- Kanan: Evaluasi Kondisi & Output -->
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div style="background:var(--beige-card);border:1.5px solid rgba(131,153,88,0.5);border-radius:12px;padding:14px;">
              <div style="font-size:13px;font-weight:800;color:var(--midnight-green);margin-bottom:6px;">🔍 Pemeriksaan Syarat (IF):</div>
              <div id="if-eval" style="font-size:14px;"></div>
            </div>

            <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:12px;padding:14px;">
              <div style="font-size:13px;font-weight:800;color:var(--midnight-green);margin-bottom:6px;">📝 Jalur yang Diambil:</div>
              <div id="if-branch-note" style="font-size:13.5px;"></div>
            </div>

            <div style="background:var(--midnight-green);color:var(--beige);border-radius:12px;padding:14px 16px;border-bottom:4px solid var(--rosy-brown);">
              <div style="font-size:11.5px;text-transform:uppercase;letter-spacing:0.6px;color:var(--rosy-brown);font-weight:800;margin-bottom:4px;">🖥️ Layar Output (PRINT)</div>
              <div id="if-output" style="font-family:'JetBrains Mono',monospace;font-size:15px;font-weight:700;">—</div>
            </div>
          </div>
        </div>
      `,
      onMount(el) {
        const fmt = (n) => (Number.isInteger(n) ? n.toLocaleString('id-ID') : Number(n.toFixed(2)).toLocaleString('id-ID'));

        const scenarios = {
          kkm: {
            label: 'Masukkan nilai ujian siswa (0–100):',
            def: 75,
            presets: [60, 74, 75, 92],
            lines: [
              'ALGORITMA cek_kelulusan',
              'READ nilai',
              'IF nilai >= 75 THEN',
              '    PRINT "Lulus"',
              'ELSE',
              '    PRINT "Remedial"',
              'ENDIF'
            ],
            evaluate(x) {
              const cond = x >= 75;
              return {
                cond,
                activeLines: cond ? [0, 1, 2, 3, 6] : [0, 1, 2, 4, 5, 6],
                evalHtml: `Cek syarat: <code class="inline-code">${x} >= 75</code> → <strong style="color:${cond ? 'var(--dark-green)' : '#a94438'};">${cond ? 'BENAR (True)' : 'SALAH (False)'}</strong>`,
                note: cond
                  ? 'Karena syarat bernilai <strong>BENAR</strong>, komputer menjalankan blok <strong>THEN</strong> dan melompati blok <strong>ELSE</strong>.'
                  : 'Karena syarat bernilai <strong>SALAH</strong>, komputer melompati blok <strong>THEN</strong> dan menjalankan blok <strong>ELSE</strong>.',
                out: cond ? 'Lulus' : 'Remedial'
              };
            }
          },
          mod: {
            label: 'Masukkan bilangan bulat (angka):',
            def: 17,
            presets: [8, 17, 24, 35],
            lines: [
              'ALGORITMA cek_genap_ganjil',
              'READ angka',
              'sisa = angka % 2',
              'IF sisa == 0 THEN',
              '    PRINT "Bilangan Genap"',
              'ELSE',
              '    PRINT "Bilangan Ganjil"',
              'ENDIF'
            ],
            evaluate(x) {
              const intX = Math.trunc(x);
              const sisa = Math.abs(intX % 2);
              const cond = sisa === 0;
              return {
                cond,
                activeLines: cond ? [0, 1, 2, 3, 4, 7] : [0, 1, 2, 3, 5, 6, 7],
                evalHtml: `Hitung modulus: <code class="inline-code">${intX} % 2 = ${sisa}</code>.<br/>Cek syarat: <code class="inline-code">${sisa} == 0</code> → <strong style="color:${cond ? 'var(--dark-green)' : '#a94438'};">${cond ? 'BENAR (True)' : 'SALAH (False)'}</strong>`,
                note: cond
                  ? `Sisa bagi ${intX} dibagi 2 adalah <strong>0</strong> (habis dibagi 2), sehingga masuk cabang <strong>THEN</strong>.`
                  : `Sisa bagi ${intX} dibagi 2 adalah <strong>${sisa}</strong> (tidak nol), sehingga masuk cabang <strong>ELSE</strong>.`,
                out: cond ? 'Bilangan Genap' : 'Bilangan Ganjil'
              };
            }
          },
          diskon: {
            label: 'Masukkan total_belanja (Rp):',
            def: 120000,
            presets: [75000, 100000, 120000, 250000],
            lines: [
              'ALGORITMA hitung_diskon',
              'READ total_belanja',
              'IF total_belanja >= 100000 THEN',
              '    diskon = 0.1 * total_belanja',
              'ELSE',
              '    diskon = 0',
              'ENDIF',
              'total_bayar = total_belanja - diskon',
              'PRINT total_bayar'
            ],
            evaluate(x) {
              const cond = x >= 100000;
              const diskon = cond ? 0.1 * x : 0;
              const bayar = x - diskon;
              return {
                cond,
                activeLines: cond ? [0, 1, 2, 3, 6, 7, 8] : [0, 1, 2, 4, 5, 6, 7, 8],
                evalHtml: `Cek syarat: <code class="inline-code">${fmt(x)} >= 100.000</code> → <strong style="color:${cond ? 'var(--dark-green)' : '#a94438'};">${cond ? 'BENAR (True)' : 'SALAH (False)'}</strong>`,
                note: cond
                  ? `Mendapat diskon 10%: <code class="inline-code">0.1 * ${fmt(x)} = Rp${fmt(diskon)}</code>. Total bayar: <code class="inline-code">${fmt(x)} - ${fmt(diskon)} = Rp${fmt(bayar)}</code>.`
                  : `Belum mencapai Rp100.000 sehingga <code class="inline-code">diskon = 0</code>. Total bayar tetap <code class="inline-code">Rp${fmt(bayar)}</code>.`,
                out: `Rp ${fmt(bayar)}`
              };
            }
          }
        };

        let active = 'kkm';
        const lblEl = el.querySelector('#if-in-label');
        const inEl = el.querySelector('#if-in-val');
        const presetsEl = el.querySelector('#if-presets');
        const codeEl = el.querySelector('#if-code');
        const evalEl = el.querySelector('#if-eval');
        const noteEl = el.querySelector('#if-branch-note');
        const outEl = el.querySelector('#if-output');

        function run() {
          const sc = scenarios[active];
          const val = Number(inEl.value) || 0;
          const res = sc.evaluate(val);

          codeEl.innerHTML = sc.lines
            .map((line, idx) => {
              const hit = res.activeLines.includes(idx);
              return `<div style="padding:4px 8px;border-radius:6px;white-space:pre;${
                hit
                  ? 'background:rgba(131,153,88,0.34);color:#fff;font-weight:700;border-left:3px solid var(--moss-green);'
                  : 'opacity:0.42;text-decoration:line-through;'
              }">${hit ? '✓ ' : '  '}${line}</div>`;
            })
            .join('');

          evalEl.innerHTML = res.evalHtml;
          noteEl.innerHTML = res.note;
          outEl.textContent = res.out;
        }

        function loadScenario(key) {
          active = key;
          const sc = scenarios[key];
          lblEl.textContent = sc.label;
          inEl.value = sc.def;
          presetsEl.innerHTML =
            '<span style="font-size:12px;opacity:0.75;align-self:center;">Coba cepat:</span>' +
            sc.presets
              .map(
                (p) =>
                  `<button type="button" class="filter-pill" data-p="${p}" style="padding:4px 10px;font-size:12px;">${p}</button>`
              )
              .join('');

          presetsEl.querySelectorAll('button').forEach((b) => {
            b.addEventListener('click', () => {
              inEl.value = b.dataset.p;
              run();
            });
          });
          run();
        }

        el.querySelectorAll('#if-tabs .tab-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#if-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            loadScenario(btn.dataset.sc);
          });
        });

        el.querySelector('#if-run-btn').addEventListener('click', run);
        inEl.addEventListener('input', run);

        loadScenario('kkm');
      }
    },

    // ==================== 4. LAB 2: ABSTRAKSI & SIMULATOR PERULANGAN ====================
    {
      type: 'interactive',
      title: '4. Lab Berpikir Komputasional: Abstraksi Data & Tabel Jejak Loop',
      intro: 'Beralihlah antara dua latihan berikut untuk melatih kemampuan menyaring data penting (Abstraksi) dan melacak perubahan variabel pada Perulangan (FOR).',
      html: `
        <div id="ct-mode-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">
          <button class="tab-btn active" data-m="abstraksi">🎯 Latihan A: Saring Data (Abstraksi)</button>
          <button class="tab-btn" data-m="loop">🔁 Latihan B: Tabel Jejak Perulangan (FOR)</button>
        </div>

        <!-- PANEL ABSTRAKSI -->
        <div id="panel-abstraksi">
          <div style="background:var(--beige-card);padding:14px 16px;border-radius:12px;border-left:4px solid var(--moss-green);margin-bottom:14px;font-size:14px;">
            <strong>Masalah:</strong> Sekolah ingin membuat program untuk menghitung <strong>nilai akhir rapor Informatika</strong> (gabungan nilai tugas, PTS, dan PAS) serta menentukan status <strong>Lulus / Remedial</strong> terhadap KKM 75.<br/>
            <em>Klik HANYA data yang penting (relevan) untuk perhitungan tersebut!</em>
          </div>

          <div id="abs-chips" style="display:flex;flex-wrap:wrap;gap:9px;margin-bottom:14px;"></div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
            <button id="abs-check" class="btn-primary">✅ Periksa Pilihan Abstraksi</button>
            <button id="abs-reset" class="btn-outline">🔄 Reset Pilihan</button>
          </div>
          <div id="abs-fb"></div>
        </div>

        <!-- PANEL LOOP -->
        <div id="panel-loop" style="display:none;">
          <div style="background:var(--beige-card);padding:14px 16px;border-radius:12px;border:1.5px solid rgba(16,86,102,0.3);margin-bottom:14px;">
            <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;">
              <div>
                <div style="font-size:13.5px;font-weight:800;color:var(--midnight-green);">Simulasi: Jumlah Deret $1 + 2 + \\dots + N$</div>
                <div style="font-size:13px;opacity:0.85;">Ubah nilai <strong>batas (N)</strong> antara 2 sampai 10 untuk melihat isi tabel jejak di setiap putaran.</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <label for="loop-n" style="font-weight:700;font-size:13.5px;">batas (N) =</label>
                <input type="number" id="loop-n" min="2" max="10" value="5" style="width:76px;padding:7px 10px;border-radius:9px;border:2px solid var(--midnight-green);font-family:'JetBrains Mono',monospace;font-weight:700;font-size:15px;background:#fff;color:var(--dark-green);" />
              </div>
            </div>
          </div>

          <div id="loop-trace-wrap"></div>
          <div id="loop-final" style="margin-top:12px;background:var(--midnight-green);color:var(--beige);padding:12px 16px;border-radius:12px;font-family:'JetBrains Mono',monospace;font-size:14px;font-weight:700;"></div>
        </div>
      `,
      onMount(el) {
        // --- MODE ABSTRAKSI ---
        const dataItems = [
          { label: 'nilai_tugas', relevant: true },
          { label: 'warna_tas_siswa', relevant: false },
          { label: 'nilai_pts', relevant: true },
          { label: 'tinggi_badan', relevant: false },
          { label: 'nilai_pas', relevant: true },
          { label: 'hobi_siswa', relevant: false },
          { label: 'batas_kkm (75)', relevant: true },
          { label: 'jarak_rumah_ke_sekolah', relevant: false }
        ];

        const selected = new Set();
        const chipsEl = el.querySelector('#abs-chips');
        const absFb = el.querySelector('#abs-fb');

        function renderChips() {
          chipsEl.innerHTML = dataItems
            .map(
              (item, idx) =>
                `<button type="button" class="filter-pill ${selected.has(idx) ? 'active' : ''}" data-idx="${idx}" style="font-family:'JetBrains Mono',monospace;font-size:13px;">${item.label}</button>`
            )
            .join('');

          chipsEl.querySelectorAll('button').forEach((btn) => {
            btn.addEventListener('click', () => {
              const i = Number(btn.dataset.idx);
              if (selected.has(i)) selected.delete(i);
              else selected.add(i);
              absFb.innerHTML = '';
              renderChips();
            });
          });
        }

        el.querySelector('#abs-check').addEventListener('click', () => {
          const reqIdx = dataItems.map((d, i) => (d.relevant ? i : -1)).filter((i) => i !== -1);
          const picked = Array.from(selected);
          const missing = reqIdx.filter((i) => !selected.has(i)).map((i) => dataItems[i].label);
          const wrong = picked.filter((i) => !dataItems[i].relevant).map((i) => dataItems[i].label);

          if (missing.length === 0 && wrong.length === 0) {
            absFb.innerHTML =
              '<div class="callout callout-moss" style="margin:0;"><strong>✅ Abstraksi tepat!</strong> Kamu hanya mengambil 4 data yang berpengaruh langsung pada perhitungan nilai akhir dan status kelulusan, serta mengabaikan detail yang tidak relevan.</div>';
          } else {
            const notes = [];
            if (missing.length > 0) notes.push(`Data penting yang belum dipilih: <strong>${missing.join(', ')}</strong>`);
            if (wrong.length > 0) notes.push(`Data tidak relevan yang sebaiknya diabaikan: <strong>${wrong.join(', ')}</strong>`);
            absFb.innerHTML = `<div class="callout" style="margin:0;"><strong>❌ Belum tepat.</strong> ${notes.join('. ')}.</div>`;
          }
        });

        el.querySelector('#abs-reset').addEventListener('click', () => {
          selected.clear();
          absFb.innerHTML = '';
          renderChips();
        });

        renderChips();

        // --- MODE LOOP TRACE ---
        const loopIn = el.querySelector('#loop-n');
        const traceWrap = el.querySelector('#loop-trace-wrap');
        const loopFinal = el.querySelector('#loop-final');

        function renderLoop() {
          let n = Number(loopIn.value);
          if (isNaN(n) || n < 2) n = 2;
          if (n > 10) n = 10;

          let total = 0;
          let rows = '';
          for (let i = 1; i <= n; i++) {
            const prev = total;
            total = prev + i;
            rows += `
              <tr>
                <td><strong>Putaran ke-${i}</strong> (i = ${i})</td>
                <td>${prev}</td>
                <td><code class="inline-code">${prev} + ${i}</code></td>
                <td><strong>${total}</strong></td>
              </tr>
            `;
          }

          traceWrap.innerHTML = `
            <div class="table-wrap" style="margin:0;">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Iterasi (FOR)</th>
                    <th>total sebelum</th>
                    <th>Proses (total = total + i)</th>
                    <th>total sesudah</th>
                  </tr>
                </thead>
                <tbody>${rows}</tbody>
              </table>
            </div>
          `;
          loopFinal.textContent = `🖥️ PRINT total  →  ${total}  (Hasil dari 1 + 2 + ... + ${n})`;
        }

        loopIn.addEventListener('input', renderLoop);
        renderLoop();

        // Switch Mode
        el.querySelectorAll('#ct-mode-tabs .tab-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#ct-mode-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const m = btn.dataset.m;
            el.querySelector('#panel-abstraksi').style.display = m === 'abstraksi' ? 'block' : 'none';
            el.querySelector('#panel-loop').style.display = m === 'loop' ? 'block' : 'none';
          });
        });
      }
    },

    // ==================== 5. KARTU ISTILAH 3D ====================
    {
      type: 'flashcards',
      title: '5. Kartu Istilah Penting (Klik untuk Membalik)',
      intro: 'Klik setiap kartu untuk mengingat kembali konsep utama berpikir komputasional dan struktur kontrol algoritma.',
      cards: [
        {
          icon: '🧩',
          front: 'Dekomposisi',
          back: 'Memecah masalah yang besar dan rumit menjadi beberapa bagian kecil agar lebih mudah diselesaikan satu per satu.'
        },
        {
          icon: '🎯',
          front: 'Abstraksi',
          back: 'Fokus mengambil data atau informasi yang <strong>penting saja</strong> dan membuang detail yang tidak berpengaruh pada solusi.'
        },
        {
          icon: '📈',
          front: 'Pengenalan Pola',
          back: 'Mengamati keteraturan, kesamaan, atau rumus yang berulang untuk mempercepat penyusunan solusi.'
        },
        {
          icon: '🔀',
          front: 'IF-THEN-ELSE',
          back: 'Struktur <strong>percabangan</strong> untuk memilih jalur instruksi berdasarkan kondisi yang bernilai Benar (<em>True</em>) atau Salah (<em>False</em>).'
        },
        {
          icon: '➗',
          front: 'Operator Modulus (%)',
          back: 'Operator matematika komputer untuk mencari <strong>sisa pembagian</strong>. Contoh: <code class="inline-code">10 % 3 = 1</code> dan <code class="inline-code">8 % 2 = 0</code>.'
        },
        {
          icon: '🔁',
          front: 'Perulangan (LOOP)',
          back: 'Struktur untuk menjalankan sekelompok perintah secara berulang hingga batas atau syarat berhenti tercapai.'
        }
      ]
    },

    // ==================== 6. KESALAHAN UMUM & TUGAS PROYEK ====================
    {
      type: 'accordion',
      title: '6. Kesalahan Umum & Tugas Latihan Proyek',
      intro: 'Klik setiap bagian berikut untuk menghindari kesalahan logika yang sering terjadi serta melihat panduan latihan mandiri.',
      items: [
        {
          title: 'Kesalahan 1: Tertukar antara tanda "=" dan "=="',
          content:
            'Tanda satu sama dengan (<code class="inline-code">=</code>) berarti <strong>menyimpan nilai</strong> ke variabel (contoh: <code class="inline-code">diskon = 0</code>). Tanda dua sama dengan (<code class="inline-code">==</code>) berarti <strong>membandingkan kesamaan</strong> pada kondisi <code class="inline-code">IF</code> (contoh: <code class="inline-code">IF sisa == 0 THEN</code>).'
        },
        {
          title: 'Kesalahan 2: Mengira operator "%" berarti persen',
          content:
            'Dalam pseudocode dan Python, simbol <code class="inline-code">%</code> adalah <strong>modulus (sisa pembagian)</strong>, bukan persen. Untuk menghitung 10 persen dari total belanja, tuliskan sebagai bilangan desimal <code class="inline-code">0.1 * total_belanja</code> atau <code class="inline-code">(10 / 100) * total_belanja</code>.'
        },
        {
          title: 'Kesalahan 3: Salah memilih tanda ">" dan ">=" pada nilai batas',
          content:
            'Jika syarat lulus KKM adalah <strong>minimal 75</strong>, gunakan <code class="inline-code">nilai >= 75</code> (bukan <code class="inline-code">nilai > 75</code>). Jika memakai <code class="inline-code">></code> saja, siswa yang mendapat nilai pas 75 justru dianggap tidak lulus.'
        },
        {
          title: 'Tugas Proyek Solusi Algoritmik (Kerjakan di Buku & Uji di Google Colab)',
          content:
            'Rancanglah <strong>Pemetaan 4 Pilar (Dekomposisi & Abstraksi)</strong>, <strong>Pseudocode lengkap</strong> (<code class="inline-code">READ</code>, <code class="inline-code">IF-THEN-ELSE</code>, <code class="inline-code">PRINT</code>), <strong>Flowchart</strong>, serta <strong>kode Python</strong> untuk salah satu kasus berikut:<ol style="margin-top:6px;margin-bottom:0;"><li><strong>Tarif Parkir Kendaraan:</strong> Jika <code class="inline-code">lama_parkir <= 2</code> jam, biaya tetap Rp3.000. Jika lebih dari 2 jam, biaya = Rp3.000 ditambah Rp1.000 untuk setiap kelebihan jamnya.</li><li><strong>Diskon Toko Buku Bertingkat:</strong> Jika <code class="inline-code">total_belanja >= 150000</code> mendapat diskon 15%, selain itu jika <code class="inline-code">total_belanja >= 75000</code> mendapat diskon 5%, selain itu diskon 0%. Tampilkan <code class="inline-code">diskon</code> dan <code class="inline-code">total_bayar</code>.</li><li><strong>Cek Kelipatan 5:</strong> Membaca satu bilangan bulat, lalu mencetak <code class="inline-code">"Kelipatan 5"</code> jika habis dibagi 5 (menggunakan <code class="inline-code">%</code>) atau <code class="inline-code">"Bukan Kelipatan 5"</code> jika bersisa.</li></ol>'
        }
      ]
    },

    // ==================== 7. KUIS UJI PEMAHAMAN (8 SOAL) ====================
    {
      type: 'quiz',
      title: '7. Kuis Uji Pemahaman Bab III (8 Soal)',
      intro: 'Kerjakan soal analisis dan pelacakan algoritma berikut untuk mengecek penguasaanmu.',
      questions: [
        {
          question:
            'Sebuah sekolah membuat program untuk menghitung rata-rata nilai 4 mata pelajaran setiap siswa. Saat merancang program, pengembang memilih hanya memasukkan data nilai keempat mapel dan mengabaikan warna sampul rapor serta tinggi badan siswa. Pilar berpikir komputasional yang diterapkan adalah...',
          options: [
            'Dekomposisi',
            'Abstraksi',
            'Perulangan',
            'Modulus'
          ],
          answer: 1,
          explanation:
            'Abstraksi adalah proses menyaring dan mengambil informasi yang penting saja sambil mengabaikan detail yang tidak memengaruhi hasil perhitungan.'
        },
        {
          question:
            'Perhatikan pola barisan bilangan berikut: 3, 7, 11, 15, ... Berdasarkan pengenalan pola, berapakah angka pada urutan ke-6?',
          options: ['19', '21', '23', '27'],
          answer: 2,
          explanation:
            'Pola bertambah +4 di setiap langkah: urutan ke-5 adalah 15 + 4 = 19, dan urutan ke-6 adalah 19 + 4 = 23.'
        },
        {
          question:
            'Berapakah hasil dari operasi modulus 17 % 5 pada komputer?',
          options: ['3', '2', '3.4', '0'],
          answer: 1,
          explanation:
            'Operator modulus (%) menghasilkan sisa pembagian. 17 dibagi 5 hasilnya 3 dengan sisa 2, maka 17 % 5 = 2.'
        },
        {
          question:
            'Perhatikan potongan pseudocode berikut:<br/><code>READ angka</code> (diisi 24)<br/><code>sisa = angka % 2</code><br/><code>IF sisa == 0 THEN PRINT "Genap" ELSE PRINT "Ganjil" ENDIF</code><br/>Apakah keluaran yang muncul di layar?',
          options: ['0', '24', 'Genap', 'Ganjil'],
          answer: 2,
          explanation:
            '24 dibagi 2 habis tanpa sisa (sisa = 0). Karena kondisi sisa == 0 bernilai Benar, komputer menjalankan cabang THEN dan mencetak "Genap".'
        },
        {
          question:
            'Sebuah toko memberi diskon 10% jika total_belanja >= 100000, selain itu diskon = 0. Jika pembeli memiliki total_belanja = 120000, berapakah total_bayar setelah dikurangi diskon?',
          options: ['Rp100.000', 'Rp108.000', 'Rp110.000', 'Rp120.000'],
          answer: 1,
          explanation:
            'Karena 120000 >= 100000 bernilai Benar, diskon = 0.1 * 120000 = 12000. Maka total_bayar = 120000 - 12000 = 108000.'
        },
        {
          question:
            'Diketahui aturan kelulusan: <code>IF nilai >= 75 THEN PRINT "Lulus" ELSE PRINT "Remedial" ENDIF</code>. Jika seorang siswa memperoleh nilai tepat 75, apakah status yang dicetak komputer?',
          options: [
            'Lulus, karena tanda >= berarti lebih dari atau sama dengan 75',
            'Remedial, karena 75 tidak lebih besar dari 75',
            'Komputer mengalami error karena nilainya sama persis dengan batas',
            'Tidak mencetak apa pun'
          ],
          answer: 0,
          explanation:
            'Operator >= mencakup nilai yang sama dengan batasnya. Jadi 75 >= 75 bernilai Benar (True) sehingga mencetak "Lulus".'
        },
        {
          question:
            'Pada diagram alir (Flowchart), simbol bangun datar apakah yang digunakan untuk menuliskan syarat percabangan (IF) yang bercabang ke jalur Ya dan Tidak?',
          options: [
            'Oval / Kapsul',
            'Jajargenjang',
            'Persegi panjang',
            'Belah ketupat (Decision)'
          ],
          answer: 3,
          explanation:
            'Simbol belah ketupat (Decision) dipakai untuk menyatakan pengujian kondisi yang menghasilkan cabang Ya (True) dan Tidak (False).'
        },
        {
          question:
            'Lacak hasil akhir pseudocode perulangan berikut:<br/><code>total = 0</code><br/><code>FOR i = 1 TO 4 DO</code><br/><code>    total = total + i</code><br/><code>ENDFOR</code><br/><code>PRINT total</code><br/>Angka berapakah yang dicetak?',
          options: ['4', '6', '10', '15'],
          answer: 2,
          explanation:
            'Putaran i=1: total=0+1=1; i=2: total=1+2=3; i=3: total=3+3=6; i=4: total=6+4=10. Nilai akhir yang dicetak adalah 10.'
        }
      ]
    }
  ]
};
