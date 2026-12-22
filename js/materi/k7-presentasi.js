window.MATERI_DATA['k7-presentasi'] = {
  judul: 'BAB V: Aplikasi Presentasi & Komunikasi',
  elemen: 'Literasi Digital',
  tujuan:
    'Mengenali antarmuka aplikasi presentasi, menerapkan prinsip desain salindia yang mudah dibaca, menyisipkan teks, gambar, bentuk, dan multimedia secara proporsional, membedakan transisi dan animasi, serta mempresentasikan gagasan secara lisan dengan sikap yang baik.',

  blocks: [
    // ==================== 1. PENGANTAR & PETA KONSEP ====================
    {
      type: 'html',
      title: '1. Menyampaikan Gagasan dengan Jelas dan Rapi',
      content: `
        <p><em>Bismillahirrahmaanirrahiim.</em> Dalam Surah An-Nahl ayat 125, Allah berfirman agar kita menyeru dan menyampaikan kebaikan dengan hikmah serta pelajaran yang baik. Salah satu sifat wajib rasul adalah <strong>Tablig</strong>, yaitu menyampaikan pesan secara jelas, jujur, dan mudah dipahami pendengarnya.</p>
        <p>Di kelas maupun dunia kerja, penyampaian gagasan dibantu oleh <strong>aplikasi presentasi</strong> seperti <strong>Google Slides</strong>, <strong>Microsoft PowerPoint</strong>, atau <strong>Canva</strong>. Berbeda dengan aplikasi pengolah kata yang berbentuk halaman panjang ke bawah, aplikasi presentasi tersusun dari lembaran-lembaran terpisah yang disebut <strong>salindia (<em>slide</em>)</strong>.</p>

        <div class="callout">
          <div class="callout-title">📌 Fungsi Utama Slide Presentasi</div>
          Slide presentasi <strong>bukan tempat menyalin seluruh isi makalah</strong> untuk dibaca keras-keras di depan kelas. Slide berfungsi sebagai alat bantu visual agar pendengar cepat menangkap poin utama sementara kamu menjelaskan rinciannya secara lisan.
        </div>

        <div class="mermaid" style="text-align:center;margin:16px 0;">
          flowchart TD
            A["Aplikasi Presentasi & Komunikasi"] --> B["Antarmuka Aplikasi"]
            A --> C["Desain Slide Efektif"]
            A --> D["Objek & Multimedia"]
            A --> E["Transisi, Animasi & Presentasi Lisan"]
            B --> B1["Slide Pane, Navigation, Notes, Slide Show"]
            C --> C1["Less is More, Kontras Warna, Ukuran Huruf"]
            D --> D1["Text Box, Gambar, Shapes, Audio/Video"]
            E --> E1["Beda Transisi vs Animasi & Sikap Bicara"]
        </div>
      `
    },

    // ==================== 2. TAB MATERI INTI ====================
    {
      type: 'tabs',
      title: '2. Materi Inti Aplikasi Presentasi',
      intro: 'Buka setiap tab berikut secara berurutan untuk mempelajari bagian antarmuka, aturan desain, pengelolaan objek, hingga tata cara berbicara di depan kelas.',
      tabs: [
        {
          label: '🖥️ Antarmuka Aplikasi',
          content: `
            <p>Baik di Google Slides maupun Microsoft PowerPoint, terdapat lima bagian layar kerja yang perlu kamu kenali sejak awal:</p>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Bagian Antarmuka</th>
                    <th>Letak di Layar</th>
                    <th>Fungsi Utama</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Slide Pane (Kanvas Utama)</strong></td>
                    <td>Area besar di tengah</td>
                    <td>Tempat mengetik poin teks, menempatkan gambar, bentuk, dan mengatur tata letak slide aktif.</td>
                  </tr>
                  <tr>
                    <td><strong>Slide Navigation</strong></td>
                    <td>Kolom sebelah kiri</td>
                    <td>Menampilkan urutan gambar kecil (<em>thumbnail</em>) seluruh slide untuk berpindah atau menggeser urutan materi.</td>
                  </tr>
                  <tr>
                    <td><strong>Toolbar / Ribbon</strong></td>
                    <td>Bagian atas layar</td>
                    <td>Kumpulan menu dan ikon (<em>Insert, Format, Slide, Transition</em>) untuk menyisipkan objek dan mengatur tampilan.</td>
                  </tr>
                  <tr>
                    <td><strong>Speaker Notes (Catatan Pembicara)</strong></td>
                    <td>Kotak kecil di bawah slide</td>
                    <td>Tempat menulis catatan pengingat yang <strong>hanya terlihat di layar presenter</strong>, tidak muncul di layar proyektor penonton.</td>
                  </tr>
                  <tr>
                    <td><strong>Slide Show / Present</strong></td>
                    <td>Pojok kanan atas atau tombol <code class="inline-code">F5</code></td>
                    <td>Menampilkan presentasi dalam mode layar penuh (<em>full screen</em>) saat mulai berbicara.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          label: '🎨 Aturan Desain Slide',
          content: `
            <p>Bayangkan slide presentasi seperti <strong>papan reklame di pinggir jalan</strong>: pengendara harus bisa menangkap pesannya dalam hitungan detik. Terapkan empat aturan dasar berikut:</p>

            <div class="compare-grid">
              <div class="compare-card">
                <h4>1. Satu Slide, Satu Pesan</h4>
                <p>Jangan menumpuk pengertian, sejarah, dan kesimpulan di satu halaman. Pisahkan setiap topik ke slide tersendiri agar fokus penonton terjaga.</p>
              </div>
              <div class="compare-card accent-moss">
                <h4>2. Aturan Less is More</h4>
                <p>Gunakan poin-poin singkat (<em>bullet points</em>), bukan paragraf panjang. Patokan mudahnya: maksimal sekitar <strong>6 baris per slide</strong> dan <strong>6 kata per baris</strong>.</p>
              </div>
              <div class="compare-card accent-rosy">
                <h4>3. Kontras Warna yang Jelas</h4>
                <p>Latar belakang <strong>gelap</strong> dipadukan dengan teks <strong>terang</strong> (putih/kuning muda). Latar belakang <strong>terang</strong> dipadukan dengan teks <strong>gelap</strong> (hitam/biru tua). Hindari warna mencolok yang saling bertabrakan.</p>
              </div>
              <div class="compare-card">
                <h4>4. Ukuran Huruf Cukup Besar</h4>
                <p>Gunakan ukuran huruf minimal <strong>24 pt</strong> untuk isi teks dan <strong>36–40 pt</strong> untuk judul agar penonton di bangku paling belakang tetap bisa membaca dengan nyaman.</p>
              </div>
            </div>
          `
        },
        {
          label: '🖼️ Objek & Multimedia',
          content: `
            <h4 style="margin-bottom:8px;">1. Menyisipkan Teks, Gambar, dan Bagan (<code class="inline-code">Insert</code>)</h4>
            <ul>
              <li><strong>Text Box (Kotak Teks):</strong> Wadah teks yang bisa digeser bebas ke posisi mana pun di atas slide.</li>
              <li><strong>Gambar (<em>Pictures / Image</em>):</strong> Pilih foto yang tajam (tidak buram) dan ubah ukurannya dengan menarik <strong>titik sudut</strong> agar gambar tidak gepeng.</li>
              <li><strong>Shapes & SmartArt / Diagram:</strong> Gunakan panah, kotak, atau bagan alur untuk menjelaskan tahapan atau struktur organisasi agar lebih mudah dipahami daripada daftar teks biasa.</li>
              <li><strong>Pengaturan Lapisan (<em>Order / Arrange</em>):</strong> Jika foto menutupi judul, klik kanan pada objek lalu pilih <strong>Send to Back</strong> (kirim ke lapisan belakang) atau pilih <strong>Bring to Front</strong> (bawa ke lapisan depan) pada teks judulnya.</li>
            </ul>

            <h4 style="margin:16px 0 8px;">2. Menambahkan Audio dan Video</h4>
            <div class="callout callout-moss">
              <div class="callout-title">Aturan Pemakaian Multimedia & Opsi Playback</div>
              <ul style="margin-bottom:0;">
                <li><strong>Durasi video singkat:</strong> Maksimal <strong>1–2 menit</strong> saja sebagai pembuka atau ilustrasi. Video berdurasi terlalu lama (misalnya 15 menit) akan menghabiskan waktu bicara presenter dan membuat penonton pasif.</li>
                <li><strong>Volume musik latar:</strong> Jika memakai musik instrumental (misalnya iringan lembut atau saluang), atur volumenya <strong>rendah (<em>Low</em>)</strong> agar tidak menutupi suara pembicara.</li>
                <li><strong>Opsi Pemutaran (<em>Playback</em>):</strong> Pilih <strong>Start On Click</strong> jika video/audio baru diputar saat diklik, atau <strong>Start Automatically</strong> agar langsung berputar begitu slide tampil.</li>
              </ul>
            </div>
          `
        },
        {
          label: '✨ Transisi, Animasi & Presentasi Lisan',
          content: `
            <h4 style="margin-bottom:8px;">Perbedaan Transisi dan Animasi</h4>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Aspek</th>
                    <th>Transitions (Transisi)</th>
                    <th>Animations (Animasi)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Objek yang Bergerak</strong></td>
                    <td><strong>Seluruh halaman slide</strong> saat berpindah dari satu slide ke slide berikutnya.</td>
                    <td><strong>Satu elemen tertentu di dalam slide</strong> (teks, gambar, atau panah).</td>
                  </tr>
                  <tr>
                    <td><strong>Analogi Panggung</strong></td>
                    <td>Tirai panggung yang membuka atau berganti antarbabak.</td>
                    <td>Aktor atau properti yang masuk, bergerak, atau keluar di atas panggung.</td>
                  </tr>
                  <tr>
                    <td><strong>Jenis / Contoh</strong></td>
                    <td><em>Fade, Slide from right, Dissolve</em> (sebaiknya seragam di seluruh slide).</td>
                    <td><strong>Entrance</strong> (muncul, misal <em>Fly In</em>), <strong>Emphasis</strong> (penekanan), dan <strong>Exit</strong> (keluar).</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="callout">
              <div class="callout-title">Prinsip Tidak Berlebih-lebihan (Hindari Mubazir)</div>
              Gunakan transisi yang halus dan animasi secukupnya hanya pada poin penting. Terlalu banyak teks berputar atau efek suara bising justru mengalihkan perhatian penonton dari isi materi.
            </div>

            <h4 style="margin:16px 0 8px;">Tata Cara Presentasi Lisan di Depan Kelas</h4>
            <ol>
              <li><strong>Sikap Tubuh (<em>Body Language</em>):</strong> Berdiri tegak, jangan memasukkan tangan ke saku atau membelakangi penonton, serta arahkan pandangan (<em>eye contact</em>) bergantian ke seluruh kelas.</li>
              <li><strong>Suara (Vokal):</strong> Bicara dengan volume jelas agar terdengar sampai bangku belakang, atur tempo agar tidak terlalu cepat, dan beri jeda singkat setelah menyampaikan poin penting.</li>
              <li><strong>Penguasaan Perangkat:</strong> Biasakan menyalakan mode <em>Slide Show</em> (<code class="inline-code">F5</code>) sendiri dan berpindah slide menggunakan tombol panah keyboard atau mouse.</li>
            </ol>
          `
        }
      ]
    },

    // ==================== 3. SIMULASI 1: PERBAIKAN DESAIN SLIDE ====================
    {
      type: 'interactive',
      title: '3. Simulasi Perbaikan Desain Slide',
      intro: 'Slide contoh di bawah ini masih memiliki beberapa kesalahan desain (paragraf terlalu panjang, kontras warna menyilaukan, huruf terlalu kecil, dan foto menutupi teks). Klik tombol perbaikan di bawahnya hingga skor kelayakan slide mencapai 100%!',
      html: `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          <strong style="color:var(--midnight-green);font-size:14px;">Pratinjau Layar Proyektor:</strong>
          <span id="sl-score-badge" class="badge badge-sem" style="font-size:13px;padding:5px 12px;">Kelayakan Slide: 0 / 4</span>
        </div>

        <!-- Kanvas Slide 16:9 -->
        <div id="sl-canvas" style="background:#39ff14;color:#ff0000;border-radius:14px;padding:24px 26px;min-height:245px;position:relative;overflow:hidden;border:3px solid var(--dark-green);box-shadow:var(--shadow-sm);transition:all 0.3s ease;margin-bottom:16px;">
          <div id="sl-title" style="font-size:16px;font-weight:800;margin-bottom:10px;position:relative;z-index:1;transition:all 0.3s;">
            KEINDAHAN KEBUN TEH ALAHAN PANJANG, KABUPATEN SOLOK
          </div>
          <div id="sl-layout" style="display:block;position:relative;">
            <div id="sl-photo" style="width:165px;height:110px;background:linear-gradient(135deg,#0A3323,#839958);color:#F7F4D5;border-radius:10px;display:flex;flex-direction:column;justify-content:center;align-items:center;font-weight:700;font-size:12.5px;text-align:center;padding:8px;position:absolute;top:-18px;left:22px;z-index:3;box-shadow:0 4px 12px rgba(0,0,0,0.25);transition:all 0.3s;">
              <span style="font-size:28px;">🌿</span>
              <span>Foto Kebun Teh<br/>Alahan Panjang</span>
            </div>
            <div id="sl-body" style="font-size:12px;line-height:1.45;position:relative;z-index:1;transition:all 0.3s;">
              Kebun Teh Alahan Panjang merupakan salah satu kawasan agrowisata unggulan yang terletak di Kecamatan Lembah Gumanti, Kabupaten Solok, Provinsi Sumatera Barat. Kawasan ini berada di dataran tinggi pegunungan sehingga memiliki udara yang sangat sejuk dan pemandangan hamparan hijau yang luas. Selain menjadi tujuan wisata edukasi keluarga, perkebunan ini juga menghasilkan daun teh berkualitas yang menopang perekonomian masyarakat sekitar dan dikenal luas oleh pengunjung dari berbagai daerah di Indonesia.
            </div>
          </div>
        </div>

        <!-- Tombol Perbaikan -->
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:12px;">
          <button class="quiz-opt" id="fix-color" style="text-align:center;">🎨 Perbaiki Kontras Warna</button>
          <button class="quiz-opt" id="fix-text" style="text-align:center;">✂️ Ringkas Jadi 3 Poin</button>
          <button class="quiz-opt" id="fix-size" style="text-align:center;">🔠 Besarkan Ukuran Huruf</button>
          <button class="quiz-opt" id="fix-layer" style="text-align:center;">📐 Rapikan Posisi Gambar</button>
        </div>

        <div id="sl-feedback" style="font-size:13.5px;"></div>
      `,
      onMount(el) {
        const state = { color: false, text: false, size: false, layer: false };

        const canvas = el.querySelector('#sl-canvas');
        const title = el.querySelector('#sl-title');
        const layout = el.querySelector('#sl-layout');
        const photo = el.querySelector('#sl-photo');
        const body = el.querySelector('#sl-body');
        const badge = el.querySelector('#sl-score-badge');
        const fb = el.querySelector('#sl-feedback');

        const longParagraph =
          'Kebun Teh Alahan Panjang merupakan salah satu kawasan agrowisata unggulan yang terletak di Kecamatan Lembah Gumanti, Kabupaten Solok, Provinsi Sumatera Barat. Kawasan ini berada di dataran tinggi pegunungan sehingga memiliki udara yang sangat sejuk dan pemandangan hamparan hijau yang luas. Selain menjadi tujuan wisata edukasi keluarga, perkebunan ini juga menghasilkan daun teh berkualitas yang menopang perekonomian masyarakat sekitar dan dikenal luas oleh pengunjung dari berbagai daerah di Indonesia.';

        const shortPoints = `
          <ul style="margin:6px 0 0 20px;padding:0;">
            <li style="margin-bottom:6px;">Berada di dataran tinggi Kabupaten Solok</li>
            <li style="margin-bottom:6px;">Udara sejuk dengan hamparan kebun teh hijau</li>
            <li>Penghasil teh berkualitas & wisata edukasi lokal</li>
          </ul>
        `;

        function updateSlide() {
          // 1. Kontras warna
          if (state.color) {
            canvas.style.background = '#105666';
            canvas.style.color = '#F7F4D5';
          } else {
            canvas.style.background = '#39ff14';
            canvas.style.color = '#ff0000';
          }

          // 2. Ringkas teks
          body.innerHTML = state.text ? shortPoints : longParagraph;

          // 3. Ukuran huruf
          if (state.size) {
            title.style.fontSize = '22px';
            body.style.fontSize = '16px';
            body.style.lineHeight = '1.6';
          } else {
            title.style.fontSize = '15px';
            body.style.fontSize = '11.5px';
            body.style.lineHeight = '1.4';
          }

          // 4. Posisi gambar (tidak menumpuk teks)
          if (state.layer) {
            layout.style.display = 'flex';
            layout.style.flexWrap = 'wrap';
            layout.style.gap = '18px';
            layout.style.alignItems = 'center';
            photo.style.position = 'static';
            photo.style.flexShrink = '0';
            body.style.flex = '1';
            body.style.minWidth = '210px';
          } else {
            layout.style.display = 'block';
            photo.style.position = 'absolute';
            photo.style.top = '-18px';
            photo.style.left = '22px';
          }

          // Update tombol & skor
          const count = Object.values(state).filter(Boolean).length;
          badge.textContent = `Kelayakan Slide: ${count} / 4`;
          badge.className = count === 4 ? 'badge badge-done' : 'badge badge-sem';

          el.querySelector('#fix-color').classList.toggle('correct', state.color);
          el.querySelector('#fix-text').classList.toggle('correct', state.text);
          el.querySelector('#fix-size').classList.toggle('correct', state.size);
          el.querySelector('#fix-layer').classList.toggle('correct', state.layer);

          if (count === 4) {
            fb.innerHTML =
              '<div class="callout callout-moss" style="margin:0;"><strong>✅ Slide siap dipresentasikan!</strong> Kontras warna nyaman di mata, teks ringkas mengikuti prinsip <em>Less is More</em>, huruf terbaca dari bangku belakang, dan gambar tidak menutupi teks.</div>';
          } else {
            const todo = [];
            if (!state.color) todo.push('kontras warna (latar gelap + teks terang)');
            if (!state.text) todo.push('ringkas paragraf menjadi poin');
            if (!state.size) todo.push('besarkan ukuran huruf');
            if (!state.layer) todo.push('rapikan posisi gambar agar tidak menutup teks');
            fb.innerHTML = `<div class="callout" style="margin:0;">Masih perlu diperbaiki: <strong>${todo.join(', ')}</strong>.</div>`;
          }
        }

        el.querySelector('#fix-color').addEventListener('click', () => {
          state.color = !state.color;
          updateSlide();
        });
        el.querySelector('#fix-text').addEventListener('click', () => {
          state.text = !state.text;
          updateSlide();
        });
        el.querySelector('#fix-size').addEventListener('click', () => {
          state.size = !state.size;
          updateSlide();
        });
        el.querySelector('#fix-layer').addEventListener('click', () => {
          state.layer = !state.layer;
          updateSlide();
        });

        updateSlide();
      }
    },

    // ==================== 4. SIMULASI 2: PERAGAAN TRANSISI VS ANIMASI ====================
    {
      type: 'interactive',
      title: '4. Peragaan Langsung: Beda Transisi dan Animasi',
      intro: 'Klik tombol peragaan di bawah ini untuk melihat langsung perbedaan efek perpindahan seluruh slide (Transisi) dengan pergerakan objek di dalam slide (Animasi).',
      html: `
        <div style="background:var(--beige-card);border:2px solid var(--midnight-green);border-radius:14px;padding:18px;margin-bottom:14px;overflow:hidden;">
          <div id="ta-slide" style="background:linear-gradient(135deg,var(--dark-green),var(--midnight-green));color:var(--beige);border-radius:12px;padding:24px 20px;min-height:170px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;transition:transform 0.45s ease, opacity 0.45s ease;">
            <div id="ta-slide-num" style="font-size:11.5px;letter-spacing:1px;text-transform:uppercase;color:var(--rosy-brown);font-weight:800;margin-bottom:6px;">SLIDE 1</div>
            <div id="ta-obj-title" style="font-size:21px;font-weight:800;margin-bottom:8px;transition:transform 0.45s ease, opacity 0.45s ease;">
              Ilmuwan Muslim: Al-Khawarizmi
            </div>
            <div id="ta-obj-sub" style="background:rgba(247,244,213,0.16);border:1px solid var(--rosy-brown);padding:8px 16px;border-radius:10px;font-size:14px;transition:transform 0.45s ease, opacity 0.45s ease;">
              Pelopor Aljabar & Konsep Algoritma
            </div>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          <button class="btn-primary" id="btn-demo-trans">🎞️ Coba Transisi (Ganti Slide)</button>
          <button class="btn-accent" id="btn-demo-ent">⬆️ Animasi Entrance (Fly In)</button>
          <button class="btn-outline" id="btn-demo-emp">🔍 Animasi Emphasis (Sorot)</button>
          <button class="btn-outline" id="btn-demo-exit">➡️ Animasi Exit (Keluar)</button>
        </div>

        <div id="ta-caption" style="background:var(--beige-card);border-left:4px solid var(--moss-green);padding:12px 15px;border-radius:10px;font-size:13.5px;">
          Klik salah satu tombol di atas untuk melihat bagian mana yang bergerak.
        </div>
      `,
      onMount(el) {
        const slideBox = el.querySelector('#ta-slide');
        const slideNum = el.querySelector('#ta-slide-num');
        const objTitle = el.querySelector('#ta-obj-title');
        const objSub = el.querySelector('#ta-obj-sub');
        const cap = el.querySelector('#ta-caption');

        const slides = [
          { num: 'SLIDE 1', title: 'Ilmuwan Muslim: Al-Khawarizmi', sub: 'Pelopor Aljabar & Konsep Algoritma' },
          { num: 'SLIDE 2', title: 'Ilmuwan Muslim: Ibnu Sina', sub: 'Penulis Kitab Al-Qanun fi al-Tibb' },
          { num: 'SLIDE 3', title: 'Ilmuwan Muslim: Ibnu Al-Haytham', sub: 'Bapak Ilmu Optik Modern' }
        ];
        let slideIdx = 0;

        function resetObj() {
          objSub.style.opacity = '1';
          objSub.style.transform = 'none';
          objSub.style.background = 'rgba(247,244,213,0.16)';
        }

        el.querySelector('#btn-demo-trans').addEventListener('click', () => {
          resetObj();
          slideBox.style.opacity = '0';
          slideBox.style.transform = 'translateX(-40px)';
          setTimeout(() => {
            slideIdx = (slideIdx + 1) % slides.length;
            slideNum.textContent = slides[slideIdx].num;
            objTitle.textContent = slides[slideIdx].title;
            objSub.textContent = slides[slideIdx].sub;
            slideBox.style.transform = 'translateX(40px)';
            requestAnimationFrame(() => {
              slideBox.style.opacity = '1';
              slideBox.style.transform = 'translateX(0)';
            });
          }, 300);
          cap.innerHTML =
            '<strong>Transisi (Transition):</strong> Seluruh kotak slide bergeser dan berganti ke slide berikutnya.';
        });

        el.querySelector('#btn-demo-ent').addEventListener('click', () => {
          objSub.style.transition = 'none';
          objSub.style.opacity = '0';
          objSub.style.transform = 'translateY(28px)';
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              objSub.style.transition = 'transform 0.5s ease, opacity 0.5s ease';
              objSub.style.opacity = '1';
              objSub.style.transform = 'translateY(0)';
            });
          });
          cap.innerHTML =
            '<strong>Animasi Entrance (Masuk):</strong> Slide tetap diam, hanya satu kotak poin yang muncul terbang dari bawah (<em>Fly In</em>).';
        });

        el.querySelector('#btn-demo-emp').addEventListener('click', () => {
          resetObj();
          objSub.style.transform = 'scale(1.12)';
          objSub.style.background = 'rgba(211,150,140,0.45)';
          setTimeout(() => {
            objSub.style.transform = 'scale(1)';
            objSub.style.background = 'rgba(247,244,213,0.16)';
          }, 550);
          cap.innerHTML =
            '<strong>Animasi Emphasis (Penekanan):</strong> Objek sudah berada di layar lalu membesar atau berubah warna sesaat untuk menarik perhatian penonton.';
        });

        el.querySelector('#btn-demo-exit').addEventListener('click', () => {
          objSub.style.opacity = '0';
          objSub.style.transform = 'translateX(45px)';
          setTimeout(() => {
            resetObj();
          }, 1100);
          cap.innerHTML =
            '<strong>Animasi Exit (Keluar):</strong> Objek menghilang keluar dari layar slide setelah selesai dijelaskan (akan muncul kembali otomatis untuk peragaan).';
        });
      }
    },

    // ==================== 5. KARTU ISTILAH 3D ====================
    {
      type: 'flashcards',
      title: '5. Kartu Istilah Penting (Klik untuk Membalik)',
      intro: 'Klik setiap kartu untuk mengulang pengertian fitur dan konsep utama aplikasi presentasi.',
      cards: [
        {
          icon: '📝',
          front: 'Speaker Notes',
          back: 'Area catatan di bagian bawah slide yang <strong>hanya dilihat pembicara</strong> di laptop, tidak tampil di proyektor penonton.'
        },
        {
          icon: '✂️',
          front: 'Less is More',
          back: 'Prinsip desain slide ringkas: <strong>teks sedikit dalam bentuk poin</strong>, sedangkan penjelasan rinci disampaikan secara lisan.'
        },
        {
          icon: '📚',
          front: 'Send to Back',
          back: 'Perintah lapisan (<em>Arrange/Order</em>) untuk memindahkan gambar ke <strong>lapisan paling belakang</strong> agar tidak menutupi judul.'
        },
        {
          icon: '🎞️',
          front: 'Transitions',
          back: 'Efek pergerakan yang terjadi saat <strong>pergantian seluruh halaman slide</strong> dari satu slide ke slide berikutnya.'
        },
        {
          icon: '✨',
          front: 'Animations',
          back: 'Efek pergerakan pada <strong>satu objek tertentu di dalam slide</strong> (terdiri dari <em>Entrance, Emphasis,</em> dan <em>Exit</em>).'
        },
        {
          icon: '▶️',
          front: 'Start Automatically',
          back: 'Opsi <em>Playback</em> agar video atau audio langsung berputar otomatis begitu slide muncul tanpa perlu diklik lagi.'
        }
      ]
    },

    // ==================== 6. PANDUAN PROYEK 5 SLIDE & PERSIAPAN PRESENTASI ====================
    {
      type: 'accordion',
      title: '6. Panduan Proyek Praktik 5 Slide & Penilaian Kinerja',
      intro: 'Klik setiap bagian untuk membaca tahapan pembuatan presentasi, ketentuan proyek 5 slide, dan kriteria penilaiannya.',
      items: [
        {
          title: 'Tahapan Merancang Presentasi yang Terstruktur',
          content:
            '<ol><li><strong>Menulis naskah / Storyboard:</strong> Tentukan urutan pembukaan, 2–3 poin isi, dan penutup di kertas terlebih dahulu.</li><li><strong>Membuat slide:</strong> Pindahkan hanya poin-poin inti ke aplikasi presentasi, lalu lengkapi dengan gambar yang relevan.</li><li><strong>Penyelarasan akhir:</strong> Periksa kontras warna, ukuran huruf, pemutaran audio/video, serta pasang satu jenis transisi yang seragam.</li></ol>'
        },
        {
          title: 'Tugas Proyek Praktik: Presentasi 5 Slide',
          content:
            'Pilih salah satu tema berikut: <strong>(A) Pesona Alam dan Budaya Kabupaten Solok</strong> atau <strong>(B) Ilmuwan Muslim Pengubah Dunia</strong>. Ketentuan isi:<ul style="margin-top:6px;margin-bottom:0;"><li><strong>Slide 1 (Judul):</strong> Judul utama tebal (minimal 40 pt), nama lengkap, dan kelas.</li><li><strong>Slide 2 & 3 (Isi):</strong> Format poin singkat (<em>bullet points</em>), minimal 1 gambar proporsional, dan elemen bentuk (<em>Shapes</em>).</li><li><strong>Slide 4 (Multimedia):</strong> Sisipkan 1 video pendek (maks 1–2 menit) atau audio latar yang diatur <strong>Start Automatically</strong>.</li><li><strong>Slide 5 (Penutup):</strong> Kesimpulan singkat dan ucapan terima kasih.</li><li><strong>Efek:</strong> Gunakan 1 jenis <strong>Transisi</strong> yang seragam di seluruh slide dan minimal 1 <strong>Animasi Entrance</strong> pada poin penting.</li></ul>'
        },
        {
          title: 'Alternatif Tanpa Komputer (Unplugged): Storyboard Berwarna',
          content:
            'Bagi selembar kertas gambar menjadi 5 kotak slide. Gambar sketsa tata letak judul, posisi foto, dan 3 poin singkat di tiap kotak, warnai dengan pensil warna sesuai prinsip kontras, lalu tuliskan kalimat yang akan diucapkan pembicara di bawah setiap kotak.'
        },
        {
          title: '4 Aspek Penilaian Praktik Presentasi (3 Menit)',
          content:
            '<ol><li><strong>Kualitas Desain Slide:</strong> Kontras warna jelas, teks berupa poin singkat, gambar tidak gepeng, dan tata letak rapi.</li><li><strong>Penggunaan Fitur Aplikasi:</strong> Teks, gambar, shapes, multimedia (otomatis), dan transisi berjalan lancar.</li><li><strong>Komunikasi Lisan:</strong> Suara lantang dan jelas, intonasi teratur, serta tidak sekadar membaca layar.</li><li><strong>Sikap Tubuh & Adab:</strong> Berdiri tegak, tersenyum, menjaga kontak mata (<em>eye contact</em>) dengan teman sekelas, dan tidak membelakangi audiens.</li></ol>'
        }
      ]
    },

    // ==================== 7. KUIS UJI PEMAHAMAN (8 SOAL) ====================
    {
      type: 'quiz',
      title: '7. Kuis Uji Pemahaman Bab V (8 Soal)',
      intro: 'Pilih jawaban yang paling tepat untuk mengecek pemahamanmu terhadap seluruh materi Bab V.',
      questions: [
        {
          question:
            'Ahmad merancang presentasi dengan latar belakang slide berwarna biru dongker (gelap). Agar teks mudah dibaca oleh siswa di bangku paling belakang, warna huruf apa yang paling tepat dipilih?',
          options: [
            'Merah tua',
            'Hitam pekat',
            'Putih atau kuning terang',
            'Cokelat gelap'
          ],
          answer: 2,
          explanation:
            'Prinsip kontras warna mensyaratkan latar belakang gelap dipadukan dengan teks berwarna terang (seperti putih atau kuning muda) agar tulisan terbaca jelas.'
        },
        {
          question:
            'Mengapa menyalin satu paragraf penuh berisi 10 baris kalimat ke dalam satu slide presentasi sangat tidak disarankan?',
          options: [
            'Karena akan membuat ukuran file tidak bisa disimpan',
            'Karena menyalahi prinsip Less is More, membuat huruf menjadi kecil, dan membuat audiens malas membaca',
            'Karena aplikasi presentasi tidak bisa menerima teks lebih dari 20 kata',
            'Karena teks panjang hanya boleh dipakai pada aplikasi pengolah angka'
          ],
          answer: 1,
          explanation:
            'Slide presentasi berfungsi sebagai alat bantu visual dengan poin-poin ringkas agar huruf tetap besar dan perhatian audiens tertuju pada penjelasan lisan pembicara.'
        },
        {
          question:
            'Fatimah takut lupa detail angka dan tahun penting saat presentasi, tetapi ia tidak ingin catatan pengingat tersebut terlihat oleh penonton di layar proyektor. Fitur apa yang sebaiknya ia gunakan?',
          options: [
            'Slide Show',
            'Transitions',
            'Speaker Notes (Catatan Pembicara)',
            'Text Box'
          ],
          answer: 2,
          explanation:
            'Speaker Notes adalah area catatan khusus di bawah slide yang hanya tampil di layar perangkat presenter dan tersembunyi dari layar proyektor audiens.'
        },
        {
          question:
            'Budi menyisipkan foto peta Pulau Sumatera ke dalam slide, tetapi foto tersebut menutupi teks judul yang sudah dibuat sebelumnya. Perintah apa yang perlu dipilih pada foto tersebut agar judul kembali terlihat di depan?',
          options: [
            'Send to Back (Kirim ke Belakang)',
            'Bring to Front (Bawa ke Depan)',
            'Start Automatically',
            'Slide Show'
          ],
          answer: 0,
          explanation:
            'Send to Back memindahkan objek gambar ke lapisan paling belakang sehingga kotak teks judul berada di lapisan depan dan kembali terbaca.'
        },
        {
          question:
            'Perbedaan mendasar antara fitur Transitions (Transisi) dan Animations (Animasi) pada aplikasi presentasi adalah...',
          options: [
            'Transisi mengatur suara, sedangkan Animasi mengatur video',
            'Transisi memberi efek saat pergantian seluruh slide, sedangkan Animasi memberi efek pada objek atau teks di dalam slide',
            'Transisi hanya ada di Google Slides, sedangkan Animasi hanya ada di Canva',
            'Transisi dipakai di slide pertama saja, sedangkan Animasi di slide terakhir saja'
          ],
          answer: 1,
          explanation:
            'Transitions berlaku pada perpindahan antarhalaman slide secara keseluruhan, sedangkan Animations berlaku pada elemen tertentu (teks, gambar, bentuk) di dalam sebuah slide.'
        },
        {
          question:
            'Kamu ingin teks "KESIMPULAN" muncul masuk dari arah bawah (Fly In) saat mulai menjelaskan slide penutup. Kelompok animasi apakah yang harus dipilih?',
          options: [
            'Exit (Keluar)',
            'Emphasis (Penekanan)',
            'Entrance (Masuk)',
            'Transition (Transisi)'
          ],
          answer: 2,
          explanation:
            'Animasi Entrance digunakan untuk mengatur cara suatu objek masuk atau muncul ke dalam tampilan slide.'
        },
        {
          question:
            'Kamu menyisipkan video pendek berdurasi 45 detik ke dalam slide ke-4 dan ingin video tersebut langsung berputar sendiri begitu slide tampil tanpa perlu diklik mouse. Pengaturan Playback yang tepat adalah...',
          options: [
            'Start On Click',
            'Start Automatically',
            'Send to Back',
            'Mute Audio'
          ],
          answer: 1,
          explanation:
            'Opsi Start Automatically membuat video atau audio berjalan secara otomatis saat slide yang memuatnya ditampilkan.'
        },
        {
          question:
            'Saat mempresentasikan karya selama 3 menit di depan kelas, sikap tubuh (body language) yang paling baik adalah...',
          options: [
            'Menatap layar proyektor terus-menerus sambil membelakangi teman sekelas',
            'Memasukkan kedua tangan ke saku sambil membaca catatan dengan suara pelan',
            'Berdiri tegak, tersenyum, dan menjaga kontak mata (eye contact) dengan audiens secara bergantian',
            'Berbicara secepat mungkin tanpa jeda agar cepat selesai'
          ],
          answer: 2,
          explanation:
            'Berdiri tegak, tersenyum, suara jelas, dan menjaga kontak mata menunjukkan kesiapan serta adab yang baik saat berkomunikasi di depan umum.'
        }
      ]
    }
  ]
};
