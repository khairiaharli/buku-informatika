window.MATERI_DATA['k9-konten-digital'] = {
  judul: 'BAB II: Produksi Konten Digital',
  elemen: 'Literasi Digital & Praktik Lintas Bidang',
  tujuan:
    'Merancang naskah dan storyboard konten edukasi (infografis, podcast, atau video pendek), menerapkan prinsip dasar desain visual, audio, dan rasio aspek, membedakan jenis lisensi hak cipta (Creative Commons), serta memublikasikan karya digital secara bertanggung jawab.',

  blocks: [
    // ==================== 1. PENGANTAR & PETA KONSEP ====================
    {
      type: 'html',
      title: '1. Dari Pengguna Menjadi Pembuat Karya yang Bermanfaat',
      content: `
        <p><em>Bismillahirrahmaanirrahiim.</em> Setiap hari kita mengonsumsi puluhan konten digital—mulai dari poster informasi, rekaman siniar (<em>podcast</em>), hingga video edukasi singkat. Di Kelas 9, kamu tidak lagi sekadar menjadi penikmat, melainkan belajar merancang dan memproduksi <strong>konten digital edukatif</strong> milikmu sendiri.</p>
        <p>Rasulullah ﷺ bersabda bahwa salah satu amalan yang pahalanya terus mengalir adalah <em>ilmu yang bermanfaat</em> (HR. Muslim). Karya digital yang informatif, jujur datanya, dan sopan penyampaiannya dapat menjadi sarana menyebarkan ilmu yang menjangkau banyak orang. Sebaliknya, konten yang dibuat asal-asalan tanpa mengecek sumber atau melanggar hak cipta dapat merugikan orang lain dan meninggalkan jejak digital yang buruk.</p>

        <div class="compare-grid">
          <div class="compare-card">
            <h4>🖼️ Infografis Edukasi</h4>
            <p>Menyajikan data, langkah kerja, atau ringkasan materi lewat gabungan teks singkat, ikon, dan tata letak visual yang mudah dipindai mata.</p>
          </div>
          <div class="compare-card accent-moss">
            <h4>🎙️ Podcast / Audio</h4>
            <p>Menyampaikan penjelasan, wawancara, atau cerita edukatif melalui suara yang jernih tanpa perlu tampil di depan kamera.</p>
          </div>
          <div class="compare-card accent-rosy">
            <h4>🎬 Video Edukasi Pendek</h4>
            <p>Memadukan gambar bergerak, teks penjelas (<em>subtitle</em>), dan narasi suara dalam durasi ringkas (60–90 detik) agar pesan cepat dipahami.</p>
          </div>
        </div>

        <div class="mermaid" style="text-align:center;margin:16px 0;">
          flowchart TD
            A["Produksi Konten Digital"] --> B["1. Pra-Produksi"]
            A --> C["2. Produksi"]
            A --> D["3. Pasca-Produksi"]
            A --> E["4. Publikasi Etis"]
            B --> B1["Audiens, Pesan, Naskah & Storyboard"]
            C --> C1["Desain, Rekam Audio/Video, Pencahayaan"]
            D --> D1["Editing, Subtitle, Rasio Aspek & Ekspor"]
            E --> E1["Hak Cipta (CC), Privasi & Verifikasi"]
        </div>
      `
    },

    // ==================== 2. TAB MATERI INTI ====================
    {
      type: 'tabs',
      title: '2. Materi Inti: Alur Produksi, Visual-Audio, Format & Hak Cipta',
      intro: 'Buka keempat tab berikut secara berurutan untuk memahami tahapan lengkap membuat konten digital edukatif.',
      tabs: [
        {
          label: '📝 Tahap Pra-Produksi',
          content: `
            <p>Kesalahan paling sering pemula adalah langsung membuka aplikasi desain atau langsung merekam tanpa rencana. Padahal, kualitas konten sangat ditentukan pada tahap <strong>pra-produksi</strong>:</p>
            <ol>
              <li><strong>Menentukan Tujuan & Audiens:</strong> Siapa yang akan melihat karyamu (teman sebaya, adik kelas, atau orang tua)? Bahasa, warna, dan gaya penyampaian harus disesuaikan dengan audiens tersebut.</li>
              <li><strong>Merumuskan Satu Pesan Utama:</strong> Setiap karya sebaiknya fokus menjawab satu topik yang jelas agar tidak melebar ke mana-mana.</li>
              <li><strong>Menulis Naskah (<em>Script</em>):</strong> Susun kalimat pembuka (<em>hook</em> 3–5 detik pertama agar penonton tertarik menyimak), isi inti (2–3 poin terstruktur), dan penutup/ajakan kebaikan.</li>
              <li><strong>Membuat <em>Storyboard</em> (Papan Cerita):</strong> Sketsa kotak-kotak berurutan yang memetakan adegan visual, teks yang muncul di layar, durasi, serta narasi suara untuk setiap bagian.</li>
            </ol>

            <div class="callout callout-moss">
              <div class="callout-title">Contoh Format Tabel Storyboard Sederhana (Video 60 Detik)</div>
              <div class="table-wrap" style="margin-top:8px;margin-bottom:0;">
                <table class="styled-table" style="font-size:12.5px;">
                  <thead>
                    <tr>
                      <th>Adegan</th>
                      <th>Durasi</th>
                      <th>Tampilan Visual</th>
                      <th>Narasi / Audio</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>1 (Pembuka)</td><td>0–8 dtk</td><td>Teks judul besar + ilustrasi ponsel penuh notifikasi</td><td>"Pernah merasa waktu belajar habis karena lupa berhenti menggulir layar?"</td></tr>
                    <tr><td>2 (Isi 1)</td><td>9–30 dtk</td><td>Grafik batang rata-rata durasi layar & 3 ikon tips</td><td>Menjelaskan 3 cara mengatur batas waktu layar di pengaturan HP.</td></tr>
                    <tr><td>3 (Isi 2)</td><td>31–50 dtk</td><td>Rekaman layar langkah mengaktifkan mode Fokus</td><td>Demonstrasi singkat langkah demi langkah dengan teks penunjuk.</td></tr>
                    <tr><td>4 (Penutup)</td><td>51–60 dtk</td><td>Ringkasan 1 kalimat + kredit pembuat & sumber</td><td>Ajakan mencoba satu kebiasaan baik mulai malam ini.</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          `
        },
        {
          label: '🎨 Prinsip Visual & Audio',
          content: `
            <p>Agar karya terlihat rapi dan nyaman diikuti, terapkan kaidah teknis visual dan audio berikut:</p>

            <div class="compare-grid">
              <div class="compare-card">
                <h4>🖼️ Tata Letak Desain (Infografis)</h4>
                <ul>
                  <li><strong>Hierarki Visual:</strong> Judul paling besar dan tebal, subjudul sedang, teks isi lebih kecil agar mata tahu urutan membacanya.</li>
                  <li><strong>Ruang Kosong (<em>Whitespace</em>):</strong> Sisakan area lega tanpa teks atau stiker; halaman yang terlalu penuh membuat pembaca enggan membaca.</li>
                  <li><strong>Konsistensi:</strong> Batasi maksimal <strong>2 jenis huruf</strong> dan <strong>3–4 warna serasi</strong> dalam satu karya.</li>
                </ul>
              </div>
              <div class="compare-card accent-moss">
                <h4>🎥 Pengambilan Gambar & Audio</h4>
                <ul>
                  <li><strong>Pencahayaan:</strong> Hadapkan sumber cahaya (jendela atau lampu) ke arah objek/wajah, <strong>bukan di belakang objek</strong> agar tidak gelap (<em>backlight</em>).</li>
                  <li><strong>Kestabilan Kamera:</strong> Letakkan ponsel pada penyangga/tripod atau tumpukan buku agar gambar tidak bergoyang.</li>
                  <li><strong>Kejernihan Suara:</strong> Rekam di ruangan tenang, matikan kipas angin yang bising, dan posisikan mikrofon dekat pembicara.</li>
                </ul>
              </div>
            </div>
          `
        },
        {
          label: '✂️ Pasca-Produksi & Ekspor',
          content: `
            <p><strong>Pasca-produksi</strong> adalah tahap merapikan bahan mentah menjadi karya siap tayang menggunakan aplikasi seperti Canva, CapCut, Audacity, atau penyunting video/audio lainnya:</p>
            <ul>
              <li><strong>Pemotongan (<em>Trimming</em>):</strong> Buang jeda diam yang terlalu panjang, salah ucap, atau bagian gambar yang buram agar ritme konten tetap padat.</li>
              <li><strong>Penambahan Teks / <em>Subtitle</em>:</strong> Sertakan takarir (<em>subtitle</em>) pada video agar penonton tetap bisa memahami isi meskipun menonton tanpa suara atau memiliki hambatan pendengaran.</li>
              <li><strong>Keseimbangan Audio (<em>Audio Mixing</em>):</strong> Pastikan volume suara narasi utama jauh lebih jelas dibanding musik latar (musik latar cukup di kisaran 10%–15%).</li>
            </ul>

            <h4 style="margin:14px 0 8px;">Memilih Rasio Aspek & Format File Ekspor</h4>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Rasio Aspek</th>
                    <th>Bentuk Bingkai</th>
                    <th>Kegunaan Utama</th>
                    <th>Format File Umum</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><code class="inline-code">16:9</code></td><td>Mendatar (<em>Landscape</em>)</td><td>Video YouTube, proyektor kelas, layar laptop.</td><td><code class="inline-code">.mp4</code></td></tr>
                  <tr><td><code class="inline-code">9:16</code></td><td>Tegak penuh (<em>Vertical</em>)</td><td>Reels, YouTube Shorts, video layar penuh ponsel.</td><td><code class="inline-code">.mp4</code></td></tr>
                  <tr><td><code class="inline-code">4:5</code> / <code class="inline-code">1:1</code></td><td>Tegak sedang / Persegi</td><td>Unggahan karosel (<em>carousel</em>) atau infografis media sosial.</td><td><code class="inline-code">.png</code> / <code class="inline-code">.jpg</code></td></tr>
                  <tr><td><code class="inline-code">A4 / A3</code></td><td>Kertas cetak tegak</td><td>Poster majalah dinding sekolah atau bahan cetak PDF.</td><td><code class="inline-code">.pdf</code> / <code class="inline-code">.png</code></td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          label: '©️ Lisensi Hak Cipta & Etika',
          content: `
            <p>Tidak semua foto, ikon, dan lagu yang muncul di mesin pencari bebas dipakai untuk kontenmu. Kenali <strong>lisensi hak cipta</strong> agar karyamu aman dan etis saat dipublikasikan:</p>

            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Jenis Lisensi</th>
                    <th>Arti & Aturan Penggunaan</th>
                    <th>Contoh Sumber</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>All Rights Reserved (©)</strong></td>
                    <td>Hak cipta penuh milik pencipta. <strong>Tidak boleh</strong> dipakai ulang, disalin, atau dijadikan musik latar tanpa izin tertulis.</td>
                    <td>Lagu komersial artis, film bioskop, foto berita berbayar.</td>
                  </tr>
                  <tr>
                    <td><strong>Creative Commons — CC BY</strong></td>
                    <td>Boleh dipakai dan diolah secara gratis dengan syarat <strong>wajib mencantumkan nama pencipta/sumbernya (atribusi)</strong>.</td>
                    <td>Wikimedia Commons, ikon Flaticon (versi gratis), sebagian artikel edukasi.</td>
                  </tr>
                  <tr>
                    <td><strong>CC BY-NC</strong></td>
                    <td>Boleh dipakai dengan syarat mencantumkan sumber dan <strong>hanya untuk keperluan non-komersial</strong> (tidak dijual/diiklankan).</td>
                    <td>Materi pendidikan terbuka (OER) untuk tugas sekolah.</td>
                  </tr>
                  <tr>
                    <td><strong>CC0 / Public Domain</strong></td>
                    <td>Bebas hak cipta; boleh digunakan secara luas bahkan tanpa syarat atribusi (tetap baik bila mencantumkan sumber).</td>
                    <td>Unsplash, Pixabay, Pexels, YouTube Audio Library (bebas atribusi).</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="callout callout-midnight">
              <div class="callout-title">3 Etika Wajib Sebelum Menekan Tombol Publikasi</div>
              <ol style="margin-top:6px;margin-bottom:0;">
                <li><strong>Izin Perekaman & Privasi:</strong> Selalu minta persetujuan sebelum menampilkan wajah atau suara teman/guru dalam video yang diunggah ke publik.</li>
                <li><strong>Kejujuran Fakta & Transparansi AI:</strong> Periksa kebenaran seluruh angka/kutipan di dalam konten. Jika memakai ilustrasi atau suara buatan AI, jangan mengakuinya sebagai dokumentasi foto nyata.</li>
                <li><strong>Kredit & Sumber:</strong> Cantumkan sumber data dan kredit aset visual/audio di pojok bawah infografis atau layar akhir (<em>credit title</em>) video.</li>
              </ol>
            </div>
          `
        }
      ]
    },

    // ==================== 3. LAB 1: STUDIO RASIO ASPEK & KOMPOSISI INFOGRAFIS ====================
    {
      type: 'interactive',
      title: '3. Studio Visual: Uji Rasio Aspek & Perbaikan Komposisi Infografis',
      intro: 'Gunakan dua mode di bawah ini untuk membandingkan ukuran bingkai (rasio aspek) berbagai media serta mempraktikkan perbaikan tata letak infografis.',
      html: `
        <div id="kd-studio-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">
          <button class="tab-btn active" data-mode="ratio">📐 Mode A: Simulasi Rasio Aspek</button>
          <button class="tab-btn" data-mode="info">🖼️ Mode B: Perbaikan Tata Letak Infografis</button>
        </div>

        <!-- MODE A: RASIO ASPEK -->
        <div id="kd-panel-ratio">
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;" id="ratio-btns">
            <button type="button" class="filter-pill active" data-r="16:9">16:9 (Landscape)</button>
            <button type="button" class="filter-pill" data-r="9:16">9:16 (Vertikal)</button>
            <button type="button" class="filter-pill" data-r="4:5">4:5 (Potret Feed)</button>
            <button type="button" class="filter-pill" data-r="1:1">1:1 (Persegi)</button>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;align-items:center;">
            <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:14px;padding:20px;min-height:240px;display:flex;align-items:center;justify-content:center;">
              <div id="ratio-frame" style="background:linear-gradient(135deg,var(--dark-green),var(--midnight-green));color:var(--beige);border:3px solid var(--rosy-brown);border-radius:12px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:14px;transition:all 0.3s ease;box-shadow:var(--shadow-sm);">
                <div id="ratio-label" style="font-size:24px;font-weight:800;font-family:'JetBrains Mono',monospace;">16:9</div>
                <div id="ratio-px" style="font-size:12px;color:var(--rosy-brown);font-weight:700;margin-top:4px;">1920 × 1080 px</div>
              </div>
            </div>

            <div id="ratio-info" style="background:var(--beige-card);border:1.5px solid var(--moss-green);border-radius:14px;padding:16px;font-size:14px;line-height:1.65;"></div>
          </div>
        </div>

        <!-- MODE B: PERBAIKAN INFOGRAFIS -->
        <div id="kd-panel-info" style="display:none;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            <strong style="color:var(--midnight-green);font-size:14px;">Pratinjau Kartu Infografis:</strong>
            <span id="inf-score" class="badge badge-sem" style="font-size:13px;padding:5px 12px;">Kualitas Desain: 0 / 4</span>
          </div>

          <div id="inf-card" style="background:#f5e663;color:#d62828;border-radius:14px;padding:10px;border:2px solid var(--dark-green);max-width:560px;margin:0 auto 14px;transition:all 0.3s ease;">
            <div id="inf-head" style="font-size:13px;font-weight:500;margin-bottom:4px;transition:all 0.3s;">
              3 Kebiasaan Sehat Mengelola Waktu Layar Pelajar
            </div>
            <div id="inf-body" style="font-size:12.5px;line-height:1.35;transition:all 0.3s;">
              Pertama kita harus menerapkan aturan 20-20-20 setiap dua puluh menit menatap layar agar mata tidak cepat lelah. Kedua sebaiknya mematikan notifikasi media sosial ketika jam belajar sore dan malam berlangsung. Ketiga letakkan ponsel di luar jangkauan tempat tidur minimal 30 menit sebelum tidur agar istirahat malam lebih berkualitas.
            </div>
            <div id="inf-source" style="display:none;margin-top:12px;padding-top:8px;border-top:1px dashed rgba(247,244,213,0.35);font-size:11.5px;opacity:0.9;">
              Sumber: Panduan Kesehatan Mata Remaja (kemkes.go.id) • Dibuat oleh Kelompok 2 Kelas 9A
            </div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(195px,1fr));gap:9px;margin-bottom:12px;">
            <button type="button" class="quiz-opt" id="inf-btn-hier" style="text-align:center;">🔠 Terapkan Hierarki Judul & Poin</button>
            <button type="button" class="quiz-opt" id="inf-btn-space" style="text-align:center;">📐 Tambah Ruang Kosong (Whitespace)</button>
            <button type="button" class="quiz-opt" id="inf-btn-color" style="text-align:center;">🎨 Perbaiki Palet & Kontras</button>
            <button type="button" class="quiz-opt" id="inf-btn-src" style="text-align:center;">📚 Cantumkan Sumber & Kredit</button>
          </div>
          <div id="inf-fb" style="font-size:13.5px;"></div>
        </div>
      `,
      onMount(el) {
        // --- MODE A: RASIO ASPEK ---
        const ratios = {
          '16:9': {
            w: 256,
            h: 144,
            px: '1920 × 1080 px (Full HD)',
            use: 'Video YouTube, layar proyektor kelas, presentasi Google Slides, dan tutorial layar laptop.',
            tip: 'Ideal untuk menampilkan kode program, tabel Google Sheets, atau video edukasi horizontal.'
          },
          '9:16': {
            w: 118,
            h: 210,
            px: '1080 × 1920 px (Full HD Vertikal)',
            use: 'Video pendek vertikal (Instagram Reels, YouTube Shorts, TikTok edukasi) yang ditonton di ponsel.',
            tip: 'Jangan meletakkan teks terlalu ke pinggir bawah/kanan karena area tersebut sering tertutup tombol aplikasi.'
          },
          '4:5': {
            w: 156,
            h: 195,
            px: '1080 × 1350 px',
            use: 'Infografis satu halaman atau unggahan karosel (<em>carousel</em>) berseri di Instagram.',
            tip: 'Memenuhi layar ponsel lebih luas dibanding persegi sehingga teks infografis lebih lega dibaca.'
          },
          '1:1': {
            w: 175,
            h: 175,
            px: '1080 × 1080 px',
            use: 'Kartu kutipan edukatif, sampul (<em>cover</em>) podcast, dan poster pengumuman ringkas.',
            tip: 'Bentuk seimbang dan rapi ditampilkan di hampir semua platform maupun tautan pratinjau.'
          }
        };

        const frame = el.querySelector('#ratio-frame');
        const rLbl = el.querySelector('#ratio-label');
        const rPx = el.querySelector('#ratio-px');
        const rInfo = el.querySelector('#ratio-info');

        function setRatio(key) {
          const r = ratios[key];
          frame.style.width = r.w + 'px';
          frame.style.height = r.h + 'px';
          rLbl.textContent = key;
          rPx.textContent = r.px;
          rInfo.innerHTML = `
            <div style="font-weight:800;color:var(--midnight-green);font-size:15.5px;margin-bottom:6px;">Rasio Aspek ${key}</div>
            <div><strong>Resolusi Standar:</strong> <code class="inline-code">${r.px}</code></div>
            <div style="margin-top:6px;"><strong>Cocok Untuk:</strong> ${r.use}</div>
            <div style="margin-top:6px;"><strong>Catatan Produksi:</strong> ${r.tip}</div>
          `;
        }

        el.querySelectorAll('#ratio-btns button').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#ratio-btns button').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            setRatio(btn.dataset.r);
          });
        });
        setRatio('16:9');

        // --- MODE B: INFOGRAFIS ---
        const infState = { hier: false, space: false, color: false, src: false };
        const infCard = el.querySelector('#inf-card');
        const infHead = el.querySelector('#inf-head');
        const infBody = el.querySelector('#inf-body');
        const infSource = el.querySelector('#inf-source');
        const infScore = el.querySelector('#inf-score');
        const infFb = el.querySelector('#inf-fb');

        const rawText =
          'Pertama kita harus menerapkan aturan 20-20-20 setiap dua puluh menit menatap layar agar mata tidak cepat lelah. Kedua sebaiknya mematikan notifikasi media sosial ketika jam belajar sore dan malam berlangsung. Ketiga letakkan ponsel di luar jangkauan tempat tidur minimal 30 menit sebelum tidur agar istirahat malam lebih berkualitas.';
        const structuredPoints = `
          <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">
            <div style="background:rgba(247,244,213,0.14);padding:8px 12px;border-radius:8px;border-left:3px solid var(--rosy-brown);"><strong>1. Aturan 20-20-20:</strong> Istirahatkan mata setiap 20 menit melihat layar.</div>
            <div style="background:rgba(247,244,213,0.14);padding:8px 12px;border-radius:8px;border-left:3px solid var(--moss-green);"><strong>2. Mode Fokus Belajar:</strong> Matikan notifikasi media sosial saat jam belajar.</div>
            <div style="background:rgba(247,244,213,0.14);padding:8px 12px;border-radius:8px;border-left:3px solid var(--rosy-brown);"><strong>3. Jeda Sebelum Tidur:</strong> Jauhkan ponsel 30 menit sebelum beristirahat.</div>
          </div>
        `;

        function updateInfographic() {
          // 1. Hierarki & poin
          if (infState.hier) {
            infHead.style.fontSize = '20px';
            infHead.style.fontWeight = '800';
            infHead.style.lineHeight = '1.3';
            infBody.innerHTML = structuredPoints;
          } else {
            infHead.style.fontSize = '13px';
            infHead.style.fontWeight = '500';
            infBody.innerHTML = rawText;
          }

          // 2. Ruang kosong (Whitespace)
          if (infState.space) {
            infCard.style.padding = '24px 26px';
            infBody.style.lineHeight = '1.6';
          } else {
            infCard.style.padding = '10px';
            infBody.style.lineHeight = '1.3';
          }

          // 3. Palet & kontras
          if (infState.color) {
            infCard.style.background = 'linear-gradient(145deg, #0A3323, #105666)';
            infCard.style.color = '#F7F4D5';
          } else {
            infCard.style.background = '#f5e663';
            infCard.style.color = '#d62828';
          }

          // 4. Sumber & kredit
          infSource.style.display = infState.src ? 'block' : 'none';

          const count = Object.values(infState).filter(Boolean).length;
          infScore.textContent = `Kualitas Desain: ${count} / 4`;
          infScore.className = count === 4 ? 'badge badge-done' : 'badge badge-sem';

          el.querySelector('#inf-btn-hier').classList.toggle('correct', infState.hier);
          el.querySelector('#inf-btn-space').classList.toggle('correct', infState.space);
          el.querySelector('#inf-btn-color').classList.toggle('correct', infState.color);
          el.querySelector('#inf-btn-src').classList.toggle('correct', infState.src);

          if (count === 4) {
            infFb.innerHTML =
              '<div class="callout callout-moss" style="margin:0;"><strong>✅ Infografis layak publikasi!</strong> Judul langsung menarik perhatian, isi terstruktur dalam poin bernomor, ruang kosong lega, warna nyaman di mata, serta mencantumkan sumber dan kredit pembuat.</div>';
          } else {
            const left = [];
            if (!infState.hier) left.push('hierarki judul & poin');
            if (!infState.space) left.push('ruang kosong (whitespace)');
            if (!infState.color) left.push('kontras warna');
            if (!infState.src) left.push('sumber & kredit');
            infFb.innerHTML = `<div class="callout" style="margin:0;">Bagian yang masih perlu diperbaiki: <strong>${left.join(', ')}</strong>.</div>`;
          }
        }

        el.querySelector('#inf-btn-hier').addEventListener('click', () => {
          infState.hier = !infState.hier;
          updateInfographic();
        });
        el.querySelector('#inf-btn-space').addEventListener('click', () => {
          infState.space = !infState.space;
          updateInfographic();
        });
        el.querySelector('#inf-btn-color').addEventListener('click', () => {
          infState.color = !infState.color;
          updateInfographic();
        });
        el.querySelector('#inf-btn-src').addEventListener('click', () => {
          infState.src = !infState.src;
          updateInfographic();
        });

        updateInfographic();

        // Switch studio mode
        el.querySelectorAll('#kd-studio-tabs .tab-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#kd-studio-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const m = btn.dataset.mode;
            el.querySelector('#kd-panel-ratio').style.display = m === 'ratio' ? 'block' : 'none';
            el.querySelector('#kd-panel-info').style.display = m === 'info' ? 'block' : 'none';
          });
        });
      }
    },

    // ==================== 4. LAB 2: AUDIT LISENSI HAK CIPTA & ETIKA PUBLIKASI ====================
    {
      type: 'interactive',
      title: '4. Lab Audit Hak Cipta & Etika Publikasi Konten',
      intro: 'Periksa 4 skenario produksi konten pelajar berikut, lalu tentukan apakah tindakan tersebut sudah etis/sah atau perlu diperbaiki sebelum dipublikasikan.',
      html: `
        <div id="cc-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <button class="tab-btn active" data-i="0">🎵 Kasus 1: Musik Latar</button>
          <button class="tab-btn" data-i="1">📷 Kasus 2: Foto Lisensi CC BY</button>
          <button class="tab-btn" data-i="2">🎥 Kasus 3: Rekam Teman Kelas</button>
          <button class="tab-btn" data-i="3">🤖 Kasus 4: Ilustrasi Buatan AI</button>
        </div>
        <div id="cc-stage"></div>
      `,
      onMount(el) {
        const cases = [
          {
            title: 'Kasus 1: Memasang Lagu Populer Komersial di Video YouTube Sekolah',
            desc: 'Untuk tugas video edukasi di YouTube, kelompok A mengunduh lagu hits penyanyi terkenal berlisensi <strong>All Rights Reserved (©)</strong> lalu memasangnya penuh sebagai musik latar tanpa izin pemilik hak cipta.',
            options: [
              'Boleh saja selama lagu tersebut hanya dipakai untuk tugas sekolah.',
              'Melanggar hak cipta; video berisiko terkena klaim hak cipta (dibisukan/dihapus). Sebaiknya ganti dengan musik bebas royalti seperti dari YouTube Audio Library atau berlisensi CC0/CC BY.',
              'Boleh asalkan kecepatan lagunya dipercepat sedikit agar tidak terdeteksi sistem.'
            ],
            answer: 1,
            explain:
              'Lagu komersial dilindungi hak cipta penuh (All Rights Reserved). Mengubah kecepatan lagu tetap tergolong pelanggaran hak cipta. Gunakan pustaka audio bebas royalti atau berlisensi Creative Commons yang sesuai.'
          },
          {
            title: 'Kasus 2: Menggunakan Foto Berlisensi Creative Commons (CC BY)',
            desc: 'Untuk infografis sejarah lokal, Salma mengambil foto Masjid Tuo dari Wikimedia Commons yang berlisensi <strong>CC BY 4.0</strong> milik fotografer bernama "Rahmat S.".',
            options: [
              'Boleh digunakan secara gratis asalkan Salma mencantumkan kredit nama fotografer dan sumbernya di bagian bawah infografis.',
              'Sama sekali tidak boleh digunakan untuk keperluan apa pun.',
              'Boleh digunakan tanpa perlu menuliskan nama fotografernya.'
            ],
            answer: 0,
            explain:
              'Lisensi CC BY (Attribution) mengizinkan penggunaan dan penyuntingan karya secara gratis dengan satu syarat wajib: mencantumkan atribusi (nama pencipta dan sumber).'
          },
          {
            title: 'Kasus 3: Merekam Wawancara Teman untuk Video Publik',
            desc: 'Saat membuat video edukasi di lingkungan sekolah, seorang siswa diam-diam merekam wajah teman kelas lain yang sedang makan di kantin, lalu berencana mengunggahnya ke akun media sosial publik.',
            options: [
              'Tidak masalah karena direkam di tempat umum sekolah.',
              'Tidak etis karena melanggar privasi; pembuat konten wajib meminta persetujuan (izin) terlebih dahulu sebelum merekam dan menayangkan wajah orang lain di ruang publik.',
              'Boleh asalkan nama teman tersebut tidak disebutkan di takarir.'
            ],
            answer: 1,
            explain:
              'Menghormati privasi orang lain adalah bagian penting dari etika produksi konten. Jika seseorang tidak berkenan wajahnya tampil di video publik, pembuat konten wajib menghargainya.'
          },
          {
            title: 'Kasus 4: Menggunakan Gambar Buatan AI untuk Poster Sejarah',
            desc: 'Kelompok D menggunakan generator gambar AI untuk membuat ilustrasi suasana kota tempo dulu, lalu menuliskan keterangan <em>"Foto Dokumentasi Asli Tahun 1945"</em> di bawah gambarnya.',
            options: [
              'Keliru dan menyesatkan audiens; gambar buatan AI bukan foto dokumentasi sejarah nyata sehingga wajib diberi keterangan jelas sebagai "Ilustrasi buatan AI" atau diganti foto arsip resmi.',
              'Tepat karena tampilan gambar AI terlihat sangat mirip foto lama.',
              'Boleh saja karena tidak ada pemilik hak cipta pada foto tahun 1945.'
            ],
            answer: 0,
            explain:
              'Transparansi adalah kunci etika digital. Gambar hasil AI boleh dipakai sebagai ilustrasi pendukung, tetapi tidak boleh diakui sebagai bukti foto dokumentasi asli.'
          }
        ];

        const stage = el.querySelector('#cc-stage');
        const tabBtns = el.querySelectorAll('#cc-tabs .tab-btn');

        function renderCase(idx) {
          const c = cases[idx];
          stage.innerHTML = `
            <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:14px;padding:16px 18px;margin-bottom:12px;">
              <div style="font-weight:800;color:var(--midnight-green);margin-bottom:6px;">${c.title}</div>
              <p style="margin:0;font-size:14.5px;">${c.desc}</p>
            </div>
            <div id="cc-opts" style="display:flex;flex-direction:column;gap:9px;margin-bottom:12px;">
              ${c.options.map((o, i) => `<button class="quiz-opt" data-o="${i}">${o}</button>`).join('')}
            </div>
            <div id="cc-fb"></div>
          `;

          const btns = stage.querySelectorAll('#cc-opts button');
          const fb = stage.querySelector('#cc-fb');

          btns.forEach((btn) => {
            btn.addEventListener('click', () => {
              const pick = Number(btn.dataset.o);
              btns.forEach((b) => b.classList.remove('correct', 'wrong'));
              if (pick === c.answer) {
                btn.classList.add('correct');
                fb.innerHTML = `<div class="callout callout-moss" style="margin:0;"><strong>✅ Penilaian Tepat!</strong> ${c.explain}</div>`;
              } else {
                btn.classList.add('wrong');
                btns[c.answer].classList.add('correct');
                fb.innerHTML = `<div class="callout" style="margin:0;"><strong>❌ Kurang Tepat.</strong> ${c.explain}</div>`;
              }
            });
          });
        }

        tabBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            tabBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            renderCase(Number(btn.dataset.i));
          });
        });

        renderCase(0);
      }
    },

    // ==================== 5. KARTU ISTILAH 3D ====================
    {
      type: 'flashcards',
      title: '5. Kartu Istilah Penting (Klik untuk Membalik)',
      intro: 'Klik setiap kartu untuk mengingat kembali istilah utama dalam produksi dan publikasi konten digital.',
      cards: [
        {
          icon: '🎬',
          front: 'Storyboard',
          back: 'Papan cerita berisi urutan kotak sketsa visual, teks layar, durasi, dan narasi yang disusun pada tahap pra-produksi.'
        },
        {
          icon: '📐',
          front: 'Rasio Aspek',
          back: 'Perbandingan lebar dan tinggi bingkai visual, seperti <code class="inline-code">16:9</code> (mendatar), <code class="inline-code">9:16</code> (vertikal), dan <code class="inline-code">1:1</code> (persegi).'
        },
        {
          icon: '🔠',
          front: 'Hierarki Visual',
          back: 'Pengaturan ukuran, ketebalan, dan warna elemen desain agar mata pembaca langsung menangkap judul, subjudul, lalu isi secara berurutan.'
        },
        {
          icon: '⬜',
          front: 'Whitespace',
          back: 'Ruang kosong di antara teks dan gambar yang membuat tampilan desain terasa lega, rapi, dan mudah dibaca.'
        },
        {
          icon: '©️',
          front: 'Lisensi CC BY',
          back: 'Lisensi <em>Creative Commons</em> yang membolehkan penggunaan karya secara gratis dengan syarat <strong>wajib mencantumkan kredit pencipta</strong>.'
        },
        {
          icon: '💬',
          front: 'Subtitle / Takarir',
          back: 'Teks tertulis dari narasi suara di dalam video agar isi tetap dapat dipahami tanpa suara maupun oleh penonton tunarungu.'
        }
      ]
    },

    // ==================== 6. PANDUAN PROYEK AKHIR 18 JP & DAFTAR PERIKSA ====================
    {
      type: 'accordion',
      title: '6. Panduan Proyek Produksi Konten (18 JP) & Daftar Periksa Publikasi',
      intro: 'Klik setiap bagian berikut untuk memilih format karya akhir, melihat tahapan pengerjaan, dan memeriksa kelayakan sebelum dikumpulkan.',
      items: [
        {
          title: 'Pilih 1 dari 3 Jalur Karya Akhir (Berdasarkan Hasil Riset atau Topik Edukasi)',
          content:
            '<ol><li><strong>Jalur Infografis / Karosel (Canva):</strong> 1 poster infografis (A4/4:5) atau 5 slide karosel edukatif dengan minimal 1 grafik data, hierarki teks jelas, dan sumber rujukan.</li><li><strong>Jalur Podcast Edukasi (Audio 2–3 Menit):</strong> Rekaman audio jernih berformat <code class="inline-code">.mp3</code> berisi pembukaan, pembahasan 2–3 poin terstruktur, musik latar lembut bebas royalti, dan penutup.</li><li><strong>Jalur Video Edukasi Pendek (60–90 Detik):</strong> Video berformat <code class="inline-code">.mp4</code> (rasio <code class="inline-code">16:9</code> atau <code class="inline-code">9:16</code>) dilengkapi narasi jelas, <em>subtitle</em>, grafis pendukung, dan layar kredit akhir.</li></ol>'
        },
        {
          title: 'Daftar Periksa Wajib Sebelum Publikasi (Pre-Publish Checklist)',
          content:
            '<ul><li>✅ <strong>Akurasi Data:</strong> Seluruh angka, tanggal, dan kutipan sudah diverifikasi dari sumber resmi.</li><li>✅ <strong>Ejaan & Keterbacaan:</strong> Tidak ada salah ketik (<em>typo</em>), ukuran teks terbaca jelas di layar ponsel, dan kontras warna aman.</li><li>✅ <strong>Kualitas Audio (untuk Podcast/Video):</strong> Suara narator terdengar jernih dan tidak tertutup musik latar.</li><li>✅ <strong>Keamanan Hak Cipta & Privasi:</strong> Semua foto/ikon/musik memakai aset bebas hak cipta atau berlisensi CC dengan atribusi lengkap, serta semua orang yang terekam sudah memberi izin.</li></ul>'
        },
        {
          title: '4 Aspek Penilaian Proyek Konten Digital',
          content:
            '<ol><li><strong>Perencanaan Pra-Produksi (20%):</strong> Kelengkapan naskah dan <em>storyboard</em> yang runtut sebelum eksekusi.</li><li><strong>Kualitas Pesan & Akurasi Materi (30%):</strong> Isi bermanfaat, mudah dipahami audiens, dan didukung fakta/sumber kredibel.</li><li><strong>Kualitas Teknis Visual/Audio (30%):</strong> Tata letak rapi, rasio aspek tepat, pencahayaan/suara bersih, dan penyuntingan halus.</li><li><strong>Etika & Hak Cipta (20%):</strong> Kepatuhan terhadap lisensi aset, pencantuman kredit/sumber, dan penjagaan privasi.</li></ol>'
        }
      ]
    },

    // ==================== 7. KUIS UJI PEMAHAMAN (8 SOAL) ====================
    {
      type: 'quiz',
      title: '7. Kuis Uji Pemahaman Bab II (8 Soal)',
      intro: 'Kerjakan soal evaluasi berikut untuk mengukur pemahamanmu terhadap seluruh proses produksi dan publikasi konten digital.',
      questions: [
        {
          question:
            'Menentukan target audiens, menulis naskah pembuka hingga penutup, serta menggambar sketsa urutan adegan (storyboard) merupakan kegiatan pada tahap...',
          options: [
            'Pra-produksi',
            'Produksi',
            'Pasca-produksi',
            'Ekspor file'
          ],
          answer: 0,
          explanation:
            'Pra-produksi adalah seluruh tahap perencanaan (ide, audiens, naskah, dan storyboard) sebelum proses desain atau perekaman dimulai.'
        },
        {
          question:
            'Kelompok B ingin membuat video edukasi berdurasi 60 detik khusus untuk ditayangkan di layar penuh ponsel melalui Instagram Reels dan YouTube Shorts. Rasio aspek manakah yang paling tepat dipilih sejak awal?',
          options: ['16:9', '9:16', '4:3', '21:9'],
          answer: 1,
          explanation:
            'Rasio aspek 9:16 (vertikal penuh) adalah standar untuk konten video pendek layar penuh di ponsel seperti Reels dan YouTube Shorts.'
        },
        {
          question:
            'Mengapa menyisakan ruang kosong (whitespace) di antara blok teks dan ikon pada sebuah infografis sangat penting?',
          options: [
            'Agar ukuran file gambar menjadi sangat besar',
            'Karena ruang kosong membantu mata pembaca fokus pada pesan utama dan membuat infografis tidak terasa penuh sesak',
            'Supaya desainer tidak perlu menuliskan sumber data',
            'Karena aplikasi desain tidak mengizinkan lebih dari 10 kata per halaman'
          ],
          answer: 1,
          explanation:
            'Whitespace memberikan ruang bernapas secara visual sehingga hierarki informasi mudah dipindai dan nyaman dibaca.'
        },
        {
          question:
            'Saat merekam video penjelasan di dekat jendela kelas pada siang hari, posisi pencahayaan yang paling tepat agar wajah presenter terlihat jelas dan tidak gelap (backlight) adalah...',
          options: [
            'Presenter berdiri membelakangi jendela terang sementara kamera menghadap jendela',
            'Presenter menghadap ke arah jendela/sumber cahaya sementara kamera berada di sisi jendela menghadap presenter',
            'Mematikan semua lampu dan menutup seluruh tirai jendela',
            'Menyorotkan lampu senter langsung ke lensa kamera'
          ],
          answer: 1,
          explanation:
            'Cahaya yang datang dari depan presenter menerangi wajah secara merata, sedangkan cahaya kuat dari belakang menyebabkan efek siluet gelap (backlight).'
        },
        {
          question:
            'Pada tahap pasca-produksi video edukasi, mengapa penambahan takarir (subtitle) sangat dianjurkan meskipun suara narator sudah jelas?',
          options: [
            'Agar durasi video menjadi dua kali lebih lama',
            'Agar pesan tetap dapat dipahami oleh penonton yang menonton tanpa suara maupun penonton dengan hambatan pendengaran',
            'Agar musik latar bisa dinaikkan sampai 100%',
            'Karena format file MP4 tidak bisa diputar tanpa subtitle'
          ],
          answer: 1,
          explanation:
            'Subtitle meningkatkan aksesibilitas bagi penyandang disabilitas pendengaran sekaligus membantu penonton di tempat umum yang menonton dalam mode senyap.'
        },
        {
          question:
            'Kamu menemukan sebuah ilustrasi vektor berkualitas tinggi di internet yang memiliki keterangan lisensi "CC BY 4.0". Aturan utama yang wajib dipenuhi jika ingin memakainya di infografismu adalah...',
          options: [
            'Membayar biaya royalti tahunan terlebih dahulu',
            'Mencantumkan nama pencipta dan sumber aslinya (atribusi) pada karya yang kamu buat',
            'Mengganti seluruh warnanya agar tidak dikenali penciptanya',
            'Tidak boleh dipakai sama sekali untuk tugas sekolah'
          ],
          answer: 1,
          explanation:
            'Kode BY pada Creative Commons berarti Attribution (Atribusi), yakni kewajiban menyebutkan nama pembuat dan sumber aslinya.'
        },
        {
          question:
            'Dalam menyunting podcast edukasi berdurasi 3 menit, suara musik latar yang dipilih ternyata sama kerasnya dengan suara pembicara sehingga penjelasan sulit didengar. Langkah perbaikan pasca-produksi yang paling tepat adalah...',
          options: [
            'Menurunkan volume jalur musik latar (audio mixing) ke kisaran 10%–15% agar suara pembicara tetap dominan',
            'Menaikkan volume kedua jalur ke tingkat maksimum',
            'Mempercepat rekaman suara pembicara menjadi dua kali lipat',
            'Mengubah format file dari MP3 menjadi PNG'
          ],
          answer: 0,
          explanation:
            'Keseimbangan audio (audio mixing) menempatkan suara narasi utama jauh lebih jelas sementara musik latar hanya menjadi pengiring lembut.'
        },
        {
          question:
            'Sebelum memublikasikan video proyek kelas ke akun media sosial sekolah, tindakan manakah yang paling mencerminkan etika produksi konten digital?',
          options: [
            'Langsung mengunggah secepat mungkin tanpa menonton ulang hasil ekspor',
            'Memasukkan rekaman wajah teman secara diam-diam agar terkesan alami',
            'Memeriksa ulang kebenaran data, memastikan seluruh aset visual/audio bebas pelanggaran hak cipta, mencantumkan kredit, dan memastikan semua pihak yang terekam telah memberi izin',
            'Menuliskan judul sensasional (clickbait) yang tidak sesuai dengan isi video agar banyak ditonton'
          ],
          answer: 2,
          explanation:
            'Publikasi konten yang bertanggung jawab mengutamakan akurasi fakta, kepatuhan hak cipta beserta kredit sumber, dan penghormatan terhadap privasi semua pihak.'
        }
      ]
    }
  ]
};
