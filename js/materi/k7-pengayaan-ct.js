window.MATERI_DATA['k7-pengayaan-ct'] = {
  judul: 'Pengayaan 1: Berpikir Komputasional, Biner & Enkripsi',
  elemen: 'Berpikir Komputasional & Sistem Komputer',
  tujuan:
    'Menerapkan empat fondasi berpikir komputasional secara unplugged (pola, optimasi penjadwalan, list, dan logika boolean), memahami representasi bilangan biner (basis 2) beserta satuan ukuran data, serta mempraktikkan enkripsi dan dekripsi dasar menggunakan Caesar’s Cipher.',

  blocks: [
    // ==================== 1. PENGANTAR & PETA KONSEP ====================
    {
      type: 'html',
      title: '1. Melatih Cara Berpikir Komputer Tanpa Harus Selalu Memakai Komputer',
      content: `
        <p><em>Bismillahirrahmaanirrahiim.</em> Belajar Informatika tidak selalu berarti duduk di depan layar. Inti dari Informatika adalah <strong>Berpikir Komputasional (<em>Computational Thinking</em>)</strong>—cara berpikir terstruktur, efektif, dan efisien untuk memecahkan masalah sehingga langkah penyelesaiannya bisa dijalankan oleh manusia maupun komputer.</p>
        <p>Pada modul pengayaan ini, kamu akan melatih logika melalui tantangan <em>unplugged</em> (seperti pola, penjadwalan paralel, dan daftar data), lalu mengintip dua rahasia penting di balik layar komputer: bagaimana semua teks dan angka disimpan hanya dengan <strong>0 dan 1 (Bilangan Biner)</strong>, serta bagaimana pesan rahasia dilindungi dengan <strong>Enkripsi (Sandi Caesar)</strong>.</p>

        <div class="mermaid" style="text-align:center;margin:16px 0;">
          flowchart TD
            A["Pengayaan 1: CT, Biner & Enkripsi"] --> B["Berpikir Komputasional"]
            A --> C["Bilangan Biner (Basis 2)"]
            A --> D["Enkripsi Dasar"]
            B --> B1["4 Pilar, Pola, Penjadwalan, List & Boolean"]
            C --> C1["Bit, Byte, Konversi & Satuan Data"]
            D --> D1["Plaintext, Ciphertext & Caesar's Cipher"]
        </div>
      `
    },

    // ==================== 2. TAB MATERI INTI ====================
    {
      type: 'tabs',
      title: '2. Materi Inti: Logika CT, Struktur Data, Biner & Enkripsi',
      intro: 'Buka keempat tab berikut secara berurutan untuk memahami konsep dasar sebelum mencoba simulator.',
      tabs: [
        {
          label: '🧩 4 Pilar, Pola & Penjadwalan',
          content: `
            <p>Untuk menyelesaikan masalah secara <strong>optimal</strong> (tepat sasaran/<em>efektif</em> sekaligus hemat waktu dan tenaga/<em>efisien</em>), gunakan empat fondasi Berpikir Komputasional:</p>
            <ul>
              <li><strong>Dekomposisi:</strong> Memecah masalah besar menjadi bagian-bagian kecil agar mudah dikerjakan satu per satu.</li>
              <li><strong>Pengenalan Pola:</strong> Menemukan keteraturan atau urutan berulang agar tidak perlu menebak dari awal.</li>
              <li><strong>Abstraksi:</strong> Mengambil informasi yang penting saja dan mengabaikan detail yang tidak memengaruhi solusi.</li>
              <li><strong>Algoritma:</strong> Menyusun urutan langkah kerja yang jelas, runtut, dan memiliki aturan pasti.</li>
            </ul>

            <div class="compare-grid">
              <div class="compare-card">
                <h4>🔄 Contoh Pola: Gelang Warna-Warni</h4>
                <p>Jika manik-manik dirangkai dengan pola tetap <strong>Merah – Hijau – Kuning – Biru</strong> dan dua manik bersebelahan tidak boleh sama warna, kita bisa menghitung panjang maksimal gelang dengan mengamati sisa stok tiap warna secara berulang.</p>
              </div>
              <div class="compare-card accent-moss">
                <h4>⏱️ Optimasi Penjadwalan (Paralel)</h4>
                <p>Pekerjaan yang tidak saling menunggu dapat dikerjakan <strong>bersamaan (paralel)</strong>. Contoh: menyalakan kompor untuk mendidihkan air sambil mengerjakan tugas, atau mengisi 3 ember memakai 2 keran secara bergantian agar selesai dalam <strong>1,5 jam</strong> (bukan 2 jam).</p>
              </div>
            </div>
          `
        },
        {
          label: '📋 Struktur List & Logika Boolean',
          content: `
            <p>Komputer menyimpan dan memproses data menggunakan struktur yang rapi agar cepat dicari.</p>
            <div class="compare-grid">
              <div class="compare-card">
                <h4>📝 Struktur Data Daftar (List)</h4>
                <p>Kumpulan data yang disusun berurutan atau tidak berurutan:</p>
                <ul>
                  <li><strong>Terurut:</strong> Daftar absen siswa berdasarkan abjad (A–Z) atau urutan kartu huruf pada teka-teki <em>Kata Rahasia</em>.</li>
                  <li><strong>Tidak terurut:</strong> Daftar belanja pasar (boleh dibeli mulai dari mana saja).</li>
                </ul>
              </div>
              <div class="compare-card accent-rosy">
                <h4>✅ Representasi Logika (Boolean)</h4>
                <p>Tipe data yang hanya memiliki <strong>dua kemungkinan nilai</strong>: <strong>Benar (<em>True</em> / Ya / 1)</strong> atau <strong>Salah (<em>False</em> / Tidak / 0)</strong>.</p>
                <p style="margin-bottom:0;">Contoh: <em>"Apakah ruang kelas C dipinjam hari Senin?"</em> → Ya / Tidak.</p>
              </div>
            </div>
          `
        },
        {
          label: '💡 Bilangan Biner & Satuan Data',
          content: `
            <p>Manusia terbiasa menghitung dengan <strong>sistem desimal (basis 10)</strong> menggunakan angka <code class="inline-code">0–9</code>. Sebaliknya, sirkuit listrik di dalam komputer hanya mengenal dua kondisi: <strong>Mati (<code class="inline-code">0</code>)</strong> dan <strong>Nyala (<code class="inline-code">1</code>)</strong>. Inilah <strong>sistem bilangan biner (basis 2)</strong>.</p>
            <p>Setiap digit biner (0 atau 1) disebut <strong>1 bit</strong> (<em>binary digit</em>). Nilai posisi digit biner dari kanan ke kiri adalah kelipatan pangkat 2: <code class="inline-code">1, 2, 4, 8, 16, 32, ...</code></p>

            <div class="callout callout-moss">
              <div class="callout-title">Contoh Konversi Biner 01001 ke Desimal</div>
              <code class="inline-code">0×16 + 1×8 + 0×4 + 0×2 + 1×1 = 8 + 1 = 9</code>.<br/>
              Artinya, bilangan biner <strong>01001</strong> bernilai <strong>9</strong> dalam desimal.
            </div>

            <h4 style="margin:14px 0 8px;">Satuan Ukuran Data di Komputer</h4>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr><th>Satuan</th><th>Singkatan</th><th>Kesetaraan</th></tr>
                </thead>
                <tbody>
                  <tr><td>8 bit</td><td><strong>1 Byte (B)</strong></td><td>Menyimpan 1 karakter huruf/angka (kode ASCII)</td></tr>
                  <tr><td>1 Kilobyte</td><td><strong>KB</strong></td><td>1.024 Byte</td></tr>
                  <tr><td>1 Megabyte</td><td><strong>MB</strong></td><td>1.024 KB (ukuran 1 foto atau lagu MP3)</td></tr>
                  <tr><td>1 Gigabyte</td><td><strong>GB</strong></td><td>1.024 MB (kapasitas RAM / flashdisk)</td></tr>
                  <tr><td>1 Terabyte</td><td><strong>TB</strong></td><td>1.024 GB (kapasitas Harddisk / SSD besar)</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          label: '🔐 Enkripsi & Caesar’s Cipher',
          content: `
            <p>Saat kamu mengirim pesan lewat internet (seperti WhatsApp atau transaksi <em>e-banking</em>), data tersebut dilindungi dengan <strong>Enkripsi</strong> agar tidak dapat dibaca oleh penyadap.</p>
            <ul>
              <li><strong>Plaintext:</strong> Pesan asli yang bisa langsung dibaca manusia.</li>
              <li><strong>Enkripsi (<em>Encrypt</em>):</strong> Proses mengacak/menyandikan <em>plaintext</em> menggunakan aturan tertentu (<em>cipher</em>).</li>
              <li><strong>Ciphertext:</strong> Pesan rahasia hasil enkripsi yang tidak dapat langsung dipahami.</li>
              <li><strong>Dekripsi (<em>Decrypt</em>):</strong> Proses membalikkan <em>ciphertext</em> kembali menjadi pesan asli.</li>
            </ul>

            <div class="callout callout-midnight">
              <div class="callout-title">Cara Kerja Sandi Caesar (Caesar’s Cipher)</div>
              Sandi klasik ini menggeser setiap huruf alfabet sejumlah langkah tetap (<strong>kunci / shift</strong>).<br/>
              Contoh <strong>geser +1</strong> (<code class="inline-code">A→B, B→C, ..., Z→A</code>): kata <code class="inline-code">SAYA</code> berubah menjadi <code class="inline-code">TBZB</code>. Untuk membacanya kembali (dekripsi), cukup geser mundur 1 huruf (<code class="inline-code">B→A</code>).
            </div>
          `
        }
      ]
    },

    // ==================== 3. LAB 1: SIMULATOR KARTU TITIK BINER ====================
    {
      type: 'interactive',
      title: '3. Simulator Kartu Titik Biner (Basis 2 ↔ Desimal)',
      intro: 'Klik setiap kartu di bawah ini untuk menyalakan (1) atau mematikan (0) titiknya, lalu amati bagaimana komputer menjumlahkan nilai kartu yang menyala!',
      html: `
        <div id="bin-cards" style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin-bottom:16px;"></div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-bottom:14px;">
          <div style="background:var(--dark-green);color:var(--beige);border-radius:12px;padding:14px 16px;text-align:center;">
            <div style="font-size:11.5px;color:var(--rosy-brown);font-weight:800;letter-spacing:0.5px;">KODE BINER (5 BIT)</div>
            <div id="bin-code" style="font-family:'JetBrains Mono',monospace;font-size:26px;font-weight:800;letter-spacing:4px;margin-top:4px;">01001</div>
          </div>
          <div style="background:var(--midnight-green);color:var(--beige);border-radius:12px;padding:14px 16px;text-align:center;">
            <div style="font-size:11.5px;color:var(--rosy-brown);font-weight:800;letter-spacing:0.5px;">NILAI DESIMAL</div>
            <div id="bin-dec" style="font-family:'JetBrains Mono',monospace;font-size:26px;font-weight:800;margin-top:4px;">9</div>
          </div>
          <div style="background:var(--beige-card);border:1.5px solid var(--moss-green);border-radius:12px;padding:14px 16px;display:flex;flex-direction:column;justify-content:center;text-align:center;">
            <div style="font-size:11.5px;color:var(--midnight-green);font-weight:800;">KODE HURUF (A=1 … Z=26)</div>
            <div id="bin-char" style="font-family:'JetBrains Mono',monospace;font-size:20px;font-weight:800;color:var(--dark-green);margin-top:4px;">Huruf: I</div>
          </div>
        </div>

        <div id="bin-calc" class="callout callout-moss" style="margin:0 0 12px;font-family:'JetBrains Mono',monospace;font-size:13px;"></div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <button type="button" id="bin-reset" class="btn-outline">🔄 Matikan Semua (0)</button>
          <button type="button" id="bin-quiz-btn" class="btn-primary">🎯 Tantangan Acak</button>
          <span id="bin-quiz-msg" style="font-size:13.5px;font-weight:700;color:var(--midnight-green);"></span>
        </div>
      `,
      onMount(el) {
        const weights = [16, 8, 4, 2, 1];
        const bits = [0, 1, 0, 0, 1]; // Default 9
        let targetVal = null;

        const cardsWrap = el.querySelector('#bin-cards');
        const codeEl = el.querySelector('#bin-code');
        const decEl = el.querySelector('#bin-dec');
        const charEl = el.querySelector('#bin-char');
        const calcEl = el.querySelector('#bin-calc');
        const quizMsg = el.querySelector('#bin-quiz-msg');

        function render() {
          cardsWrap.innerHTML = weights
            .map((w, i) => {
              const on = bits[i] === 1;
              return `
                <button type="button" data-bi="${i}" style="cursor:pointer;border-radius:12px;padding:14px 8px;border:2px solid ${
                  on ? 'var(--midnight-green)' : '#c9d1cb'
                };background:${on ? '#fff' : '#e8ece9'};color:${
                  on ? 'var(--dark-green)' : '#7b8781'
                };transition:all 0.2s;display:flex;flex-direction:column;align-items:center;gap:6px;box-shadow:${
                  on ? 'var(--shadow-sm)' : 'none'
                };">
                  <span style="font-size:11px;font-weight:700;opacity:0.75;">2<sup>${4 - i}</sup></span>
                  <span style="font-size:22px;font-weight:800;font-family:'JetBrains Mono',monospace;">${on ? w : '—'}</span>
                  <span style="font-size:12px;font-weight:800;padding:2px 10px;border-radius:99px;background:${
                    on ? 'var(--moss-green)' : '#cbd5cf'
                  };color:${on ? '#fff' : '#555'};">${bits[i]}</span>
                </button>
              `;
            })
            .join('');

          cardsWrap.querySelectorAll('button').forEach((btn) => {
            btn.addEventListener('click', () => {
              const idx = Number(btn.dataset.bi);
              bits[idx] = bits[idx] === 1 ? 0 : 1;
              render();
            });
          });

          const total = bits.reduce((sum, b, i) => sum + b * weights[i], 0);
          codeEl.textContent = bits.join('');
          decEl.textContent = total;
          charEl.textContent =
            total >= 1 && total <= 26 ? `Huruf: ${String.fromCharCode(64 + total)}` : total === 0 ? 'Spasi / Kosong' : 'Di luar A–Z';

          const terms = weights.map((w, i) => `(${bits[i]}×${w})`).join(' + ');
          calcEl.innerHTML = `<strong>Perhitungan:</strong> ${terms} = <strong>${total}</strong>`;

          if (targetVal !== null) {
            if (total === targetVal) {
              quizMsg.innerHTML = `✅ Benar! Biner dari <strong>${targetVal}</strong> adalah <code class="inline-code">${bits.join('')}</code>.`;
            } else {
              quizMsg.innerHTML = `🎯 Susun kartu agar bernilai desimal: <strong>${targetVal}</strong> (sekarang: ${total})`;
            }
          }
        }

        el.querySelector('#bin-reset').addEventListener('click', () => {
          for (let i = 0; i < bits.length; i++) bits[i] = 0;
          targetVal = null;
          quizMsg.textContent = '';
          render();
        });

        el.querySelector('#bin-quiz-btn').addEventListener('click', () => {
          targetVal = Math.floor(Math.random() * 29) + 2; // 2..30
          for (let i = 0; i < bits.length; i++) bits[i] = 0;
          render();
        });

        render();
      }
    },

    // ==================== 4. LAB 2: MESIN SANDI CAESAR ====================
    {
      type: 'interactive',
      title: '4. Mesin Sandi Caesar (Enkripsi & Dekripsi Interaktif)',
      intro: 'Ketik pesan rahasiamu, pilih mode Enkripsi atau Dekripsi, lalu geser kunci (shift) untuk melihat bagaimana huruf bergeser membentuk ciphertext!',
      html: `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px;margin-bottom:14px;">
          <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:12px;padding:14px;">
            <div style="display:flex;gap:8px;margin-bottom:10px;" id="cc-mode-btns">
              <button type="button" class="filter-pill active" data-cm="enc" style="padding:5px 12px;font-size:12.5px;">🔒 Enkripsi (+Geser)</button>
              <button type="button" class="filter-pill" data-cm="dec" style="padding:5px 12px;font-size:12.5px;">🔓 Dekripsi (-Geser)</button>
            </div>
            <label for="cc-text" style="display:block;font-size:12.5px;font-weight:800;color:var(--midnight-green);margin-bottom:5px;">Teks Masukan:</label>
            <input type="text" id="cc-text" value="INFORMATIKA SMP" maxlength="60"
              style="width:100%;padding:9px 12px;border-radius:10px;border:2px solid var(--midnight-green);font-family:'JetBrains Mono',monospace;font-size:14px;font-weight:700;background:#fff;color:var(--dark-green);margin-bottom:10px;" />

            <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:800;color:var(--midnight-green);margin-bottom:4px;">
              <span>Kunci Pergeseran (Shift):</span>
              <span id="cc-shift-val" style="font-family:'JetBrains Mono',monospace;">3 huruf (A → D)</span>
            </div>
            <input type="range" id="cc-shift" min="1" max="10" value="3" style="width:100%;accent-color:var(--midnight-green);cursor:pointer;" />
          </div>

          <div style="background:var(--dark-green);color:var(--beige);border-radius:12px;padding:16px 18px;border-left:5px solid var(--rosy-brown);display:flex;flex-direction:column;justify-content:center;">
            <div id="cc-out-lbl" style="font-size:11.5px;color:var(--rosy-brown);font-weight:800;letter-spacing:0.6px;margin-bottom:6px;">HASIL CIPHERTEXT (TERENKRIPSI):</div>
            <div id="cc-output" style="font-family:'JetBrains Mono',monospace;font-size:20px;font-weight:800;letter-spacing:1.5px;word-break:break-word;"></div>
            <div id="cc-map-hint" style="font-size:12px;opacity:0.85;margin-top:10px;font-family:'JetBrains Mono',monospace;"></div>
          </div>
        </div>
      `,
      onMount(el) {
        let mode = 'enc';
        const textIn = el.querySelector('#cc-text');
        const shiftIn = el.querySelector('#cc-shift');
        const shiftVal = el.querySelector('#cc-shift-val');
        const outLbl = el.querySelector('#cc-out-lbl');
        const outEl = el.querySelector('#cc-output');
        const mapHint = el.querySelector('#cc-map-hint');

        function caesar(str, shift) {
          const s = ((shift % 26) + 26) % 26;
          return str.replace(/[a-zA-Z]/g, (ch) => {
            const base = ch <= 'Z' ? 65 : 97;
            return String.fromCharCode(((ch.charCodeAt(0) - base + s) % 26) + base);
          });
        }

        function update() {
          const k = Number(shiftIn.value);
          const actualShift = mode === 'enc' ? k : -k;
          const mappedA = caesar('A', k);
          shiftVal.textContent = `${k} huruf (A ↔ ${mappedA})`;
          outLbl.textContent =
            mode === 'enc' ? 'HASIL CIPHERTEXT (TERENKRIPSI):' : 'HASIL PLAINTEXT (TERDEKRIPSI):';
          outEl.textContent = caesar(textIn.value || '', actualShift) || '—';
          mapHint.textContent =
            mode === 'enc'
              ? `Pola: A→${caesar('A', k)}, B→${caesar('B', k)}, C→${caesar('C', k)}, ..., Z→${caesar('Z', k)}`
              : `Pola balik: ${caesar('A', k)}→A, ${caesar('B', k)}→B, ${caesar('C', k)}→C`;
        }

        el.querySelectorAll('#cc-mode-btns button').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#cc-mode-btns button').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            mode = btn.dataset.cm;
            update();
          });
        });

        textIn.addEventListener('input', update);
        shiftIn.addEventListener('input', update);
        update();
      }
    },

    // ==================== 5. KARTU ISTILAH 3D ====================
    {
      type: 'flashcards',
      title: '5. Kartu Istilah Penting (Klik untuk Membalik)',
      intro: 'Klik setiap kartu untuk mengingat kembali istilah kunci Berpikir Komputasional, Biner, dan Enkripsi.',
      cards: [
        {
          icon: '🧩',
          front: 'Dekomposisi',
          back: 'Memecah persoalan yang besar atau rumit menjadi beberapa subpersoalan kecil agar lebih mudah diselesaikan.'
        },
        {
          icon: '⏱️',
          front: 'Optimasi Penjadwalan',
          back: 'Mengatur urutan tugas secara <strong>paralel</strong> (bersamaan) agar seluruh pekerjaan selesai dalam waktu tersingkat.'
        },
        {
          icon: '✅',
          front: 'Data Boolean',
          back: 'Representasi data yang hanya memiliki dua nilai kemungkinan: <strong>Benar (True / 1)</strong> atau <strong>Salah (False / 0)</strong>.'
        },
        {
          icon: '💡',
          front: 'Bit & Byte',
          back: '<strong>1 bit</strong> adalah satu digit biner (0 atau 1). Kumpulan <strong>8 bit</strong> membentuk <strong>1 Byte</strong> (cukup untuk 1 karakter).'
        },
        {
          icon: '🔒',
          front: 'Plaintext & Ciphertext',
          back: '<strong>Plaintext</strong> adalah pesan asli yang terbaca; <strong>Ciphertext</strong> adalah pesan tersandi hasil proses enkripsi.'
        },
        {
          icon: '🔑',
          front: 'Caesar’s Cipher',
          back: 'Algoritma enkripsi klasik dengan cara menggeser setiap huruf alfabet sejumlah langkah tetap sesuai kunci.'
        }
      ]
    },

    // ==================== 6. TANTANGAN UNPLUGGED BUKU BOS ====================
    {
      type: 'accordion',
      title: '6. Panduan Tantangan Unplugged (Pendamping Buku BOS Kelas VII)',
      intro: 'Klik setiap tantangan berikut untuk melatih logika di buku kerja siswa (tanpa komputer).',
      items: [
        {
          title: 'Tantangan 1: Optimasi Penjadwalan — Mengisi 3 Ember dengan 2 Keran',
          content:
            'Bobo harus mengisi penuh 3 ember (A, B, C) memakai 2 keran air. Mengisi penuh 1 ember butuh 1 jam (60 menit), dan pengisian boleh dibagi bertahap.<br/><strong>Strategi optimal (1 jam 30 menit):</strong><ol style="margin-top:6px;margin-bottom:0;"><li><strong>30 menit ke-1:</strong> Isi Ember A (setengah) & Ember B (setengah).</li><li><strong>30 menit ke-2:</strong> Isi Ember A (penuh!) & Ember C (setengah).</li><li><strong>30 menit ke-3:</strong> Isi Ember B (penuh!) & Ember C (penuh!).</li></ol>'
        },
        {
          title: 'Tantangan 2: Mengirim Pesan Rahasia dengan Kode Biner (A=1 … Z=26)',
          content:
            'Gunakan 5 bit biner (nilai 16, 8, 4, 2, 1) untuk menuliskan <strong>nama panggilanmu</strong> menjadi deretan kode biner! Contoh untuk kata <strong>ABI</strong>: A (1) = <code class="inline-code">00001</code>, B (2) = <code class="inline-code">00010</code>, I (9) = <code class="inline-code">01001</code>. Tukarkan kodemu dengan teman sebangku untuk dipecahkan!'
        },
        {
          title: 'Tantangan 3: Kirim & Pecahkan Sandi Caesar di Kelas',
          content:
            'Tulislah satu kalimat nasihat pendek (3–4 kata), enkripsikan dengan kunci geser <strong>+3</strong> (<code class="inline-code">A→D</code>), lalu serahkan hanya <em>ciphertext</em> dan angka kuncinya ke temanmu untuk didekripsi secara manual di buku tulis. Cocokkan hasilnya menggunakan <strong>Mesin Sandi Caesar</strong> di bagian 4.'
        }
      ]
    },

    // ==================== 7. KUIS UJI PEMAHAMAN (8 SOAL) ====================
    {
      type: 'quiz',
      title: '7. Kuis Uji Pemahaman Pengayaan 1 (8 Soal)',
      intro: 'Kerjakan 8 soal berikut untuk menguji pemahamanmu pada CT unplugged, bilangan biner, satuan data, dan enkripsi.',
      questions: [
        {
          question:
            'Memecah tugas persiapan acara sekolah yang besar menjadi beberapa tugas kecil (konsumsi, dekorasi, dokumentasi, dan acara) merupakan penerapan pilar berpikir komputasional...',
          options: ['Abstraksi', 'Dekomposisi', 'Enkripsi', 'Dekripsi'],
          answer: 1,
          explanation:
            'Dekomposisi adalah memecah persoalan besar/kompleks menjadi subpersoalan kecil agar lebih mudah dikerjakan.'
        },
        {
          question:
            'Di rumah hanya ada 2 pancuran air. Mengisi penuh 1 ember membutuhkan waktu 60 menit dan pengisian boleh dijeda/dibagi. Berapakah waktu tersingkat untuk mengisi penuh 3 ember?',
          options: ['1 jam', '1 jam 30 menit', '2 jam', '3 jam'],
          answer: 1,
          explanation:
            'Dengan mengisi bergantian per 30 menit (A&B, lalu A&C, lalu B&C), ketiga ember penuh tepat dalam 90 menit (1 jam 30 menit).'
        },
        {
          question:
            'Manakah di antara pertanyaan berikut yang jawabannya dapat direpresentasikan menggunakan tipe data Boolean (Ya/Tidak)?',
          options: [
            'Apa warna kesukaanmu?',
            'Berapa tinggi badanmu?',
            'Apakah hari ini turun hujan?',
            'Di mana alamat rumahmu?'
          ],
          answer: 2,
          explanation:
            'Tipe data Boolean hanya memiliki dua kemungkinan nilai (Ya/Tidak atau True/False), seperti pertanyaan "Apakah hari ini turun hujan?".'
        },
        {
          question:
            'Berapakah nilai desimal dari bilangan biner 5-bit: 01011?',
          options: ['9', '11', '13', '19'],
          answer: 1,
          explanation:
            '0×16 + 1×8 + 0×4 + 1×2 + 1×1 = 8 + 2 + 1 = 11.'
        },
        {
          question:
            'Bagaimanakah penulisan bilangan desimal 17 ke dalam bilangan biner 5-bit?',
          options: ['10001', '10010', '01111', '10101'],
          answer: 0,
          explanation:
            '17 = 16 + 1, sehingga bit bernilai 16 dan 1 menyala (1), lainnya mati (0): 10001.'
        },
        {
          question:
            'Urutan satuan ukuran kapasitas penyimpanan data komputer dari yang TERKECIL ke yang TERBESAR adalah...',
          options: [
            'MB → KB → GB → TB',
            'Byte → KB → MB → GB → TB',
            'GB → MB → KB → Byte',
            'KB → Byte → TB → GB'
          ],
          answer: 1,
          explanation:
            'Urutan dari terkecil ke terbesar adalah bit → Byte → Kilobyte (KB) → Megabyte (MB) → Gigabyte (GB) → Terabyte (TB).'
        },
        {
          question:
            'Proses mengubah pesan rahasia yang sudah tersandi (ciphertext) kembali menjadi pesan asli yang dapat dibaca (plaintext) disebut...',
          options: ['Enkripsi', 'Dekripsi', 'Dekomposisi', 'Abstraksi'],
          answer: 1,
          explanation:
            'Enkripsi mengubah plaintext menjadi ciphertext, sedangkan dekripsi membalikkan ciphertext kembali menjadi plaintext.'
        },
        {
          question:
            'Jika kata "SAYA" dienkripsi menggunakan Caesar’s Cipher dengan pergeseran +1 huruf ke depan (A→B, B→C, ..., Z→A), hasilnya adalah...',
          options: ['RZXZ', 'TBZB', 'UCAC', 'SAYA'],
          answer: 1,
          explanation:
            'S→T, A→B, Y→Z, A→B, sehingga "SAYA" menjadi "TBZB".'
        }
      ]
    }
  ]
};
