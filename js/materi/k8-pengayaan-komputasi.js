window.MATERI_DATA['k8-pengayaan-komputasi'] = {
  judul: 'Pengayaan 2: Matematika Komputasi & Gerbang Logika',
  elemen: 'Berpikir Komputasional & Sistem Komputer',
  tujuan:
    'Memahami konsep fungsi (Input–Proses–Output) dan pemodelan himpunan (irisan/gabungan), melakukan konversi antarsistem bilangan (Desimal, Biner, Oktal, Heksadesimal) beserta pengalamatan memori, menyimulasikan struktur data tumpukan (Stack) untuk evaluasi ekspresi aritmatika, serta memahami cara kerja gerbang logika dasar (AND, OR, NOT) dan tabel kebenarannya.',

  blocks: [
    // ==================== 1. PENGANTAR & PETA KONSEP ====================
    {
      type: 'html',
      title: '1. Matematika di Balik Cara Kerja Otak Komputer (CPU)',
      content: `
        <p><em>Bismillahirrahmaanirrahiim.</em> Pernahkah kamu bertanya-tanya bagaimana komputer mampu menghitung rumus matematika yang rumit, menyimpan ribuan file di memori tanpa tertukar, dan mengambil keputusan <code class="inline-code">IF</code> secara sangat cepat? Jawabannya ada pada <strong>matematika komputasi</strong> dan <strong>gerbang logika</strong> di dalam CPU.</p>
        <p>Pada modul pengayaan ini, kamu akan mendalami empat konsep fondasi yang menghubungkan pelajaran Matematika dengan Informatika: <strong>Fungsi & Himpunan</strong>, <strong>Empat Sistem Bilangan & Alamat Memori</strong>, <strong>Struktur Data Tumpukan (<em>Stack</em>)</strong>, serta <strong>Gerbang Logika (<code class="inline-code">AND</code>, <code class="inline-code">OR</code>, <code class="inline-code">NOT</code>)</strong> yang menjadi jembatan langsung menuju syarat majemuk pada algoritma Kelas 9.</p>

        <div class="mermaid" style="text-align:center;margin:16px 0;">
          flowchart TD
            A["Matematika Komputasi & Gerbang Logika"] --> B["Fungsi & Himpunan"]
            A --> C["Sistem Bilangan & Memori"]
            A --> D["Struktur Data Stack"]
            A --> E["Gerbang Logika CPU"]
            B --> B1["Input-Proses-Output, Irisan & Gabungan"]
            C --> C1["Desimal, Biner, Oktal, Heksadesimal"]
            D --> D1["LIFO & Evaluasi Ekspresi Postfix"]
            E --> E1["AND, OR, NOT & Tabel Kebenaran"]
        </div>
      `
    },

    // ==================== 2. TAB MATERI INTI ====================
    {
      type: 'tabs',
      title: '2. Materi Inti: Fungsi-Himpunan, Sistem Bilangan, Stack & Gerbang Logika',
      intro: 'Buka keempat tab berikut secara berurutan untuk memahami konsep inti sebelum mencoba simulator.',
      tabs: [
        {
          label: '📐 Fungsi & Himpunan',
          content: `
            <p>Dua konsep matematika ini menjadi dasar perancangan program komputer dan penyaringan data:</p>
            <div class="compare-grid">
              <div class="compare-card">
                <h4>⚙️ Konsep Fungsi (Input → Proses → Output)</h4>
                <p>Fungsi ibarat mesin pengolah: menerima masukan (<code class="inline-code">x</code>), memprosesnya dengan aturan tetap, lalu menghasilkan keluaran (<code class="inline-code">f(x)</code>).</p>
                <p style="margin-bottom:0;"><strong>Contoh Pola Linear:</strong> Jika hari ke-1 = 5 cm, hari ke-2 = 12 cm, hari ke-3 = 19 cm (selalu bertambah <strong>+7</strong> tiap hari), maka rumusnya <code class="inline-code">f(x) = 7x - 2</code>. Pada hari ke-4, hasilnya <code class="inline-code">7(4) - 2 = 26 cm</code>.</p>
              </div>
              <div class="compare-card accent-moss">
                <h4>⭕ Pemodelan Himpunan (Irisan vs Gabungan)</h4>
                <p>Misalkan kesukaan Adik = <code class="inline-code">{Jeruk, Mangga, Jambu}</code> dan Kakak = <code class="inline-code">{Rambutan, Mangga, Duku}</code>:</p>
                <ul style="margin-bottom:0;">
                  <li><strong>Gabungan (ATAU / <code class="inline-code">OR</code>):</strong> Semua anggota milik salah satu atau keduanya → <code class="inline-code">{Jeruk, Mangga, Jambu, Rambutan, Duku}</code>.</li>
                  <li><strong>Irisan (DAN / <code class="inline-code">AND</code>):</strong> Hanya anggota yang dimiliki keduanya sekaligus → <code class="inline-code">{Mangga}</code>.</li>
                </ul>
              </div>
            </div>
          `
        },
        {
          label: '🔢 4 Sistem Bilangan & Memori',
          content: `
            <p>Komputer menggunakan empat sistem bilangan utama sesuai kebutuhan perangkat keras dan perangkat lunaknya:</p>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Sistem Bilangan</th>
                    <th>Basis</th>
                    <th>Simbol Digit</th>
                    <th>Penggunaan di Komputer</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Desimal</strong></td>
                    <td>10</td>
                    <td><code class="inline-code">0 – 9</code></td>
                    <td>Bilangan yang dipakai manusia sehari-hari.</td>
                  </tr>
                  <tr>
                    <td><strong>Biner</strong></td>
                    <td>2</td>
                    <td><code class="inline-code">0, 1</code></td>
                    <td>Representasi sinyal listrik (mati/nyala) di CPU & penyimpanan.</td>
                  </tr>
                  <tr>
                    <td><strong>Oktal</strong></td>
                    <td>8</td>
                    <td><code class="inline-code">0 – 7</code></td>
                    <td>Meringkas deretan biner panjang (setiap 3 bit = 1 digit oktal).</td>
                  </tr>
                  <tr>
                    <td><strong>Heksadesimal</strong></td>
                    <td>16</td>
                    <td><code class="inline-code">0–9, A–F</code><br/><small>(A=10, B=11, C=12, D=13, E=14, F=15)</small></td>
                    <td><strong>Pengalamatan memori</strong> (RAM) dan kode warna digital (misal <code class="inline-code">#105666</code>).</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="callout callout-moss">
              <div class="callout-title">📍 Cara Mengonversi & Alamat Memori Fisik</div>
              <ul style="margin-top:4px;margin-bottom:0;">
                <li><strong>Desimal → Basis lain (2, 8, atau 16):</strong> Bagi bilangan terus-menerus dengan basis tujuan hingga hasil bagi bulatnya <code class="inline-code">0</code>, lalu baca <strong>sisa baginya dari bawah ke atas</strong>.</li>
                <li><strong>Basis lain → Desimal:</strong> Kalikan setiap digit dengan <code class="inline-code">basis<sup>posisi</sup></code> (posisi paling kanan dimulai dari 0), lalu jumlahkan seluruhnya.</li>
                <li><strong>Pengalamatan Memori (Segmen:Offset):</strong> Alamat fisik diperoleh dengan menjumlahkan <em>Segmen + Offset</em> dalam heksadesimal. Contoh: <code class="inline-code">0001:000B</code> → <code class="inline-code">0001 + 000B = 000C</code> (karena B=11, ditambah 1 menjadi 12=C).</li>
              </ul>
            </div>
          `
        },
        {
          label: '📚 Struktur Data Stack',
          content: `
            <p><strong>Stack (Tumpukan)</strong> adalah struktur data yang bekerja seperti tumpukan piring di dalam wadah: benda yang <strong>terakhir masuk</strong> adalah yang <strong>pertama keluar</strong>—prinsip ini disebut <strong>LIFO (<em>Last In, First Out</em>)</strong>.</p>
            <p>Komputer menggunakan <em>Stack</em> untuk menghitung operasi matematika campuran tanpa bingung soal tanda kurung, dengan mengubah cara penulisan biasa (<em>Infix</em>) menjadi notasi <em>Postfix</em> (operator ditaruh setelah dua angkanya):</p>

            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Cara Biasa (Infix)</th>
                    <th>Notasi Komputer (Postfix)</th>
                    <th>Cara Kerja Tumpukan (Stack)</th>
                    <th>Hasil</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code class="inline-code">5 + 3</code></td>
                    <td><code class="inline-code">5 3 +</code></td>
                    <td>Masukkan 5, masukkan 3, bertemu <code class="inline-code">+</code> → hitung <code class="inline-code">5+3</code></td>
                    <td><strong>8</strong></td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">5 * 2 + 3</code></td>
                    <td><code class="inline-code">5 2 * 3 +</code></td>
                    <td>Hitung <code class="inline-code">5*2=10</code> dulu, masukkan 3, lalu <code class="inline-code">10+3</code></td>
                    <td><strong>13</strong></td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">5 + 2 * 3</code></td>
                    <td><code class="inline-code">5 2 3 * +</code></td>
                    <td>Tumpuk 5, 2, 3 → bertemu <code class="inline-code">*</code> hitung 2 teratas (<code class="inline-code">2*3=6</code>) → <code class="inline-code">5+6</code></td>
                    <td><strong>11</strong></td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">4 * (8 + 3) - 2</code></td>
                    <td><code class="inline-code">4 8 3 + * 2 -</code></td>
                    <td>Hitung <code class="inline-code">8+3=11</code> → <code class="inline-code">4*11=44</code> → <code class="inline-code">44-2</code></td>
                    <td><strong>42</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          label: '⚡ Gerbang Logika (AND, OR, NOT)',
          content: `
            <p>Di dalam bagian <strong>ALU (<em>Arithmetic Logic Unit</em>)</strong> pada CPU, semua keputusan logika dibangun dari rangkaian <strong>Gerbang Logika</strong> yang mengolah sinyal biner <code class="inline-code">1</code> (True / Nyala) dan <code class="inline-code">0</code> (False / Mati).</p>

            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Input A</th>
                    <th>Input B</th>
                    <th>AND (Semua harus 1)</th>
                    <th>OR (Salah satu 1)</th>
                    <th>NOT A (Pembalik)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>0 (False)</td><td>0 (False)</td><td><strong>0</strong></td><td><strong>0</strong></td><td><strong>1</strong></td></tr>
                  <tr><td>0 (False)</td><td>1 (True)</td><td><strong>0</strong></td><td><strong>1</strong></td><td><strong>1</strong></td></tr>
                  <tr><td>1 (True)</td><td>0 (False)</td><td><strong>0</strong></td><td><strong>1</strong></td><td><strong>0</strong></td></tr>
                  <tr><td>1 (True)</td><td>1 (True)</td><td><strong>1</strong></td><td><strong>1</strong></td><td><strong>0</strong></td></tr>
                </tbody>
              </table>
            </div>

            <div class="callout callout-midnight">
              <div class="callout-title">🔗 Hubungannya dengan Pseudocode (READ / PRINT)</div>
              Gerbang logika bekerja persis sama dengan operator logika pada percabangan majemuk:<br/>
              <code class="inline-code">IF nilai &gt;= 75 AND hadir &gt;= 80 THEN PRINT "Lulus"</code><br/>
              Karena memakai <strong>AND</strong>, siswa hanya dicetak "Lulus" apabila <strong>kedua syarat sekaligus bernilai Benar (1)</strong>.
            </div>
          `
        }
      ]
    },

    // ==================== 3. LAB 1: KONVERTER 4 SISTEM BILANGAN & ALAMAT MEMORI ====================
    {
      type: 'interactive',
      title: '3. Lab Konverter 4 Sistem Bilangan & Kalkulator Alamat Memori',
      intro: 'Masukkan angka desimal untuk melihat konversi langsung ke Biner, Oktal, dan Heksadesimal beserta langkah baginya, atau beralih ke Mode Alamat Memori untuk mencoba penjumlahan Segmen + Offset.',
      html: `
        <div id="num-lab-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <button type="button" class="tab-btn active" data-nm="conv">🔢 Mode A: Konverter 4 Basis</button>
          <button type="button" class="tab-btn" data-nm="mem">💾 Mode B: Pengalamatan Memori (Heksa)</button>
        </div>

        <!-- PANEL KONVERTER -->
        <div id="num-panel-conv">
          <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:12px;padding:14px;margin-bottom:12px;">
            <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;">
              <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
                <label for="dec-in" style="font-size:13px;font-weight:800;color:var(--midnight-green);">Angka Desimal (0–4095):</label>
                <input type="number" id="dec-in" min="0" max="4095" value="90"
                  style="width:110px;padding:7px 10px;border-radius:9px;border:2px solid var(--midnight-green);font-family:'JetBrains Mono',monospace;font-size:16px;font-weight:800;background:#fff;color:var(--dark-green);" />
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;" id="dec-presets">
                <button type="button" class="filter-pill" data-v="50" style="padding:4px 10px;font-size:12px;">50</button>
                <button type="button" class="filter-pill" data-v="90" style="padding:4px 10px;font-size:12px;">90</button>
                <button type="button" class="filter-pill" data-v="255" style="padding:4px 10px;font-size:12px;">255</button>
                <button type="button" class="filter-pill" data-v="2707" style="padding:4px 10px;font-size:12px;">2707</button>
              </div>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;margin-bottom:12px;">
            <div style="background:var(--dark-green);color:var(--beige);border-radius:12px;padding:12px 14px;text-align:center;">
              <div style="font-size:11px;color:var(--rosy-brown);font-weight:800;">BINER (BASIS 2)</div>
              <div id="out-bin" style="font-family:'JetBrains Mono',monospace;font-size:18px;font-weight:800;margin-top:4px;word-break:break-all;">—</div>
            </div>
            <div style="background:var(--midnight-green);color:var(--beige);border-radius:12px;padding:12px 14px;text-align:center;">
              <div style="font-size:11px;color:var(--rosy-brown);font-weight:800;">OKTAL (BASIS 8)</div>
              <div id="out-oct" style="font-family:'JetBrains Mono',monospace;font-size:18px;font-weight:800;margin-top:4px;">—</div>
            </div>
            <div style="background:var(--beige-card);border:2px solid var(--moss-green);border-radius:12px;padding:12px 14px;text-align:center;">
              <div style="font-size:11px;color:var(--midnight-green);font-weight:800;">HEKSADESIMAL (BASIS 16)</div>
              <div id="out-hex" style="font-family:'JetBrains Mono',monospace;font-size:18px;font-weight:800;color:var(--dark-green);margin-top:4px;">—</div>
            </div>
          </div>

          <div style="background:#fff;border:1.5px solid rgba(16,86,102,0.28);border-radius:12px;padding:12px 14px;">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              <strong style="font-size:13px;color:var(--midnight-green);">Langkah Pembagian Bersisa:</strong>
              <div style="display:flex;gap:6px;" id="step-base-btns">
                <button type="button" class="filter-pill active" data-b="2" style="padding:3px 10px;font-size:12px;">Bagi 2 (Biner)</button>
                <button type="button" class="filter-pill" data-b="8" style="padding:3px 10px;font-size:12px;">Bagi 8 (Oktal)</button>
                <button type="button" class="filter-pill" data-b="16" style="padding:3px 10px;font-size:12px;">Bagi 16 (Heksa)</button>
              </div>
            </div>
            <div id="conv-steps" class="table-wrap" style="margin:0;"></div>
          </div>
        </div>

        <!-- PANEL ALAMAT MEMORI -->
        <div id="num-panel-mem" style="display:none;">
          <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:12px;padding:14px;margin-bottom:12px;">
            <p style="font-size:13.5px;margin:0 0 10px;">Masukkan <strong>Alamat Segmen</strong> dan <strong>Alamat Offset</strong> (dalam Heksadesimal, digit 0–9 dan A–F) untuk menghitung <strong>Alamat Fisik</strong> di memori komputer:</p>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;">
              <div>
                <label for="mem-seg" style="display:block;font-size:12px;font-weight:700;margin-bottom:4px;">Alamat Segmen (Heksa):</label>
                <input type="text" id="mem-seg" value="0001" maxlength="4"
                  style="width:100%;padding:8px 10px;border-radius:8px;border:1.5px solid var(--midnight-green);font-family:'JetBrains Mono',monospace;font-size:15px;font-weight:800;text-transform:uppercase;background:#fff;" />
              </div>
              <div>
                <label for="mem-off" style="display:block;font-size:12px;font-weight:700;margin-bottom:4px;">Alamat Offset (Heksa):</label>
                <input type="text" id="mem-off" value="000B" maxlength="4"
                  style="width:100%;padding:8px 10px;border-radius:8px;border:1.5px solid var(--midnight-green);font-family:'JetBrains Mono',monospace;font-size:15px;font-weight:800;text-transform:uppercase;background:#fff;" />
              </div>
            </div>
          </div>

          <div id="mem-result" style="background:var(--dark-green);color:var(--beige);border-radius:12px;padding:16px 18px;border-left:5px solid var(--rosy-brown);"></div>
        </div>
      `,
      onMount(el) {
        const hexDigits = '0123456789ABCDEF';
        let stepBase = 2;

        const decIn = el.querySelector('#dec-in');
        const outBin = el.querySelector('#out-bin');
        const outOct = el.querySelector('#out-oct');
        const outHex = el.querySelector('#out-hex');
        const stepsEl = el.querySelector('#conv-steps');

        function renderConv() {
          let n = parseInt(decIn.value, 10);
          if (isNaN(n) || n < 0) n = 0;
          if (n > 4095) n = 4095;

          const binStr = n.toString(2);
          const groupedBin = binStr.replace(/\B(?=(\d{4})+(?!\d))/g, ' ');
          outBin.textContent = groupedBin;
          outOct.textContent = n.toString(8);
          outHex.textContent = n.toString(16).toUpperCase();

          if (n === 0) {
            stepsEl.innerHTML = '<div style="font-size:13px;padding:6px;">0 dalam semua basis tetap bernilai <strong>0</strong>.</div>';
            return;
          }

          let cur = n;
          const rows = [];
          while (cur > 0) {
            const q = Math.floor(cur / stepBase);
            const r = cur % stepBase;
            rows.push({ cur, q, r, sym: hexDigits[r] });
            cur = q;
          }

          const finalVal = rows.map((x) => x.sym).reverse().join('');
          stepsEl.innerHTML = `
            <table class="styled-table" style="font-size:12.5px;">
              <thead><tr><th>Bilangan</th><th>Dibagi ${stepBase}</th><th>Hasil Bulat</th><th>Sisa Bagi</th><th>Digit Basis ${stepBase}</th></tr></thead>
              <tbody>
                ${rows
                  .map(
                    (x) => `<tr>
                    <td style="font-family:'JetBrains Mono',monospace;">${x.cur}</td>
                    <td style="font-family:'JetBrains Mono',monospace;">${x.cur} ÷ ${stepBase}</td>
                    <td style="font-family:'JetBrains Mono',monospace;">${x.q}</td>
                    <td style="font-family:'JetBrains Mono',monospace;">${x.r}</td>
                    <td style="font-family:'JetBrains Mono',monospace;font-weight:800;color:var(--midnight-green);">${x.sym}</td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
            <div style="margin-top:8px;font-size:13px;"><strong>Baca digit sisa dari bawah ke atas:</strong> <code class="inline-code">${finalVal}</code> (basis ${stepBase}).</div>
          `;
        }

        decIn.addEventListener('input', renderConv);
        el.querySelectorAll('#dec-presets button').forEach((btn) => {
          btn.addEventListener('click', () => {
            decIn.value = btn.dataset.v;
            renderConv();
          });
        });
        el.querySelectorAll('#step-base-btns button').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#step-base-btns button').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            stepBase = Number(btn.dataset.b);
            renderConv();
          });
        });
        renderConv();

        // --- ALAMAT MEMORI ---
        const segIn = el.querySelector('#mem-seg');
        const offIn = el.querySelector('#mem-off');
        const memRes = el.querySelector('#mem-result');

        function renderMem() {
          const sRaw = (segIn.value || '0').trim().toUpperCase();
          const oRaw = (offIn.value || '0').trim().toUpperCase();
          const validHex = /^[0-9A-F]+$/;

          if (!validHex.test(sRaw) || !validHex.test(oRaw)) {
            memRes.innerHTML = '⚠️ <strong>Format tidak valid:</strong> Gunakan hanya karakter heksadesimal <code class="inline-code">0–9</code> dan <code class="inline-code">A–F</code>.';
            return;
          }

          const sDec = parseInt(sRaw, 16);
          const oDec = parseInt(oRaw, 16);
          const sumDec = sDec + oDec;
          const sumHex = sumDec.toString(16).toUpperCase().padStart(4, '0');
          const segPad = sRaw.padStart(4, '0');
          const offPad = oRaw.padStart(4, '0');

          memRes.innerHTML = `
            <div style="font-size:11.5px;color:var(--rosy-brown);font-weight:800;letter-spacing:0.6px;">ALAMAT LOGIKA → ALAMAT FISIK MEMORI:</div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:20px;font-weight:800;margin:6px 0;">
              ${segPad}:${offPad} &nbsp;→&nbsp; ${segPad} + ${offPad} = <span style="color:var(--rosy-brown);">${sumHex}</span>
            </div>
            <div style="font-size:13px;opacity:0.9;">
              Cek dalam desimal: ${sDec} + ${oDec} = ${sumDec}<sub>10</sub> = <strong>${sumHex}<sub>16</sub></strong>.
            </div>
          `;
        }

        segIn.addEventListener('input', renderMem);
        offIn.addEventListener('input', renderMem);
        renderMem();

        // Switch Tabs
        el.querySelectorAll('#num-lab-tabs .tab-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#num-lab-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const m = btn.dataset.nm;
            el.querySelector('#num-panel-conv').style.display = m === 'conv' ? 'block' : 'none';
            el.querySelector('#num-panel-mem').style.display = m === 'mem' ? 'block' : 'none';
          });
        });
      }
    },

    // ==================== 4. LAB 2: SIMULATOR GERBANG LOGIKA & VISUALIZER STACK ====================
    {
      type: 'interactive',
      title: '4. Simulator Gerbang Logika (AND, OR, NOT) & Visualizer Stack (Postfix)',
      intro: 'Uji sakelar input 0/1 pada gerbang logika untuk melihat nyala lampu output, lalu beralih ke Mode Stack untuk melihat cara komputer menghitung operasi campuran.',
      html: `
        <div id="lg-lab-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <button type="button" class="tab-btn active" data-lm="gate">⚡ Mode A: Simulator Gerbang Logika</button>
          <button type="button" class="tab-btn" data-lm="stack">📚 Mode B: Visualizer Stack (Postfix)</button>
        </div>

        <!-- PANEL GERBANG LOGIKA -->
        <div id="lg-panel-gate">
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;" id="gate-type-btns">
            <button type="button" class="filter-pill active" data-g="AND">Gerbang AND</button>
            <button type="button" class="filter-pill" data-g="OR">Gerbang OR</button>
            <button type="button" class="filter-pill" data-g="NOT">Gerbang NOT</button>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;align-items:center;margin-bottom:12px;">
            <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:12px;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong style="color:var(--dark-green);">Sakelar Input A:</strong>
                <button type="button" id="sw-a" class="btn-primary" style="min-width:110px;font-family:'JetBrains Mono',monospace;">1 (NYALA)</button>
              </div>
              <div id="sw-b-row" style="display:flex;justify-content:space-between;align-items:center;">
                <strong style="color:var(--dark-green);">Sakelar Input B:</strong>
                <button type="button" id="sw-b" class="btn-outline" style="min-width:110px;font-family:'JetBrains Mono',monospace;">0 (MATI)</button>
              </div>
              <div id="gate-rule" style="font-size:12.5px;color:var(--midnight-green);border-top:1px dashed rgba(131,153,88,0.5);padding-top:8px;"></div>
            </div>

            <div id="gate-lamp-box" style="border-radius:14px;padding:20px;text-align:center;transition:all 0.25s;border:2px solid var(--midnight-green);">
              <div id="gate-lamp-icon" style="font-size:44px;line-height:1;">💡</div>
              <div id="gate-expr" style="font-family:'JetBrains Mono',monospace;font-size:15px;font-weight:800;margin-top:8px;"></div>
              <div id="gate-out-lbl" style="font-size:18px;font-weight:800;margin-top:4px;"></div>
            </div>
          </div>

          <div id="gate-tt" class="table-wrap" style="margin:0;"></div>
        </div>

        <!-- PANEL VISUALIZER STACK -->
        <div id="lg-panel-stack" style="display:none;">
          <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:12px;padding:14px;margin-bottom:12px;">
            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;">
              <select id="stk-expr" style="padding:7px 10px;border-radius:8px;border:1.5px solid var(--midnight-green);font-family:'JetBrains Mono',monospace;font-weight:700;font-size:13px;background:#fff;">
                <option value="0">5 * 2 + 3  →  Postfix: 5 2 * 3 +</option>
                <option value="1">5 + 2 * 3  →  Postfix: 5 2 3 * +</option>
                <option value="2">4 * (8 + 3) - 2  →  Postfix: 4 8 3 + * 2 -</option>
              </select>
              <div style="display:flex;gap:8px;">
                <button type="button" id="stk-prev" class="btn-outline" style="padding:6px 12px;">← Mundur</button>
                <button type="button" id="stk-next" class="btn-primary" style="padding:6px 12px;">Langkah Berikutnya →</button>
              </div>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;align-items:stretch;">
            <div style="background:#fff;border:1.5px solid var(--midnight-green);border-radius:12px;padding:14px;">
              <div style="font-size:12px;font-weight:800;color:var(--midnight-green);margin-bottom:8px;">URUTAN TOKEN POSTFIX:</div>
              <div id="stk-tokens" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;"></div>
              <div id="stk-desc" class="callout callout-moss" style="margin:0;font-size:13px;"></div>
            </div>

            <div style="background:var(--dark-green);color:var(--beige);border-radius:12px;padding:14px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-height:190px;">
              <div style="font-size:11px;color:var(--rosy-brown);font-weight:800;margin-bottom:auto;letter-spacing:0.6px;">ISI TUMPUKAN (STACK — ATAS = TERAKHIR MASUK)</div>
              <div id="stk-pile" style="width:140px;border:2px solid var(--rosy-brown);border-top:none;border-radius:0 0 10px 10px;padding:8px;min-height:110px;display:flex;flex-direction:column-reverse;gap:6px;margin-top:10px;"></div>
            </div>
          </div>
        </div>
      `,
      onMount(el) {
        // --- GERBANG LOGIKA ---
        let gate = 'AND';
        let inA = 1;
        let inB = 0;

        const swA = el.querySelector('#sw-a');
        const swB = el.querySelector('#sw-b');
        const swBRow = el.querySelector('#sw-b-row');
        const gateRule = el.querySelector('#gate-rule');
        const lampBox = el.querySelector('#gate-lamp-box');
        const lampIcon = el.querySelector('#gate-lamp-icon');
        const gateExpr = el.querySelector('#gate-expr');
        const gateOutLbl = el.querySelector('#gate-out-lbl');
        const gateTT = el.querySelector('#gate-tt');

        function renderGate() {
          swA.textContent = inA ? '1 (NYALA)' : '0 (MATI)';
          swA.className = inA ? 'btn-primary' : 'btn-outline';
          swB.textContent = inB ? '1 (NYALA)' : '0 (MATI)';
          swB.className = inB ? 'btn-primary' : 'btn-outline';
          swBRow.style.display = gate === 'NOT' ? 'none' : 'flex';

          let out = 0;
          if (gate === 'AND') {
            out = inA && inB ? 1 : 0;
            gateRule.innerHTML = '<strong>Aturan AND:</strong> Output bernilai <strong>1</strong> hanya jika <strong>Input A dan Input B keduanya 1</strong>.';
            gateExpr.textContent = `${inA} AND ${inB} = ${out}`;
          } else if (gate === 'OR') {
            out = inA || inB ? 1 : 0;
            gateRule.innerHTML = '<strong>Aturan OR:</strong> Output bernilai <strong>1</strong> jika <strong>minimal salah satu input bernilai 1</strong>.';
            gateExpr.textContent = `${inA} OR ${inB} = ${out}`;
          } else {
            out = inA ? 0 : 1;
            gateRule.innerHTML = '<strong>Aturan NOT:</strong> Membalikkan sinyal input (<strong>1 → 0</strong>, <strong>0 → 1</strong>).';
            gateExpr.textContent = `NOT ${inA} = ${out}`;
          }

          lampBox.style.background = out ? 'rgba(131,153,88,0.28)' : '#e9ecea';
          lampIcon.style.opacity = out ? '1' : '0.28';
          gateOutLbl.textContent = out ? 'OUTPUT = 1 (LAMPU NYALA)' : 'OUTPUT = 0 (LAMPU MATI)';
          gateOutLbl.style.color = out ? 'var(--dark-green)' : '#666';

          if (gate === 'NOT') {
            const rows = [0, 1];
            gateTT.innerHTML = `
              <table class="styled-table" style="font-size:13px;">
                <thead><tr><th>Input A</th><th>Output (NOT A)</th></tr></thead>
                <tbody>
                  ${rows
                    .map((a) => {
                      const active = a === inA;
                      return `<tr style="${active ? 'background:rgba(131,153,88,0.32);font-weight:800;' : ''}"><td>${a}</td><td>${a ? 0 : 1}</td></tr>`;
                    })
                    .join('')}
                </tbody>
              </table>
            `;
          } else {
            const pairs = [
              [0, 0],
              [0, 1],
              [1, 0],
              [1, 1]
            ];
            gateTT.innerHTML = `
              <table class="styled-table" style="font-size:13px;">
                <thead><tr><th>Input A</th><th>Input B</th><th>Output (${gate})</th></tr></thead>
                <tbody>
                  ${pairs
                    .map(([a, b]) => {
                      const active = a === inA && b === inB;
                      const res = gate === 'AND' ? (a && b ? 1 : 0) : a || b ? 1 : 0;
                      return `<tr style="${active ? 'background:rgba(131,153,88,0.32);font-weight:800;' : ''}"><td>${a}</td><td>${b}</td><td>${res}</td></tr>`;
                    })
                    .join('')}
                </tbody>
              </table>
            `;
          }
        }

        swA.addEventListener('click', () => {
          inA = inA ? 0 : 1;
          renderGate();
        });
        swB.addEventListener('click', () => {
          inB = inB ? 0 : 1;
          renderGate();
        });
        el.querySelectorAll('#gate-type-btns button').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#gate-type-btns button').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            gate = btn.dataset.g;
            renderGate();
          });
        });
        renderGate();

        // --- VISUALIZER STACK ---
        const stackCases = [
          {
            tokens: ['5', '2', '*', '3', '+'],
            steps: [
              { idx: 0, stack: [5], text: 'Baca angka <strong>5</strong> → masukkan (<em>Push</em>) ke tumpukan.' },
              { idx: 1, stack: [5, 2], text: 'Baca angka <strong>2</strong> → tumpuk di atas 5.' },
              { idx: 2, stack: [10], text: 'Bertemu operator <strong>*</strong> → ambil 2 angka teratas (5 dan 2), hitung <strong>5 × 2 = 10</strong>, simpan kembali.' },
              { idx: 3, stack: [10, 3], text: 'Baca angka <strong>3</strong> → tumpuk di atas 10.' },
              { idx: 4, stack: [13], text: 'Bertemu operator <strong>+</strong> → hitung <strong>10 + 3 = 13</strong>. Selesai! Hasil akhir = <strong>13</strong>.' }
            ]
          },
          {
            tokens: ['5', '2', '3', '*', '+'],
            steps: [
              { idx: 0, stack: [5], text: 'Baca <strong>5</strong> → masukkan ke tumpukan.' },
              { idx: 1, stack: [5, 2], text: 'Baca <strong>2</strong> → tumpuk di atas 5.' },
              { idx: 2, stack: [5, 2, 3], text: 'Baca <strong>3</strong> → tumpuk di atas 2.' },
              { idx: 3, stack: [5, 6], text: 'Bertemu <strong>*</strong> → ambil 2 angka TERATAS (2 dan 3), hitung <strong>2 × 3 = 6</strong> (perkalian didahulukan!).' },
              { idx: 4, stack: [11], text: 'Bertemu <strong>+</strong> → hitung <strong>5 + 6 = 11</strong>. Selesai! Hasil akhir = <strong>11</strong>.' }
            ]
          },
          {
            tokens: ['4', '8', '3', '+', '*', '2', '-'],
            steps: [
              { idx: 0, stack: [4], text: 'Baca <strong>4</strong> → masukkan ke tumpukan.' },
              { idx: 1, stack: [4, 8], text: 'Baca <strong>8</strong> → tumpuk di atas 4.' },
              { idx: 2, stack: [4, 8, 3], text: 'Baca <strong>3</strong> → tumpuk di atas 8.' },
              { idx: 3, stack: [4, 11], text: 'Bertemu <strong>+</strong> → hitung 2 teratas <strong>8 + 3 = 11</strong>.' },
              { idx: 4, stack: [44], text: 'Bertemu <strong>*</strong> → hitung <strong>4 × 11 = 44</strong>.' },
              { idx: 5, stack: [44, 2], text: 'Baca <strong>2</strong> → tumpuk di atas 44.' },
              { idx: 6, stack: [42], text: 'Bertemu <strong>-</strong> → hitung <strong>44 - 2 = 42</strong>. Selesai! Hasil akhir = <strong>42</strong>.' }
            ]
          }
        ];

        let activeCase = 0;
        let stepIdx = 0;

        const exprSel = el.querySelector('#stk-expr');
        const tokWrap = el.querySelector('#stk-tokens');
        const descEl = el.querySelector('#stk-desc');
        const pileEl = el.querySelector('#stk-pile');
        const prevBtn = el.querySelector('#stk-prev');
        const nextBtn = el.querySelector('#stk-next');

        function renderStack() {
          const c = stackCases[activeCase];
          const st = c.steps[stepIdx];

          tokWrap.innerHTML = c.tokens
            .map(
              (t, i) => `<span style="padding:5px 11px;border-radius:8px;font-family:'JetBrains Mono',monospace;font-weight:800;font-size:14px;border:1.5px solid ${
                i === st.idx ? 'var(--midnight-green)' : '#cbd5cf'
              };background:${i === st.idx ? 'var(--midnight-green)' : i < st.idx ? 'rgba(131,153,88,0.2)' : '#f4f6f5'};color:${
                i === st.idx ? '#fff' : 'var(--dark-green)'
              };">${t}</span>`
            )
            .join('');

          descEl.innerHTML = `<strong>Langkah ${stepIdx + 1}/${c.steps.length}:</strong> ${st.text}`;
          pileEl.innerHTML = st.stack
            .map(
              (val, i) => `<div style="background:${
                i === st.stack.length - 1 ? 'var(--rosy-brown)' : 'var(--moss-green)'
              };color:var(--dark-green);font-family:'JetBrains Mono',monospace;font-size:16px;font-weight:800;text-align:center;padding:7px;border-radius:7px;">${val}</div>`
            )
            .join('');

          prevBtn.disabled = stepIdx === 0;
          nextBtn.disabled = stepIdx === c.steps.length - 1;
        }

        exprSel.addEventListener('change', () => {
          activeCase = Number(exprSel.value);
          stepIdx = 0;
          renderStack();
        });
        prevBtn.addEventListener('click', () => {
          if (stepIdx > 0) {
            stepIdx--;
            renderStack();
          }
        });
        nextBtn.addEventListener('click', () => {
          if (stepIdx < stackCases[activeCase].steps.length - 1) {
            stepIdx++;
            renderStack();
          }
        });
        renderStack();

        // Switch Lab 2 Tabs
        el.querySelectorAll('#lg-lab-tabs .tab-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#lg-lab-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const m = btn.dataset.lm;
            el.querySelector('#lg-panel-gate').style.display = m === 'gate' ? 'block' : 'none';
            el.querySelector('#lg-panel-stack').style.display = m === 'stack' ? 'block' : 'none';
          });
        });
      }
    },

    // ==================== 5. KARTU ISTILAH 3D ====================
    {
      type: 'flashcards',
      title: '5. Kartu Istilah Penting (Klik untuk Membalik)',
      intro: 'Klik setiap kartu untuk mengingat kembali konsep matematika komputasi dan gerbang logika.',
      cards: [
        {
          icon: '⚙️',
          front: 'Fungsi Linear',
          back: 'Aturan pemetaan Input → Proses → Output dengan laju perubahan tetap, misalnya <code class="inline-code">f(x) = 2x + 3</code>.'
        },
        {
          icon: '⭕',
          front: 'Irisan vs Gabungan',
          back: '<strong>Irisan (DAN)</strong> hanya mengambil anggota yang sama di kedua himpunan; <strong>Gabungan (ATAU)</strong> menggabungkan seluruh anggota.'
        },
        {
          icon: '🔢',
          front: 'Heksadesimal (Basis 16)',
          back: 'Sistem bilangan dengan 16 simbol (<code class="inline-code">0–9</code> dan <code class="inline-code">A=10 … F=15</code>) yang dipakai untuk alamat memori & kode warna.'
        },
        {
          icon: '💾',
          front: 'Segmen & Offset',
          back: 'Dua bilangan heksadesimal penyusun alamat logika (misal <code class="inline-code">0001:000B</code>); penjumlahannya menghasilkan <strong>Alamat Fisik</strong> (<code class="inline-code">000C</code>).'
        },
        {
          icon: '📚',
          front: 'Stack (LIFO)',
          back: 'Struktur data tumpukan dengan prinsip <em>Last In, First Out</em> (yang terakhir masuk, pertama keluar) untuk evaluasi ekspresi.'
        },
        {
          icon: '⚡',
          front: 'Gerbang AND, OR, NOT',
          back: '<strong>AND</strong> = 1 jika semua input 1; <strong>OR</strong> = 1 jika minimal satu input 1; <strong>NOT</strong> membalikkan nilai 0 ↔ 1.'
        }
      ]
    },

    // ==================== 6. LATIHAN UNPLUGGED PENDAMPING BUKU BOS ====================
    {
      type: 'accordion',
      title: '6. Latihan Unplugged (Pendamping Buku BOS Kelas VIII Rev. 2024)',
      intro: 'Klik setiap latihan berikut untuk dikerjakan di buku tugas tanpa komputer.',
      items: [
        {
          title: 'Latihan 1: Konversi Manual 4 Sistem Bilangan',
          content:
            'Kerjakan di buku tulis dengan menuliskan langkah pembagian atau perpangkatannya:<ol style="margin-top:6px;margin-bottom:0;"><li>Ubah desimal <strong>50<sub>10</sub></strong> menjadi <strong>Biner</strong> dan <strong>Oktal</strong>.</li><li>Ubah biner <strong>11001<sub>2</sub></strong> dan oktal <strong>52<sub>8</sub></strong> menjadi <strong>Desimal</strong>.</li><li>Ubah heksadesimal <strong>3B<sub>16</sub></strong> menjadi <strong>Desimal</strong>, lalu cek jawabanmu di <strong>Lab Konverter</strong> bagian 3.</li></ol>'
        },
        {
          title: 'Latihan 2: Menentukan Alamat Fisik Memori',
          content:
            'Hitung alamat fisik (dalam heksadesimal) untuk alamat logika berikut:<ul style="margin-top:6px;margin-bottom:0;"><li><code class="inline-code">0001:000A</code> = ...</li><li><code class="inline-code">0002:000B</code> = ...</li><li><code class="inline-code">0005:00A7</code> = ...</li></ul>'
        },
        {
          title: 'Latihan 3: Mengubah Ekspresi ke Postfix (Cara Koko)',
          content:
            'Ubah ekspresi <code class="inline-code">(8 - 2) * (3 + 4)</code> menjadi notasi Postfix, lalu gambarkan isi kotak tumpukan (<em>Stack</em>) di setiap langkahnya hingga mendapatkan hasil akhir <strong>42</strong>.'
        }
      ]
    },

    // ==================== 7. KUIS UJI PEMAHAMAN (8 SOAL) ====================
    {
      type: 'quiz',
      title: '7. Kuis Uji Pemahaman Pengayaan 2 Kelas 8 (8 Soal)',
      intro: 'Kerjakan 8 soal berikut untuk menguji penguasaanmu pada fungsi, himpunan, sistem bilangan, stack, dan gerbang logika.',
      questions: [
        {
          question:
            'Diketahui fungsi linear f(x) = 7x - 2 memodelkan tinggi tanaman (cm) pada hari ke-x. Berapakah keluaran (output) tinggi tanaman pada hari ke-5?',
          options: ['26 cm', '33 cm', '35 cm', '37 cm'],
          answer: 1,
          explanation:
            'Substitusi x = 5 ke dalam fungsi: f(5) = 7(5) - 2 = 35 - 2 = 33 cm.'
        },
        {
          question:
            'Himpunan ekskul yang diminati Aisyah = {Sains, Desain, Tahfizh} dan yang diminati Nadia = {Pramuka, Desain, Jurnalistik}. Manakah hasil IRISAN (ekskul yang diminati Aisyah DAN Nadia)?',
          options: [
            '{Sains, Desain, Tahfizh, Pramuka, Jurnalistik}',
            '{Desain}',
            '{Sains, Pramuka}',
            '{} (Kosong)'
          ],
          answer: 1,
          explanation:
            'Irisan (operator DAN) hanya mengambil anggota yang muncul di kedua himpunan sekaligus, yaitu {Desain}.'
        },
        {
          question:
            'Berapakah hasil konversi bilangan desimal 50 ke dalam sistem bilangan OKTAL (basis 8)?',
          options: ['50', '52', '62', '72'],
          answer: 2,
          explanation:
            '50 ÷ 8 = 6 sisa 2; 6 ÷ 8 = 0 sisa 6. Dibaca dari bawah ke atas menghasilkan 62 dalam basis 8 (cek: 6×8 + 2×1 = 50).'
        },
        {
          question:
            'Dalam sistem bilangan heksadesimal (basis 16), huruf A hingga F mewakili angka 10 hingga 15. Berapakah nilai desimal dari bilangan heksadesimal 5A?',
          options: ['51', '85', '90', '105'],
          answer: 2,
          explanation:
            '5A (basis 16) = (5 × 16¹) + (10 × 16⁰) = 80 + 10 = 90.'
        },
        {
          question:
            'Diketahui sebuah data tersimpan pada alamat logika memori 0005:00A7 (Segmen:Offset). Di manakah lokasi alamat fisiknya dalam heksadesimal?',
          options: ['00A2', '00AC', '00B2', '00BC'],
          answer: 1,
          explanation:
            'Penjumlahan heksadesimal 0005 + 00A7: 7 + 5 = 12 (dalam heksadesimal ditulis C), sehingga alamat fisiknya adalah 00AC.'
        },
        {
          question:
            'Struktur data tumpukan (Stack) bekerja berdasarkan prinsip LIFO (Last In, First Out). Jika angka 5, 2, dan 3 dimasukkan berurutan ke dalam Stack lalu bertemu operator perkalian (*), dua angka manakah yang diambil dan dikalikan lebih dahulu?',
          options: [
            '5 dan 2 (menghasilkan 10)',
            '2 dan 3 (menghasilkan 6)',
            '5 dan 3 (menghasilkan 15)',
            'Ketiganya langsung dijumlahkan'
          ],
          answer: 1,
          explanation:
            'Pada prinsip LIFO, dua elemen yang terakhir masuk (paling atas tumpukan) yaitu 3 dan 2 diambil lebih dahulu untuk dihitung: 2 × 3 = 6.'
        },
        {
          question:
            'Pada gerbang logika AND, jika Input A = 1 (True) dan Input B = 0 (False), berapakah nilai keluarannya (Output)?',
          options: ['0 (False)', '1 (True)', '2', 'Error'],
          answer: 0,
          explanation:
            'Gerbang AND hanya menghasilkan 1 (True) apabila SEMUA input bernilai 1. Karena salah satu input bernilai 0, maka output-nya 0.'
        },
        {
          question:
            'Pada gerbang logika OR, jika Input A = 0 (False) dan Input B = 1 (True), lalu hasil output-nya diteruskan masuk ke gerbang NOT, berapakah nilai akhir yang keluar?',
          options: ['0 (False)', '1 (True)', 'Tetap 1', 'Tidak terdefinisi'],
          answer: 0,
          explanation:
            'Langkah 1: 0 OR 1 = 1. Langkah 2: hasil 1 masuk ke gerbang NOT (pembalik) sehingga berubah menjadi 0 (False).'
        }
      ]
    }
  ]
};
