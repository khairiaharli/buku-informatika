window.MATERI_DATA['k7-sistem-komputer'] = {
  judul: 'BAB I: Sistem Komputer',
  elemen: 'Literasi Digital',
  tujuan:
    'Memahami keterkaitan komponen utama sistem komputer (Hardware, Software, Brainware), peran profesi pengguna, fungsi CPU/RAM/Storage, perangkat masukan/keluaran (termasuk fungsi ganda), perbedaan Sistem Operasi dan Aplikasi, serta menganalisis siklus pengolahan data (IPO-S).',

  blocks: [
    // ==================== 1. PEMANTIK & PETA KONSEP ====================
    {
      type: 'html',
      title: '1. Pemantik: Belajar dari Kesempurnaan Ciptaan Allah',
      content: `
        <p><em>Bismillahirrahmaanirrahiim.</em> Allah <em>Subhanahu wa Ta'ala</em> menciptakan manusia dengan sangat sempurna: ada tubuh fisik untuk bergerak, akal dan ruh untuk berpikir, serta tujuan mulia untuk beribadah dan memberi manfaat.</p>
        <p>Terinspirasi dari harmoni itu, manusia merancang sebuah mesin bantu kerja bernama <strong>Komputer</strong>. Komputer disebut sebagai sebuah <strong>sistem</strong> karena ia bukan satu benda tunggal, melainkan kumpulan berbagai komponen yang saling bergantung dan bekerja sama mengolah data menjadi informasi.</p>

        <img src="assets/tiga_komponen.png" alt="Diagram Tiga Komponen Sistem Komputer" style="max-width: 520px;" />
        <div class="img-caption">Ilustrasi keterkaitan Hardware, Software, dan Brainware dalam satu sistem komputer.</div>

        <div class="compare-grid">
          <div class="compare-card">
            <h4>🖥️ Hardware (Perangkat Keras)</h4>
            <p><strong>"Tubuh" komputer.</strong> Semua bagian fisik yang bisa dilihat, disentuh, dan memiliki berat. Contoh: monitor, <em>keyboard</em>, <em>mouse</em>, <em>printer</em>, dan <em>casing</em> mesin.</p>
          </div>
          <div class="compare-card accent-moss">
            <h4>⚙️ Software (Perangkat Lunak)</h4>
            <p><strong>"Akal / Jiwa" komputer.</strong> Program dan instruksi digital yang tidak bisa disentuh fisiknya, tetapi memberi kecerdasan agar <em>hardware</em> bekerja. Contoh: Windows, Android, Google Docs.</p>
          </div>
          <div class="compare-card accent-rosy">
            <h4>🧠 Brainware (Pengguna)</h4>
            <p><strong>"Pengendali" komputer.</strong> Manusia yang merancang, memprogram, merawat, dan mengoperasikan komputer dengan tujuan yang jelas dan beretika.</p>
          </div>
        </div>

        <div class="callout">
          <div class="callout-title">💡 Mengapa Ketiganya Tidak Bisa Dipisahkan?</div>
          Membeli laptop mahal (<strong>Hardware</strong>) tanpa sistem operasi atau aplikasi (<strong>Software</strong>) menjadikannya sekadar benda mati. Program secanggih apa pun (<strong>Software</strong>) tidak bisa berjalan tanpa mesinnya (<strong>Hardware</strong>). Dan keduanya tetap diam menunggu perintah dari manusia (<strong>Brainware</strong>).
        </div>
      `
    },

    // ==================== 2. TAB INTERAKTIF: BEDAH KOMPONEN ====================
    {
      type: 'tabs',
      title: '2. Bedah Tuntas Komponen Sistem Komputer',
      intro: 'Klik setiap tab di bawah ini untuk mempelajari materi inti secara bertahap dan terstruktur.',
      tabs: [
        {
          label: '🔌 Hardware & Fungsi Ganda',
          content: `
            <p>Berdasarkan perannya terhadap aliran data, perangkat keras dibagi menjadi <strong>Input</strong>, <strong>Output</strong>, <strong>Pemroses/Penyimpan</strong>, serta <strong>Perangkat Fungsi Ganda</strong>:</p>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Kelompok</th>
                    <th>Fungsi Utama</th>
                    <th>Contoh Perangkat</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Input Device</strong></td>
                    <td>Memasukkan data atau perintah dari manusia ke komputer.</td>
                    <td>Keyboard, Mouse, Touchpad, Microphone, Scanner, Webcam.</td>
                  </tr>
                  <tr>
                    <td><strong>Output Device</strong></td>
                    <td>Menampilkan atau mengeluarkan hasil pengolahan komputer.</td>
                    <td>Monitor, Printer, Speaker, Earphone, Proyektor.</td>
                  </tr>
                  <tr>
                    <td><strong>Fungsi Ganda (I/O)</strong></td>
                    <td>Dapat menerima masukan <em>sekaligus</em> mengeluarkan hasil.</td>
                    <td><strong>Layar Sentuh (Touchscreen)</strong>, <strong>Headset + Mic</strong>, <strong>Printer All-in-One</strong>, <strong>Flashdisk</strong>.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="callout callout-moss">
              <div class="callout-title">🔍 Cek Detail Perangkat Fungsi Ganda</div>
              <ul>
                <li><strong>Touchscreen HP/Tablet:</strong> Menerima ketukan jari (<em>Input</em>) sekaligus menampilkan layar visual (<em>Output</em>).</li>
                <li><strong>Headset dengan Mikrofon:</strong> Menangkap suara kita (<em>Input</em>) sekaligus memutar suara ke telinga (<em>Output</em>).</li>
                <li><strong>Printer All-in-One:</strong> Memindai kertas menjadi file digital (<em>Input</em>) sekaligus mencetak ke kertas (<em>Output</em>).</li>
              </ul>
            </div>
          `
        },
        {
          label: '⚡ CPU, RAM & Storage',
          content: `
            <p>Di dalam badan utama komputer (<em>System Unit / Casing</em>), terdapat tiga komponen penentu kecepatan dan daya simpan komputer:</p>
            <div class="compare-grid">
              <div class="compare-card">
                <h4>🧠 CPU (Otak Pemroses)</h4>
                <p><em>Central Processing Unit</em> bertugas menghitung operasi matematika/logika (ALU) dan mengendalikan seluruh perintah (CU). Semakin cepat CPU, semakin sigap komputer bekerja.</p>
              </div>
              <div class="compare-card accent-rosy">
                <h4>🪑 RAM (Meja Belajar)</h4>
                <p><strong>Ingatan jangka pendek (<em>Volatile</em>).</strong> Menampung aplikasi yang <em>sedang</em> dibuka. Makin luas meja, makin banyak aplikasi bisa dibuka serentak. <strong>Saat listrik mati, isinya hilang!</strong></p>
              </div>
              <div class="compare-card accent-moss">
                <h4>🗄️ Storage (Lemari Arsip)</h4>
                <p><strong>Ingatan jangka panjang (<em>Non-volatile</em>).</strong> Menyimpan sistem operasi, tugas, dan foto secara permanen. Meskipun komputer mati, data di lemari tetap aman.</p>
              </div>
            </div>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Jenis Storage</th>
                    <th>Cara Kerja</th>
                    <th>Kecepatan & Ketahanan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>HDD (Hard Disk Drive)</strong></td>
                    <td>Piringan cakram magnetik yang berputar mekanis.</td>
                    <td>Lebih lambat; rentan rusak bila terjatuh saat menyala.</td>
                  </tr>
                  <tr>
                    <td><strong>SSD (Solid State Drive)</strong></td>
                    <td>Chip memori elektronik tanpa bagian bergerak.</td>
                    <td>Sangat cepat (booting hitungan detik), hemat daya, tahan guncangan.</td>
                  </tr>
                  <tr>
                    <td><strong>Flashdisk / MicroSD</strong></td>
                    <td>Chip penyimpanan portabel berukuran ringkas.</td>
                    <td>Praktis dibawa untuk memindahkan file antarperangkat.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          label: '💿 Sistem Operasi vs Aplikasi',
          content: `
            <p>Perangkat lunak terbagi dua kelompok besar yang bekerja saling melengkapi:</p>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Aspek</th>
                    <th>Sistem Operasi (OS)</th>
                    <th>Perangkat Lunak Aplikasi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Analogi</strong></td>
                    <td>Polisi Lalu Lintas / Bangunan Rumah.</td>
                    <td>Perabotan di dalam rumah (kompor, meja, rak buku).</td>
                  </tr>
                  <tr>
                    <td><strong>Peran Utama</strong></td>
                    <td>Mengelola <em>hardware</em>, menyediakan antarmuka dasar, dan menjadi landasan semua aplikasi.</td>
                    <td>Membantu tugas spesifik pengguna (mengetik, menghitung, presentasi, menjelajah web).</td>
                  </tr>
                  <tr>
                    <td><strong>Ketergantungan</strong></td>
                    <td><strong>Wajib ada pertama kali.</strong> Tanpa OS, komputer tidak bisa dipakai.</td>
                    <td>Opsional sesuai kebutuhan; baru bisa dipasang setelah ada OS.</td>
                  </tr>
                  <tr>
                    <td><strong>Contoh</strong></td>
                    <td>Windows, macOS, Linux (PC); Android, iOS (HP).</td>
                    <td>Google Docs, Google Sheets, Google Slides, Chrome, Canva.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="callout callout-midnight">
              <div class="callout-title">🔧 Mengenal Driver</div>
              Saat kamu mencolokkan printer baru ke laptop, OS membutuhkan <strong>Driver</strong>—perangkat lunak penerjemah kecil agar Sistem Operasi bisa mengenali dan memberi perintah ke <em>hardware</em> baru tersebut.
            </div>
          `
        },
        {
          label: '👩‍💻 Profesi Brainware & Adab',
          content: `
            <p>Setiap manusia yang berinteraksi dengan komputer adalah <em>Brainware</em>, namun keahlian dan perannya berbeda-beda:</p>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Profesi Brainware</th>
                    <th>Tugas Utama</th>
                    <th>Contoh Nyata</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Operator</strong></td>
                    <td>Menggunakan aplikasi yang sudah tersedia untuk pekerjaan rutin.</td>
                    <td>Siswa mengetik tugas di Google Docs, kasir toko, staf TU menginput absen.</td>
                  </tr>
                  <tr>
                    <td><strong>Programmer</strong></td>
                    <td>Menulis kode pemrograman untuk menciptakan & mengembangkan aplikasi.</td>
                    <td>Pembuat aplikasi belajar, pengembang gim edukasi, pembuat website.</td>
                  </tr>
                  <tr>
                    <td><strong>System Analyst</strong></td>
                    <td>Menganalisis kebutuhan pengguna dan merancang arsitektur sistem sebelum dibuat programmer.</td>
                    <td>Perancang alur sistem rapor digital sekolah atau sistem rumah sakit.</td>
                  </tr>
                  <tr>
                    <td><strong>Technician (Teknisi)</strong></td>
                    <td>Merakit, merawat, dan memperbaiki kerusakan fisik <em>hardware</em> atau jaringan.</td>
                    <td>Teknisi servis laptop dan pengelola jaringan lab komputer.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="callout">
              <div class="callout-title">🕌 Adab Sebagai Khalifah Digital</div>
              Gunakan ilmu dan perangkat komputer untuk menuntut ilmu serta menebar manfaat. Hindari <em>cyberbullying</em>, jangan menyebarkan hoaks, dan jaga kesehatan mata serta waktu istirahatmu.
            </div>
          `
        }
      ]
    },

    // ==================== 3. SIMULATOR INTERAKTIF SIKLUS IPO-S ====================
    {
      type: 'interactive',
      title: '3. Simulator Interaktif: Siklus Kerja Komputer (IPO-S)',
      intro: 'Pilih salah satu kasus di bawah ini, lalu klik tombol tahapan satu per satu untuk melihat bagaimana data mengalir dari Input, Process, Storage, hingga Output!',
      html: `
        <div id="ipos-scenarios" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">
          <button class="tab-btn active" data-sc="hitung">🧮 Kasus 1: Menghitung 125 × 8</button>
          <button class="tab-btn" data-sc="padam">⚡ Kasus 2: Mengetik Lalu Listrik Padam</button>
          <button class="tab-btn" data-sc="simpan">💾 Kasus 3: Mengetik & Klik Save</button>
        </div>

        <div id="ipos-stages" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-bottom:16px;">
          <button class="sim-stage-btn" data-step="0" style="padding:14px 10px;border-radius:12px;border:2px solid var(--midnight-green);background:var(--beige-card);cursor:pointer;font-family:inherit;font-weight:700;color:var(--dark-green);transition:all 0.2s;">
            <div style="font-size:24px;">⌨️</div>
            <div>1. INPUT</div>
          </button>
          <button class="sim-stage-btn" data-step="1" style="padding:14px 10px;border-radius:12px;border:2px solid rgba(16,86,102,0.3);background:var(--beige-card);cursor:pointer;font-family:inherit;font-weight:700;color:var(--dark-green);transition:all 0.2s;">
            <div style="font-size:24px;">⚙️</div>
            <div>2. PROCESS</div>
          </button>
          <button class="sim-stage-btn" data-step="2" style="padding:14px 10px;border-radius:12px;border:2px solid rgba(16,86,102,0.3);background:var(--beige-card);cursor:pointer;font-family:inherit;font-weight:700;color:var(--dark-green);transition:all 0.2s;">
            <div style="font-size:24px;">💾</div>
            <div>3. STORAGE</div>
          </button>
          <button class="sim-stage-btn" data-step="3" style="padding:14px 10px;border-radius:12px;border:2px solid rgba(16,86,102,0.3);background:var(--beige-card);cursor:pointer;font-family:inherit;font-weight:700;color:var(--dark-green);transition:all 0.2s;">
            <div style="font-size:24px;">🖥️</div>
            <div>4. OUTPUT</div>
          </button>
        </div>

        <div id="ipos-detail" style="background:var(--beige-card);border-left:5px solid var(--midnight-green);border-radius:12px;padding:16px 18px;margin-bottom:14px;"></div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <button id="ipos-prev" class="btn-outline">← Tahap Sebelumnya</button>
          <span id="ipos-counter" style="font-size:13px;font-weight:700;color:var(--midnight-green);">Tahap 1 / 4</span>
          <button id="ipos-next" class="btn-primary">Tahap Berikutnya →</button>
        </div>
      `,
      onMount(el) {
        const scenarios = {
          hitung: [
            {
              judul: 'Tahap 1 — INPUT (Masukan)',
              alat: 'Keyboard / Mouse',
              isi: 'Brainware menekan tombol angka <strong>125 × 8 =</strong> pada aplikasi kalkulator. Sinyal ketukan tombol dikirim masuk ke sistem komputer sebagai data mentah.'
            },
            {
              judul: 'Tahap 2 — PROCESS (Pemrosesan)',
              alat: 'CPU + RAM',
              isi: '<strong>RAM</strong> menampung sementara angka 125 dan 8 agar cepat diakses. Lalu bagian ALU di dalam <strong>CPU</strong> menghitung perkalian hingga menemukan hasil <strong>1000</strong>.'
            },
            {
              judul: 'Tahap 3 — STORAGE (Penyimpanan)',
              alat: 'SSD / HDD (Opsional)',
              isi: 'Untuk hitungan cepat di kalkulator, hasil biasanya belum perlu disimpan permanen ke <strong>Storage</strong>, kecuali kamu menyalin hasilnya ke dokumen dan menekan tombol <em>Save</em>.'
            },
            {
              judul: 'Tahap 4 — OUTPUT (Keluaran)',
              alat: 'Monitor',
              isi: 'Angka hasil <strong>1000</strong> dikirim ke layar <strong>Monitor</strong> agar bisa langsung dilihat dan dibaca oleh pengguna.'
            }
          ],
          padam: [
            {
              judul: 'Tahap 1 — INPUT (Masukan)',
              alat: 'Keyboard',
              isi: 'Fatimah mengetik rangkuman Informatika sepanjang 2 halaman di aplikasi pengolah kata luring (<em>offline</em>) di komputer lab.'
            },
            {
              judul: 'Tahap 2 — PROCESS (Masukan ke RAM)',
              alat: 'CPU + RAM (Volatile)',
              isi: 'Selama diketik dan <strong>belum menekan tombol Save</strong>, seluruh huruf yang sudah diketik hanya tersimpan sementara di atas "meja kerja" <strong>RAM</strong>.'
            },
            {
              judul: 'Tahap 3 — STORAGE (BELUM TERSIMPAN!)',
              alat: 'SSD / HDD Kosong',
              isi: '⚠️ <strong>Tiba-tiba listrik padam!</strong> Karena data belum dipindahkan ke lemari arsip <strong>Storage</strong>, aliran listrik ke RAM terputus sehingga isi RAM langsung terhapus bersih.'
            },
            {
              judul: 'Tahap 4 — OUTPUT (Saat Dinyalakan Lagi)',
              alat: 'Monitor',
              isi: 'Saat komputer hidup kembali, layar <strong>Monitor</strong> menampilkan dokumen kosong. Pelajaran penting: selalu tekan <strong>Ctrl + S</strong> secara berkala atau gunakan <strong>Google Docs</strong> yang punya fitur <em>Auto-Save</em>!'
            }
          ],
          simpan: [
            {
              judul: 'Tahap 1 — INPUT (Masukan)',
              alat: 'Keyboard & Mouse',
              isi: 'Siswa mengetik surat izin sekolah, lalu mengklik menu <strong>File → Save</strong> (atau menekan <code>Ctrl + S</code>).'
            },
            {
              judul: 'Tahap 2 — PROCESS (Pemrosesan)',
              alat: 'CPU + RAM + Sistem Operasi',
              isi: '<strong>CPU</strong> dan <strong>Sistem Operasi</strong> membungkus teks yang sedang berada di <strong>RAM</strong> menjadi format file dokumen siap simpan.'
            },
            {
              judul: 'Tahap 3 — STORAGE (Tersimpan Permanen!)',
              alat: 'SSD / Harddisk / Cloud',
              isi: '✅ Data ditulis secara permanen ke dalam <strong>SSD/HDD</strong> (bersifat <em>Non-volatile</em>). Meskipun komputer dimatikan hari ini, file tetap aman dibuka besok.'
            },
            {
              judul: 'Tahap 4 — OUTPUT (Keluaran)',
              alat: 'Monitor & Printer',
              isi: 'Layar <strong>Monitor</strong> menampilkan tanda dokumen tersimpan, dan saat dicetak, <strong>Printer</strong> mengeluarkan surat rapi di atas kertas.'
            }
          ]
        };

        let activeSc = 'hitung';
        let step = 0;

        const scBtns = el.querySelectorAll('#ipos-scenarios .tab-btn');
        const stageBtns = el.querySelectorAll('.sim-stage-btn');
        const detailBox = el.querySelector('#ipos-detail');
        const counter = el.querySelector('#ipos-counter');
        const prevBtn = el.querySelector('#ipos-prev');
        const nextBtn = el.querySelector('#ipos-next');

        function render() {
          const data = scenarios[activeSc][step];
          stageBtns.forEach((btn, idx) => {
            if (idx === step) {
              btn.style.background = 'var(--midnight-green)';
              btn.style.color = 'var(--beige)';
              btn.style.borderColor = 'var(--rosy-brown)';
              btn.style.transform = 'translateY(-3px)';
            } else {
              btn.style.background = 'var(--beige-card)';
              btn.style.color = 'var(--dark-green)';
              btn.style.borderColor = 'rgba(16,86,102,0.3)';
              btn.style.transform = 'none';
            }
          });

          detailBox.innerHTML = `
            <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
              <strong style="font-size:16px;color:var(--midnight-green);">${data.judul}</strong>
              <span class="badge badge-sem">Perangkat: ${data.alat}</span>
            </div>
            <p style="margin:0;">${data.isi}</p>
          `;

          counter.textContent = `Tahap ${step + 1} / 4`;
          prevBtn.disabled = step === 0;
          nextBtn.disabled = step === 3;
          prevBtn.style.opacity = step === 0 ? '0.45' : '1';
          nextBtn.style.opacity = step === 3 ? '0.45' : '1';
        }

        scBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            scBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            activeSc = btn.dataset.sc;
            step = 0;
            render();
          });
        });

        stageBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            step = Number(btn.dataset.step);
            render();
          });
        });

        prevBtn.addEventListener('click', () => {
          if (step > 0) {
            step--;
            render();
          }
        });

        nextBtn.addEventListener('click', () => {
          if (step < 3) {
            step++;
            render();
          }
        });

        render();
      }
    },

    // ==================== 4. MINI-GAME PILAH CEPAT ====================
    {
      type: 'interactive',
      title: '4. Tantangan Pilah Cepat: Masuk Kategori Mana?',
      intro: 'Uji ketajamanmu! Setiap kartu di bawah ini menampilkan satu benda atau peran. Klik kategori yang paling tepat.',
      html: `
        <div id="sort-game" style="text-align:center;">
          <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:var(--midnight-green);margin-bottom:12px;">
            <span id="sg-progress">Kartu 1 / 8</span>
            <span id="sg-score">Skor: 0</span>
          </div>
          <div id="sg-card" style="background:linear-gradient(135deg,var(--dark-green),var(--midnight-green));color:var(--beige);padding:24px 20px;border-radius:16px;margin-bottom:16px;border-bottom:4px solid var(--rosy-brown);">
            <div id="sg-icon" style="font-size:38px;margin-bottom:6px;"></div>
            <div id="sg-name" style="font-size:20px;font-weight:800;"></div>
            <div id="sg-clue" style="font-size:13px;opacity:0.85;margin-top:4px;"></div>
          </div>
          <div id="sg-btns" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:9px;margin-bottom:12px;"></div>
          <div id="sg-fb" style="min-height:24px;font-size:13.5px;font-weight:600;"></div>
        </div>
      `,
      onMount(el) {
        const categories = [
          'Input Device',
          'Output Device',
          'Fungsi Ganda (I/O)',
          'Process / Storage',
          'Software',
          'Brainware'
        ];

        const items = [
          { icon: '📱', name: 'Layar Sentuh (Touchscreen)', clue: 'Bisa disentuh jari sekaligus menampilkan gambar', cat: 'Fungsi Ganda (I/O)' },
          { icon: '🪟', name: 'Microsoft Windows 11', clue: 'Mengatur seluruh kerja hardware komputer', cat: 'Software' },
          { icon: '👩‍💻', name: 'Programmer', clue: 'Menulis kode program untuk membuat aplikasi', cat: 'Brainware' },
          { icon: '🎙️', name: 'Microphone', clue: 'Memasukkan gelombang suara ke komputer', cat: 'Input Device' },
          { icon: '⚡', name: 'RAM (Random Access Memory)', clue: 'Menyimpan data sementara saat aplikasi aktif', cat: 'Process / Storage' },
          { icon: '🖨️', name: 'Printer All-in-One', clue: 'Bisa memindai dokumen sekaligus mencetak kertas', cat: 'Fungsi Ganda (I/O)' },
          { icon: '📽️', name: 'Proyektor Kelas', clue: 'Memancarkan tampilan layar laptop ke papan tulis', cat: 'Output Device' },
          { icon: '🛠️', name: 'Teknisi Komputer', clue: 'Memperbaiki kerusakan fisik laptop di bengkel IT', cat: 'Brainware' }
        ];

        let idx = 0;
        let score = 0;
        let locked = false;

        const progEl = el.querySelector('#sg-progress');
        const scoreEl = el.querySelector('#sg-score');
        const iconEl = el.querySelector('#sg-icon');
        const nameEl = el.querySelector('#sg-name');
        const clueEl = el.querySelector('#sg-clue');
        const btnsEl = el.querySelector('#sg-btns');
        const fbEl = el.querySelector('#sg-fb');

        function renderItem() {
          if (idx >= items.length) {
            el.querySelector('#sort-game').innerHTML = `
              <div style="padding:18px 10px;">
                <div style="font-size:44px;margin-bottom:8px;">🎯</div>
                <h3>Selesai! Kamu benar ${score} dari ${items.length} kartu.</h3>
                <p style="margin:8px 0 16px;">${score === items.length ? 'Sempurna! Semua kategori sudah kamu kuasai.' : 'Bagus! Coba mainkan ulang sampai dapat nilai sempurna.'}</p>
                <button class="btn-primary" id="sg-restart">🔄 Main Lagi</button>
              </div>
            `;
            el.querySelector('#sg-restart').addEventListener('click', () => {
              idx = 0;
              score = 0;
              location.reload; // tidak reload halaman, cukup re-mount konten
              resetGame();
            });
            return;
          }

          locked = false;
          const item = items[idx];
          progEl.textContent = `Kartu ${idx + 1} / ${items.length}`;
          scoreEl.textContent = `Skor: ${score}`;
          iconEl.textContent = item.icon;
          nameEl.textContent = item.name;
          clueEl.textContent = item.clue;
          fbEl.innerHTML = '';

          btnsEl.innerHTML = categories
            .map(
              (c) => `<button class="quiz-opt" style="text-align:center;" data-cat="${c}">${c}</button>`
            )
            .join('');

          btnsEl.querySelectorAll('button').forEach((b) => {
            b.addEventListener('click', () => {
              if (locked) return;
              locked = true;
              const chosen = b.dataset.cat;
              if (chosen === item.cat) {
                score++;
                b.classList.add('correct');
                fbEl.innerHTML = `<span style="color:var(--dark-green);">✅ Benar! <strong>${item.name}</strong> termasuk <strong>${item.cat}</strong>.</span>`;
              } else {
                b.classList.add('wrong');
                btnsEl.querySelector(`[data-cat="${item.cat}"]`).classList.add('correct');
                fbEl.innerHTML = `<span style="color:#a94438;">❌ Kurang tepat. Jawaban yang benar: <strong>${item.cat}</strong>.</span>`;
              }
              scoreEl.textContent = `Skor: ${score}`;
              setTimeout(() => {
                idx++;
                renderItem();
              }, 1250);
            });
          });
        }

        function resetGame() {
          el.innerHTML = `
            <div id="sort-game" style="text-align:center;">
              <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:var(--midnight-green);margin-bottom:12px;">
                <span id="sg-progress"></span>
                <span id="sg-score"></span>
              </div>
              <div id="sg-card" style="background:linear-gradient(135deg,var(--dark-green),var(--midnight-green));color:var(--beige);padding:24px 20px;border-radius:16px;margin-bottom:16px;border-bottom:4px solid var(--rosy-brown);">
                <div id="sg-icon" style="font-size:38px;margin-bottom:6px;"></div>
                <div id="sg-name" style="font-size:20px;font-weight:800;"></div>
                <div id="sg-clue" style="font-size:13px;opacity:0.85;margin-top:4px;"></div>
              </div>
              <div id="sg-btns" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:9px;margin-bottom:12px;"></div>
              <div id="sg-fb" style="min-height:24px;font-size:13.5px;font-weight:600;"></div>
            </div>
          `;
          window.MATERI_DATA['k7-sistem-komputer'].blocks[3].onMount(el);
        }

        renderItem();
      }
    },

    // ==================== 5. FLASHCARDS 3D ISTILAH KUNCI ====================
    {
      type: 'flashcards',
      title: '5. Kartu Hafalan 3D (Klik untuk Membalik)',
      intro: 'Klik setiap kartu untuk mengecek apakah ingatanmu tentang istilah penting Sistem Komputer sudah tepat.',
      cards: [
        {
          icon: '🧠',
          front: 'CPU',
          back: '<strong>Central Processing Unit</strong> — Chip kecil "otak komputer" yang menghitung dan menjalankan semua instruksi program.'
        },
        {
          icon: '🪑',
          front: 'RAM (Volatile)',
          back: 'Memori sementara seperti <strong>meja belajar</strong>. Menyimpan aplikasi aktif, tetapi isinya hilang saat listrik mati.'
        },
        {
          icon: '🗄️',
          front: 'SSD vs HDD',
          back: '<strong>SSD</strong> memakai chip elektronik (sangat cepat & tahan guncangan), sedangkan <strong>HDD</strong> memakai piringan cakram berputar.'
        },
        {
          icon: '🚦',
          front: 'Sistem Operasi (OS)',
          back: 'Perangkat lunak utama ("polisi lalu lintas") yang mengelola hardware dan menjadi landasan berjalannya aplikasi.'
        },
        {
          icon: '🔧',
          front: 'Driver',
          back: 'Perangkat lunak penerjemah kecil agar Sistem Operasi bisa mengenali dan mengendalikan hardware baru (seperti printer).'
        },
        {
          icon: '🔄',
          front: 'Siklus IPO-S',
          back: 'Urutan kerja komputer: <strong>Input</strong> (Masuk) → <strong>Process</strong> (Olah) → <strong>Storage</strong> (Simpan) → <strong>Output</strong> (Keluar).'
        }
      ]
    },

    // ==================== 6. AKORDEON MISKONSEPSI & AKTIVITAS ====================
    {
      type: 'accordion',
      title: '6. Miskonsepsi yang Sering Terjadi & Aktivitas Kelas',
      intro: 'Klik setiap kotak untuk membuka fakta pelurusan atau panduan aktivitas belajar.',
      items: [
        {
          title: '❌ Miskonsepsi: "Kotak besar di samping layar komputer meja itu adalah CPU!"',
          content:
            '✅ <strong>Faktanya:</strong> Kotak besar itu bernama <strong>System Unit / Casing</strong>. Di dalamnya ada Motherboard, Power Supply, RAM, Storage, dan satu keping chip kecil persegi yang barulah merupakan <strong>CPU</strong> sesungguhnya.'
        },
        {
          title: '❌ Miskonsepsi: "Komputer spek tinggi tanpa OS tetap bisa dipakai mengetik Word."',
          content:
            '✅ <strong>Faktanya:</strong> Tidak bisa! Aplikasi pengolah kata membutuhkan <strong>Sistem Operasi</strong> terlebih dahulu sebagai fondasi agar perangkat keras dan layar antarmuka dapat berjalan.'
        },
        {
          title: '💻 Aktivitas Lab (Plugged): Cek "Jeroan" Komputer atau HP-mu',
          content:
            'Pada komputer Windows, klik kanan <strong>This PC → Properties</strong> (atau <strong>Settings → System → About</strong>). Pada HP Android, buka <strong>Setelan → Tentang Ponsel</strong>. Catat di bukumu: (1) Nama & Versi Sistem Operasi, (2) Merek CPU/Prosesor, (3) Kapasitas RAM, dan (4) Kapasitas Storage.'
        }
      ]
    },

    // ==================== 7. KUIS EVALUASI OTOMATIS ====================
    {
      type: 'quiz',
      title: '7. Kuis Uji Pemahaman Bab I (8 Soal)',
      intro: 'Pilih jawaban paling tepat! Skor akhir dan pembahasan akan langsung muncul otomatis.',
      questions: [
        {
          question:
            'Ayah membeli printer baru dan sudah menyambungkan kabel listrik serta kabel USB ke laptop. Namun saat hendak mencetak, muncul peringatan bahwa program penghubung printer belum terpasang. Komponen sistem komputer apakah yang belum lengkap?',
          options: [
            'Hardware, karena kabel USB kurang panjang',
            'Software, khususnya driver penerjemah antara OS dan printer',
            'Brainware, karena ayah belum menekan tombol Power',
            'Storage, karena printer tidak memiliki RAM'
          ],
          answer: 1,
          explanation:
            'Hardware (laptop & printer) serta Brainware (ayah) sudah lengkap, tetapi komputer membutuhkan perangkat lunak (driver) agar Sistem Operasi mengenali dan bisa mengendalikan printer.'
        },
        {
          question:
            'Saat asyik mengetik tugas di komputer lab tanpa menekan tombol Save, tiba-tiba listrik padam. Saat dinyalakan kembali, ketikan hilang. Hal ini terjadi karena selama diketik, data baru berada di...',
          options: ['SSD (Non-volatile)', 'Flashdisk', 'RAM (Volatile)', 'Monitor'],
          answer: 2,
          explanation:
            'RAM bersifat volatile (sementara) dan bergantung pada aliran listrik. Data baru aman permanen setelah disimpan (Save) ke media Storage (SSD/HDD).'
        },
        {
          question:
            'Manakah pasangan perangkat keras berikut yang KEDUANYA memiliki fungsi ganda (Input sekaligus Output)?',
          options: [
            'Keyboard dan Speaker',
            'Layar Sentuh (Touchscreen) dan Headset dengan Mikrofon',
            'Scanner dan Proyektor',
            'Mouse dan Monitor CRT'
          ],
          answer: 1,
          explanation:
            'Touchscreen menerima sentuhan jari (Input) sekaligus menampilkan gambar (Output), sedangkan Headset menangkap suara lewat mic (Input) sekaligus memutar suara ke telinga (Output).'
        },
        {
          question:
            'Di sebuah sekolah, Pak Budi merancang alur sistem rapor digital, Ibu Rina menulis kode aplikasinya, dan Bu Sari menginput nilai siswa setiap semester. Urutan peran Brainware Pak Budi, Ibu Rina, dan Bu Sari adalah...',
          options: [
            'Operator – Teknisi – Programmer',
            'System Analyst – Programmer – Operator',
            'Programmer – System Analyst – Teknisi',
            'Teknisi – Operator – System Analyst'
          ],
          answer: 1,
          explanation:
            'Perancang sistem = System Analyst, penulis kode aplikasi = Programmer, dan pengguna rutin aplikasi = Operator.'
        },
        {
          question:
            'Mengapa laptop yang menggunakan penyimpanan SSD terasa jauh lebih cepat saat dinyalakan (booting) dibanding laptop lama yang memakai HDD?',
          options: [
            'Karena SSD memakai piringan cakram yang berputar dua kali lebih cepat',
            'Karena SSD memakai chip memori elektronik tanpa bagian mekanis yang berputar',
            'Karena SSD menggantikan fungsi CPU dan RAM sekaligus',
            'Karena SSD tidak memerlukan Sistem Operasi'
          ],
          answer: 1,
          explanation:
            'SSD (Solid State Drive) menyimpan data pada chip elektronik sehingga akses datanya sangat cepat dan tahan guncangan, berbeda dengan HDD yang memakai piringan magnetik berputar.'
        },
        {
          question:
            'Sebuah laptop memiliki CPU terbaru, RAM 16 GB, dan SSD 512 GB, tetapi belum diinstal Sistem Operasi sama sekali. Apa yang terjadi saat tombol Power ditekan?',
          options: [
            'Laptop langsung membuka Google Chrome otomatis',
            'Laptop hanya menampilkan pesan kesalahan sistem tidak ditemukan dan belum bisa dipakai menjalankan aplikasi',
            'Laptop tetap bisa digunakan untuk mengetik di Microsoft Word',
            'RAM otomatis berubah menjadi Sistem Operasi'
          ],
          answer: 1,
          explanation:
            'Sistem Operasi adalah fondasi utama yang wajib ada pertama kali agar hardware dapat dikelola dan antarmuka serta aplikasi bisa dijalankan.'
        },
        {
          question:
            'Urutan siklus pengolahan data (IPO-S) saat kamu merekam suara di aplikasi perekam, menyimpannya ke folder, lalu memutarnya kembali adalah...',
          options: [
            'Output → Process → Input → Storage',
            'Storage → Output → Input → Process',
            'Input (Mic) → Process (CPU/RAM) → Storage (SSD) → Output (Speaker)',
            'Process → Input → Output → Storage'
          ],
          answer: 2,
          explanation:
            'Suara masuk melalui Microphone (Input), diolah CPU & RAM (Process), disimpan menjadi file di SSD (Storage), lalu diperdengarkan lewat Speaker (Output).'
        },
        {
          question:
            'Sebagai seorang Brainware yang menerapkan adab digital Islami, sikap manakah yang paling mencerminkan tanggung jawab sebagai khalifah digital?',
          options: [
            'Membagikan rumor teman di grup kelas agar ramai dibicarakan',
            'Menggunakan komputer untuk belajar, berkarya positif, dan menjaga kesehatan mata saat menatap layar',
            'Menghapus file tugas teman di komputer lab agar penyimpanan lega',
            'Bermain gim daring sampai larut malam hingga melalaikan waktu ibadah'
          ],
          answer: 1,
          explanation:
            'Brainware yang beradab memanfaatkan teknologi untuk hal bermanfaat, menghormati hak orang lain, serta menjaga amanah kesehatan tubuh dan waktu.'
        }
      ]
    }
  ]
};
