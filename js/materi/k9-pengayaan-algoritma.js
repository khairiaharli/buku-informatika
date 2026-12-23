window.MATERI_DATA['k9-pengayaan-algoritma'] = {
  judul: 'Pengayaan 1: Tree, Graph, Visualisasi & Modularisasi Python',
  elemen: 'Berpikir Komputasional & Algoritma Pemrograman',
  tujuan:
    'Memodelkan permasalahan menggunakan struktur data Tree (hierarki & pohon keputusan) dan Graph (jaringan & rute), membaca pola korelasi pada Diagram Pencar (Scatter Plot), melakukan penelusuran (tracing) flowchart dan pseudocode, serta merancang program modular (Function vs Procedure) dalam Pseudocode (READ/PRINT) dan Python.',

  blocks: [
    // ==================== 1. PENGANTAR & PETA KONSEP ====================
    {
      type: 'html',
      title: '1. Bekal Pemodelan Data & Pemrograman Modular Menuju SMA',
      content: `
        <p><em>Bismillahirrahmaanirrahiim.</em> Di Kelas 7 dan 8, kamu telah mengenal struktur data <em>List</em> (daftar) dan <em>Stack</em> (tumpukan), serta dasar algoritma menggunakan <em>Flowchart</em> dan <em>Pseudocode</em>. Untuk menyelesaikan masalah dunia nyata yang lebih kompleks—seperti mencari rute tercepat antarkota, menyusun aturan keputusan, atau memecah program panjang menjadi bagian-bagian rapi—kita membutuhkan konsep yang lebih tinggi.</p>
        <p>Pada modul pengayaan ini, kamu akan mempelajari <strong>Struktur Data <em>Tree</em> dan <em>Graph</em></strong>, membaca hubungan dua variabel melalui <strong>Diagram Pencar (<em>Scatter Plot</em>)</strong>, serta melatih <strong><em>Tracing</em> Algoritma & Modularisasi Program (<code class="inline-code">Function</code> vs <code class="inline-code">Procedure</code>)</strong> yang langsung diterjemahkan ke bahasa <strong>Python</strong>.</p>

        <div class="mermaid" style="text-align:center;margin:16px 0;">
          flowchart TD
            A["Pengayaan 1 Kelas IX"] --> B["Struktur Data Kompleks"]
            A --> C["Visualisasi Korelasi"]
            A --> D["Tracing & Modularisasi"]
            B --> B1["Tree (Hierarki & Aturan) + Graph (Simpul & Ruas)"]
            C --> C1["Diagram Pencar (Positif, Negatif, Tanpa Korelasi)"]
            D --> D1["Function vs Procedure, Library & Python (def)"]
        </div>
      `
    },

    // ==================== 2. TAB MATERI INTI ====================
    {
      type: 'tabs',
      title: '2. Materi Inti: Tree, Graph, Diagram Pencar, Tracing & Modularisasi Python',
      intro: 'Buka keempat tab berikut secara berurutan untuk memahami konsep inti sebelum mencoba simulator.',
      tabs: [
        {
          label: '🌳 Tree & 🕸️ Graph',
          content: `
            <p>Memilih struktur data yang tepat membuat data lebih mudah disimpan, ditelusuri, dan dicari oleh komputer.</p>
            <div class="compare-grid">
              <div class="compare-card">
                <h4>🌳 Struktur Data Tree (Pohon)</h4>
                <p>Menggambarkan hubungan <strong>hierarki bertingkat</strong> seperti pohon terbalik:</p>
                <ul>
                  <li><strong>Root (Akar):</strong> Simpul paling atas (awal).</li>
                  <li><strong>Parent (Induk) & Child (Anak):</strong> Setiap simpul selain <em>root</em> hanya memiliki <strong>satu induk</strong>.</li>
                  <li><strong>Leaf (Daun):</strong> Simpul paling ujung yang tidak punya anak lagi.</li>
                  <li><strong>Contoh nyata:</strong> Struktur folder komputer, bagan organisasi OSIS, silsilah keluarga, dan <strong>Pohon Keputusan (<em>Decision Tree</em>)</strong>.</li>
                </ul>
              </div>
              <div class="compare-card accent-moss">
                <h4>🕸️ Struktur Data Graph (Graf)</h4>
                <p>Menggambarkan <strong>jaringan hubungan antardata</strong> yang saling terhubung bebas (boleh melingkar/banyak jalur):</p>
                <ul>
                  <li><strong>Simpul (<em>Node / Vertex</em>):</strong> Objek atau lokasi (misal nama kota, akun teman).</li>
                  <li><strong>Ruas (<em>Edge</em>):</strong> Garis penghubung antarsimpul.</li>
                  <li><strong>Jenis Graf:</strong> <em>Berarah</em> (pakai panah, misal saling <em>follow</em> di medsos) dan <em>Berbobot</em> (punya angka jarak/biaya, misal peta rute transportasi).</li>
                </ul>
              </div>
            </div>
          `
        },
        {
          label: '📈 Diagram Pencar (Scatter Plot)',
          content: `
            <p>Selain diagram batang, garis, dan lingkaran, analisis data tingkat lanjut menggunakan <strong>Diagram Pencar (<em>Scatter Plot</em>)</strong> untuk melihat <strong>hubungan (korelasi) antara dua variabel angka</strong> sekaligus (sumbu X dan sumbu Y).</p>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Jenis Korelasi</th>
                    <th>Pola Sebaran Titik</th>
                    <th>Contoh Kasus Nyata</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Korelasi Positif</strong></td>
                    <td>Titik cenderung menanjak dari kiri bawah ke kanan atas (X naik → Y ikut naik).</td>
                    <td>Hubungan <em>durasi belajar</em> dengan <em>nilai ujian</em>, atau <em>tinggi badan</em> dengan <em>berat badan</em>.</td>
                  </tr>
                  <tr>
                    <td><strong>Korelasi Negatif</strong></td>
                    <td>Titik cenderung menurun dari kiri atas ke kanan bawah (X naik → Y malah turun).</td>
                    <td>Hubungan <em>durasi bermain game larut malam</em> dengan <em>jam tidur</em>.</td>
                  </tr>
                  <tr>
                    <td><strong>Tidak Berkorelasi</strong></td>
                    <td>Titik menyebar acak tanpa membentuk arah garis naik atau turun.</td>
                    <td>Hubungan <em>nomor absen siswa</em> dengan <em>tinggi badan</em>.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="callout callout-moss">
              <div class="callout-title">💡 Tips di Google Sheets</div>
              Untuk membuat Diagram Pencar, blok 2 kolom angka → <strong>Insert → Chart → Scatter chart</strong>. Aktifkan opsi <strong>Trendline</strong> pada tab <em>Customize → Series</em> untuk melihat garis arah korelasinya dengan jelas.
            </div>
          `
        },
        {
          label: '🔍 Tracing Flowchart & Pseudocode',
          content: `
            <p><strong>Tracing (Penelusuran)</strong> adalah teknik menelusuri jalannya <em>flowchart</em> atau <em>pseudocode</em> baris demi baris menggunakan <strong>Tabel Pelacakan (<em>Trace Table</em>)</strong> untuk memastikan algoritma bebas dari kesalahan logika sebelum diketik ke Python.</p>
            <p>Perhatikan contoh kasus <strong>Pembagian Aman dari Nol</strong> (mencegah error pembagian dengan 0):</p>
            <pre class="code-block">PROGRAM Pembagian_Aman
  READ pembilang, penyebut
  IF penyebut = 0 THEN
    PRINT "Error: Penyebut tidak boleh nol"
  ELSE
    hasil ← pembilang / penyebut
    PRINT hasil
  ENDIF
END</pre>
            <p>Jika masukan <code class="inline-code">pembilang = 12</code> dan <code class="inline-code">penyebut = 0</code>, kondisi <code class="inline-code">penyebut = 0</code> bernilai <strong>True</strong> sehingga program langsung mencetak pesan peringatan dan tidak memaksa komputer menghitung <code class="inline-code">12 / 0</code>.</p>
          `
        },
        {
          label: '🧱 Modularisasi & Python (def)',
          content: `
            <p>Saat program makin panjang, kita memecahnya menjadi potongan subprogram kecil yang disebut <strong>Modul</strong> agar kode bisa dipakai ulang (<em>reusable code</em>) tanpa mengetik rumus yang sama berulang kali. Kumpulan beberapa modul yang saling melengkapi disebut <strong>Library (Pustaka)</strong>.</p>

            <div class="compare-grid">
              <div class="compare-card">
                <h4>🔁 Function (Fungsi)</h4>
                <p>Subprogram yang memproses parameter masukan lalu <strong>mengembalikan sebuah nilai</strong> (<code class="inline-code">RETURN</code>) kepada pemanggilnya.</p>
                <p style="margin-bottom:0;"><em>Analogi:</em> Ibu bertanya "Ada berapa apel di meja?" → Anto menghitung lalu <strong>menjawab</strong> "7 apel".</p>
              </div>
              <div class="compare-card accent-rosy">
                <h4>📢 Procedure (Prosedur)</h4>
                <p>Subprogram yang menjalankan serangkaian perintah (misal mencetak teks) <strong>tanpa mengembalikan nilai</strong> (<code class="inline-code">RETURN</code>).</p>
                <p style="margin-bottom:0;"><em>Analogi:</em> Ibu menyuruh "Cuci apel lalu taruh kembali di meja" → Anto melaksanakannya tanpa perlu melapor angka.</p>
              </div>
            </div>

            <div class="callout callout-midnight" style="margin-top:12px;">
              <div class="callout-title">🐍 Penulisan Function & Procedure di Python (Google Colab)</div>
              Di Python, keduanya diawali kata kunci <code class="inline-code">def</code>. Bedanya, <strong>Function</strong> diakhiri perintah <code class="inline-code">return</code>, sedangkan <strong>Procedure</strong> tidak memakai <code class="inline-code">return</code>:
              <pre class="code-block" style="margin:8px 0 0;font-size:12.5px;">def luas_lingkaran(r):          # Function (mengembalikan nilai)
    return 3.14 * r * r

def tampil_hasil(nilai):        # Procedure (hanya mencetak)
    print("Luas lingkaran =", nilai)

r = float(input("Masukkan jari-jari: "))
hasil = luas_lingkaran(r)
tampil_hasil(hasil)</pre>
            </div>
          `
        }
      ]
    },

    // ==================== 3. LAB 1: SIMULATOR DECISION TREE & SCATTER PLOT ====================
    {
      type: 'interactive',
      title: '3. Lab Interaktif: Penelusuran Pohon Keputusan (Tree) & Diagram Pencar',
      intro: 'Uji bagaimana komputer menelusuri aturan pada struktur data Tree, lalu beralih ke Studio Diagram Pencar untuk membandingkan 3 jenis pola korelasi data.',
      html: `
        <div id="k9-lab1-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <button type="button" class="tab-btn active" data-m="tree">🌳 Mode A: Simulator Decision Tree</button>
          <button type="button" class="tab-btn" data-m="scatter">📈 Mode B: Studio Diagram Pencar</button>
        </div>

        <!-- PANEL DECISION TREE -->
        <div id="k9-panel-tree">
          <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:12px;padding:14px;margin-bottom:12px;">
            <div style="font-size:13.5px;font-weight:800;color:var(--midnight-green);margin-bottom:8px;">
              Aturan Keputusan: "Apakah Boleh Bermain di Luar?" (Ubah kondisi di bawah ini)
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:8px;" id="dt-controls">
              <button type="button" class="filter-pill active" data-k="libur">Hari Libur: YA</button>
              <button type="button" class="filter-pill active" data-k="istirahat">Waktu Istirahat: YA</button>
              <button type="button" class="filter-pill active" data-k="cerah">Cuaca Cerah: YA</button>
              <button type="button" class="filter-pill active" data-k="pr">Tugas/PR Selesai: YA</button>
              <button type="button" class="filter-pill active" data-k="izin">Izin Orang Tua: YA</button>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px;align-items:stretch;">
            <div style="background:#fff;border:1.5px solid var(--midnight-green);border-radius:12px;padding:14px;">
              <div style="font-size:12px;font-weight:800;color:var(--midnight-green);margin-bottom:8px;">JEJAK PENELUSURAN SIMPUL TREE (ROOT → LEAF):</div>
              <div id="dt-path" style="display:flex;flex-direction:column;gap:7px;"></div>
            </div>
            <div id="dt-result-box" style="border-radius:12px;padding:18px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;border:2px solid var(--midnight-green);">
              <div id="dt-icon" style="font-size:40px;">✅</div>
              <div style="font-size:12px;font-weight:800;letter-spacing:0.6px;margin-top:6px;">KEPUTUSAN AKHIR (LEAF):</div>
              <div id="dt-verdict" style="font-size:20px;font-weight:800;margin-top:4px;">BOLEH MAIN</div>
              <div id="dt-reason" style="font-size:13px;margin-top:8px;"></div>
            </div>
          </div>
        </div>

        <!-- PANEL SCATTER PLOT -->
        <div id="k9-panel-scatter" style="display:none;">
          <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <div style="display:flex;flex-wrap:wrap;gap:6px;" id="sc-ds-btns">
              <button type="button" class="filter-pill active" data-ds="pos">📈 Korelasi Positif</button>
              <button type="button" class="filter-pill" data-ds="neg">📉 Korelasi Negatif</button>
              <button type="button" class="filter-pill" data-ds="none">⚪ Tanpa Korelasi</button>
            </div>
            <label style="font-size:13px;font-weight:700;display:inline-flex;align-items:center;gap:6px;cursor:pointer;color:var(--midnight-green);">
              <input type="checkbox" id="sc-trend" checked /> Tampilkan Garis Tren (Trendline)
            </label>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px;align-items:center;">
            <div style="background:#fff;border:1.5px solid var(--midnight-green);border-radius:12px;padding:12px;display:flex;justify-content:center;">
              <div id="sc-svg-wrap" style="width:100%;max-width:420px;"></div>
            </div>
            <div id="sc-info" class="callout callout-moss" style="margin:0;font-size:13.5px;"></div>
          </div>
        </div>
      `,
      onMount(el) {
        // --- MODE A: DECISION TREE ---
        const cond = { libur: true, istirahat: true, cerah: true, pr: true, izin: true };
        const labels = {
          libur: 'Hari Libur',
          istirahat: 'Waktu Istirahat',
          cerah: 'Cuaca Cerah',
          pr: 'Tugas/PR Selesai',
          izin: 'Izin Orang Tua'
        };

        const pathEl = el.querySelector('#dt-path');
        const resBox = el.querySelector('#dt-result-box');
        const dtIcon = el.querySelector('#dt-icon');
        const dtVerdict = el.querySelector('#dt-verdict');
        const dtReason = el.querySelector('#dt-reason');

        function renderTree() {
          el.querySelectorAll('#dt-controls button').forEach((btn) => {
            const k = btn.dataset.k;
            const val = cond[k];
            btn.textContent = `${labels[k]}: ${val ? 'YA' : 'TIDAK'}`;
            btn.classList.toggle('active', val);
          });

          const steps = [];
          let allowed = false;
          let reason = '';

          steps.push({ node: 'ROOT: Apakah hari ini libur?', ans: cond.libur ? 'YA' : 'TIDAK' });

          if (!cond.libur) {
            steps.push({ node: 'Cek: Apakah sedang waktu istirahat?', ans: cond.istirahat ? 'YA' : 'TIDAK' });
            if (!cond.istirahat) {
              reason = 'Berhenti di cabang Waktu Istirahat = TIDAK (bukan jam bermain).';
            }
          }

          if (cond.libur || cond.istirahat) {
            steps.push({ node: 'Cek: Apakah cuaca cerah?', ans: cond.cerah ? 'YA' : 'TIDAK' });
            if (!cond.cerah) {
              reason = 'Berhenti di cabang Cuaca Cerah = TIDAK (hujan/buruk).';
            } else {
              steps.push({ node: 'Cek: Apakah sudah mengerjakan PR?', ans: cond.pr ? 'YA' : 'TIDAK' });
              if (!cond.pr) {
                reason = 'Berhenti di cabang PR Selesai = TIDAK (kewajiban belum tuntas).';
              } else {
                steps.push({ node: 'Cek: Apakah sudah mendapat izin orang tua?', ans: cond.izin ? 'YA' : 'TIDAK' });
                if (!cond.izin) {
                  reason = 'Berhenti di cabang Izin Orang Tua = TIDAK.';
                } else {
                  allowed = true;
                  reason = 'Semua simpul syarat terpenuhi hingga simpul daun BOLEH MAIN.';
                }
              }
            }
          }

          pathEl.innerHTML = steps
            .map(
              (s, idx) => `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 10px;border-radius:8px;background:${
                idx === 0 ? 'rgba(16,86,102,0.12)' : 'var(--beige-card)'
              };border-left:4px solid ${s.ans === 'YA' ? 'var(--moss-green)' : '#a94438'};font-size:13px;">
                <span><strong>${idx + 1}.</strong> ${s.node}</span>
                <span class="badge ${s.ans === 'YA' ? 'badge-done' : 'badge-sem'}">${s.ans}</span>
              </div>
            `
            )
            .join('');

          resBox.style.background = allowed ? 'rgba(131,153,88,0.24)' : 'rgba(211,150,140,0.28)';
          dtIcon.textContent = allowed ? '✅' : '⛔';
          dtVerdict.textContent = allowed ? 'BOLEH MAIN' : 'TIDAK BOLEH MAIN';
          dtVerdict.style.color = allowed ? 'var(--dark-green)' : '#8c3d32';
          dtReason.textContent = reason;
        }

        el.querySelectorAll('#dt-controls button').forEach((btn) => {
          btn.addEventListener('click', () => {
            const k = btn.dataset.k;
            cond[k] = !cond[k];
            renderTree();
          });
        });
        renderTree();

        // --- MODE B: SCATTER PLOT ---
        const scData = {
          pos: {
            title: 'Jam Belajar/Minggu (X) vs Nilai Ujian (Y)',
            xLabel: 'Jam Belajar (jam)',
            yLabel: 'Nilai Ujian',
            pts: [
              [1, 58], [2, 64], [3, 68], [4, 74], [5, 78],
              [6, 82], [7, 87], [8, 91], [9, 95]
            ],
            trend: [1, 58, 9, 95],
            desc: '<strong>Korelasi Positif:</strong> Semakin banyak jam belajar (nilai X naik), nilai ujian (nilai Y) cenderung <strong>ikut meningkat</strong>. Titik-titik membentuk arah menanjak ke kanan atas.'
          },
          neg: {
            title: 'Durasi Game Malam (X) vs Jam Tidur (Y)',
            xLabel: 'Durasi Game (jam)',
            yLabel: 'Jam Tidur (jam)',
            pts: [
              [0.5, 9], [1, 8.5], [1.5, 8], [2, 7.5], [2.5, 7],
              [3, 6.2], [3.5, 5.8], [4, 5], [4.5, 4.5]
            ],
            trend: [0.5, 9, 4.5, 4.5],
            desc: '<strong>Korelasi Negatif:</strong> Semakin lama bermain game di malam hari (nilai X naik), durasi tidur (nilai Y) justru <strong>semakin menurun</strong>. Titik-titik mengarah turun ke kanan bawah.'
          },
          none: {
            title: 'Nomor Absen (X) vs Tinggi Badan cm (Y)',
            xLabel: 'Nomor Absen',
            yLabel: 'Tinggi (cm)',
            pts: [
              [2, 165], [5, 150], [8, 172], [11, 155], [14, 168],
              [17, 152], [20, 162], [23, 170], [26, 154]
            ],
            trend: null,
            desc: '<strong>Tidak Berkorelasi:</strong> Titik menyebar secara acak. Nomor absen siswa <strong>tidak memiliki hubungan</strong> apa pun dengan tinggi badannya, sehingga tidak ada pola naik atau turun.'
          }
        };

        let activeSc = 'pos';
        const svgWrap = el.querySelector('#sc-svg-wrap');
        const scInfo = el.querySelector('#sc-info');
        const trendChk = el.querySelector('#sc-trend');

        function renderScatter() {
          const d = scData[activeSc];
          const W = 400, H = 230, padL = 44, padR = 20, padT = 26, padB = 38;
          const plotW = W - padL - padR;
          const plotH = H - padT - padB;

          const xs = d.pts.map((p) => p[0]);
          const ys = d.pts.map((p) => p[1]);
          const minX = 0, maxX = Math.max(...xs) * 1.1;
          const minY = Math.min(...ys) * 0.85, maxY = Math.max(...ys) * 1.08;

          const mapX = (x) => padL + ((x - minX) / (maxX - minX)) * plotW;
          const mapY = (y) => padT + plotH - ((y - minY) / (maxY - minY)) * plotH;

          const dots = d.pts
            .map(
              ([x, y]) =>
                `<circle cx="${mapX(x).toFixed(1)}" cy="${mapY(y).toFixed(1)}" r="5.5" fill="#105666" stroke="#fff" stroke-width="1.5" />`
            )
            .join('');

          let trendLine = '';
          if (trendChk.checked && d.trend) {
            const [x1, y1, x2, y2] = d.trend;
            trendLine = `<line x1="${mapX(x1).toFixed(1)}" y1="${mapY(y1).toFixed(1)}" x2="${mapX(x2).toFixed(1)}" y2="${mapY(y2).toFixed(1)}" stroke="#D3968C" stroke-width="2.5" stroke-dasharray="6,4" />`;
          }

          svgWrap.innerHTML = `
            <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;">
              <text x="${W / 2}" y="15" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0A3323">${d.title}</text>
              <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#105666" stroke-width="1.5" />
              <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#105666" stroke-width="1.5" />
              ${trendLine}
              ${dots}
              <text x="${padL + plotW / 2}" y="${H - 8}" text-anchor="middle" font-size="11" font-weight="700" fill="#4b635a">${d.xLabel}</text>
              <text x="14" y="${padT + plotH / 2}" text-anchor="middle" font-size="11" font-weight="700" fill="#4b635a" transform="rotate(-90 14 ${padT + plotH / 2})">${d.yLabel}</text>
            </svg>
          `;
          scInfo.innerHTML = d.desc;
        }

        el.querySelectorAll('#sc-ds-btns button').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#sc-ds-btns button').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            activeSc = btn.dataset.ds;
            renderScatter();
          });
        });
        trendChk.addEventListener('change', renderScatter);
        renderScatter();

        // Switch Lab 1 Tabs
        el.querySelectorAll('#k9-lab1-tabs .tab-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#k9-lab1-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const m = btn.dataset.m;
            el.querySelector('#k9-panel-tree').style.display = m === 'tree' ? 'block' : 'none';
            el.querySelector('#k9-panel-scatter').style.display = m === 'scatter' ? 'block' : 'none';
          });
        });
      }
    },

    // ==================== 4. LAB 2: STUDIO MODULARISASI PYTHON & TRACE TABLE ====================
    {
      type: 'interactive',
      title: '4. Studio Modularisasi (Pseudocode → Python) & Simulator Trace Table',
      intro: 'Bandingkan penulisan Pseudocode (READ/PRINT) dengan Python (def) dan uji langsung hasilnya, lalu latih kemampuan tracing pada Mode Trace Table.',
      html: `
        <div id="k9-lab2-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <button type="button" class="tab-btn active" data-m="mod">🐍 Mode A: Modularisasi Python</button>
          <button type="button" class="tab-btn" data-m="trace">📋 Mode B: Simulator Trace Table</button>
        </div>

        <!-- PANEL MODULARISASI -->
        <div id="k9-panel-mod">
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;" id="mod-case-btns">
            <button type="button" class="filter-pill active" data-mc="tabung">1. Volume Tabung (2 Function)</button>
            <button type="button" class="filter-pill" data-mc="linear">2. Persamaan Linear f(x,y)</button>
            <button type="button" class="filter-pill" data-mc="nilai">3. Konversi Nilai Huruf (Procedure)</button>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px;margin-bottom:12px;">
            <div>
              <div style="font-size:12px;font-weight:800;color:var(--midnight-green);margin-bottom:4px;">PSEUDOCODE (READ / PRINT):</div>
              <pre id="mod-pseudo" class="code-block" style="margin:0;font-size:12px;"></pre>
            </div>
            <div>
              <div style="font-size:12px;font-weight:800;color:var(--midnight-green);margin-bottom:4px;">KODE PYTHON (GOOGLE COLAB):</div>
              <pre id="mod-python" class="code-block" style="margin:0;font-size:12px;"></pre>
            </div>
          </div>

          <div style="background:var(--beige-card);border:1.5px solid var(--moss-green);border-radius:12px;padding:14px;">
            <div style="font-size:13px;font-weight:800;color:var(--midnight-green);margin-bottom:8px;">Uji Jalannya Program Modular:</div>
            <div id="mod-inputs" style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin-bottom:10px;"></div>
            <div id="mod-out" style="background:var(--dark-green);color:var(--beige);border-radius:10px;padding:12px 14px;font-family:'JetBrains Mono',monospace;font-size:13.5px;"></div>
          </div>
        </div>

        <!-- PANEL TRACE TABLE -->
        <div id="k9-panel-trace" style="display:none;">
          <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:12px;padding:14px;margin-bottom:12px;">
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
              <select id="tr-sel" style="padding:7px 10px;border-radius:8px;border:1.5px solid var(--midnight-green);font-weight:700;font-size:13px;background:#fff;">
                <option value="div-ok">Kasus 1: Pembagian Aman (pembilang=20, penyebut=4)</option>
                <option value="div-zero">Kasus 2: Pembagian Aman (pembilang=20, penyebut=0)</option>
                <option value="while">Kasus 3: Perulangan WHILE Hitung Mundur (N=4)</option>
              </select>
              <div style="display:flex;gap:8px;">
                <button type="button" id="tr-prev" class="btn-outline" style="padding:5px 12px;">← Mundur</button>
                <button type="button" id="tr-next" class="btn-primary" style="padding:5px 12px;">Langkah Berikutnya →</button>
              </div>
            </div>
          </div>

          <div id="tr-desc" class="callout callout-moss" style="margin:0 0 10px;font-size:13.5px;"></div>
          <div id="tr-table-wrap" class="table-wrap" style="margin:0;"></div>
        </div>
      `,
      onMount(el) {
        // --- MODE A: MODULARISASI ---
        const modCases = {
          tabung: {
            pseudo: `FUNCTION luas_lingkaran(r)
  RETURN 3.14 * r * r
ENDFUNCTION

FUNCTION volume_tabung(r, t)
  luas_alas ← luas_lingkaran(r)
  RETURN luas_alas * t
ENDFUNCTION

PROGRAM Utama
  READ r, t
  vol ← volume_tabung(r, t)
  PRINT vol
END`,
            python: `def luas_lingkaran(r):
    return 3.14 * r * r

def volume_tabung(r, t):
    luas_alas = luas_lingkaran(r)
    return luas_alas * t

r = float(input("Jari-jari (r): "))
t = float(input("Tinggi (t): "))
vol = volume_tabung(r, t)
print("Volume Tabung =", vol)`,
            fields: [
              { id: 'r', label: 'Jari-jari (r)', val: 10 },
              { id: 't', label: 'Tinggi (t)', val: 5 }
            ],
            run(v) {
              const luas = Number((3.14 * v.r * v.r).toFixed(2));
              const vol = Number((luas * v.t).toFixed(2));
              return `Alur Panggilan: Utama → volume_tabung(${v.r}, ${v.t}) → luas_lingkaran(${v.r}) mengembalikan ${luas}\nOutput Python: Volume Tabung = ${vol}`;
            }
          },
          linear: {
            pseudo: `FUNCTION hitung_linear(a, b, x, y)
  hasil ← (a * x) + (b * y)
  RETURN hasil
ENDFUNCTION

PROGRAM Utama
  READ a, b, x, y
  PRINT hitung_linear(a, b, x, y)
END`,
            python: `def hitung_linear(a, b, x, y):
    return (a * x) + (b * y)

a = float(input("a: "))
b = float(input("b: "))
x = float(input("x: "))
y = float(input("y: "))
print("f(x,y) =", hitung_linear(a, b, x, y))`,
            fields: [
              { id: 'a', label: 'a', val: 3 },
              { id: 'b', label: 'b', val: 2 },
              { id: 'x', label: 'x', val: 3 },
              { id: 'y', label: 'y', val: 2 }
            ],
            run(v) {
              const res = v.a * v.x + v.b * v.y;
              return `Alur Panggilan: hitung_linear(${v.a}, ${v.b}, ${v.x}, ${v.y}) → (${v.a}×${v.x}) + (${v.b}×${v.y}) = ${res}\nOutput Python: f(x,y) = ${res}`;
            }
          },
          nilai: {
            pseudo: `PROCEDURE cetak_nilai_huruf(pts, pas)
  na ← (0.4 * pts) + (0.6 * pas)
  IF na >= 80 THEN nh ← "A"
  ELSE IF na >= 70 THEN nh ← "B"
  ELSE IF na >= 60 THEN nh ← "C"
  ELSE nh ← "D"
  ENDIF
  PRINT "Nilai Akhir:", na, "| Huruf:", nh
ENDPROCEDURE`,
            python: `def cetak_nilai_huruf(pts, pas):
    na = (0.4 * pts) + (0.6 * pas)
    if na >= 80:
        nh = "A"
    elif na >= 70:
        nh = "B"
    elif na >= 60:
        nh = "C"
    else:
        nh = "D"
    print(f"Nilai Akhir: {na} | Huruf: {nh}")`,
            fields: [
              { id: 'pts', label: 'Nilai PTS (40%)', val: 80 },
              { id: 'pas', label: 'Nilai PAS (60%)', val: 85 }
            ],
            run(v) {
              const na = Number((0.4 * v.pts + 0.6 * v.pas).toFixed(1));
              const nh = na >= 80 ? 'A' : na >= 70 ? 'B' : na >= 60 ? 'C' : 'D';
              return `Procedure (tanpa return): menghitung na = ${na}, langsung mencetak ke layar.\nOutput Python: Nilai Akhir: ${na} | Huruf: ${nh}`;
            }
          }
        };

        let activeMod = 'tabung';
        const pseudoEl = el.querySelector('#mod-pseudo');
        const pythonEl = el.querySelector('#mod-python');
        const inputsEl = el.querySelector('#mod-inputs');
        const outEl = el.querySelector('#mod-out');

        function renderMod() {
          const mc = modCases[activeMod];
          pseudoEl.textContent = mc.pseudo;
          pythonEl.textContent = mc.python;

          inputsEl.innerHTML = mc.fields
            .map(
              (f) => `
              <div>
                <label style="display:block;font-size:11.5px;font-weight:700;margin-bottom:3px;">${f.label}:</label>
                <input type="number" data-fid="${f.id}" value="${f.val}"
                  style="width:88px;padding:6px 8px;border-radius:8px;border:1.5px solid var(--midnight-green);font-family:'JetBrains Mono',monospace;font-weight:700;background:#fff;" />
              </div>
            `
            )
            .join('');

          function evalMod() {
            const vals = {};
            inputsEl.querySelectorAll('input').forEach((inp) => {
              vals[inp.dataset.fid] = Number(inp.value) || 0;
            });
            outEl.innerHTML = mc.run(vals).replace(/\n/g, '<br/>');
          }

          inputsEl.querySelectorAll('input').forEach((inp) => inp.addEventListener('input', evalMod));
          evalMod();
        }

        el.querySelectorAll('#mod-case-btns button').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#mod-case-btns button').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            activeMod = btn.dataset.mc;
            renderMod();
          });
        });
        renderMod();

        // --- MODE B: TRACE TABLE ---
        const traceData = {
          'div-ok': {
            cols: ['Langkah', 'Perintah', 'pembilang', 'penyebut', 'hasil', 'Output'],
            rows: [
              ['1', 'READ pembilang, penyebut', '20', '4', '—', '—'],
              ['2', 'Cek IF penyebut = 0 (4 = 0 → False)', '20', '4', '—', '—'],
              ['3', 'Masuk ELSE: hasil ← 20 / 4', '20', '4', '5', '—'],
              ['4', 'PRINT hasil', '20', '4', '5', '5']
            ],
            notes: [
              'Membaca input pembilang = 20 dan penyebut = 4 ke dalam variabel.',
              'Memeriksa syarat penyebut = 0. Karena 4 tidak sama dengan 0 (False), aliran lompat ke blok ELSE.',
              'Menghitung 20 / 4 = 5 lalu menyimpannya ke variabel hasil.',
              'Mencetak nilai hasil (5) ke layar. Program selesai dengan aman.'
            ]
          },
          'div-zero': {
            cols: ['Langkah', 'Perintah', 'pembilang', 'penyebut', 'hasil', 'Output'],
            rows: [
              ['1', 'READ pembilang, penyebut', '20', '0', '—', '—'],
              ['2', 'Cek IF penyebut = 0 (0 = 0 → True)', '20', '0', '—', '—'],
              ['3', 'PRINT "Penyebut tidak boleh nol"', '20', '0', '—', 'Penyebut tidak boleh nol']
            ],
            notes: [
              'Membaca input pembilang = 20 dan penyebut = 0.',
              'Syarat IF penyebut = 0 bernilai True! Program masuk ke cabang pengaman.',
              'Mencetak peringatan tanpa menjalankan pembagian 20 / 0 sehingga program terhindar dari crash.'
            ]
          },
          while: {
            cols: ['Langkah', 'Perintah', 'N', 'Syarat (N > 0)', 'Output'],
            rows: [
              ['1', 'READ N', '4', '—', '—'],
              ['2', 'Iterasi 1: PRINT N; N ← N - 1', '3', 'True (4 > 0)', '4'],
              ['3', 'Iterasi 2: PRINT N; N ← N - 1', '2', 'True (3 > 0)', '4, 3'],
              ['4', 'Iterasi 3: PRINT N; N ← N - 1', '1', 'True (2 > 0)', '4, 3, 2'],
              ['5', 'Iterasi 4: PRINT N; N ← N - 1', '0', 'True (1 > 0)', '4, 3, 2, 1'],
              ['6', 'Cek WHILE N > 0 → berhenti', '0', 'False (0 > 0)', '4, 3, 2, 1']
            ],
            notes: [
              'Membaca nilai awal N = 4.',
              'N = 4 > 0 (True): cetak 4, lalu kurangi N menjadi 3.',
              'N = 3 > 0 (True): cetak 3, lalu kurangi N menjadi 2.',
              'N = 2 > 0 (True): cetak 2, lalu kurangi N menjadi 1.',
              'N = 1 > 0 (True): cetak 1, lalu kurangi N menjadi 0.',
              'Saat N = 0, syarat N > 0 bernilai False sehingga perulangan WHILE berhenti.'
            ]
          }
        };

        let activeTr = 'div-ok';
        let trStep = 0;

        const trSel = el.querySelector('#tr-sel');
        const trPrev = el.querySelector('#tr-prev');
        const trNext = el.querySelector('#tr-next');
        const trDesc = el.querySelector('#tr-desc');
        const trWrap = el.querySelector('#tr-table-wrap');

        function renderTrace() {
          const td = traceData[activeTr];
          trDesc.innerHTML = `<strong>Langkah ${trStep + 1}/${td.rows.length}:</strong> ${td.notes[trStep]}`;
          const visibleRows = td.rows.slice(0, trStep + 1);

          trWrap.innerHTML = `
            <table class="styled-table" style="font-size:12.5px;">
              <thead><tr>${td.cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead>
              <tbody>
                ${visibleRows
                  .map(
                    (r, i) =>
                      `<tr style="${i === trStep ? 'background:rgba(131,153,88,0.28);font-weight:700;' : ''}">${r
                        .map((cell) => `<td style="font-family:'JetBrains Mono',monospace;">${cell}</td>`)
                        .join('')}</tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          `;
          trPrev.disabled = trStep === 0;
          trNext.disabled = trStep === td.rows.length - 1;
        }

        trSel.addEventListener('change', () => {
          activeTr = trSel.value;
          trStep = 0;
          renderTrace();
        });
        trPrev.addEventListener('click', () => {
          if (trStep > 0) {
            trStep--;
            renderTrace();
          }
        });
        trNext.addEventListener('click', () => {
          if (trStep < traceData[activeTr].rows.length - 1) {
            trStep++;
            renderTrace();
          }
        });
        renderTrace();

        // Switch Lab 2 Tabs
        el.querySelectorAll('#k9-lab2-tabs .tab-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#k9-lab2-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const m = btn.dataset.m;
            el.querySelector('#k9-panel-mod').style.display = m === 'mod' ? 'block' : 'none';
            el.querySelector('#k9-panel-trace').style.display = m === 'trace' ? 'block' : 'none';
          });
        });
      }
    },

    // ==================== 4B. SUBBAB KHUSUS: PERULANGAN (LOOPING) ====================
    {
      type: 'tabs',
      title: '4B. Subbab Khusus: Struktur Kontrol Perulangan (Looping)',
      intro: 'Pelajari empat bagian berikut secara berurutan untuk menguasai konsep FOR, WHILE, pola algoritma, serta kesalahan umum pada perulangan.',
      tabs: [
        {
          label: '🔁 Konsep & 4 Komponen',
          content: `
            <p><strong>Perulangan (<em>looping</em>)</strong> adalah struktur kontrol dalam algoritma dan pemrograman yang memungkinkan komputer mengeksekusi satu atau sekumpulan instruksi secara berulang selama kondisi tertentu terpenuhi.</p>
            <p>Agar perulangan berjalan benar dan dapat berhenti pada waktunya, terdapat <strong>4 komponen utama</strong>:</p>
            <ol>
              <li><strong>Inisialisasi (<em>Initialization</em>):</strong> Penetapan nilai awal variabel pengendali sebelum perulangan dimulai. Contoh: <code class="inline-code">i ← 1</code>.</li>
              <li><strong>Kondisi / Syarat Berhenti (<em>Condition</em>):</strong> Ekspresi logika (<em>Boolean</em>) yang diperiksa setiap putaran. Selama bernilai <strong>True</strong>, perulangan berjalan; saat <strong>False</strong>, perulangan berhenti. Contoh: <code class="inline-code">i &lt;= 5</code>.</li>
              <li><strong>Badan Perulangan (<em>Loop Body</em>):</strong> Kumpulan perintah yang dijalankan di setiap iterasi. Contoh: <code class="inline-code">PRINT i</code>.</li>
              <li><strong>Pembaruan (<em>Update / Iteration</em>):</strong> Perubahan nilai variabel pengendali di akhir putaran agar kondisi suatu saat menjadi <strong>False</strong>. Contoh: <code class="inline-code">i ← i + 1</code>.</li>
            </ol>
          `
        },
        {
          label: '⚖️ FOR vs WHILE',
          content: `
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Aspek</th>
                    <th>Perulangan FOR (Counted Loop)</th>
                    <th>Perulangan WHILE (Conditional Loop)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Kapan dipakai</strong></td>
                    <td>Jumlah pengulangan <strong>sudah diketahui pasti</strong> sebelum loop berjalan.</td>
                    <td>Jumlah pengulangan <strong>belum diketahui pasti</strong>; bergantung pada suatu kondisi.</td>
                  </tr>
                  <tr>
                    <td><strong>Pengelolaan variabel</strong></td>
                    <td>Nilai awal, batas akhir, dan kenaikan diatur di kepala perulangan.</td>
                    <td>Nilai awal ditulis sebelum <code class="inline-code">WHILE</code>, dan pembaruan <strong>wajib</strong> ditulis manual di dalam badan <code class="inline-code">WHILE</code>.</td>
                  </tr>
                  <tr>
                    <td><strong>Contoh kasus</strong></td>
                    <td>Mencetak angka 1 sampai N; menghitung total nilai 30 siswa.</td>
                    <td>Menghitung berapa hari hingga populasi bakteri mencapai minimal 100 sel.</td>
                  </tr>
                  <tr>
                    <td><strong>Pseudocode</strong></td>
                    <td><code class="inline-code">FOR i ← 1 TO N DO ... ENDFOR</code></td>
                    <td><code class="inline-code">WHILE kondisi DO ... ENDWHILE</code></td>
                  </tr>
                  <tr>
                    <td><strong>Python</strong></td>
                    <td><code class="inline-code">for i in range(1, n + 1):</code></td>
                    <td><code class="inline-code">while kondisi:</code></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="callout callout-moss">
              <div class="callout-title">Catatan Penting Fungsi range() di Python</div>
              Fungsi <code class="inline-code">range(awal, batas_akhir)</code> berhenti <strong>satu angka sebelum batas_akhir</strong>. Untuk mengulang dari 1 sampai 5, tulis <code class="inline-code">range(1, 6)</code> atau <code class="inline-code">range(1, n + 1)</code>.
            </div>
          `
        },
        {
          label: '🧮 3 Pola & Studi Kasus',
          content: `
            <p>Tiga pola algoritma paling sering digunakan pada perulangan:</p>
            <ul>
              <li><strong>Pencacah (<em>Counter</em>):</strong> Menghitung banyaknya kejadian (<code class="inline-code">jumlah ← 0</code>, lalu <code class="inline-code">jumlah ← jumlah + 1</code>).</li>
              <li><strong>Akumulator (<em>Accumulator</em>):</strong> Menjumlahkan nilai beruntun (<code class="inline-code">total ← 0</code>, lalu <code class="inline-code">total ← total + nilai</code>).</li>
              <li><strong>Kombinasi <code class="inline-code">LOOP</code> + <code class="inline-code">IF</code>:</strong> Menyaring data tertentu di dalam setiap putaran.</li>
            </ul>

            <div class="compare-grid" style="margin-top:10px;">
              <div class="compare-card">
                <h4>Pseudocode: Hitung Siswa Remedial (FOR + IF)</h4>
                <pre class="code-block" style="font-size:12px;margin:6px 0 0;">PROGRAM Hitung_Remedial
  READ N
  remedial ← 0
  FOR i ← 1 TO N DO
    READ nilai
    IF nilai &lt; 75 THEN
      remedial ← remedial + 1
    ENDIF
  ENDFOR
  PRINT remedial
END</pre>
              </div>
              <div class="compare-card accent-moss">
                <h4>Python (Google Colab)</h4>
                <pre class="code-block" style="font-size:12px;margin:6px 0 0;">n = int(input("Jumlah siswa: "))
remedial = 0

for i in range(1, n + 1):
    nilai = float(input(f"Nilai ke-{i}: "))
    if nilai &lt; 75:
        remedial = remedial + 1

print("Jumlah remedial:", remedial)</pre>
              </div>
            </div>
          `
        },
        {
          label: '🐞 4 Kesalahan Umum (Bug)',
          content: `
            <ol>
              <li><strong>Infinite Loop (Perulangan Tak Terbatas):</strong> Lupa memperbarui variabel kondisi pada <code class="inline-code">WHILE</code> sehingga syarat selalu <strong>True</strong> dan program tidak pernah berhenti.</li>
              <li><strong>Off-by-One Error (Selisih Satu Langkah):</strong> Salah menentukan batas (misal menulis <code class="inline-code">&lt;</code> padahal seharusnya <code class="inline-code">&lt;=</code>, atau <code class="inline-code">range(1, n)</code> padahal seharusnya <code class="inline-code">range(1, n + 1)</code>).</li>
              <li><strong>Salah Penempatan Inisialisasi:</strong> Meletakkan <code class="inline-code">total ← 0</code> <strong>di dalam</strong> badan perulangan sehingga nilai total terus direset setiap putaran.</li>
              <li><strong>Kesalahan Indentasi (Python):</strong> Jika <code class="inline-code">print(total)</code> ikut menjorok ke dalam blok <code class="inline-code">for/while</code>, hasil akan tercetak berulang kali di setiap iterasi, bukan sekali di akhir.</li>
            </ol>
          `
        }
      ]
    },

    // ==================== 4C. SIMULATOR INTERAKTIF LOOPING & TRACE TABLE ====================
    {
      type: 'interactive',
      title: '4C. Simulator Interaktif Perulangan (FOR & WHILE + Trace Table)',
      intro: 'Pilih jenis perulangan, ubah nilai masukan, lalu amati perubahan Trace Table dan keluaran program secara otomatis.',
      html: `
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;" id="lp-mode-btns">
          <button type="button" class="filter-pill active" data-lm="for">🔢 FOR: Jumlah Deret 1..N</button>
          <button type="button" class="filter-pill" data-lm="while">🦠 WHILE: Pertumbuhan Bakteri</button>
        </div>

        <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:12px;padding:14px;margin-bottom:12px;">
          <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;">
            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
              <label id="lp-in-lbl" for="lp-val" style="font-size:13px;font-weight:800;color:var(--midnight-green);">Nilai N (1–10):</label>
              <input type="number" id="lp-val" min="1" max="10" value="5"
                style="width:90px;padding:6px 10px;border-radius:8px;border:2px solid var(--midnight-green);font-family:'JetBrains Mono',monospace;font-size:15px;font-weight:800;background:#fff;" />
            </div>
            <div id="lp-summary" style="font-size:13.5px;font-weight:800;color:var(--dark-green);"></div>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px;align-items:start;">
          <pre id="lp-code" class="code-block" style="margin:0;font-size:12px;"></pre>
          <div id="lp-trace" class="table-wrap" style="margin:0;"></div>
        </div>
      `,
      onMount(el) {
        let mode = 'for';
        const valIn = el.querySelector('#lp-val');
        const inLbl = el.querySelector('#lp-in-lbl');
        const sumEl = el.querySelector('#lp-summary');
        const codeEl = el.querySelector('#lp-code');
        const traceEl = el.querySelector('#lp-trace');

        function renderLoop() {
          if (mode === 'for') {
            let n = parseInt(valIn.value, 10);
            if (isNaN(n) || n < 1) n = 1;
            if (n > 10) n = 10;

            codeEl.textContent = `PROGRAM Jumlah_Deret
  READ N              # N = ${n}
  total ← 0
  FOR i ← 1 TO N DO
    total ← total + i
  ENDFOR
  PRINT total
END`;

            let total = 0;
            let rows = `<tr><td>Awal</td><td>—</td><td>—</td><td>0</td></tr>`;
            for (let i = 1; i <= n; i++) {
              const prev = total;
              total += i;
              rows += `<tr><td>${i}</td><td>${i}</td><td>${prev} + ${i}</td><td><strong>${total}</strong></td></tr>`;
            }
            rows += `<tr style="background:rgba(131,153,88,0.22);"><td>Selesai</td><td>${n + 1}</td><td>False → Stop</td><td><strong>PRINT ${total}</strong></td></tr>`;

            traceEl.innerHTML = `
              <table class="styled-table" style="font-size:12px;">
                <thead><tr><th>Iterasi</th><th>i</th><th>Proses</th><th>total</th></tr></thead>
                <tbody>${rows}</tbody>
              </table>
            `;
            sumEl.innerHTML = `Output: <code class="inline-code">total = ${total}</code> (${n} iterasi)`;
          } else {
            let target = parseInt(valIn.value, 10);
            if (isNaN(target) || target < 20) target = 20;
            if (target > 1000) target = 1000;

            codeEl.textContent = `PROGRAM Pertumbuhan_Bakteri
  bakteri ← 10
  hari ← 0
  WHILE bakteri < ${target} DO
    bakteri ← bakteri * 2
    hari ← hari + 1
  ENDWHILE
  PRINT hari, bakteri
END`;

            let bakteri = 10;
            let hari = 0;
            let rows = `<tr><td>Awal</td><td>—</td><td>10</td><td>0</td></tr>`;
            while (bakteri < target) {
              const condText = `${bakteri} < ${target} (True)`;
              bakteri *= 2;
              hari += 1;
              rows += `<tr><td>${hari}</td><td>${condText}</td><td><strong>${bakteri}</strong></td><td>${hari}</td></tr>`;
            }
            rows += `<tr style="background:rgba(131,153,88,0.22);"><td>Stop</td><td>${bakteri} < ${target} (False)</td><td><strong>${bakteri}</strong></td><td><strong>Hari ke-${hari}</strong></td></tr>`;

            traceEl.innerHTML = `
              <table class="styled-table" style="font-size:12px;">
                <thead><tr><th>Putaran</th><th>Syarat WHILE</th><th>bakteri</th><th>hari</th></tr></thead>
                <tbody>${rows}</tbody>
              </table>
            `;
            sumEl.innerHTML = `Output: <code class="inline-code">Hari ke-${hari} (${bakteri} sel)</code>`;
          }
        }

        el.querySelectorAll('#lp-mode-btns button').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#lp-mode-btns button').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            mode = btn.dataset.lm;
            if (mode === 'for') {
              inLbl.textContent = 'Nilai N (1–10):';
              valIn.min = 1;
              valIn.max = 10;
              valIn.value = 5;
            } else {
              inLbl.textContent = 'Target Bakteri (20–1000):';
              valIn.min = 20;
              valIn.max = 1000;
              valIn.value = 100;
            }
            renderLoop();
          });
        });

        valIn.addEventListener('input', renderLoop);
        renderLoop();
      }
    },

    // ==================== 5. KARTU ISTILAH 3D ====================
    {
      type: 'flashcards',
      title: '5. Kartu Istilah Penting (Klik untuk Membalik)',
      intro: 'Klik setiap kartu untuk mengingat kembali istilah kunci struktur data kompleks dan pemrograman modular.',
      cards: [
        {
          icon: '🌳',
          front: 'Root, Parent & Leaf (Tree)',
          back: '<strong>Root</strong> adalah simpul paling atas; <strong>Parent</strong> adalah simpul induk; <strong>Leaf</strong> adalah simpul ujung yang tidak punya anak.'
        },
        {
          icon: '🕸️',
          front: 'Simpul & Ruas (Graph)',
          back: '<strong>Simpul (Node)</strong> mewakili objek/lokasi; <strong>Ruas (Edge)</strong> adalah garis penghubung (bisa berarah maupun berbobot jarak).'
        },
        {
          icon: '📈',
          front: 'Diagram Pencar (Scatter Plot)',
          back: 'Grafik titik dua sumbu untuk melihat pola hubungan (korelasi positif, negatif, atau tanpa korelasi) antara dua variabel angka.'
        },
        {
          icon: '🔁',
          front: 'Function vs Procedure',
          back: '<strong>Function</strong> mengembalikan nilai dengan <code class="inline-code">return</code>; <strong>Procedure</strong> menjalankan perintah tanpa mengembalikan nilai.'
        },
        {
          icon: '📚',
          front: 'Library (Pustaka Program)',
          back: 'Kumpulan modul/fungsi yang sudah teruji dan dapat dipanggil ulang (<em>reusable code</em>) agar program lebih singkat dan rapi.'
        },
        {
          icon: '📋',
          front: 'Trace Table',
          back: 'Tabel pelacakan untuk mencatat perubahan isi setiap variabel baris demi baris saat menelusuri <em>flowchart</em> atau <em>pseudocode</em>.'
        }
      ]
    },

    // ==================== 6. TANTANGAN PRAKTIK PENDAMPING BUKU BOS ====================
    {
      type: 'accordion',
      title: '6. Tantangan Praktik (Unplugged & Google Colab Python)',
      intro: 'Klik setiap tantangan berikut sebagai latihan pendalaman di buku kerja dan Google Colab.',
      items: [
        {
          title: 'Tantangan 1 (Unplugged): Gambar Struktur Data Tree & Graph',
          content:
            '<ol style="margin-top:6px;margin-bottom:0;"><li>Gambarkan struktur data <strong>Tree</strong> untuk folder tugas sekolahmu (Root: <code class="inline-code">Tugas_IX</code>, cabang: <code class="inline-code">Informatika</code>, <code class="inline-code">Matematika</code>, <code class="inline-code">IPA</code>, masing-masing memiliki minimal 2 file sebagai <em>leaf</em>).</li><li>Buatlah <strong>Decision Tree</strong> sederhana untuk memilah sampah sekolah (Organik → Komposter, Anorganik daur ulang, dan Limbah B3).</li></ol>'
        },
        {
          title: 'Tantangan 2 (Python Colab): Library Luas & Keliling Bangun Datar',
          content:
            'Buatlah satu notebook di <strong>Google Colab</strong> berisi 4 <em>Function</em> (<code class="inline-code">luas_persegi(s)</code>, <code class="inline-code">luas_persegi_panjang(p, l)</code>, <code class="inline-code">luas_segitiga(a, t)</code>, dan <code class="inline-code">luas_lingkaran(r)</code>) serta 1 <em>Procedure</em> <code class="inline-code">tampil_semua()</code> yang memanggil keempat fungsi tersebut.'
        },
        {
          title: 'Tantangan 3 (Python Colab): Fungsi Penentu Tahun Kabisat',
          content:
            'Tulislah fungsi <code class="inline-code">cek_kabisat(tahun)</code> yang mengembalikan teks <code class="inline-code">"Kabisat"</code> atau <code class="inline-code">"Bukan Kabisat"</code> dengan aturan: habis dibagi 400 → Kabisat; tidak habis dibagi 400 tetapi habis dibagi 100 → Bukan Kabisat; habis dibagi 4 → Kabisat; selain itu → Bukan Kabisat. Uji dengan tahun <code class="inline-code">2000</code>, <code class="inline-code">1900</code>, <code class="inline-code">2024</code>, dan <code class="inline-code">2026</code>!'
        }
      ]
    },

    // ==================== 7. KUIS UJI PEMAHAMAN (8 SOAL) ====================
    {
      type: 'quiz',
      title: '7. Kuis Uji Pemahaman Pengayaan 1 Kelas 9 (8 Soal)',
      intro: 'Kerjakan 8 soal berikut untuk menguji penguasaanmu pada Tree, Graph, Scatter Plot, Tracing, dan Modularisasi Python.',
      questions: [
        {
          question:
            'Dalam struktur data Tree (Pohon), simpul paling ujung yang tidak memiliki simpul anak (child) lagi disebut...',
          options: ['Root (Akar)', 'Parent (Induk)', 'Leaf (Daun)', 'Edge (Ruas)'],
          answer: 2,
          explanation:
            'Leaf (daun) adalah simpul paling ujung pada struktur Tree yang tidak bercabang lagi ke bawah.'
        },
        {
          question:
            'Manakah di antara persoalan berikut yang PALING TEPAT dimodelkan menggunakan struktur data Graph (Graf) dibandingkan Tree?',
          options: [
            'Struktur kepengurusan OSIS dari Kepala Sekolah hingga divisi',
            'Peta rute jalan raya antarkota yang memiliki banyak jalur alternatif dan jarak berbeda',
            'Urutan nomor antrean di loket pembayaran',
            'Tumpukan piring di dapur'
          ],
          answer: 1,
          explanation:
            'Peta rute jalan memiliki banyak jalur yang saling terhubung dan berbobot jarak sehingga paling tepat dimodelkan dengan Graph.'
        },
        {
          question:
            'Pada sebuah Diagram Pencar (Scatter Plot) yang membandingkan "Lama Bermain Game di Malam Hari (X)" dengan "Durasi Tidur Siswa (Y)", sebaran titik cenderung turun dari kiri atas ke kanan bawah. Hal ini menunjukkan...',
          options: [
            'Korelasi positif',
            'Korelasi negatif',
            'Tidak ada korelasi sama sekali',
            'Kesalahan pencatatan data'
          ],
          answer: 1,
          explanation:
            'Pola menurun dari kiri atas ke kanan bawah (saat X naik, Y turun) menunjukkan korelasi negatif.'
        },
        {
          question:
            'Jika sebuah flowchart pembagian memiliki pengecekan "IF penyebut = 0 THEN PRINT Pesan Error ELSE hasil ← pembilang / penyebut", tujuan utama pengecekan tersebut adalah...',
          options: [
            'Mempercepat proses pengetikan kode',
            'Mencegah terjadinya error pembagian dengan nol yang membuat program berhenti tiba-tiba',
            'Mengubah bilangan bulat menjadi bilangan biner',
            'Mengulang pembagian sebanyak 10 kali'
          ],
          answer: 1,
          explanation:
            'Dalam matematika dan komputasi, pembagian dengan nol tidak terdefinisi dan menyebabkan runtime error; cabang IF mencegah operasi tersebut dijalankan.'
        },
        {
          question:
            'Perhatikan potongan pseudocode: READ N; WHILE N > 0 DO PRINT N; N ← N - 1 ENDWHILE. Jika masukan N = 3, output yang dicetak secara berurutan adalah...',
          options: ['1, 2, 3', '3, 2, 1', '3, 2, 1, 0', '4, 3, 2, 1'],
          answer: 1,
          explanation:
            'Perulangan berjalan saat N = 3, 2, dan 1. Ketika N berubah menjadi 0, syarat N > 0 menjadi False sehingga loop berhenti.'
        },
        {
          question:
            'Perbedaan mendasar antara Function (Fungsi) dan Procedure (Prosedur) dalam pemrograman modular adalah...',
          options: [
            'Function hanya bisa dipakai di Scratch, sedangkan Procedure di Python',
            'Function mengembalikan nilai hasil (menggunakan return) ke pemanggilnya, sedangkan Procedure hanya menjalankan aksi tanpa mengembalikan nilai',
            'Procedure wajib memiliki minimal 5 parameter, sedangkan Function tanpa parameter',
            'Function tidak boleh dipanggil lebih dari satu kali'
          ],
          answer: 1,
          explanation:
            'Ciri utama Function adalah adanya pernyataan return yang mengembalikan nilai agar bisa dipakai dalam perhitungan berikutnya.'
        },
        {
          question:
            'Manakah manfaat utama dari konsep Library dan Modularisasi Program (reusable code)?',
          options: [
            'Membuat ukuran kode menjadi jauh lebih panjang dan sulit dibaca',
            'Memungkinkan potongan kode/rumus yang sama ditulis sekali lalu dipanggil berulang kali di berbagai bagian program',
            'Menghapus kebutuhan penggunaan variabel pada program',
            'Mengharuskan pemrogram menulis ulang rumus dari awal setiap kali dibutuhkan'
          ],
          answer: 1,
          explanation:
            'Modularisasi dan library meningkatkan efisiensi, keterbacaan, dan keterpakaian ulang (reusability) kode.'
        },
        {
          question:
            'Perhatikan kode Python berikut:\ndef luas_persegi(s):\n    return s * s\n\nluas_permukaan = luas_persegi(5) * 6\nprint(luas_permukaan)\nBerapakah angka yang dicetak ke layar?',
          options: ['25', '30', '125', '150'],
          answer: 3,
          explanation:
            'luas_persegi(5) mengembalikan 5 * 5 = 25. Kemudian 25 * 6 = 150, sehingga layar mencetak 150.'
        }
      ]
    }
  ]
};
