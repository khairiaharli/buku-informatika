window.MATERI_DATA['k8-etika-digital'] = {
  judul: 'BAB IV: Etika & Keamanan Digital',
  elemen: 'Dampak Sosial Informatika & Literasi Digital',
  tujuan:
    'Memahami konsep jejak digital, menerapkan perlindungan privasi data pribadi dan keamanan akun (kata sandi kuat serta verifikasi dua langkah), menghargai hak cipta karya digital, serta mengenali dan mencegah perundungan digital (cyberbullying).',

  blocks: [
    // ==================== 1. PENGANTAR & PETA KONSEP ====================
    {
      type: 'html',
      title: '1. Menjaga Adab dan Keamanan Diri di Ruang Digital',
      content: `
        <p><em>Bismillahirrahmaanirrahiim.</em> Interaksi kita di internet—mulai dari mengirim pesan di grup kelas, mengunggah foto, hingga memberi komentar di media sosial—memiliki tanggung jawab yang sama besarnya dengan perkataan dan perbuatan di dunia nyata.</p>
        <p>Dalam Surah Al-Hujurat ayat 11–12, Allah melarang orang beriman saling mengolok-olok, memanggil dengan julukan buruk, mencari-cari kesalahan orang lain (<em>tajassus</em>), dan menggunjing (<em>ghibah</em>). Prinsip tersebut menjadi pedoman utama etika bermedia sosial. Di sisi lain, sebagai pengguna teknologi yang cermat, kita juga wajib menjaga keamanan akun serta data pribadi agar tidak disalahgunakan pihak yang tidak bertanggung jawab.</p>

        <div class="callout">
          <div class="callout-title">📌 Dua Pilar Utama Bab Ini</div>
          <ul style="margin-top:6px;margin-bottom:0;">
            <li><strong>Keamanan Digital:</strong> Melindungi data pribadi, akun, dan perangkat dari pencurian data, peretasan, serta penipuan.</li>
            <li><strong>Etika Digital:</strong> Menjaga adab berkomunikasi, menghormati karya orang lain, dan menciptakan ruang daring yang aman dari perundungan.</li>
          </ul>
        </div>

        <div class="mermaid" style="text-align:center;margin:16px 0;">
          flowchart TD
            A["Etika & Keamanan Digital"] --> B["Jejak Digital"]
            A --> C["Keamanan Akun & Privasi"]
            A --> D["Etika & Hak Cipta"]
            A --> E["Pencegahan Cyberbullying"]
            B --> B1["Aktif vs Pasif & Reputasi"]
            C --> C1["Sandi Kuat, 2FA & Data Pribadi"]
            D --> D1["Sopan Santun & Anti-Plagiarisme"]
            E --> E1["Bentuk, Dampak & Cara Melapor"]
        </div>
      `
    },

    // ==================== 2. TAB MATERI INTI ====================
    {
      type: 'tabs',
      title: '2. Materi Inti: Jejak Digital, Privasi Akun, dan Anti-Perundungan',
      intro: 'Buka keempat tab berikut secara berurutan untuk mempelajari pokok bahasan pada bab ini.',
      tabs: [
        {
          label: '👣 Jejak Digital',
          content: `
            <p><strong>Jejak digital (<em>digital footprint</em>)</strong> adalah rekaman data yang tertinggal setiap kali kamu menggunakan internet. Sekali sesuatu diunggah ke ruang publik, salinannya sangat sulit dihapus sepenuhnya karena bisa disimpan atau di-<em>screenshot</em> oleh orang lain.</p>

            <div class="compare-grid">
              <div class="compare-card">
                <h4>✍️ Jejak Digital Aktif</h4>
                <p>Data yang kamu bagikan <strong>secara sadar dan sengaja</strong> ke internet.</p>
                <ul>
                  <li>Mengunggah foto, video, atau status di media sosial.</li>
                  <li>Menulis komentar di YouTube atau forum.</li>
                  <li>Mengisi formulir pendaftaran daring dan mengirim email.</li>
                </ul>
              </div>
              <div class="compare-card accent-moss">
                <h4>📡 Jejak Digital Pasif</h4>
                <p>Data yang terekam <strong>secara otomatis di latar belakang</strong> tanpa kamu ketik langsung.</p>
                <ul>
                  <li>Riwayat situs yang dikunjungi (<em>browser history</em>) dan <em>cookies</em>.</li>
                  <li>Alamat IP dan lokasi GPS saat mengaktifkan aplikasi peta.</li>
                  <li>Kebiasaan menonton video yang dicatat algoritma media sosial.</li>
                </ul>
              </div>
            </div>

            <div class="callout callout-midnight">
              <div class="callout-title">Mengapa Jejak Digital Penting bagi Masa Depan?</div>
              Sekolah lanjutan, universitas, panitia beasiswa, hingga perusahaan sering menelusuri profil digital calon pendaftar. Biasakan menyaring unggahan dengan pertanyaan sederhana: <em>"Apakah saya tetap tenang jika orang tua atau guru melihat postingan ini 5 tahun lagi?"</em>
            </div>
          `
        },
        {
          label: '🔐 Privasi & Keamanan Akun',
          content: `
            <h4 style="margin-bottom:8px;">1. Data Pribadi yang Tidak Boleh Diunggah Sembarangan</h4>
            <p>Menurut prinsip perlindungan data pribadi, beberapa informasi berikut bersifat sensitif dan tidak boleh dipamerkan di akun publik:</p>
            <ul>
              <li><strong>Identitas resmi:</strong> Foto Kartu Pelajar, KK, KTP orang tua, NISN, atau tanggal lahir lengkap.</li>
              <li><strong>Lokasi rutin:</strong> Alamat rumah lengkap, lokasi <em>real-time</em> saat sedang sendirian, atau jadwal rumah kosong saat bepergian.</li>
              <li><strong>Akses keamanan:</strong> Kata sandi (<em>password</em>), PIN, dan <strong>kode OTP</strong> (<em>One-Time Password</em>).</li>
            </ul>

            <h4 style="margin:16px 0 8px;">2. Ciri Kata Sandi Kuat & Verifikasi Dua Langkah (2FA)</h4>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Lapisan Keamanan</th>
                    <th>Aturan Penerapan</th>
                    <th>Contoh / Keterangan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Kata Sandi Kuat (<em>Passphrase</em>)</strong></td>
                    <td>Minimal 12 karakter, gabungkan huruf besar, huruf kecil, angka, dan simbol; hindari nama sendiri atau tanggal lahir; gunakan sandi berbeda untuk tiap akun penting.</td>
                    <td>Hindari: <code class="inline-code">aisyah2012</code><br/>Lebih kuat: <code class="inline-code">KopiSolok#Pagi26!</code></td>
                  </tr>
                  <tr>
                    <td><strong>Verifikasi Dua Langkah (2FA)</strong></td>
                    <td>Menambahkan lapisan verifikasi kedua selain kata sandi (misalnya kode dari aplikasi <em>Authenticator</em> atau SMS resmi) saat masuk dari perangkat baru.</td>
                    <td>Jika sandimu bocor, peretas tetap tidak bisa masuk tanpa kode verifikasi kedua di ponselmu.</td>
                  </tr>
                  <tr>
                    <td><strong>Waspada <em>Phishing</em> & <em>Social Engineering</em></strong></td>
                    <td>Jangan pernah memberikan kode OTP kepada siapa pun, meskipun penelepon mengaku petugas bank, guru, atau admin aplikasi.</td>
                    <td>Cek alamat situs sebelum <em>login</em> dan pastikan memakai <code class="inline-code">https://</code> serta domain resmi.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          label: '🛡️ Pencegahan Cyberbullying',
          content: `
            <p><strong>Perundungan digital (<em>cyberbullying</em>)</strong> adalah tindakan menyakiti, mempermalukan, mengancam, atau mengucilkan seseorang secara sengaja dan berulang melalui perangkat digital atau media sosial.</p>

            <h4 style="margin:12px 0 8px;">Bentuk Cyberbullying yang Sering Terjadi di Kalangan Pelajar</h4>
            <ul>
              <li><strong>Ejekan & Komentar Kasar (<em>Harassment</em>):</strong> Menghina penampilan, nilai, atau latar belakang teman di kolom komentar maupun grup chat.</li>
              <li><strong>Pengucilan Sengaja (<em>Exclusion</em>):</strong> Membuat grup khusus untuk membicarakan keburukan satu teman atau mengeluarkannya dari grup kelas tanpa alasan jelas.</li>
              <li><strong>Penyebaran Aib / Editan Foto:</strong> Mengambil foto teman tanpa izin, mengeditnya menjadi bahan olok-olok (<em>meme</em>), atau menyebarkan tangkapan layar percakapan pribadi.</li>
              <li><strong>Doxing:</strong> Sengaja menyebarkan alamat rumah, nomor telepon, atau data pribadi seseorang ke publik tanpa izin dengan niat mempermalukan atau meneror.</li>
            </ul>

            <div class="callout callout-moss">
              <div class="callout-title">4 Langkah Jika Mengalami atau Melihat Cyberbullying</div>
              <ol style="margin-top:6px;margin-bottom:0;">
                <li><strong>Jangan membalas dengan makian:</strong> Membalas emosi dengan kata kasar hanya memperpanjang konflik dan bisa merugikanmu sendiri.</li>
                <li><strong>Simpan bukti:</strong> Ambil tangkapan layar (<em>screenshot</em>) pesan, komentar, serta nama akun pelaku lengkap dengan tanggalnya.</li>
                <li><strong>Blokir dan laporkan (<em>Block & Report</em>):</strong> Gunakan fitur blokir dan laporkan di aplikasi agar pelaku tidak bisa menghubungimu lagi.</li>
                <li><strong>Ceritakan kepada orang dewasa tepercaya:</strong> Segera lapor ke orang tua, wali kelas, atau guru BK. Kamu tidak perlu menanggungnya sendirian.</li>
              </ol>
            </div>
          `
        },
        {
          label: '©️ Etika Komunikasi & Hak Cipta',
          content: `
            <h4 style="margin-bottom:8px;">1. Etika Berkomunikasi di Ruang Daring (Netiket)</h4>
            <ul>
              <li><strong>Gunakan salam dan bahasa santun</strong> saat menghubungi guru atau orang yang lebih tua; sebutkan nama dan kelas di awal pesan serta perhatikan jam pengiriman pesan.</li>
              <li><strong>Hindari HURUF KAPITAL SEMUA</strong> dalam percakapan karena di ruang teks hal itu dimaknai sebagai nada membentak.</li>
              <li><strong>Minta izin sebelum mengunggah foto orang lain:</strong> Pastikan teman atau anggota keluarga nyaman jika fotonya dipasang di media sosial.</li>
            </ul>

            <h4 style="margin:16px 0 8px;">2. Menghargai Hak Cipta & Menghindari Plagiarisme</h4>
            <p>Setiap tulisan, foto, ilustrasi, video, dan musik di internet memiliki pemilik hak cipta. Menyalin karya orang lain lalu mengakuinya sebagai buatan sendiri disebut <strong>plagiarisme</strong>—tindakan yang melanggar etika akademik dan hukum.</p>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Tindakan</th>
                    <th>Status</th>
                    <th>Cara yang Benar</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Menyalin seluruh artikel blog lalu ditempel ke tugas tanpa diubah</td>
                    <td>❌ Plagiarisme</td>
                    <td>Baca, pahami, tulis ulang dengan bahasamu sendiri (<em>parafrase</em>), lalu cantumkan sumbernya.</td>
                  </tr>
                  <tr>
                    <td>Mengambil foto atau ilustrasi untuk presentasi sekolah</td>
                    <td>✅ Boleh dengan aturan</td>
                    <td>Gunakan gambar berlisensi bebas (<em>Creative Commons</em> / Unsplash / Pixabay) dan tuliskan sumber di bawah gambar.</td>
                  </tr>
                  <tr>
                    <td>Mengunduh aplikasi berbayar versi bajakan (<em>crack</em>)</td>
                    <td>❌ Melanggar hak cipta & berisiko</td>
                    <td>Gunakan alternatif resmi yang gratis/terbuka (misal Google Docs, Canva Education, GIMP). File bajakan sangat sering disusupi virus (<em>malware</em>).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },

    // ==================== 3. LAB INTERAKTIF 1: PENGUJI KATA SANDI ====================
    {
      type: 'interactive',
      title: '3. Lab Keamanan Akun: Uji Kekuatan Kata Sandi',
      intro: 'Ketik contoh kata sandi latihan di kotak bawah (JANGAN gunakan kata sandi akun aslimu!) untuk melihat apakah sandi tersebut sudah memenuhi standar keamanan.',
      html: `
        <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:14px;padding:18px;">
          <label for="pw-input" style="display:block;font-size:13.5px;font-weight:800;color:var(--midnight-green);margin-bottom:8px;">
            Ketik Contoh Kata Sandi Latihan:
          </label>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
            <input type="text" id="pw-input" placeholder="Contoh: solok123 atau KopiSolok#Pagi26!" autocomplete="off"
              style="flex:1;min-width:220px;padding:11px 14px;border-radius:10px;border:2px solid var(--midnight-green);font-family:'JetBrains Mono',monospace;font-size:14.5px;background:#fff;color:var(--dark-green);" />
            <button type="button" id="pw-sample-weak" class="btn-outline">Coba Sandi Lemah</button>
            <button type="button" id="pw-sample-strong" class="btn-primary">Coba Sandi Kuat</button>
          </div>

          <!-- Meter Kekuatan -->
          <div style="margin-bottom:14px;">
            <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:6px;">
              <span>Tingkat Kekuatan:</span>
              <span id="pw-level" style="color:var(--midnight-green);">Belum diisi</span>
            </div>
            <div style="height:10px;background:rgba(10,51,35,0.12);border-radius:99px;overflow:hidden;">
              <div id="pw-bar" style="height:100%;width:0%;background:var(--rosy-brown);border-radius:99px;transition:width 0.3s ease, background 0.3s ease;"></div>
            </div>
          </div>

          <!-- Daftar Ceklis Kriteria -->
          <div id="pw-checks" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;font-size:13px;margin-bottom:12px;"></div>

          <div id="pw-advice" style="font-size:13.5px;padding:11px 14px;border-radius:10px;background:rgba(131,153,88,0.14);border-left:4px solid var(--moss-green);">
            Tips: Gabungkan 2–3 kata tak terduga dengan angka dan simbol (metode <em>passphrase</em>), misalnya <code class="inline-code">BukuHijau@Solok88</code>.
          </div>
        </div>
      `,
      onMount(el) {
        const input = el.querySelector('#pw-input');
        const levelEl = el.querySelector('#pw-level');
        const barEl = el.querySelector('#pw-bar');
        const checksEl = el.querySelector('#pw-checks');
        const adviceEl = el.querySelector('#pw-advice');

        const weakPatterns = ['123456', 'password', 'qwerty', 'admin', 'rahasia', '12345678', 'abcdef', '000000'];

        function evaluate(val) {
          const hasLen = val.length >= 12;
          const hasUpper = /[A-Z]/.test(val);
          const hasLower = /[a-z]/.test(val);
          const hasNum = /[0-9]/.test(val);
          const hasSym = /[^A-Za-z0-9\s]/.test(val);
          const lowerVal = val.toLowerCase();
          const noCommon = val.length > 0 && !weakPatterns.some((w) => lowerVal.includes(w));

          const rules = [
            { ok: hasLen, text: `Panjang minimal 12 karakter (saat ini: ${val.length})` },
            { ok: hasUpper, text: 'Mengandung huruf kapital (A–Z)' },
            { ok: hasLower, text: 'Mengandung huruf kecil (a–z)' },
            { ok: hasNum, text: 'Mengandung angka (0–9)' },
            { ok: hasSym, text: 'Mengandung simbol (!@#$%^&*)' },
            { ok: noCommon, text: 'Tidak memakai pola umum (123456, password, qwerty)' }
          ];

          checksEl.innerHTML = rules
            .map(
              (r) => `
              <div style="padding:7px 10px;border-radius:8px;background:${
                r.ok ? 'rgba(131,153,88,0.2)' : 'rgba(211,150,140,0.18)'
              };border:1px solid ${r.ok ? 'var(--moss-green)' : 'rgba(211,150,140,0.6)'};">
                ${r.ok ? '✅' : '⬜'} ${r.text}
              </div>
            `
            )
            .join('');

          if (!val) {
            levelEl.textContent = 'Belum diisi';
            barEl.style.width = '0%';
            adviceEl.innerHTML =
              'Tips: Gabungkan 2–3 kata yang mudah diingat dengan angka dan simbol (<em>passphrase</em>), bukan nama sendiri atau tanggal lahir.';
            return;
          }

          let score = rules.filter((r) => r.ok).length;
          if (!noCommon) score = Math.min(score, 2);

          if (score <= 2) {
            levelEl.textContent = 'Sangat Lemah (Mudah Ditebak)';
            levelEl.style.color = '#a94438';
            barEl.style.width = '25%';
            barEl.style.background = '#a94438';
            adviceEl.innerHTML =
              '⚠️ Sandi ini terlalu pendek atau memakai pola umum yang bisa ditebak program peretas dalam hitungan detik.';
          } else if (score <= 4) {
            levelEl.textContent = 'Sedang (Perlu Ditingkatkan)';
            levelEl.style.color = '#9a6324';
            barEl.style.width = '60%';
            barEl.style.background = 'var(--rosy-brown)';
            adviceEl.innerHTML =
              '🔧 Sudah cukup baik, tetapi perpanjang hingga minimal 12 karakter dan lengkapi kombinasi huruf besar, angka, serta simbol.';
          } else if (score === 5) {
            levelEl.textContent = 'Kuat';
            levelEl.style.color = 'var(--midnight-green)';
            barEl.style.width = '85%';
            barEl.style.background = 'var(--moss-green)';
            adviceEl.innerHTML =
              '👍 Sandi sudah kuat! Tinggal lengkapi satu kriteria tersisa dan aktifkan <strong>2FA</strong> pada akunmu.';
          } else {
            levelEl.textContent = 'Sangat Kuat';
            levelEl.style.color = 'var(--dark-green)';
            barEl.style.width = '100%';
            barEl.style.background = 'var(--midnight-green)';
            adviceEl.innerHTML =
              '✅ Memenuhi seluruh kriteria sandi kuat. Ingat: jangan gunakan sandi yang sama di semua akun dan jangan pernah membagikannya ke siapa pun.';
          }
        }

        input.addEventListener('input', () => evaluate(input.value));
        el.querySelector('#pw-sample-weak').addEventListener('click', () => {
          input.value = 'nadia123456';
          evaluate(input.value);
        });
        el.querySelector('#pw-sample-strong').addEventListener('click', () => {
          input.value = 'TehAlahan#Sejuk26!';
          evaluate(input.value);
        });

        evaluate('');
      }
    },

    // ==================== 4. LAB INTERAKTIF 2: AUDIT PRIVASI & CYBERBULLYING ====================
    {
      type: 'interactive',
      title: '4. Simulasi Kasus: Audit Kebocoran Data & Sikap Anti-Perundungan',
      intro: 'Pilih kasus di bawah ini, lalu tentukan langkah yang paling aman dan beretika.',
      html: `
        <div id="et-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <button class="tab-btn active" data-k="0">🪪 Kasus 1: Foto Kartu Pelajar</button>
          <button class="tab-btn" data-k="1">💬 Kasus 2: Grup Ejekan Kelas</button>
          <button class="tab-btn" data-k="2">✈️ Kasus 3: Update Liburan Rumah Kosong</button>
        </div>
        <div id="et-stage"></div>
      `,
      onMount(el) {
        const cases = [
          {
            label: 'Audit Kebocoran Data Pribadi',
            story:
              'Seseorang mengunggah foto <strong>Kartu Pelajar baru</strong> ke akun media sosial publik dengan keterangan: <em>"Alhamdulillah kartu pelajar baruku sudah jadi!"</em>. Di kartu tersebut terlihat jelas nama lengkap, NISN, tanggal lahir, alamat rumah, dan nama sekolah.',
            question: 'Apa risiko utama dari unggahan tersebut dan langkah terbaik yang harus dilakukan?',
            options: [
              'Tidak ada risiko karena hanya kartu pelajar, bukan KTP',
              'Data pribadi (NISN, alamat, tanggal lahir) berisiko disalahgunakan untuk penipuan atau penyamaran akun; sebaiknya foto tidak diunggah ke publik atau seluruh data sensitif ditutup rapat sebelum dibagikan',
              'Cukup menambahkan stiker senyum di pojok foto tanpa menutup alamat rumah'
            ],
            answer: 1,
            explain:
              'Gabungan nama lengkap, tanggal lahir, NISN, dan alamat rumah sudah cukup bagi penipu untuk melakukan pencurian identitas atau penipuan yang mengatasnamakan siswa/keluarga.'
          },
          {
            label: 'Menghadapi Cyberbullying',
            story:
              'Di grup chat pertemanan, beberapa orang mulai mengunggah foto seorang teman sekelas yang diedit lucu-lucuan tanpa izin, lalu menertawakannya ramai-ramai. Kamu melihat teman yang dijadikan bahan ejekan itu langsung keluar dari grup.',
            question: 'Sebagai anggota grup yang melihat kejadian tersebut, sikap paling tepat adalah...',
            options: [
              'Ikut mengirim stiker tertawa supaya tidak dianggap kaku oleh teman lain',
              'Diam saja lalu ikut menyebarkan foto editan itu ke grup lain',
              'Tidak ikut menyebarkan, mengingatkan teman secara baik agar foto dihapus, memberi dukungan kepada teman yang diejek, dan melapor ke wali kelas/guru BK jika terus berlanjut'
            ],
            answer: 2,
            explain:
              'Menghentikan penyebaran ejekan, menunjukkan empati kepada korban, dan melibatkan guru/orang dewasa saat perundungan berlanjut adalah sikap warga digital yang bertanggung jawab.'
          },
          {
            label: 'Privasi Lokasi & Keamanan Keluarga',
            story:
              'Keluargamu sedang berangkat mudik ke luar kota selama 5 hari. Sebelum berangkat, kamu ingin mengunggah foto koper di depan rumah dengan keterangan: <em>"Akhirnya rumah kosong 5 hari, mudik dulu ke Bandung!"</em> disertai tag lokasi rumah.',
            question: 'Mengapa unggahan tersebut tidak aman dilakukan secara langsung (real-time)?',
            options: [
              'Karena foto koper tidak menarik bagi pengikut media sosial',
              'Karena memberi tahu orang asing bahwa rumah sedang kosong beserta alamat lokasinya, sehingga meningkatkan risiko pencurian',
              'Karena kuota internet akan cepat habis jika menandai lokasi'
            ],
            answer: 1,
            explain:
              'Membagikan informasi rumah kosong dan lokasi secara langsung (real-time) membuka celah kejahatan fisik. Jika ingin berbagi foto liburan, unggahlah setelah kembali ke rumah dan tanpa menandai alamat rumah.'
          }
        ];

        const stage = el.querySelector('#et-stage');
        const tabBtns = el.querySelectorAll('#et-tabs .tab-btn');

        function renderCase(i) {
          const c = cases[i];
          stage.innerHTML = `
            <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:14px;padding:18px;margin-bottom:14px;">
              <span class="badge badge-sem" style="margin-bottom:8px;display:inline-block;">${c.label}</span>
              <p style="margin:6px 0 10px;font-size:14.5px;">${c.story}</p>
              <div style="font-weight:800;color:var(--midnight-green);font-size:14.5px;">${c.question}</div>
            </div>
            <div id="et-opts" style="display:flex;flex-direction:column;gap:9px;margin-bottom:12px;">
              ${c.options
                .map((opt, idx) => `<button class="quiz-opt" data-opt="${idx}">${opt}</button>`)
                .join('')}
            </div>
            <div id="et-fb"></div>
          `;

          const btns = stage.querySelectorAll('#et-opts button');
          const fb = stage.querySelector('#et-fb');

          btns.forEach((btn) => {
            btn.addEventListener('click', () => {
              const chosen = Number(btn.dataset.opt);
              btns.forEach((b) => b.classList.remove('correct', 'wrong'));
              if (chosen === c.answer) {
                btn.classList.add('correct');
                fb.innerHTML = `<div class="callout callout-moss" style="margin:0;"><strong>✅ Tepat!</strong> ${c.explain}</div>`;
              } else {
                btn.classList.add('wrong');
                btns[c.answer].classList.add('correct');
                fb.innerHTML = `<div class="callout" style="margin:0;"><strong>❌ Kurang tepat.</strong> ${c.explain}</div>`;
              }
            });
          });
        }

        tabBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            tabBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            renderCase(Number(btn.dataset.k));
          });
        });

        renderCase(0);
      }
    },

    // ==================== 5. KARTU ISTILAH 3D ====================
    {
      type: 'flashcards',
      title: '5. Kartu Istilah Penting (Klik untuk Membalik)',
      intro: 'Klik setiap kartu untuk mengingat kembali istilah utama pada bab Etika dan Keamanan Digital.',
      cards: [
        {
          icon: '👣',
          front: 'Jejak Digital',
          back: 'Rekaman aktivitas di internet, terbagi menjadi <strong>aktif</strong> (diunggah sadar) dan <strong>pasif</strong> (terekam otomatis oleh sistem).'
        },
        {
          icon: '🔑',
          front: '2FA (Verifikasi 2 Langkah)',
          back: 'Keamanan tambahan selain kata sandi berupa kode khusus saat masuk dari perangkat baru agar akun tidak mudah diretas.'
        },
        {
          icon: '🎣',
          front: 'Phishing',
          back: 'Upaya penipuan lewat tautan, pesan, atau situs tiruan untuk mencuri kata sandi, PIN, atau kode OTP korban.'
        },
        {
          icon: '📢',
          front: 'Doxing',
          back: 'Tindakan menyebarkan data pribadi seseorang (alamat, nomor telepon, identitas) ke publik tanpa izin untuk meneror atau mempermalukan.'
        },
        {
          icon: '🛡️',
          front: 'Cyberbullying',
          back: 'Perundungan secara sengaja dan berulang di ruang digital melalui ejekan, pengucilan, ancaman, atau penyebaran aib.'
        },
        {
          icon: '©️',
          front: 'Plagiarisme',
          back: 'Menyalin tulisan, gambar, atau karya milik orang lain lalu mengakuinya sebagai karya sendiri tanpa izin atau pencantuman sumber.'
        }
      ]
    },

    // ==================== 6. ANGGAPAN KELIRU & TUGAS PRAKTIK ====================
    {
      type: 'accordion',
      title: '6. Anggapan yang Sering Keliru & Tugas Praktik Kelas',
      intro: 'Klik untuk membuka pelurusan anggapan umum serta panduan tugas proyek keamanan dan etika digital.',
      items: [
        {
          title: 'Anggapan keliru: "Kalau postingan sudah saya hapus, berarti jejaknya hilang 100%."',
          content:
            'Sebelum dihapus, postingan tersebut bisa saja sudah di-<em>screenshot</em>, disimpan, atau diunduh orang lain. Karena itu, pertimbangkan baik-baik sebelum menekan tombol kirim.'
        },
        {
          title: 'Anggapan keliru: "Akun saya sudah aman karena saya pakai mode samaran (Incognito)."',
          content:
            'Mode <em>Incognito</em> hanya mencegah riwayat tersimpan di browser perangkatmu sendiri. Penyedia internet (ISP), pengelola jaringan Wi-Fi, dan situs yang kamu kunjungi tetap dapat mencatat aktivitasmu.'
        },
        {
          title: 'Tugas 1 (Studi Kasus): Audit Kebocoran Data Pribadi',
          content:
            'Guru membagikan 3 contoh tangkapan layar profil atau unggahan media sosial fiktif. Secara berkelompok, identifikasi minimal <strong>3 data sensitif yang bocor</strong> pada setiap gambar, jelaskan potensi risikonya, lalu tuliskan rekomendasi perbaikannya.'
        },
        {
          title: 'Tugas 2 (Proyek Kreatif): Poster Kampanye Adab Digital',
          content:
            'Rancang 1 poster digital (di Canva atau Google Slides) bertema <strong>"Ruang Digital Sehat & Aman"</strong> yang memuat 4 aturan praktis menjaga privasi akun atau mencegah <em>cyberbullying</em>. Pastikan memakai gambar bebas hak cipta dan mencantumkan sumber jika mengutip data.'
        }
      ]
    },

    // ==================== 7. KUIS UJI PEMAHAMAN (8 SOAL) ====================
    {
      type: 'quiz',
      title: '7. Kuis Uji Pemahaman Bab IV (8 Soal)',
      intro: 'Pilih jawaban yang paling tepat untuk mengukur pemahamanmu mengenai etika dan keamanan digital.',
      questions: [
        {
          question:
            'Manakah contoh aktivitas berikut yang termasuk JEJAK DIGITAL PASIF?',
          options: [
            'Menulis komentar pada video pembelajaran di YouTube',
            'Mengunggah foto kegiatan pramuka di akun media sosial',
            'Catatan alamat IP, lokasi GPS, dan riwayat penelusuran yang terekam otomatis oleh situs web',
            'Mengirim tugas melalui formulir Google Forms'
          ],
          answer: 2,
          explanation:
            'Jejak digital pasif adalah data yang dikumpulkan otomatis oleh sistem, browser, atau aplikasi tanpa kita unggah secara langsung.'
        },
        {
          question:
            'Di antara empat pilihan berikut, manakah contoh kata sandi yang PALING KUAT untuk mengamankan akun belajar?',
          options: [
            '123456789012',
            'fatimah2012',
            'passwordku',
            'LembahGumanti#74!'
          ],
          answer: 3,
          explanation:
            'LembahGumanti#74! memiliki panjang lebih dari 12 karakter, memadukan huruf kapital, huruf kecil, simbol, dan angka, serta tidak menggunakan pola umum.'
        },
        {
          question:
            'Mengapa mengaktifkan Verifikasi Dua Langkah (2FA) sangat dianjurkan pada akun email atau media sosial?',
          options: [
            'Agar kuota internet menjadi lebih hemat saat membuka aplikasi',
            'Karena meskipun kata sandi bocor, pihak asing tetap tidak bisa masuk tanpa kode verifikasi kedua di perangkat pemilik asli',
            'Agar akun tidak perlu lagi menggunakan kata sandi sama sekali',
            'Supaya jumlah pengikut di media sosial bertambah otomatis'
          ],
          answer: 1,
          explanation:
            '2FA menambahkan lapisan keamanan kedua sehingga pencuri kata sandi tetap terhambat saat mencoba masuk dari perangkat lain.'
        },
        {
          question:
            'Seseorang menelepon dan mengaku sebagai petugas resmi sebuah aplikasi belanja, lalu memintamu menyebutkan 6 digit kode OTP yang baru masuk lewat SMS agar hadiahmu bisa dicairkan. Tindakan paling aman adalah...',
          options: [
            'Segera membacakan kode OTP sebelum waktunya habis',
            'Menutup telepon dan tidak pernah memberikan kode OTP kepada siapa pun karena itu ciri penipuan (phishing/social engineering)',
            'Mengirimkan tangkapan layar SMS kode OTP lewat WhatsApp saja',
            'Memberikan kata sandi akun agar petugas mudah mengeceknya'
          ],
          answer: 1,
          explanation:
            'Kode OTP bersifat sangat rahasia dan berfungsi sebagai kunci masuk akun. Pihak resmi tidak pernah meminta kode OTP pengguna.'
        },
        {
          question:
            'Tindakan sengaja menyebarkan alamat rumah dan nomor telepon pribadi seseorang ke media sosial tanpa izin dengan tujuan mempermalukan atau meneror korban dikenal dengan istilah...',
          options: ['Parafrase', 'Doxing', 'Cookies', 'Backup'],
          answer: 1,
          explanation:
            'Doxing adalah penyebaran informasi pribadi sensitif milik orang lain ke publik tanpa persetujuan yang bersangkutan.'
        },
        {
          question:
            'Jika kamu menerima pesan ancaman atau ejekan berulang dari akun tidak dikenal di media sosial, urutan tindakan yang paling tepat adalah...',
          options: [
            'Membalas dengan kata-kata lebih kasar lalu menghapus seluruh bukti chat',
            'Menyimpan bukti tangkapan layar (screenshot), memblokir & melaporkan akun pelaku, lalu menceritakan kejadiannya kepada orang tua atau guru',
            'Mengajak teman sekelas untuk ikut menghina akun pelaku di kolom komentar',
            'Menyembunyikan kejadian tersebut dan tidak memberi tahu siapa pun'
          ],
          answer: 1,
          explanation:
            'Menyimpan bukti, memblokir/melaporkan akun, serta melibatkan orang dewasa tepercaya adalah langkah aman dan terukur dalam menghadapi cyberbullying.'
        },
        {
          question:
            'Dalam mengerjakan makalah Bahasa Indonesia, Raka mengambil 3 paragraf dari sebuah situs berita lalu menempelkannya langsung tanpa mengubah kalimat dan tanpa mencantumkan sumbernya. Perbuatan Raka termasuk...',
          options: [
            'Jejak digital pasif',
            'Plagiarisme yang melanggar etika akademik dan hak cipta',
            'Verifikasi dua langkah',
            'Parafrase yang benar'
          ],
          answer: 1,
          explanation:
            'Menyalin karya orang lain secara mentah tanpa izin, parafrase, maupun penyebutan sumber merupakan plagiarisme.'
        },
        {
          question:
            'Saat ingin mengirim pesan WhatsApp kepada guru pada malam hari untuk menanyakan tugas sekolah, contoh penerapan etika digital (netiket) yang paling tepat adalah...',
          options: [
            'Mengirim pesan pukul 23.30 dengan tulisan: "BU TUGASNYA KUMPUL KAPAN???"',
            'Mengirim pesan di jam wajar dengan salam, menyebutkan nama dan kelas, serta menyampaikan pertanyaan dengan bahasa yang sopan',
            'Menelepon berkali-kali hingga diangkat meskipun sudah larut malam',
            'Mengirim satu huruf "P" berkali-kali agar pesan segera dibaca'
          ],
          answer: 1,
          explanation:
            'Memperhatikan waktu yang sopan, membuka dengan salam, memperkenalkan identitas diri, dan menggunakan bahasa santun merupakan bagian penting dari netiket.'
        }
      ]
    }
  ]
};
