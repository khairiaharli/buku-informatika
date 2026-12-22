window.MATERI_DATA['k7-internet'] = {
  judul: 'BAB III: Internet, IoT & Mesin Pencari',
  elemen: 'Literasi Digital',
  tujuan:
    'Membedakan jaringan lokal (LAN) dan internet, menganalisis infrastruktur fisik serta penyebab gangguan internet, memahami evolusi 1G–5G, IP Address dan DNS, membedakan Web Browser dan Search Engine, menjelaskan 4 komponen serta keamanan IoT, dan menerapkan teknik pencarian efektif serta sikap kritis terhadap AI.',

  blocks: [
    // ==================== 1. PEMANTIK, PETA KONSEP & LAN VS INTERNET ====================
    {
      type: 'html',
      title: '1. Pemantik: Mengapa Internet Bisa Mati Saat Kabel Laut Putus?',
      content: `
        <p><em>Bismillahirrahmaanirrahiim.</em> Pernahkah kamu mengirim pesan ke teman di kota lain atau menonton video pembelajaran di HP, lalu semuanya muncul dalam hitungan detik? Namun suatu hari, koneksi internet melambat serentak dan muncul berita: <em>"Gangguan internet akibat putusnya kabel bawah laut."</em></p>
        <p>Sekilas terdengar aneh—kita memakai HP tanpa kabel sama sekali, lalu apa hubungannya dengan kabel di dasar laut? Di bab ini kita akan membongkar wujud fisik internet, mengenal benda pintar (<strong>IoT</strong>), hingga menguasai cara mencari ilmu yang tepat di mesin pencari dan AI.</p>

        <div class="mermaid" style="text-align:center;margin:16px 0;">
          flowchart TD
            A["Internet & Literasi Pencarian"] --> B["Jaringan & Infrastruktur"]
            A --> C["Pengalamatan & Akses Web"]
            A --> D["Internet of Things (IoT)"]
            A --> E["Pencarian Cerdas & Era AI"]
            B --> B1["LAN vs Internet & 1G-5G"]
            C --> C1["IP, DNS, Browser vs Search Engine"]
            D --> D1["4 Komponen & Keamanan Privasi"]
            E --> E1["Operator Pencarian & Prompting"]
        </div>

        <h3 style="margin:18px 0 10px;color:var(--dark-green);">Jaringan Lokal (LAN) vs Internet</h3>
        <p><strong>Jaringan komputer</strong> adalah dua atau lebih perangkat yang saling terhubung (lewat kabel atau nirkabel) untuk bertukar data. Berdasarkan luas jangkauannya, kenali perbedaan dua skala paling penting ini:</p>

        <div class="compare-grid">
          <div class="compare-card">
            <h4>🏫 Jaringan Lokal (LAN)</h4>
            <ul>
              <li><strong>Jangkauan:</strong> Sempit/terbatas (1 ruang lab, rumah, atau gedung sekolah).</li>
              <li><strong>Pengelola:</strong> Mandiri oleh pihak sekolah atau pemilik rumah.</li>
              <li><strong>Keunggulan:</strong> Sangat cepat, stabil, tanpa kuota bulanan untuk transfer lokal.</li>
              <li><strong>Contoh:</strong> Berbagi <em>printer</em> di lab sekolah atau ujian lewat <em>server</em> lokal meski internet padam.</li>
            </ul>
          </div>
          <div class="compare-card accent-moss">
            <h4>🌍 Internet (Interconnected Network)</h4>
            <ul>
              <li><strong>Jangkauan:</strong> Global, menyatukan jutaan jaringan LAN, MAN (antar-gedung sekota), dan WAN (lintas pulau/negara).</li>
              <li><strong>Pengelola:</strong> Dikelola bersama oleh berbagai penyedia layanan dunia.</li>
              <li><strong>Syarat Akses:</strong> Memerlukan langganan paket data seluler atau Wi-Fi ke ISP.</li>
              <li><strong>Contoh:</strong> Membuka YouTube, mencari materi di Google, mengirim email, rapat daring.</li>
            </ul>
          </div>
        </div>
      `
    },

    // ==================== 2. TAB INTERAKTIF: BEDAH MATERI INTI ====================
    {
      type: 'tabs',
      title: '2. Bedah Tuntas Materi Internet, IoT & Pencarian',
      intro: 'Klik keempat tab di bawah ini secara berurutan untuk menguasai seluruh konsep inti bab ini.',
      tabs: [
        {
          label: '🌐 Infrastruktur & 1G–5G',
          content: `
            <p>Lebih dari <strong>95% lalu lintas internet dunia</strong> tidak melayang di satelit, melainkan mengalir melalui <strong>kabel serat optik (<em>fiber optic</em>)</strong> di darat dan dasar samudra dalam bentuk pulsa cahaya!</p>

            <div class="callout callout-midnight">
              <div class="callout-title">📍 Urutan 5 Stasiun Perjalanan Data Internet</div>
              <strong>1. Pusat Data (Server)</strong> → <strong>2. Kabel Fiber Optik Bawah Laut</strong> → <strong>3. ISP</strong> (Telkomsel, IndiHome, XL, dll.) → <strong>4. Pemancar Akhir</strong> (Menara BTS / Router Wi-Fi) → <strong>5. Perangkat Pengguna (HP/Laptop)</strong>.
            </div>

            <h4 style="margin:14px 0 8px;">Perbedaan Pemancar Akhir: Menara BTS vs Router Wi-Fi</h4>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Aspek</th>
                    <th>Menara BTS (Seluler)</th>
                    <th>Router Wi-Fi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Jenis Koneksi</strong></td>
                    <td>Sinyal seluler / kuota data (3G, 4G, 5G).</td>
                    <td>Sinyal nirkabel lokal (Wi-Fi).</td>
                  </tr>
                  <tr>
                    <td><strong>Jangkauan</strong></td>
                    <td>Luas (ratusan meter hingga beberapa kilometer di luar ruangan).</td>
                    <td>Terbatas (±10–30 meter di dalam rumah, kelas, atau gedung).</td>
                  </tr>
                  <tr>
                    <td><strong>Mobilitas</strong></td>
                    <td>Tetap tersambung saat berpindah tempat/di kendaraan.</td>
                    <td>Hanya aktif selama berada di dekat area <em>router</em>.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 style="margin:16px 0 8px;">Transformasi Jaringan Seluler (1G hingga 5G)</h4>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Generasi</th>
                    <th>Kemampuan Utama</th>
                    <th>Gambaran di Kehidupan Nyata</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><strong>1G</strong></td><td>Hanya panggilan suara analog.</td><td>Ponsel besar berantena; belum bisa berkirim SMS.</td></tr>
                  <tr><td><strong>2G</strong></td><td>Suara digital + <strong>SMS & MMS</strong>.</td><td>Era pesan teks singkat; internet masih sangat lambat.</td></tr>
                  <tr><td><strong>3G</strong></td><td>Internet <em>mobile</em> awal.</td><td>Mulai bisa membuka halaman web, email, dan <em>video call</em> awal.</td></tr>
                  <tr><td><strong>4G (LTE)</strong></td><td>Internet berkecepatan tinggi & stabil.</td><td>Lancar <em>streaming</em> video HD, kelas daring, dan media sosial.</td></tr>
                  <tr><td><strong>5G</strong></td><td>Ultra cepat, jeda (<em>latency</em>) nyaris nol.</td><td>Mendukung jutaan perangkat <strong>IoT</strong>, kota pintar, dan kendaraan otonom.</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          label: '🧭 IP, DNS & Browser',
          content: `
            <div class="compare-grid">
              <div class="compare-card">
                <h4>🏠 IP Address (Nomor Rumah Digital)</h4>
                <p>Deretan angka unik milik setiap perangkat dan <em>server</em> di internet agar data tidak salah alamat. Contoh IP Google: <code class="inline-code">142.250.193.206</code>.</p>
              </div>
              <div class="compare-card accent-rosy">
                <h4>📒 DNS (Buku Kontak Internet)</h4>
                <p><em>Domain Name System</em> menerjemahkan nama situs yang mudah diingat (misal <code class="inline-code">kemdikbud.go.id</code>) menjadi angka IP Address—persis seperti kamu mencari nama "Ummi" di kontak HP tanpa menghafal nomornya.</p>
              </div>
            </div>

            <h4 style="margin:16px 0 8px;">Awas Tertukar: Web Browser vs Search Engine</h4>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Pembeda</th>
                    <th>Web Browser (Peramban)</th>
                    <th>Search Engine (Mesin Pencari)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Wujud</strong></td>
                    <td><strong>Aplikasi</strong> yang diinstal di HP/laptop.</td>
                    <td><strong>Situs web khusus</strong> di dalam internet.</td>
                  </tr>
                  <tr>
                    <td><strong>Analogi</strong></td>
                    <td><strong>Mobil / Kendaraan</strong> penjelajah internet.</td>
                    <td><strong>Pustakawan / Pemandu</strong> pencari informasi.</td>
                  </tr>
                  <tr>
                    <td><strong>Hubungan Kerja</strong></td>
                    <td>Dibuka <strong>terlebih dahulu</strong>...</td>
                    <td>...untuk mengakses situs pencari ini.</td>
                  </tr>
                  <tr>
                    <td><strong>Contoh</strong></td>
                    <td>Google Chrome, Mozilla Firefox, Microsoft Edge, Safari.</td>
                    <td>Google Search (<code class="inline-code">google.com</code>), Bing, DuckDuckGo, Yahoo.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="callout callout-moss">
              <div class="callout-title">🔒 Membaca Alamat Web (URL) & Keamanan HTTPS</div>
              Pada alamat <code class="inline-code">https://www.kemdikbud.go.id/berita</code>:
              <ul>
                <li><strong><code class="inline-code">https://</code></strong> (ada huruf <strong>s</strong> = <em>secure</em>) menandakan koneksi terenkripsi dan jauh lebih aman dibanding <code class="inline-code">http://</code>.</li>
                <li><strong>Akhiran Domain:</strong> <code class="inline-code">.go.id</code> (Pemerintah RI), <code class="inline-code">.ac.id</code> / <code class="inline-code">.edu</code> (Kampus), <code class="inline-code">.sch.id</code> (Sekolah), <code class="inline-code">.org</code> (Organisasi), <code class="inline-code">.com</code> (Umum/Komersial).</li>
              </ul>
            </div>
          `
        },
        {
          label: '🏡 Internet of Things (IoT)',
          content: `
            <p><strong>Internet of Things (IoT)</strong> adalah benda-benda fisik sehari-hari (bukan cuma HP atau laptop) yang dilengkapi sensor dan sambungan internet sehingga dapat mengirim data atau dikendalikan dari jarak jauh.</p>

            <h4 style="margin:12px 0 8px;">4 Komponen Utama Sistem IoT</h4>
            <div class="compare-grid">
              <div class="compare-card">
                <h4>1. Sensor (Indra)</h4>
                <p>Mendeteksi kondisi fisik lingkungan: suhu, kelembapan tanah, gerakan, cahaya, atau detak jantung.</p>
              </div>
              <div class="compare-card accent-moss">
                <h4>2. Konektivitas (Jalur)</h4>
                <p>Mengirimkan data sensor ke internet melalui Wi-Fi, Bluetooth, atau jaringan seluler 4G/5G.</p>
              </div>
              <div class="compare-card accent-rosy">
                <h4>3. Pemroses Data (Otak)</h4>
                <p>Menganalisis data di <em>server/cloud</em> untuk mengambil keputusan otomatis (misal: tanah kering → siram!).</p>
              </div>
              <div class="compare-card">
                <h4>4. Aktuator & Antarmuka</h4>
                <p><strong>Aktuator</strong> menjalankan aksi nyata (buka keran/nyalakan lampu), <strong>Antarmuka</strong> menampilkan laporan & tombol di HP.</p>
              </div>
            </div>

            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Bidang Penerapan</th>
                    <th>Contoh Perangkat IoT</th>
                    <th>Manfaat Nyata</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><strong>Rumah Pintar</strong></td><td>Lampu & AC pintar, CCTV daring, kunci pintar.</td><td>Hemat listrik dan memantau rumah saat bepergian.</td></tr>
                  <tr><td><strong>Kesehatan</strong></td><td><em>Smartwatch</em> pemantau detak jantung & tidur.</td><td>Peringatan dini jika kondisi tubuh tidak normal.</td></tr>
                  <tr><td><strong>Pertanian</strong></td><td>Sensor kelembapan tanah & penyiram otomatis di kebun teh/sawah.</td><td>Menghemat air dan menjaga kesuburan tanaman tepat waktu.</td></tr>
                  <tr><td><strong>Lingkungan</strong></td><td>Sensor kualitas udara & pendeteksi ketinggian air sungai.</td><td>Peringatan dini polusi udara atau potensi banjir.</td></tr>
                </tbody>
              </table>
            </div>

            <div class="callout">
              <div class="callout-title">🛡️ Privasi & 4 Kebiasaan Aman Perangkat IoT</div>
              Karena perangkat IoT seperti CCTV rumah terhubung ke internet, jaga keamanan keluargamu dengan: (1) <strong>Segera ganti kata sandi bawaan (<em>default password</em>)</strong>, (2) <strong>Rutin melakukan <em>update</em> perangkat lunak</strong>, (3) <strong>Matikan kamera/fitur yang tidak dipakai</strong> di ruang pribadi, dan (4) Gunakan perangkat dari merek resmi tepercaya.
            </div>
          `
        },
        {
          label: '🤖 Operator Pencarian & AI',
          content: `
            <p>Daripada mengetik kalimat tanya panjang yang memunculkan jutaan hasil kurang relevan, padukan <strong>kata kunci inti</strong> dengan <strong>4 operator pencarian cerdas</strong> berikut:</p>

            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Operator</th>
                    <th>Fungsi</th>
                    <th>Contoh Penulisan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code class="inline-code">"..."</code> (Tanda Kutip)</td>
                    <td>Mencari frasa dengan susunan kata <strong>persis sama</strong> tanpa terpisah.</td>
                    <td><code class="inline-code">"Masjid Tuo Kayu Jao"</code></td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">-kata</code> (Tanda Minus)</td>
                    <td><strong>Mengecualikan</strong> kata tertentu (tanpa spasi setelah tanda minus).</td>
                    <td><code class="inline-code">jaguar -mobil -iklan</code></td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">site:</code></td>
                    <td>Membatasi pencarian hanya pada situs atau domain tertentu.</td>
                    <td><code class="inline-code">data beras solok site:bps.go.id</code></td>
                  </tr>
                  <tr>
                    <td><code class="inline-code">filetype:</code></td>
                    <td>Menyaring hasil hanya untuk jenis file tertentu (PDF, PPT, DOCX).</td>
                    <td><code class="inline-code">modul jaringan filetype:pdf</code></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 style="margin:16px 0 8px;">Bertanya Cerdas ke AI Generatif (Prompting)</h4>
            <p>Berbeda dari Google Search yang menampilkan daftar tautan, <strong>AI Generatif</strong> (seperti Gemini atau ChatGPT) merangkum jawaban langsung. Agar hasilnya akurat untuk belajar, gunakan rumus 4 unsur:</p>

            <div style="text-align:center;margin:14px 0;padding:12px;background:var(--beige);border-radius:12px;border:1.5px solid var(--moss-green);">
              $$\\text{Prompt Efektif} = \\text{Peran} + \\text{Tugas} + \\text{Target} + \\text{Format}$$
            </div>

            <div class="callout callout-moss">
              <div class="callout-title">🧠 Etika & Sikap Kritis Menggunakan AI (Tabayyun)</div>
              <ul>
                <li><strong>Waspada Halusinasi AI:</strong> AI bisa keliru menyebut tahun sejarah, mengarang judul sumber, atau salah hitung dengan bahasa yang terdengar sangat meyakinkan.</li>
                <li><strong>Wajib Cek Ulang:</strong> Selalu verifikasi fakta penting dari AI ke <strong>buku pelajaran, guru, atau situs resmi</strong> (<code class="inline-code">.go.id</code> / <code class="inline-code">.ac.id</code>).</li>
                <li><strong>Asisten, Bukan Joki:</strong> Gunakan AI untuk memahami konsep dan berdiskusi, bukan menyalin mentah-mentah tugas tanpa belajar.</li>
              </ul>
            </div>
          `
        }
      ]
    },

    // ==================== 3. SIMULATOR 1: INFRASTRUKTUR & GANGGUAN ====================
    {
      type: 'interactive',
      title: '3. Simulator Interaktif: Uji Jalur Infrastruktur & Gangguan Internet',
      intro: 'Pilih salah satu skenario di bawah ini untuk melihat bagaimana aliran data internet bereaksi jika salah satu jalur fisiknya terputus!',
      html: `
        <div id="net-scenarios" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">
          <button class="tab-btn active" data-sc="normal">✅ Jalur Normal</button>
          <button class="tab-btn" data-sc="kabel">⚓ Kabel Laut Putus</button>
          <button class="tab-btn" data-sc="listrik">💡 Listrik Rumah/Sekolah Padam</button>
          <button class="tab-btn" data-sc="bts">📡 Menara BTS Gangguan</button>
        </div>

        <div id="net-diagram" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-bottom:16px;"></div>

        <div id="net-result" style="background:var(--beige-card);border-left:5px solid var(--midnight-green);border-radius:12px;padding:16px 18px;"></div>
      `,
      onMount(el) {
        const scenarios = {
          normal: {
            nodes: [
              { icon: '🏢', title: '1. Server Data', sub: 'YouTube / Google', state: 'ok' },
              { icon: '🌊', title: '2. Fiber Optik', sub: 'Kabel Bawah Laut', state: 'ok' },
              { icon: '🏛️', title: '3. Kantor ISP', sub: 'Penyedia Layanan', state: 'ok' },
              { icon: '📶', title: '4. BTS & Wi-Fi', sub: 'Pemancar Akhir', state: 'ok' },
              { icon: '📱', title: '5. HP & Laptop', sub: 'Perangkat Kita', state: 'ok' }
            ],
            badge: '🟢 Koneksi Lancar',
            title: 'Seluruh Jalur Fisik Berfungsi Normal',
            desc: 'Data dikirim dari <strong>Server</strong> dalam bentuk pulsa cahaya melalui <strong>Kabel Fiber Optik</strong>, diterima <strong>ISP</strong>, dipancarkan lewat <strong>Menara BTS</strong> (kuota) atau <strong>Router Wi-Fi</strong>, hingga tampil di layar perangkatmu dalam hitungan milidetik.'
          },
          kabel: {
            nodes: [
              { icon: '🏢', title: '1. Server Luar Negeri', sub: 'Aktif, tapi terisolasi', state: 'warn' },
              { icon: '❌', title: '2. Fiber Optik PUTUS', sub: 'Tersangkut jangkar', state: 'err' },
              { icon: '🏛️', title: '3. Kantor ISP', sub: 'Trafik dialihkan', state: 'warn' },
              { icon: '📶', title: '4. BTS & Wi-Fi', sub: 'Sinyal penuh, akses lemot', state: 'warn' },
              { icon: '📱', title: '5. HP & Laptop', sub: 'Loading sangat lama', state: 'err' }
            ],
            badge: '🔴 Gangguan Nasional/Regional',
            title: 'Dampak Putusnya Kabel Serat Optik Bawah Laut',
            desc: 'Meskipun ikon sinyal Wi-Fi atau 4G di HP terlihat penuh, akses ke situs/video yang <em>server</em>-nya di luar negeri akan <strong>melambat drastis atau gagal dibuka (<em>down</em>)</strong> sampai ISP mengalihkan jalur cadangan (<em>rerouting</em>) atau kapal perbaikan menyambung kabelnya.'
          },
          listrik: {
            nodes: [
              { icon: '🏢', title: '1. Server Data', sub: 'Tetap aktif 24 jam', state: 'ok' },
              { icon: '🌊', title: '2. Fiber Optik', sub: 'Tetap normal', state: 'ok' },
              { icon: '🏛️', title: '3. Kantor ISP', sub: 'Tetap beroperasi', state: 'ok' },
              { icon: '🔌', title: '4. Wi-Fi MATI / BTS OK', sub: 'BTS punya baterai cadangan', state: 'warn' },
              { icon: '📱', title: '5. HP (Kuota Aktif)', sub: 'Wi-Fi mati, 4G/5G hidup', state: 'ok' }
            ],
            badge: '🟡 Gangguan Lokal (Hanya Wi-Fi)',
            title: 'Listrik Rumah/Sekolah Padam: Wi-Fi Mati, Kuota Seluler Tetap Jalan!',
            desc: '<strong>Router Wi-Fi</strong> bergantung pada colokan listrik ruangan sehingga langsung mati saat pemadaman. Namun <strong>Menara BTS</strong> operator memiliki jangkauan luas dan baterai cadangan/genset tersendiri, sehingga kamu tetap bisa belajar memakai kuota seluler.'
          },
          bts: {
            nodes: [
              { icon: '🏢', title: '1. Server Data', sub: 'Tetap aktif', state: 'ok' },
              { icon: '🌊', title: '2. Fiber Optik', sub: 'Tetap normal', state: 'ok' },
              { icon: '🏛️', title: '3. Kantor ISP', sub: 'Tetap normal', state: 'ok' },
              { icon: '⚠️', title: '4. BTS Gangguan', sub: 'Wi-Fi kabel tetap aman', state: 'err' },
              { icon: '💻', title: '5. Pengguna Area BTS', sub: 'Seluler hilang, Wi-Fi aman', state: 'warn' }
            ],
            badge: '🟠 Gangguan Operator Seluler',
            title: 'Menara BTS Bermasalah: Sinyal Seluler Hilang, Wi-Fi Tetap Aman',
            desc: 'Pengguna kartu seluler dari operator yang menara BTS-nya bermasalah akan kehilangan sinyal di area tersebut. Sementara itu, pengguna <strong>Wi-Fi kabel</strong> (dari jalur fiber optik langsung ke rumah/sekolah) tetap dapat mengakses internet seperti biasa.'
          }
        };

        const scBtns = el.querySelectorAll('#net-scenarios .tab-btn');
        const diagEl = el.querySelector('#net-diagram');
        const resEl = el.querySelector('#net-result');

        function render(key) {
          const sc = scenarios[key];
          const colors = {
            ok: { bg: 'rgba(131,153,88,0.2)', bd: 'var(--moss-green)' },
            warn: { bg: 'rgba(211,150,140,0.28)', bd: 'var(--rosy-brown)' },
            err: { bg: 'rgba(169,68,56,0.18)', bd: '#a94438' }
          };

          diagEl.innerHTML = sc.nodes
            .map((n) => {
              const c = colors[n.state];
              return `
                <div style="background:${c.bg};border:2px solid ${c.bd};border-radius:12px;padding:12px 10px;text-align:center;transition:all 0.25s;">
                  <div style="font-size:26px;margin-bottom:4px;">${n.icon}</div>
                  <div style="font-weight:800;font-size:13px;color:var(--dark-green);">${n.title}</div>
                  <div style="font-size:11.5px;color:rgba(10,51,35,0.78);margin-top:2px;">${n.sub}</div>
                </div>
              `;
            })
            .join('');

          resEl.innerHTML = `
            <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
              <strong style="font-size:15.5px;color:var(--midnight-green);">${sc.title}</strong>
              <span class="badge badge-sem">${sc.badge}</span>
            </div>
            <p style="margin:0;font-size:14px;">${sc.desc}</p>
          `;
        }

        scBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            scBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            render(btn.dataset.sc);
          });
        });

        render('normal');
      }
    },

    // ==================== 4. LAB INTERAKTIF 2: PERACIK KATA KUNCI ====================
    {
      type: 'interactive',
      title: '4. Lab Peracik Kata Kunci (Search Query Builder)',
      intro: 'Pilih misi pencarian, lalu klik potongan kata kunci & operator yang tepat untuk menyusun perintah mesin pencari paling efisien!',
      html: `
        <div id="qb-missions" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <button class="tab-btn active" data-m="0">🕌 Misi 1: Masjid Tuo Kayu Jao</button>
          <button class="tab-btn" data-m="1">🌾 Misi 2: Data Beras Solok</button>
          <button class="tab-btn" data-m="2">🐆 Misi 3: Hewan Jaguar</button>
        </div>

        <div id="qb-brief" style="background:var(--beige-card);padding:14px 16px;border-radius:12px;border-left:4px solid var(--moss-green);margin-bottom:14px;font-size:14px;"></div>

        <div style="background:#fff;border:2px solid var(--midnight-green);border-radius:99px;padding:10px 18px;display:flex;align-items:center;gap:10px;margin-bottom:14px;">
          <span>🔍</span>
          <code id="qb-preview" style="font-family:'JetBrains Mono',monospace;font-size:13.5px;color:var(--dark-green);flex:1;word-break:break-word;">(Klik potongan kata kunci di bawah...)</code>
        </div>

        <div id="qb-chips" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;"></div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <button id="qb-check" class="btn-primary">🚀 Uji Kata Kunci</button>
          <button id="qb-clear" class="btn-outline">🗑️ Bersihkan</button>
        </div>

        <div id="qb-feedback" style="font-size:14px;"></div>
      `,
      onMount(el) {
        const missions = [
          {
            brief:
              '<strong>Misi 1:</strong> Cari dokumen <strong>PDF</strong> tentang frasa persis <strong>Masjid Tuo Kayu Jao</strong> yang <strong>hanya berasal dari situs perguruan tinggi Indonesia</strong> dan <strong>tidak memunculkan Wikipedia</strong>.',
            chips: [
              '"Masjid Tuo Kayu Jao"',
              'Masjid Tuo Kayu Jao',
              '-wikipedia',
              '+wikipedia',
              'site:ac.id',
              'site:com',
              'filetype:pdf'
            ],
            required: ['"Masjid Tuo Kayu Jao"', '-wikipedia', 'site:ac.id', 'filetype:pdf'],
            successMsg:
              '🎉 <strong>Sempurna!</strong> Mesin pencari langsung menyaring dokumen PDF akademik dari kampus (<code class="inline-code">site:ac.id</code>) dengan frasa utuh tanpa hasil Wikipedia.'
          },
          {
            brief:
              '<strong>Misi 2:</strong> Cari data resmi tentang frasa persis <strong>produksi beras Solok</strong> khusus dari <strong>situs resmi pemerintah Indonesia</strong>.',
            chips: [
              '"produksi beras Solok"',
              'tolong carikan produksi beras',
              'site:go.id',
              'site:blogspot.com',
              '-resep'
            ],
            required: ['"produksi beras Solok"', 'site:go.id'],
            optional: ['-resep'],
            successMsg:
              '🎉 <strong>Tepat sekali!</strong> Kombinasi tanda kutip dan <code class="inline-code">site:go.id</code> langsung mengarah ke data resmi seperti BPS atau Pemkot Solok.'
          },
          {
            brief:
              '<strong>Misi 3:</strong> Kamu ingin mencari informasi tentang <strong>hewan jaguar</strong>, tetapi <strong>tidak mau memunculkan mobil</strong> maupun <strong>iklan harga</strong>.',
            chips: ['hewan jaguar', '-mobil', '-harga', '"mobil jaguar"', 'site:jualbeli.com', 'filetype:mp3'],
            required: ['hewan jaguar', '-mobil', '-harga'],
            successMsg:
              '🎉 <strong>Mantap!</strong> Tanda minus tanpa spasi (<code class="inline-code">-mobil -harga</code>) berhasil menyingkirkan hasil merek mobil sehingga hanya artikel satwa yang muncul.'
          }
        ];

        let cur = 0;
        let selected = [];

        const mBtns = el.querySelectorAll('#qb-missions .tab-btn');
        const briefEl = el.querySelector('#qb-brief');
        const prevEl = el.querySelector('#qb-preview');
        const chipsEl = el.querySelector('#qb-chips');
        const fbEl = el.querySelector('#qb-feedback');

        function renderMission() {
          const m = missions[cur];
          selected = [];
          briefEl.innerHTML = m.brief;
          fbEl.innerHTML = '';
          updatePreview();

          chipsEl.innerHTML = m.chips
            .map(
              (c, i) =>
                `<button class="filter-pill" data-chip-idx="${i}" style="font-family:'JetBrains Mono',monospace;font-size:12.5px;">${c}</button>`
            )
            .join('');

          chipsEl.querySelectorAll('button').forEach((btn) => {
            btn.addEventListener('click', () => {
              const val = m.chips[Number(btn.dataset.chipIdx)];
              const pos = selected.indexOf(val);
              if (pos > -1) {
                selected.splice(pos, 1);
                btn.classList.remove('active');
              } else {
                selected.push(val);
                btn.classList.add('active');
              }
              fbEl.innerHTML = '';
              updatePreview();
            });
          });
        }

        function updatePreview() {
          prevEl.textContent =
            selected.length > 0 ? selected.join(' ') : '(Klik potongan kata kunci di bawah...)';
        }

        el.querySelector('#qb-check').addEventListener('click', () => {
          const m = missions[cur];
          const allowed = [...m.required, ...(m.optional || [])];
          const hasAllReq = m.required.every((r) => selected.includes(r));
          const hasWrong = selected.some((s) => !allowed.includes(s));

          if (hasAllReq && !hasWrong) {
            fbEl.innerHTML = `<div class="callout callout-moss" style="margin:0;">${m.successMsg}</div>`;
          } else {
            const missing = m.required.filter((r) => !selected.includes(r));
            const extraWrong = selected.filter((s) => !allowed.includes(s));
            let tips = [];
            if (missing.length > 0)
              tips.push(`Masih kurang operator/kata: <strong>${missing.join(', ')}</strong>`);
            if (extraWrong.length > 0)
              tips.push(`Buang pilihan yang kurang tepat: <strong>${extraWrong.join(', ')}</strong>`);
            fbEl.innerHTML = `<div class="callout" style="margin:0;">❌ <strong>Belum tepat.</strong> ${tips.join('. ')}.</div>`;
          }
        });

        el.querySelector('#qb-clear').addEventListener('click', renderMission);

        mBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            mBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            cur = Number(btn.dataset.m);
            renderMission();
          });
        });

        renderMission();
      }
    },

    // ==================== 5. FLASHCARDS 3D ====================
    {
      type: 'flashcards',
      title: '5. Kartu Hafalan 3D (Klik untuk Membalik)',
      intro: 'Klik setiap kartu untuk menguji hafalanmu mengenai istilah kunci jaringan, internet, IoT, dan AI.',
      cards: [
        {
          icon: '🌊',
          front: 'Fiber Optik',
          back: 'Kabel serat kaca setipis rambut yang menghantarkan data internet lintas benua dalam bentuk <strong>pulsa cahaya</strong>.'
        },
        {
          icon: '🏠',
          front: 'IP Address',
          back: 'Deretan angka unik sebagai "nomor rumah digital" setiap perangkat dan <em>server</em> di jaringan internet.'
        },
        {
          icon: '📒',
          front: 'DNS',
          back: '<strong>Domain Name System</strong> — "Buku Kontak Internet" yang menerjemahkan nama situs menjadi angka IP Address.'
        },
        {
          icon: '🧭',
          front: 'Browser vs Search Engine',
          back: '<strong>Browser</strong> adalah aplikasinya (Chrome, Firefox); <strong>Search Engine</strong> adalah situs pencarinya (Google Search, Bing).'
        },
        {
          icon: '🏡',
          front: '4 Komponen IoT',
          back: '<strong>Sensor</strong> (pendeteksi) → <strong>Konektivitas</strong> → <strong>Pemroses Data</strong> → <strong>Aktuator & Antarmuka</strong>.'
        },
        {
          icon: '🤖',
          front: 'Halusinasi AI',
          back: 'Kondisi ketika AI generatif memberikan fakta/sumber keliru namun tetap terdengar meyakinkan. <strong>Wajib cek ulang!</strong>'
        }
      ]
    },

    // ==================== 6. AKORDEON MISKONSEPSI & PRAKTIK LAB ====================
    {
      type: 'accordion',
      title: '6. Miskonsepsi Umum & Aktivitas Praktik Lab',
      intro: 'Klik untuk membuka pelurusan miskonsepsi serta panduan eksperimen DNS di lab komputer.',
      items: [
        {
          title: '❌ Miskonsepsi: "Internet dunia semuanya dipancarkan dari satelit luar angkasa!"',
          content:
            '✅ <strong>Faktanya:</strong> Lebih dari 95% trafik internet global berjalan lewat <strong>kabel serat optik fisik di darat dan dasar laut</strong> karena jauh lebih cepat, stabil, dan berkapasitas besar dibanding satelit.'
        },
        {
          title: '❌ Miskonsepsi: "Google Chrome adalah Search Engine favorit saya."',
          content:
            '✅ <strong>Faktanya:</strong> <strong>Google Chrome</strong> adalah <strong>Web Browser</strong> (aplikasi pembuka web), sedangkan <strong>Google Search (google.com)</strong> adalah <strong>Search Engine</strong> (situs mesin pencari).'
        },
        {
          title: '💻 Aktivitas Lab (Plugged): Membuktikan Buku Telepon DNS & Cek ISP',
          content:
            '<ol><li>Buka <strong>Web Browser</strong> (Chrome/Edge) di komputer lab.</li><li>Di kotak alamat atas (URL bar), ketik angka IP ini persis: <code class="inline-code">142.250.193.206</code> lalu tekan <strong>Enter</strong>. Amati situs apa yang terbuka!</li><li>Buka <code class="inline-code">whoismyisp.org</code> lalu catat nama <strong>ISP</strong> dan <strong>IP Publik</strong> jaringan sekolahmu.</li></ol>'
        }
      ]
    },

    // ==================== 7. KUIS EVALUASI OTOMATIS (8 SOAL) ====================
    {
      type: 'quiz',
      title: '7. Kuis Uji Pemahaman Bab III (8 Soal)',
      intro: 'Kerjakan seluruh soal analisis berikut untuk menguji kesiapanmu menghadapi asesmen!',
      questions: [
        {
          question:
            'Generasi jaringan seluler manakah yang pertama kali memperkenalkan layanan pesan teks digital (SMS) dan generasi manakah yang kini mendukung jutaan perangkat IoT dengan jeda nyaris nol?',
          options: [
            '1G untuk SMS dan 3G untuk IoT',
            '2G untuk SMS dan 5G untuk IoT skala besar',
            '3G untuk SMS dan 4G untuk telepon analog',
            '1G untuk SMS dan 4G untuk telepon analog'
          ],
          answer: 1,
          explanation:
            'Generasi 2G mulai memperkenalkan suara digital serta SMS/MMS, sedangkan 5G menghadirkan kecepatan ultra tinggi dan latensi sangat rendah untuk IoT skala besar.'
        },
        {
          question:
            'Saat listrik di rumah Aisyah padam, koneksi Wi-Fi rumahnya langsung mati. Namun saat berpindah ke kuota seluler di HP, ia masih bisa membuka buku digital ini. Penyebab yang paling tepat adalah...',
          options: [
            'Router Wi-Fi butuh listrik rumah dan jangkauannya terbatas, sedangkan Menara BTS milik operator berjangkauan luas serta memiliki daya cadangan',
            'Kuota seluler tidak memakai infrastruktur fisik sama sekali',
            'Router Wi-Fi hanya bisa dipakai untuk membuka Google Docs',
            'HP otomatis berubah menjadi satelit saat listrik padam'
          ],
          answer: 0,
          explanation:
            'Router Wi-Fi mati saat listrik rumah padam, sedangkan Menara BTS operator berada di luar rumah dengan jangkauan luas dan umumnya dilengkapi baterai cadangan/genset.'
        },
        {
          question:
            'Urutan perjalanan data yang tepat dari sumber hingga tampil di layar HP saat kamu menonton video pembelajaran adalah...',
          options: [
            'HP → Kabel Laut → Server → BTS → ISP',
            'ISP → Server → Router Wi-Fi → Kabel Laut → HP',
            'Pusat Data (Server) → Kabel Serat Optik Bawah Laut → ISP → Menara BTS/Router Wi-Fi → Perangkat Pengguna',
            'Router Wi-Fi → ISP → Pusat Data → Kabel Serat Optik → HP'
          ],
          answer: 2,
          explanation:
            'Data disimpan di Server, dikirim lewat kabel serat optik ke ISP lokal, lalu dipancarkan pemancar akhir (BTS/Router Wi-Fi) hingga diterima perangkat pengguna.'
        },
        {
          question:
            'Fungsi DNS (Domain Name System) dalam jaringan internet paling tepat dianalogikan seperti fitur apa di ponsel pintarmu?',
          options: [
            'Kamera untuk memotret dokumen',
            'Buku Kontak yang mencocokkan nama orang dengan deretan nomor teleponnya',
            'Kalkulator untuk menghitung luas bangun datar',
            'Lampu senter saat listrik padam'
          ],
          answer: 1,
          explanation:
            'DNS menerjemahkan nama domain yang mudah diingat manusia (seperti google.com) menjadi deretan angka IP Address yang dimengerti komputer.'
        },
        {
          question:
            'Fatih membuka aplikasi Microsoft Edge di laptopnya, lalu mengunjungi situs www.duckduckgo.com untuk mencari artikel sejarah Islam. Pernyataan yang benar adalah...',
          options: [
            'Microsoft Edge adalah Search Engine, DuckDuckGo adalah Web Browser',
            'Keduanya adalah Search Engine',
            'Microsoft Edge adalah Web Browser, sedangkan DuckDuckGo adalah Search Engine',
            'Keduanya adalah Sistem Operasi'
          ],
          answer: 2,
          explanation:
            'Microsoft Edge adalah aplikasi pembuka halaman web (Web Browser), sedangkan DuckDuckGo adalah situs mesin pencari (Search Engine).'
        },
        {
          question:
            'Di kebun teh Alahan Panjang, alat penyiram otomatis mendeteksi tanah kering, mengirim data lewat jaringan seluler ke server, lalu server memerintahkan katup air terbuka dan mengirim notifikasi ke HP petani. Katup air otomatis tersebut berperan sebagai komponen IoT bagian...',
          options: ['Sensor', 'Konektivitas', 'Aktuator', 'Web Browser'],
          answer: 2,
          explanation:
            'Aktuator adalah komponen IoT yang melakukan aksi fisik nyata (seperti membuka katup air atau menyalakan lampu) berdasarkan perintah dari pemroses data.'
        },
        {
          question:
            'Keluarga Budi baru saja memasang CCTV pintar berbasis IoT di ruang tamu. Kebiasaan keamanan paling penting yang wajib dilakukan pertama kali agar privasi keluarga tidak diretas adalah...',
          options: [
            'Membiarkan kata sandi bawaan pabrik agar mudah diingat',
            'Segera mengganti kata sandi bawaan (default password) dengan sandi kuat dan rutin memperbarui software-nya',
            'Membagikan tautan akses CCTV di media sosial',
            'Tidak pernah mematikan komputer di rumah'
          ],
          answer: 1,
          explanation:
            'Kata sandi bawaan pabrik sangat mudah ditebak peretas. Mengganti sandi bawaan dan rutin update sistem adalah langkah utama menjaga keamanan perangkat IoT.'
        },
        {
          question:
            'Saat mengerjakan tugas sejarah, Rina bertanya kepada AI Generatif dan langsung menyalin seluruh jawaban ke tugasnya tanpa mengecek kebenarannya. Mengapa sikap Rina kurang tepat?',
          options: [
            'Karena AI tidak bisa menulis dalam bahasa Indonesia',
            'Karena AI dapat mengalami halusinasi (memberi fakta keliru secara meyakinkan), sehingga jawaban wajib diperiksa ulang ke buku pelajaran atau sumber resmi',
            'Karena AI hanya boleh dipakai untuk pelajaran Matematika',
            'Karena menyalin jawaban AI membuat laptop terkena virus'
          ],
          answer: 1,
          explanation:
            'AI Generatif adalah alat bantu belajar, bukan sumber kebenaran mutlak. Siswa wajib bersikap kritis dengan memverifikasi fakta dari AI ke buku pelajaran atau situs resmi (.go.id / .ac.id).'
        }
      ]
    }
  ]
};
