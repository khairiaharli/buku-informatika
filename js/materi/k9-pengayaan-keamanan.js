window.MATERI_DATA['k9-pengayaan-keamanan'] = {
  judul: 'Pengayaan 2: Keamanan Siber Lanjutan & Mindfulness',
  elemen: 'Literasi Digital & Dampak Sosial Informatika',
  tujuan:
    'Membedakan data pribadi umum dan data pribadi spesifik, mengenali berbagai jenis serangan siber (malware, phishing, DDoS) beserta cara pencegahannya (antivirus, firewall, backup, update), menerapkan keamanan jaringan nirkabel publik dan autentikasi multifaktor (MFA), serta membiasakan kesadaran penuh (mindfulness) termasuk etika pemakaian AI dan pengurangan limbah elektronik (e-waste).',

  blocks: [
    // ==================== 1. PENGANTAR & PETA KONSEP ====================
    {
      type: 'html',
      title: '1. Menjaga Keamanan Data dan Kesehatan Diri di Era Digital',
      content: `
        <p><em>Bismillahirrahmaanirrahiim.</em> Menjelang lulus SMP dan melangkah ke jenjang SMA, aktivitas digitalmu akan semakin luas—mulai dari mengelola akun belajar, menyimpan dokumen penting di awan (<em>cloud</em>), mengakses jaringan Wi-Fi di tempat umum, hingga memanfaatkan kecerdasan artifisial (AI). Semakin luas aktivitas daring, semakin besar pula kebutuhan akan <strong>keamanan siber</strong> dan <strong>kesadaran penuh (<em>mindfulness</em>)</strong>.</p>
        <p>Pada modul pengayaan terakhir ini, kamu akan mempelajari perlindungan data tingkat lanjut (<strong>Data Pribadi Spesifik</strong>, ragam <strong>Serangan Siber</strong>, <strong>Keamanan Wi-Fi Publik</strong>, dan <strong>Autentikasi Multifaktor</strong>) sekaligus membangun kebiasaan digital yang sehat bagi pikiran, tubuh, dan lingkungan.</p>

        <div class="mermaid" style="text-align:center;margin:16px 0;">
          flowchart TD
            A["Keamanan Siber & Mindfulness"] --> B["Klasifikasi Data Pribadi"]
            A --> C["Serangan Siber & Pertahanan"]
            A --> D["Wi-Fi Publik & MFA"]
            A --> E["Mindfulness Digital"]
            B --> B1["Data Umum vs Data Spesifik"]
            C --> C1["Malware, Phishing, Firewall & Backup"]
            D --> D1["Risiko Penyadapan & 3 Faktor MFA"]
            E --> E1["Batas AI, Kesehatan Mental & E-Waste"]
        </div>
      `
    },

    // ==================== 2. TAB MATERI INTI ====================
    {
      type: 'tabs',
      title: '2. Materi Inti: Data Pribadi, Serangan Siber, Wi-Fi & Mindfulness',
      intro: 'Buka keempat tab berikut secara berurutan untuk memahami materi keamanan siber lanjutan dan mindfulness.',
      tabs: [
        {
          label: '🗂️ Data Pribadi Umum vs Spesifik',
          content: `
            <p>Menurut ketentuan perlindungan data pribadi, data yang berkaitan dengan identitas seseorang dibagi menjadi dua tingkat kepekaan:</p>
            <div class="compare-grid">
              <div class="compare-card">
                <h4>📄 Data Pribadi Umum</h4>
                <p>Data identitas dasar yang sering dibutuhkan pada administrasi resmi, namun tetap tidak boleh disebar sembarangan di ruang publik:</p>
                <ul style="margin-bottom:0;">
                  <li>Nama lengkap dan jenis kelamin.</li>
                  <li>Kewarganegaraan dan agama.</li>
                  <li>Status perkawinan atau kombinasi data untuk mengenali seseorang (seperti alamat dan nomor telepon).</li>
                </ul>
              </div>
              <div class="compare-card accent-rosy">
                <h4>🚨 Data Pribadi Spesifik (Sangat Sensitif)</h4>
                <p>Data yang apabila bocor dapat menimbulkan <strong>kerugian berat, diskriminasi, atau kejahatan finansial</strong>:</p>
                <ul style="margin-bottom:0;">
                  <li><strong>Data kesehatan / rekam medis</strong> (riwayat penyakit, hasil laboratorium).</li>
                  <li><strong>Data biometrik & genetika</strong> (sidik jari, pindaian wajah, retina, DNA).</li>
                  <li><strong>Data keuangan pribadi</strong> (nomor rekening, PIN, riwayat transaksi bank).</li>
                  <li><strong>Catatan kejahatan</strong> (seperti data SKCK) dan <strong>data anak</strong>.</li>
                </ul>
              </div>
            </div>
          `
        },
        {
          label: '🦠 Serangan Siber & Pertahanan',
          content: `
            <p>Pelaku kejahatan siber (<em>Black Hat Hacker / Cracker</em>) menggunakan beragam perangkat lunak berbahaya (<strong>Malware</strong>) dan manipulasi psikologis untuk mencuri atau merusak data:</p>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Jenis Ancaman</th>
                    <th>Cara Kerja Singkat</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><strong>Virus</strong></td><td>Menempel pada file/program lain dan menyebar saat file tersebut dibuka atau dijalankan.</td></tr>
                  <tr><td><strong>Worm</strong></td><td>Menyalin dirinya sendiri melalui celah jaringan tanpa perlu menempel pada file lain sehingga memperlambat sistem.</td></tr>
                  <tr><td><strong>Trojan Horse</strong></td><td>Menyamar sebagai aplikasi/game berguna atau gratis, padahal diam-diam membuka akses jahat di belakang layar.</td></tr>
                  <tr><td><strong>Ransomware</strong></td><td>Mengunci (<em>mengenkripsi</em>) seluruh file di komputer/HP lalu memeras korban agar membayar tebusan.</td></tr>
                  <tr><td><strong>Spyware</strong></td><td>Memata-matai aktivitas pengguna (mencatat ketikan kata sandi, riwayat situs, bahkan kamera) secara diam-diam.</td></tr>
                  <tr><td><strong>Backdoor</strong></td><td>Pintu rahasia yang ditanam agar peretas bisa masuk kembali ke sistem melewati keamanan normal.</td></tr>
                  <tr><td><strong>Phishing & Pharming</strong></td><td>Menjebak korban lewat tautan/situs palsu yang mirip situs resmi agar korban mengetikkan sandi atau OTP.</td></tr>
                </tbody>
              </table>
            </div>

            <div class="callout callout-moss">
              <div class="callout-title">🛡️ 4 Lapis Pertahanan Utama Perangkat</div>
              <strong>1. Antivirus</strong> (memindai dan mengkarantina malware) • <strong>2. Firewall</strong> (menyaring lalu lintas jaringan mencurigakan) • <strong>3. Update Software Berkala</strong> (menutup celah keamanan/<em>patch</em>) • <strong>4. Backup Rutin</strong> (mencadangkan file penting ke penyimpanan terpisah/<em>cloud</em> agar selamat dari <em>ransomware</em>).
            </div>
          `
        },
        {
          label: '📶 Wi-Fi Publik & 3 Faktor MFA',
          content: `
            <p>Menggunakan <strong>Wi-Fi gratis di tempat umum</strong> (kafe, bandara, taman) memang praktis, tetapi jaringan terbuka tanpa enkripsi rawan disadap (<em>Man-in-the-Middle</em>) atau dipalsukan (<em>Evil Twin Wi-Fi</em>).</p>
            <ul>
              <li><strong>Aturan aman di Wi-Fi publik:</strong> Hindari membuka <em>mobile banking</em>, memasukkan kata sandi akun utama, atau mengirim dokumen sensitif. Pastikan situs memakai <strong>HTTPS (ikon gembok)</strong>, atau gunakan paket data seluler sendiri untuk transaksi penting.</li>
              <li><strong>Periksa jejak pelacakan (<em>Cookie</em>):</strong> Situs web menyimpan <em>cookie</em> untuk mencatat riwayat kunjungan. Gunakan mode penyamaran (<em>Incognito / Private Window</em>) jika terpaksa meminjam komputer umum dan selalu klik <strong>Log Out</strong>.</li>
            </ul>

            <h4 style="margin:14px 0 8px;">Autentikasi Multifaktor (MFA / 2FA)</h4>
            <p>MFA menggabungkan minimal <strong>dua bukti dari kategori yang berbeda</strong> dari 3 kategori berikut:</p>
            <ol>
              <li><strong>Sesuatu yang Diketahui (<em>Knowledge</em>):</strong> Kata sandi, PIN, atau pertanyaan rahasia.</li>
              <li><strong>Sesuatu yang Dimiliki (<em>Possession</em>):</strong> Ponsel penerima kode OTP, kartu ATM, atau token bank.</li>
              <li><strong>Sesuatu yang Melekat pada Diri (<em>Inherence / Biometrik</em>):</strong> Sidik jari, pemindai wajah, atau pola retina.</li>
            </ol>
            <div class="callout callout-midnight">
              <div class="callout-title">⚠️ Perhatian!</div>
              Menggabungkan <strong>Kata Sandi + PIN</strong> <strong>BUKAN</strong> autentikasi multifaktor karena keduanya berasal dari satu kategori yang sama (sama-sama <em>sesuatu yang diketahui</em>). Contoh MFA yang sah adalah <strong>Kata Sandi (Diketahui) + Kode OTP di HP (Dimiliki)</strong> atau <strong>Kartu ATM (Dimiliki) + Sidik Jari (Biometrik)</strong>.
            </div>
          `
        },
        {
          label: '🌿 Mindfulness Digital & E-Waste',
          content: `
            <p><strong>Mindfulness (Kesadaran Penuh) di Dunia Digital</strong> berarti menggunakan gawai, internet, dan kecerdasan artifisial (AI) secara sadar, terarah, dan terkendali—bukan sekadar refleks mengikuti notifikasi.</p>
            <ul>
              <li><strong>Bijak Memakai AI (Jangan <em>Copy-Paste</em> Mentah):</strong> AI seperti Gemini atau ChatGPT sangat membantu untuk mencari inspirasi, mengecek ejaan, atau memahami konsep sulit. Namun, menyalin mentah jawaban AI untuk tugas tanpa membaca dan berpikir sendiri akan <strong>melemahkan daya nalar</strong> serta melanggar kejujuran akademik.</li>
              <li><strong>Kesehatan Fisik & Mental:</strong> Kurangi kebiasaan membandingkan diri di media sosial (pemicu cemas/<em>FOMO</em>), matikan notifikasi yang tidak perlu saat belajar, dan terapkan jeda layar rutin agar mata serta kualitas tidur terjaga.</li>
              <li><strong>Peduli Lingkungan & Limbah Elektronik (<em>E-Waste</em>):</strong> Gawai bekas dan baterai mengandung zat beracun (seperti timbal dan merkuri) yang mencemari tanah dan air jika dibuang sembarangan. Kurangi <em>e-waste</em> dengan merawat perangkat agar awet, memperbaiki yang masih bisa dipakai, mengaktifkan mode hemat daya, atau menyumbangkan gawai layak pakai.</li>
            </ul>
          `
        }
      ]
    },

    // ==================== 3. LAB 1: AUDIT DATA PRIBADI & DETEKTIF SERANGAN SIBER ====================
    {
      type: 'interactive',
      title: '3. Lab Interaktif: Klasifikasi Data Pribadi & Detektif Serangan Siber',
      intro: 'Latih kejelianmu membedakan Data Pribadi Umum vs Spesifik, lalu pecahkan 4 skenario serangan siber di Mode Detektif!',
      html: `
        <div id="sec-lab1-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <button type="button" class="tab-btn active" data-m="data">🗂️ Mode A: Data Umum vs Spesifik</button>
          <button type="button" class="tab-btn" data-m="attack">🕵️ Mode B: Detektif Serangan Siber</button>
        </div>

        <!-- PANEL DATA UMUM VS SPESIFIK -->
        <div id="sec-panel-data">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <span style="font-size:13.5px;font-weight:800;color:var(--midnight-green);">Kelompokkan 6 jenis data berikut:</span>
            <span id="dp-score" class="badge badge-sem" style="font-size:13px;padding:5px 12px;">Benar: 0 / 6</span>
          </div>
          <div id="dp-list" style="display:flex;flex-direction:column;gap:9px;margin-bottom:10px;"></div>
          <button type="button" id="dp-reset" class="btn-outline">🔄 Ulangi</button>
        </div>

        <!-- PANEL DETEKTIF SERANGAN SIBER -->
        <div id="sec-panel-attack" style="display:none;">
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;" id="atk-case-btns">
            <button type="button" class="tab-btn active" data-ci="0" style="padding:6px 11px;font-size:12.5px;">Kasus 1</button>
            <button type="button" class="tab-btn" data-ci="1" style="padding:6px 11px;font-size:12.5px;">Kasus 2</button>
            <button type="button" class="tab-btn" data-ci="2" style="padding:6px 11px;font-size:12.5px;">Kasus 3</button>
            <button type="button" class="tab-btn" data-ci="3" style="padding:6px 11px;font-size:12.5px;">Kasus 4</button>
          </div>
          <div id="atk-stage"></div>
        </div>
      `,
      onMount(el) {
        // --- MODE A: DATA UMUM VS SPESIFIK ---
        const dpItems = [
          { text: 'Rekam medis & riwayat alergi pasien di rumah sakit', type: 'spesifik', why: 'Informasi kesehatan/medis termasuk Data Pribadi Spesifik yang sangat sensitif.' },
          { text: 'Nama lengkap dan jenis kelamin pada formulir lomba', type: 'umum', why: 'Nama lengkap dan jenis kelamin termasuk Data Pribadi Umum.' },
          { text: 'Data sidik jari dan pindaian wajah (biometrik)', type: 'spesifik', why: 'Biometrik bersifat unik dan tidak bisa diganti jika bocor, sehingga masuk Data Pribadi Spesifik.' },
          { text: 'Kewarganegaraan dan agama', type: 'umum', why: 'Kewarganegaraan dan agama digolongkan ke dalam Data Pribadi Umum.' },
          { text: 'Nomor rekening tabungan & riwayat saldo keuangan', type: 'spesifik', why: 'Data keuangan pribadi termasuk Data Pribadi Spesifik yang rawan kejahatan finansial.' },
          { text: 'Catatan hukum / riwayat kejahatan (SKCK)', type: 'spesifik', why: 'Catatan kejahatan masuk kategori Data Pribadi Spesifik karena berdampak besar pada reputasi seseorang.' }
        ];
        const dpState = dpItems.map(() => null);
        const dpList = el.querySelector('#dp-list');
        const dpScore = el.querySelector('#dp-score');

        function renderDp() {
          const okCount = dpState.filter((s, i) => s === dpItems[i].type).length;
          dpScore.textContent = `Benar: ${okCount} / ${dpItems.length}`;
          dpScore.className = okCount === dpItems.length ? 'badge badge-done' : 'badge badge-sem';

          dpList.innerHTML = dpItems
            .map((it, idx) => {
              const pick = dpState[idx];
              const isOk = pick === it.type;
              return `
                <div style="background:var(--beige-card);border:1.5px solid ${
                  pick === null ? 'rgba(16,86,102,0.25)' : isOk ? 'var(--moss-green)' : '#a94438'
                };border-radius:11px;padding:11px 13px;">
                  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
                    <strong style="font-size:13.5px;color:var(--dark-green);">${idx + 1}. ${it.text}</strong>
                    <div style="display:flex;gap:6px;">
                      <button type="button" data-i="${idx}" data-p="umum" class="filter-pill ${pick === 'umum' ? 'active' : ''}" style="padding:4px 10px;font-size:12px;">📄 Umum</button>
                      <button type="button" data-i="${idx}" data-p="spesifik" class="filter-pill ${pick === 'spesifik' ? 'active' : ''}" style="padding:4px 10px;font-size:12px;">🚨 Spesifik</button>
                    </div>
                  </div>
                  ${
                    pick !== null
                      ? `<div style="margin-top:7px;font-size:12.5px;color:${isOk ? 'var(--dark-green)' : '#8c3d32'};"><strong>${isOk ? '✅ Benar!' : '❌ Kurang tepat.'}</strong> ${it.why}</div>`
                      : ''
                  }
                </div>
              `;
            })
            .join('');

          dpList.querySelectorAll('button[data-i]').forEach((btn) => {
            btn.addEventListener('click', () => {
              dpState[Number(btn.dataset.i)] = btn.dataset.p;
              renderDp();
            });
          });
        }

        el.querySelector('#dp-reset').addEventListener('click', () => {
          for (let i = 0; i < dpState.length; i++) dpState[i] = null;
          renderDp();
        });
        renderDp();

        // --- MODE B: DETEKTIF SERANGAN SIBER ---
        const atkCases = [
          {
            title: 'Kasus 1: File Tugas Tiba-Tiba Terkunci & Minta Tebusan',
            desc: 'Setelah membuka lampiran file mencurigakan dari surel tak dikenal, seluruh dokumen di laptop Raka berubah ekstensinya dan tidak bisa dibuka. Di layar muncul pesan yang meminta transfer uang agar file dikembalikan.',
            opts: [
              'Serangan Ransomware — putuskan koneksi internet, jangan membayar tebusan, bersihkan sistem, dan pulihkan data dari Backup.',
              'Serangan Cookie — cukup nyalakan mode Incognito di browser.',
              'Bug layar monitor — cukup ganti kabel HDMI.'
            ],
            ans: 0,
            why: 'Malware yang mengenkripsi file dan meminta tebusan disebut Ransomware. Pertahanan terbaik adalah selalu memiliki cadangan (Backup) terpisah dan tidak membuka lampiran mencurigakan.'
          },
          {
            title: 'Kasus 2: Aplikasi Edit Foto Gratis dari Situs Tak Resmi',
            desc: 'Dina mengunduh aplikasi edit foto berbayar versi "gratis/bajakan" dari situs tidak resmi. Aplikasi bisa dipakai, tetapi diam-diam mencatat setiap kata sandi yang diketik Dina di browser dan mengirimnya ke server peretas.',
            opts: [
              'Firewall — biarkan saja karena aplikasi tetap berjalan lancar.',
              'Trojan Horse yang membawa Spyware — segera hapus aplikasi, pindai dengan Antivirus, dan ganti semua kata sandi dari perangkat aman.',
              'Serangan DDoS — cukup restart router Wi-Fi.'
            ],
            ans: 1,
            why: 'Aplikasi bajakan yang tampak berguna tetapi menyembunyikan pemantau ketikan adalah kombinasi Trojan Horse dan Spyware.'
          },
          {
            title: 'Kasus 3: Login Akun Bank di Wi-Fi Gratis Kafe',
            desc: 'Saat menunggu di kafe, seorang pengunjung terhubung ke jaringan "FREE_WIFI_CAFE" tanpa kata sandi, lalu langsung masuk ke aplikasi perbankan dan mengetikkan PIN tanpa memeriksa keamanan jaringan.',
            opts: [
              'Aman-aman saja selama baterai HP masih penuh.',
              'Berisiko penyadapan data di jaringan publik (Man-in-the-Middle) — transaksi sensitif sebaiknya menggunakan paket data seluler pribadi.',
              'Hanya berbahaya jika menggunakan laptop, aman jika pakai HP.'
            ],
            ans: 1,
            why: 'Wi-Fi publik terbuka sangat rentan disadap pihak ketiga di jaringan yang sama, baik lewat laptop maupun ponsel.'
          },
          {
            title: 'Kasus 4: Pesan Darurat "Akun Anda Akan Diblokir Hari Ini"',
            desc: 'Budi menerima pesan WhatsApp mengatasnamakan pihak sekolah/layanan digital dengan tautan mirip alamat resmi (ada salah eja 1 huruf) yang memintanya segera login dan mengirim kode OTP 6 digit.',
            opts: [
              'Serangan Phishing & Rekayasa Sosial — jangan klik tautan, jangan pernah bagikan kode OTP, dan konfirmasi langsung ke saluran resmi.',
              'Pembaruan otomatis (Update Software) — segera masukkan kode OTP agar akun tidak hilang.',
              'Serangan Worm — cukup hapus foto di galeri.'
            ],
            ans: 0,
            why: 'Menciptakan rasa panik lewat tautan mirip situs resmi untuk mencuri sandi/OTP adalah modus khas Phishing.'
          }
        ];

        const atkStage = el.querySelector('#atk-stage');
        const atkBtns = el.querySelectorAll('#atk-case-btns button');

        function renderAtk(idx) {
          const c = atkCases[idx];
          atkStage.innerHTML = `
            <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:12px;padding:14px 16px;margin-bottom:10px;">
              <div style="font-weight:800;color:var(--midnight-green);margin-bottom:5px;">${c.title}</div>
              <p style="margin:0;font-size:14px;">${c.desc}</p>
            </div>
            <div id="atk-opts" style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px;">
              ${c.opts.map((o, i) => `<button type="button" class="quiz-opt" data-o="${i}">${o}</button>`).join('')}
            </div>
            <div id="atk-fb"></div>
          `;
          const btns = atkStage.querySelectorAll('#atk-opts button');
          const fb = atkStage.querySelector('#atk-fb');
          btns.forEach((b) => {
            b.addEventListener('click', () => {
              const p = Number(b.dataset.o);
              btns.forEach((x) => x.classList.remove('correct', 'wrong'));
              if (p === c.ans) {
                b.classList.add('correct');
                fb.innerHTML = `<div class="callout callout-moss" style="margin:0;"><strong>✅ Diagnosis Tepat!</strong> ${c.why}</div>`;
              } else {
                b.classList.add('wrong');
                btns[c.ans].classList.add('correct');
                fb.innerHTML = `<div class="callout" style="margin:0;"><strong>❌ Belum tepat.</strong> ${c.why}</div>`;
              }
            });
          });
        }

        atkBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            atkBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            renderAtk(Number(btn.dataset.ci));
          });
        });
        renderAtk(0);

        // Switch Lab 1 Tabs
        el.querySelectorAll('#sec-lab1-tabs .tab-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#sec-lab1-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const m = btn.dataset.m;
            el.querySelector('#sec-panel-data').style.display = m === 'data' ? 'block' : 'none';
            el.querySelector('#sec-panel-attack').style.display = m === 'attack' ? 'block' : 'none';
          });
        });
      }
    },

    // ==================== 4. LAB 2: PERANCANG MFA & AUDIT MINDFULNESS DIGITAL ====================
    {
      type: 'interactive',
      title: '4. Studio Perancang MFA (3 Kategori) & Audit Mindfulness Digital',
      intro: 'Rancang kombinasi autentikasi untuk ruang rahasia/akun penting dan cek apakah sudah memenuhi syarat MFA, lalu uji sikap mindfulness pada skenario sehari-hari.',
      html: `
        <div id="sec-lab2-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <button type="button" class="tab-btn active" data-m="mfa">🔐 Mode A: Perancang Autentikasi MFA</button>
          <button type="button" class="tab-btn" data-m="mind">🌿 Mode B: Audit Mindfulness & AI</button>
        </div>

        <!-- PANEL PERANCANG MFA -->
        <div id="sec-panel-mfa">
          <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:12px;padding:14px;margin-bottom:12px;">
            <div style="font-size:13.5px;font-weight:800;color:var(--midnight-green);margin-bottom:8px;">
              Pilih 2 atau 3 Metode Autentikasi untuk Mengamankan Akun / Ruang Rahasia:
            </div>
            <div id="mfa-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;"></div>
          </div>
          <div id="mfa-eval" style="font-size:13.5px;"></div>
        </div>

        <!-- PANEL MINDFULNESS -->
        <div id="sec-panel-mind" style="display:none;">
          <div id="mind-list" style="display:flex;flex-direction:column;gap:10px;"></div>
        </div>
      `,
      onMount(el) {
        // --- MODE A: PERANCANG MFA ---
        const factors = [
          { id: 'pwd', label: '🔑 Kata Sandi (Password)', cat: 'know', catName: 'Diketahui (Knowledge)' },
          { id: 'pin', label: '🔢 PIN 6 Digit', cat: 'know', catName: 'Diketahui (Knowledge)' },
          { id: 'otp', label: '📱 Kode OTP di Ponsel', cat: 'have', catName: 'Dimiliki (Possession)' },
          { id: 'card', label: '💳 Kartu Akses / Token', cat: 'have', catName: 'Dimiliki (Possession)' },
          { id: 'fp', label: '👆 Pemindai Sidik Jari', cat: 'are', catName: 'Biometrik (Inherence)' },
          { id: 'face', label: '👁️ Pemindai Wajah / Retina', cat: 'are', catName: 'Biometrik (Inherence)' }
        ];
        const selected = new Set(['pwd', 'otp']);
        const mfaGrid = el.querySelector('#mfa-grid');
        const mfaEval = el.querySelector('#mfa-eval');

        function renderMfa() {
          mfaGrid.innerHTML = factors
            .map((f) => {
              const on = selected.has(f.id);
              return `
                <button type="button" data-fid="${f.id}" class="quiz-opt ${on ? 'correct' : ''}" style="text-align:left;padding:10px 12px;">
                  <div style="font-weight:800;font-size:13.5px;">${on ? '☑ ' : '☐ '}${f.label}</div>
                  <div style="font-size:11.5px;opacity:0.8;margin-top:2px;">Kategori: ${f.catName}</div>
                </button>
              `;
            })
            .join('');

          mfaGrid.querySelectorAll('button').forEach((btn) => {
            btn.addEventListener('click', () => {
              const id = btn.dataset.fid;
              if (selected.has(id)) selected.delete(id);
              else selected.add(id);
              renderMfa();
            });
          });

          const picked = factors.filter((f) => selected.has(f.id));
          const uniqueCats = new Set(picked.map((f) => f.cat));

          if (picked.length === 0) {
            mfaEval.innerHTML = '<div class="callout" style="margin:0;">Pilih minimal 2 metode dari kategori berbeda di atas untuk menguji rancangan MFA.</div>';
          } else if (uniqueCats.size === 1) {
            mfaEval.innerHTML = `<div class="callout" style="margin:0;"><strong>⚠️ Belum Termasuk MFA (Masih 1 Faktor)!</strong> Meski kamu memilih ${picked.length} metode, semuanya masih berasal dari <strong>1 kategori yang sama</strong> (${picked[0].catName}). Tambahkan minimal 1 metode dari kategori berbeda!</div>`;
          } else if (uniqueCats.size === 2) {
            mfaEval.innerHTML = `<div class="callout callout-moss" style="margin:0;"><strong>✅ Valid: Autentikasi Dua Faktor (2FA / MFA)!</strong> Rancanganmu memadukan <strong>2 kategori berbeda</strong> sehingga jauh lebih aman dibanding kata sandi saja.</div>`;
          } else {
            mfaEval.innerHTML = `<div class="callout callout-moss" style="margin:0;"><strong>🛡️ Sangat Kuat: Autentikasi Tiga Faktor (3FA)!</strong> Seluruh kategori (<em>Diketahui + Dimiliki + Biometrik</em>) terpasang—sangat cocok untuk ruang rahasia atau sistem kritis.</div>`;
          }
        }
        renderMfa();

        // --- MODE B: AUDIT MINDFULNESS ---
        const mindCases = [
          {
            q: '1. Saat mengerjakan esai sekolah, kamu tergoda menyalin mentah seluruh teks dari AI tanpa membacanya ulang.',
            good: 'Gunakan AI hanya untuk kerangka ide/diskusi, lalu tulis ulang dengan pemahaman dan bahasamu sendiri serta cek faktanya.',
            bad: 'Langsung salin-tempel agar cepat selesai, toh hasilnya rapi.'
          },
          {
            q: '2. Ponsel lamamu mulai melambat, padahal hanya baterainya yang lemah dan masih layak untuk membaca e-book.',
            good: 'Perbaiki/ganti baterai atau hibahkan ke yang membutuhkan agar tidak menambah limbah elektronik (e-waste).',
            bad: 'Langsung buang ke tempat sampah rumah tangga biasa lalu beli yang baru.'
          },
          {
            q: '3. Setiap 5 menit belajar, notifikasi media sosial berbunyi sehingga fokusmu terus terputus.',
            good: 'Aktifkan mode Jangan Ganggu (Do Not Disturb) atau letakkan ponsel di ruangan lain selama 45 menit sesi belajar.',
            bad: 'Tetap membalas semua pesan sambil membuka buku pelajaran.'
          }
        ];

        const mindList = el.querySelector('#mind-list');
        mindList.innerHTML = mindCases
          .map(
            (m, i) => `
            <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.28);border-radius:12px;padding:13px 15px;">
              <div style="font-weight:800;font-size:13.5px;color:var(--dark-green);margin-bottom:8px;">${m.q}</div>
              <div style="display:flex;flex-direction:column;gap:7px;">
                <button type="button" class="quiz-opt" data-mi="${i}" data-ok="1">${m.good}</button>
                <button type="button" class="quiz-opt" data-mi="${i}" data-ok="0">${m.bad}</button>
              </div>
              <div id="mind-fb-${i}" style="margin-top:7px;font-size:12.5px;"></div>
            </div>
          `
          )
          .join('');

        mindList.querySelectorAll('button[data-mi]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = btn.dataset.mi;
            const ok = btn.dataset.ok === '1';
            const group = mindList.querySelectorAll(`button[data-mi="${idx}"]`);
            group.forEach((b) => b.classList.remove('correct', 'wrong'));
            btn.classList.add(ok ? 'correct' : 'wrong');
            const fb = el.querySelector(`#mind-fb-${idx}`);
            fb.innerHTML = ok
              ? '<strong style="color:var(--dark-green);">✅ Sikap Mindful!</strong> Keputusan ini menjaga daya berpikir, fokus, dan keberlanjutan lingkungan.'
              : '<strong style="color:#8c3d32;">❌ Kurang tepat.</strong> Kebiasaan ini berisiko melemahkan fokus belajar atau merusak lingkungan.';
          });
        });

        // Switch Lab 2 Tabs
        el.querySelectorAll('#sec-lab2-tabs .tab-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#sec-lab2-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const m = btn.dataset.m;
            el.querySelector('#sec-panel-mfa').style.display = m === 'mfa' ? 'block' : 'none';
            el.querySelector('#sec-panel-mind').style.display = m === 'mind' ? 'block' : 'none';
          });
        });
      }
    },

    // ==================== 5. KARTU ISTILAH 3D ====================
    {
      type: 'flashcards',
      title: '5. Kartu Istilah Penting (Klik untuk Membalik)',
      intro: 'Klik setiap kartu untuk mengingat kembali istilah kunci keamanan siber lanjutan dan mindfulness.',
      cards: [
        {
          icon: '🚨',
          front: 'Data Pribadi Spesifik',
          back: 'Data sangat sensitif seperti <strong>rekam medis, biometrik (sidik jari/wajah), data keuangan, dan catatan kejahatan</strong>.'
        },
        {
          icon: '🔒',
          front: 'Ransomware',
          back: 'Malware yang mengunci/mengenkripsi file korban lalu menuntut tebusan. Pencegahannya adalah rutin membuat <strong>Backup</strong>.'
        },
        {
          icon: '🧱',
          front: 'Firewall & Patch',
          back: '<strong>Firewall</strong> menyaring lalu lintas jaringan mencurigakan; <strong>Patch (Update)</strong> menutup celah keamanan pada sistem.'
        },
        {
          icon: '🔐',
          front: '3 Kategori MFA',
          back: '<strong>Diketahui</strong> (sandi/PIN), <strong>Dimiliki</strong> (HP/OTP/kartu), dan <strong>Biometrik</strong> (sidik jari/wajah/retina). MFA wajib memakai minimal 2 kategori berbeda.'
        },
        {
          icon: '🍪',
          front: 'Cookie & Incognito',
          back: '<strong>Cookie</strong> menyimpan riwayat aktivitas penjelajahan; mode <strong>Incognito/Private</strong> membantu mencegah penyimpanan riwayat di komputer umum.'
        },
        {
          icon: '♻️',
          front: 'Mindfulness & E-Waste',
          back: '<strong>Mindfulness</strong> adalah memakai teknologi secara sadar (tidak pasrah pada AI/notifikasi); <strong>E-Waste</strong> adalah limbah elektronik beracun yang perlu ditekan.'
        }
      ]
    },

    // ==================== 6. TUGAS DISKUSI PENDAMPING BUKU BOS ====================
    {
      type: 'accordion',
      title: '6. Aktivitas Diskusi & Audit (Pendamping Buku BOSP Kelas IX Rev. 2025)',
      intro: 'Klik setiap aktivitas berikut untuk dikerjakan secara berkelompok di kelas.',
      items: [
        {
          title: 'Aktivitas 1: Audit Kasus Kebocoran Data & Penanganannya',
          content:
            'Cari 1 berita resmi mengenai kasus kebocoran data atau serangan <em>phishing</em> di Indonesia. Diskusikan: (1) Jenis data apa yang bocor (Umum atau Spesifik)? (2) Modus serangan apa yang dipakai? (3) Tiga langkah pencegahan yang wajib dilakukan pengguna biasa.'
        },
        {
          title: 'Aktivitas 2: Merancang Sistem Autentikasi Ruang Rahasia',
          content:
            'Bayangkan kamu diminta merancang sistem keamanan pintu ruang server sekolah yang hanya boleh dimasuki 3 orang petugas. Tuliskan rancangan <strong>MFA minimal 2 kategori berbeda</strong> yang kamu pilih beserta alasan mengapa sistem itu sulit dibobol.'
        },
        {
          title: 'Aktivitas 3: Daftar Periksa Mindfulness & Peduli E-Waste',
          content:
            'Buat komitmen pribadi selama 1 pekan: (1) Matikan notifikasi media sosial selama jam belajar, (2) Gunakan AI hanya sebagai teman diskusi bukan mesin <em>copy-paste</em>, dan (3) Matikan perangkat/cabut pengisi daya saat tidak dipakai untuk menghemat energi dan memperpanjang usia gawai.'
        }
      ]
    },

    // ==================== 7. KUIS UJI PEMAHAMAN (8 SOAL) ====================
    {
      type: 'quiz',
      title: '7. Kuis Uji Pemahaman Pengayaan 2 Kelas 9 (8 Soal)',
      intro: 'Kerjakan 8 soal berikut untuk menguji pemahamanmu pada keamanan siber lanjutan dan mindfulness digital.',
      questions: [
        {
          question:
            'Manakah di antara kelompok data berikut yang seluruhnya termasuk DATA PRIBADI SPESIFIK (sangat sensitif)?',
          options: [
            'Nama panggilan, hobi, dan warna kesukaan',
            'Rekam medis, data biometrik (sidik jari/wajah), dan data keuangan pribadi',
            'Kewarganegaraan, nama sekolah, dan jumlah saudara',
            'Makanan favorit, genre musik, dan nama hewan peliharaan'
          ],
          answer: 1,
          explanation:
            'Rekam medis, data biometrik/genetika, data keuangan pribadi, dan catatan hukum termasuk Data Pribadi Spesifik yang berdampak besar jika bocor.'
        },
        {
          question:
            'Jenis malware yang mengunci (mengenkripsi) seluruh dokumen di komputer korban lalu menampilkan pesan permintaan uang tebusan agar file bisa dibuka kembali adalah...',
          options: ['Adware', 'Ransomware', 'Cookie', 'Firewall'],
          answer: 1,
          explanation:
            'Ransomware menyandera data korban dengan enkripsi dan menuntut tebusan (ransom).'
        },
        {
          question:
            'Mengapa melakukan pencadangan data rutin (Backup) ke media terpisah atau penyimpanan awan sangat penting bagi keamanan informasi?',
          options: [
            'Agar komputer tidak perlu memakai kata sandi lagi',
            'Agar data penting tetap dapat dipulihkan jika perangkat rusak, hilang, atau terserang ransomware',
            'Agar ukuran file menjadi 10 kali lebih kecil',
            'Agar sinyal Wi-Fi di rumah menjadi lebih cepat'
          ],
          answer: 1,
          explanation:
            'Backup memastikan kita tetap memiliki salinan aman data penting bila terjadi kerusakan perangkat maupun serangan ransomware.'
        },
        {
          question:
            'Manakah kombinasi metode login berikut yang TIDAK memenuhi syarat Autentikasi Multifaktor (MFA)?',
          options: [
            'Kata sandi + Kode OTP yang dikirim ke ponsel',
            'Kartu ATM + PIN 6 digit',
            'Kata sandi + PIN 6 digit',
            'Pemindai sidik jari + Token fisik bank'
          ],
          answer: 2,
          explanation:
            'Kata sandi dan PIN sama-sama berasal dari satu kategori yaitu "sesuatu yang diketahui" (Knowledge), sehingga belum terhitung multifaktor.'
        },
        {
          question:
            'Saat berada di ruang publik yang menyediakan Wi-Fi gratis tanpa kata sandi, tindakan paling aman jika kamu harus mengakses akun penting atau bertransaksi daring adalah...',
          options: [
            'Langsung login di Wi-Fi gratis tersebut asalkan mengetik dengan cepat',
            'Menggunakan koneksi data seluler pribadi dan memastikan situs memakai protokol HTTPS (ikon gembok)',
            'Menonaktifkan antivirus agar koneksi lebih lancar',
            'Menyimpan kata sandi secara otomatis di browser publik'
          ],
          answer: 1,
          explanation:
            'Jaringan Wi-Fi publik terbuka rentan penyadapan; transaksi sensitif sebaiknya lewat jaringan seluler pribadi dan situs HTTPS.'
        },
        {
          question:
            'Apa tujuan utama pengembang sistem operasi dan peramban (browser) secara rutin merilis pembaruan perangkat lunak (Update / Patch)?',
          options: [
            'Hanya untuk mengganti warna ikon aplikasi',
            'Menutup celah keamanan (bug) yang dapat dimanfaatkan peretas serta memperbaiki kinerja sistem',
            'Menghapus seluruh file tugas pengguna secara otomatis',
            'Mengurangi kapasitas penyimpanan RAM'
          ],
          answer: 1,
          explanation:
            'Update/patch menutup kerentanan keamanan baru agar perangkat tetap terlindungi dari malware dan peretasan.'
        },
        {
          question:
            'Sikap paling tepat yang mencerminkan mindfulness saat memanfaatkan Kecerdasan Artifisial (AI) untuk membantu belajar di sekolah adalah...',
          options: [
            'Menyalin mentah seluruh jawaban AI tanpa membacanya agar tugas selesai dalam 1 menit',
            'Menggunakan AI sebagai alat bantu memahami konsep atau mencari inspirasi, lalu tetap berpikir kritis, memeriksa fakta, dan menulis dengan bahasa sendiri',
            'Menolak sama sekali penggunaan komputer untuk belajar',
            'Mengakui gambar buatan AI sebagai foto dokumentasi asli'
          ],
          answer: 1,
          explanation:
            'Mindfulness dalam penggunaan AI menempatkan AI sebagai alat bantu belajar, bukan pengganti proses berpikir manusia.'
        },
        {
          question:
            'Mengapa membuang ponsel rusak atau baterai bekas sembarangan ke tempat sampah rumah tangga berbahaya bagi lingkungan?',
          options: [
            'Karena termasuk limbah elektronik (e-waste) yang mengandung bahan beracun seperti timbal dan merkuri yang dapat mencemari tanah serta air',
            'Karena baterai bekas akan otomatis terhubung ke jaringan Wi-Fi',
            'Karena ponsel rusak dapat membuat kapasitas Google Drive penuh',
            'Karena plastik ponsel mudah larut menjadi pupuk organik'
          ],
          answer: 0,
          explanation:
            'Limbah elektronik (e-waste) mengandung logam berat beracun sehingga harus dikurangi dengan merawat perangkat, memperbaiki, atau menyalurkannya ke jalur daur ulang resmi.'
        }
      ]
    }
  ]
};
