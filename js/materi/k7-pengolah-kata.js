window.MATERI_DATA['k7-pengolah-kata'] = {
  judul: 'BAB II: Aplikasi Pengolah Kata (Google Docs)',
  elemen: 'Literasi Digital',
  tujuan:
    'Mengenali antarmuka Google Docs, menerapkan pemformatan teks dan paragraf, mengatur penataan halaman (Page Setup), menyisipkan dan mengatur gambar secara proporsional, mengelola hak akses kolaborasi (Share), serta menyusun tabel dan tata letak surat resmi yang rapi.',

  blocks: [
    // ==================== 1. PEMANTIK, PETA KONSEP & KEUNGGULAN CLOUD ====================
    {
      type: 'html',
      title: '1. Pemantik: Mengikat Ilmu dengan Tulisan yang Rapi & Beradab',
      content: `
        <p><em>Bismillahirrahmaanirrahiim.</em> Sahabat Ali bin Abi Thalib <em>radhiyallahu 'anhu</em> pernah berpesan: <strong>"Ikatlah ilmu dengan menuliskannya."</strong> Rasulullah ﷺ juga mengingatkan bahwa <em>"Sesungguhnya Allah itu indah dan menyukai keindahan."</em> (HR. Muslim).</p>
        <p>Di era digital, menulis tugas sekolah, artikel, atau surat resmi dilakukan menggunakan <strong>Aplikasi Pengolah Kata (<em>Word Processor</em>)</strong>—salah satunya <strong>Google Docs</strong>. Dokumen yang rapi, kontras warnanya nyaman, dan tata letaknya teratur bukan hanya enak dipandang, tetapi juga memudahkan pembaca memahami pesanmu.</p>

        <div class="mermaid" style="text-align:center;margin:16px 0;">
          flowchart TD
            A["Google Docs (Pengolah Kata)"] --> B["Antarmuka & Cloud"]
            A --> C["Teks & Paragraf"]
            A --> D["Page Setup"]
            A --> E["Gambar & Kolaborasi"]
            A --> F["Tabel & Surat Resmi"]
            B --> B1["Workspace, Toolbar, Auto-Save"]
            C --> C1["B/I/U, Alignment, Spacing, Tab"]
            D --> D1["Kertas, Orientasi & Margin"]
            E --> E1["Wrap Text & Share Role"]
            F --> F1["Header, Border 0 pt & TTD Sejajar"]
        </div>

        <div class="compare-grid">
          <div class="compare-card">
            <h4>☁️ Simpan Otomatis (Auto-Save)</h4>
            <p>Setiap ketikan langsung tersimpan ke <strong>Google Drive</strong> selama ada internet. Tidak perlu panik kehilangan tugas saat listrik tiba-tiba padam!</p>
          </div>
          <div class="compare-card accent-moss">
            <h4>📱 Akses Lintas Perangkat</h4>
            <p>Dokumen yang kamu mulai di komputer lab sekolah bisa langsung dilanjutkan di laptop atau HP rumah memakai akun Google yang sama.</p>
          </div>
          <div class="compare-card accent-rosy">
            <h4>🤝 Kolaborasi Real-Time</h4>
            <p>Satu kelompok bisa mengetik, mengedit, dan saling memberi komentar di satu dokumen yang sama secara bersamaan.</p>
          </div>
        </div>
      `
    },

    // ==================== 2. TAB INTERAKTIF: BEDAH FITUR GOOGLE DOCS ====================
    {
      type: 'tabs',
      title: '2. Bedah Tuntas Fitur Utama Google Docs',
      intro: 'Klik keempat tab di bawah ini untuk mempelajari setiap keterampilan teknis Google Docs secara terstruktur.',
      tabs: [
        {
          label: '🖥️ Antarmuka & Teks/Paragraf',
          content: `
            <h4 style="margin-bottom:8px;">Bagian Utama Layar Kerja Google Docs</h4>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Bagian Layar</th>
                    <th>Letak</th>
                    <th>Fungsi Utama</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><strong>Title Bar</strong></td><td>Pojok kiri atas</td><td>Menampilkan & mengganti nama dokumen (ubah segera dari <em>Untitled document</em>).</td></tr>
                  <tr><td><strong>Menu Bar</strong></td><td>Di bawah judul</td><td>Berisi menu lengkap (<code class="inline-code">File</code>, <code class="inline-code">Edit</code>, <code class="inline-code">Insert</code>, <code class="inline-code">Format</code>, dll.).</td></tr>
                  <tr><td><strong>Toolbar / Ribbon</strong></td><td>Baris ikon atas</td><td>Jalan pintas alat yang paling sering dipakai (Font, B/I/U, perataan, warna, sisip gambar).</td></tr>
                  <tr><td><strong>Workspace & Kursor</strong></td><td>Area putih tengah</td><td>Kertas kerja tempat mengetik; <strong>kursor</strong> (garis berkedip) menandai posisi huruf muncul.</td></tr>
                </tbody>
              </table>
            </div>

            <h4 style="margin:16px 0 8px;">Pemformatan Teks & Paragraf</h4>
            <div class="compare-grid">
              <div class="compare-card">
                <h4>🔤 Tipografi (Teks)</h4>
                <ul>
                  <li><strong>Font Resmi:</strong> Arial, Times New Roman, Calibri (ukuran isi 11–12 pt, judul 14–18 pt).</li>
                  <li><strong>B (Bold):</strong> Judul & kata kunci penting (<code class="inline-code">Ctrl + B</code>).</li>
                  <li><strong>I (Italic):</strong> Bahasa asing/daerah & kutipan (<code class="inline-code">Ctrl + I</code>).</li>
                  <li><strong>U (Underline):</strong> Penegasan khusus (<code class="inline-code">Ctrl + U</code>).</li>
                  <li><strong>Kontras Warna:</strong> Teks gelap di kertas putih (hindari kuning terang!).</li>
                </ul>
              </div>
              <div class="compare-card accent-moss">
                <h4>¶ Kerapian Paragraf</h4>
                <ul>
                  <li><strong>Left Align:</strong> Rata kiri (daftar poin / catatan santai).</li>
                  <li><strong>Center Align:</strong> Rata tengah (judul, kop surat, puisi, sertifikat).</li>
                  <li><strong>Right Align:</strong> Rata kanan (tanggal surat / teks Arab).</li>
                  <li><strong>Justify:</strong> Rata kiri-kanan (<strong>wajib</strong> untuk isi laporan & surat resmi).</li>
                  <li><strong>Line Spacing & Tab:</strong> Jarak baris <strong>1.15 / 1.5</strong> dan tombol <code class="inline-code">Tab</code> untuk indentasi awal paragraf.</li>
                </ul>
              </div>
            </div>
          `
        },
        {
          label: '📄 Penataan Halaman (Page Setup)',
          content: `
            <p>Sebelum mengetik dokumen panjang atau jadwal, atur kanvas kertasmu melalui menu <strong>File → Page setup (Penataan halaman)</strong>:</p>
            <div class="compare-grid">
              <div class="compare-card">
                <h4>📏 Ukuran Kertas</h4>
                <ul>
                  <li><strong>A4 (21 × 29,7 cm):</strong> Standar tugas sekolah, makalah, dan surat modern.</li>
                  <li><strong>Legal (21,6 × 35,6 cm):</strong> Kertas lebih panjang (pengganti F4/Folio untuk dokumen resmi & daftar panjang).</li>
                </ul>
              </div>
              <div class="compare-card accent-rosy">
                <h4>🔄 Orientasi Kertas</h4>
                <ul>
                  <li><strong>Potret (Portrait / Tegak):</strong> Untuk surat resmi, karangan, artikel, dan laporan.</li>
                  <li><strong>Lanskap (Landscape / Mendatar):</strong> Untuk jadwal pelajaran banyak kolom, poster, dan sertifikat.</li>
                </ul>
              </div>
              <div class="compare-card accent-moss">
                <h4>🖼️ Margin (Batas Tepi)</h4>
                <p>Ruang kosong di sisi <strong>Atas, Bawah, Kiri, dan Kanan</strong> agar teks lega dipandang serta tidak terpotong saat dijilid atau distaples.</p>
              </div>
            </div>

            <div class="callout">
              <div class="callout-title">⚠️ Hati-hati Saat Mencetak (Print)!</div>
              Ukuran kertas di Google Docs <strong>wajib sama</strong> dengan kertas fisik di dalam <em>printer</em>. Jika di Google Docs diatur <strong>Legal</strong> (panjang) tetapi kertas di printer berukuran <strong>A4</strong> (pendek), maka <strong>tulisan di bagian paling bawah akan terpotong</strong> atau terdorong pindah halaman!
            </div>
          `
        },
        {
          label: '🖼️ Gambar & Kolaborasi (Share)',
          content: `
            <h4 style="margin-bottom:8px;">1. Menyisipkan & Mengatur Gambar (<code class="inline-code">Insert → Image</code>)</h4>
            <p>Gambar bisa diambil dari komputer (<em>Upload from computer</em>), dicari langsung tanpa pindah tab (<em>Search the web</em>), Google Drive, maupun dibuat lewat AI (<em>Generate an image</em>).</p>
            <ul>
              <li><strong>Ubah Ukuran Proporsional:</strong> Selalu tarik <strong>titik biru di POJOK / SUDUT</strong> gambar. Jangan menarik titik sisi tengah karena gambar akan menjadi gepeng atau melebar!</li>
              <li><strong>Tata Letak Terhadap Teks (Toolbar di Bawah Gambar):</strong>
                <ul>
                  <li><strong>In line:</strong> Gambar dianggap seperti satu huruf besar dalam baris; kaku digeser.</li>
                  <li><strong>Wrap text (Bungkus teks):</strong> Teks otomatis mengalir rapi mengelilingi gambar — <em>paling ideal untuk artikel & profil tokoh</em>.</li>
                  <li><strong>Break text:</strong> Teks hanya berada di atas dan bawah gambar (sisi kiri-kanan kosong).</li>
                  <li><strong>Behind text / In front of text:</strong> Di belakang teks (seperti <em>watermark</em>) atau melayang di depan teks (berisiko menutupi tulisan).</li>
                </ul>
              </li>
            </ul>

            <h4 style="margin:16px 0 8px;">2. Membagikan Dokumen & Hak Akses (<code class="inline-code">Share</code>)</h4>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Peran (Role)</th>
                    <th>Hak Pengguna</th>
                    <th>Waktu Penggunaan Tepat</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><strong>Viewer (Pelihat)</strong></td><td>Hanya membaca/mengunduh; tidak bisa mengubah isi atau memberi komentar.</td><td>Membagikan modul, pengumuman, atau file akhir agar aman tidak terubah.</td></tr>
                  <tr><td><strong>Commenter</strong></td><td>Membaca & memberi <strong>catatan saran</strong> di pinggir tanpa mengubah teks asli.</td><td>Meminta guru atau teman mengoreksi draf tulisanmu.</td></tr>
                  <tr><td><strong>Editor</strong></td><td>Kendali penuh untuk menambah, mengubah, dan menghapus isi dokumen.</td><td>Mengerjakan tugas kelompok bersama anggota tim.</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          label: '📊 Tabel & Format Surat Resmi',
          content: `
            <h4 style="margin-bottom:8px;">1. Anatomi Tabel (<code class="inline-code">Insert → Table</code>)</h4>
            <ul>
              <li><strong>Kolom (Column):</strong> Tegak dari atas ke bawah (vertikal).</li>
              <li><strong>Baris (Row):</strong> Mendatar dari kiri ke kanan (horizontal).</li>
              <li><strong>Sel (Cell):</strong> Satu kotak pertemuan antara kolom dan baris.</li>
              <li><strong>Pewarnaan & Garis:</strong> Gunakan <strong>Background color</strong> (ikon ember cat) pada baris judul agar menonjol, serta <strong>Border width</strong> untuk mengatur ketebalan garis (atau <code class="inline-code">0 pt</code> untuk menyembunyikannya).</li>
            </ul>

            <div class="callout callout-moss">
              <div class="callout-title">🧮 Rumus Penting Ukuran Tabel</div>
              Jangan pernah melupakan <strong>+1 baris untuk judul kolom (<em>Header</em>)</strong>!<br/>
              Contoh: Daftar hadir <strong>30 siswa</strong> berisi 3 data (No, Nama, TTD) → butuh <strong>3 Kolom × 31 Baris</strong> (1 baris header + 30 baris siswa).
            </div>

            <h4 style="margin:16px 0 8px;">2. Rahasia Tata Letak Surat Resmi yang Sejajar Sempurna</h4>
            <ol>
              <li><strong>Kop Surat & Garis Pembatas:</strong> Pakai tabel 2 kolom tanpa garis (<code class="inline-code">0 pt</code>) untuk logo di kiri dan identitas instansi di kanan, lalu beri garis bawah pembatas (<code class="inline-code">Format → Paragraph styles → Borders and shading</code>).</li>
              <li><strong>Tanda Titik Dua (<code class="inline-code">:</code>) Sejajar:</strong> Pada bagian Nomor/Lampiran/Hal serta rincian Hari/Waktu/Tempat, <strong>jangan pakai Spasi berkali-kali</strong>; gunakan tombol <code class="inline-code">Tab</code> atau tabel 3 kolom tanpa garis.</li>
              <li><strong>Isi Surat:</strong> Gunakan perataan <strong>Justify</strong> dengan jarak baris 1.15 atau 1.5.</li>
              <li><strong>Bagian Tanda Tangan Sejajar:</strong> Jika ada dua penanda tangan (kiri & kanan), masukkan ke dalam <strong>tabel 2 kolom × 1 baris dengan Border <code class="inline-code">0 pt</code></strong> agar tetap lurus rapi dan tidak bergeser saat dicetak!</li>
            </ol>
          `
        }
      ]
    },

    // ==================== 3. SIMULATOR 1: MINI STUDIO FORMAT GOOGLE DOCS ====================
    {
      type: 'interactive',
      title: '3. Mini Studio Google Docs: Uji Langsung Pemformatan!',
      intro: 'Coba klik tombol-tombol Toolbar di bawah ini untuk melihat langsung efek Bold/Italic/Underline, perataan paragraf, spasi baris, indentasi Tab, kontras warna, hingga tata letak gambar!',
      html: `
        <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:14px;overflow:hidden;">
          <!-- Mini Toolbar -->
          <div style="background:var(--midnight-green);padding:10px 12px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
            <button class="doc-tool" data-action="bold" title="Bold (Ctrl+B)" style="font-weight:800;">B</button>
            <button class="doc-tool" data-action="italic" title="Italic (Ctrl+I)" style="font-style:italic;">I</button>
            <button class="doc-tool" data-action="underline" title="Underline (Ctrl+U)" style="text-decoration:underline;">U</button>
            <span style="width:1px;height:22px;background:rgba(247,244,213,0.3);margin:0 4px;"></span>

            <button class="doc-tool active-tool" data-align="left">Rata Kiri</button>
            <button class="doc-tool" data-align="center">Tengah</button>
            <button class="doc-tool" data-align="right">Kanan</button>
            <button class="doc-tool" data-align="justify">Justify</button>
            <span style="width:1px;height:22px;background:rgba(247,244,213,0.3);margin:0 4px;"></span>

            <button class="doc-tool" data-spacing="1.15">Spasi 1.15</button>
            <button class="doc-tool active-tool" data-spacing="1.5">Spasi 1.5</button>
            <button class="doc-tool" data-spacing="2.0">Spasi 2.0</button>
            <button class="doc-tool" data-action="indent">⇥ Tab Indent</button>
            <span style="width:1px;height:22px;background:rgba(247,244,213,0.3);margin:0 4px;"></span>

            <button class="doc-tool" data-color="dark">⬛ Teks Hitam</button>
            <button class="doc-tool" data-color="yellow">🟨 Uji Kuning</button>
            <span style="width:1px;height:22px;background:rgba(247,244,213,0.3);margin:0 4px;"></span>

            <button class="doc-tool active-tool" data-wrap="wrap">🖼️ Wrap Text</button>
            <button class="doc-tool" data-wrap="front">🖼️ In Front (Tutup Teks)</button>
            <button class="doc-tool" data-wrap="break">🖼️ Break Text</button>
          </div>

          <!-- Mini Workspace -->
          <div style="background:#e5e2c9;padding:20px;">
            <div id="mini-paper" style="background:#ffffff;max-width:640px;margin:0 auto;padding:26px 30px;border-radius:6px;box-shadow:0 4px 14px rgba(0,0,0,0.12);position:relative;min-height:220px;color:#111;transition:all 0.2s;">
              <div id="mini-title" style="font-size:18px;font-weight:800;text-align:center;margin-bottom:12px;color:#0A3323;">KEUTAMAAN MENUNTUT ILMU</div>

              <div id="mini-body-wrap" style="position:relative;">
                <div id="mini-img" style="width:115px;height:85px;background:linear-gradient(135deg,#105666,#839958);color:#F7F4D5;border-radius:8px;display:flex;flex-direction:column;justify-content:center;align-items:center;font-size:12px;font-weight:700;float:left;margin:0 14px 8px 0;text-align:center;padding:6px;box-shadow:0 2px 6px rgba(0,0,0,0.15);">
                  <span style="font-size:24px;">🕌</span>
                  <span>Ilustrasi</span>
                </div>

                <p id="mini-paragraph" style="margin:0;font-size:14px;line-height:1.5;text-align:left;transition:all 0.2s;">
                  Menuntut ilmu merupakan kewajiban setiap muslim agar dapat memahami tanda-tanda kebesaran Allah di alam semesta. Dengan memanfaatkan aplikasi pengolah kata seperti Google Docs secara rapi, pelajar dapat menyajikan gagasan dan laporan pembelajaran menjadi karya digital yang terstruktur, jelas, dan mudah dibaca oleh siapa saja.
                </p>
                <div style="clear:both;"></div>
              </div>
            </div>
          </div>

          <!-- Status Info -->
          <div id="mini-status" style="padding:12px 16px;background:rgba(131,153,88,0.18);font-size:13.5px;border-top:1px solid rgba(131,153,88,0.35);">
            💡 <strong>Tips Coba:</strong> Klik <strong>Justify</strong> + <strong>Tab Indent</strong> untuk melihat standar laporan resmi, lalu coba klik <strong>Uji Kuning</strong> atau <strong>In Front</strong> untuk melihat kesalahan yang harus dihindari!
          </div>
        </div>
      `,
      onMount(el) {
        const styleBtns = () => {
          el.querySelectorAll('.doc-tool').forEach((b) => {
            b.style.padding = '5px 10px';
            b.style.borderRadius = '7px';
            b.style.border = '1px solid rgba(247,244,213,0.35)';
            b.style.cursor = 'pointer';
            b.style.fontFamily = 'inherit';
            b.style.fontSize = '12px';
            b.style.fontWeight = '700';
            if (b.classList.contains('active-tool')) {
              b.style.background = 'var(--rosy-brown)';
              b.style.color = 'var(--dark-green)';
            } else {
              b.style.background = 'rgba(247,244,213,0.12)';
              b.style.color = 'var(--beige)';
            }
          });
        };

        const para = el.querySelector('#mini-paragraph');
        const img = el.querySelector('#mini-img');
        const status = el.querySelector('#mini-status');

        let isBold = false;
        let isItalic = false;
        let isUnderline = false;
        let isIndent = false;

        el.querySelectorAll('.doc-tool').forEach((btn) => {
          btn.addEventListener('click', () => {
            const action = btn.dataset.action;
            const align = btn.dataset.align;
            const spacing = btn.dataset.spacing;
            const color = btn.dataset.color;
            const wrap = btn.dataset.wrap;

            if (action === 'bold') {
              isBold = !isBold;
              para.style.fontWeight = isBold ? '700' : '400';
              btn.classList.toggle('active-tool', isBold);
              status.innerHTML = '<strong>Bold (Ctrl+B):</strong> Digunakan untuk menebalkan kata kunci atau judul, bukan seluruh paragraf panjang.';
            }

            if (action === 'italic') {
              isItalic = !isItalic;
              para.style.fontStyle = isItalic ? 'italic' : 'normal';
              btn.classList.toggle('active-tool', isItalic);
              status.innerHTML = '<strong>Italic (Ctrl+I):</strong> Tepat digunakan untuk istilah asing (seperti <em>hardware</em>, <em>software</em>) atau kutipan.';
            }

            if (action === 'underline') {
              isUnderline = !isUnderline;
              para.style.textDecoration = isUnderline ? 'underline' : 'none';
              btn.classList.toggle('active-tool', isUnderline);
              status.innerHTML = '<strong>Underline (Ctrl+U):</strong> Menegaskan informasi penting seperti nama penanda tangan surat.';
            }

            if (action === 'indent') {
              isIndent = !isIndent;
              para.style.textIndent = isIndent ? '34px' : '0px';
              btn.classList.toggle('active-tool', isIndent);
              status.innerHTML = isIndent
                ? '✅ <strong>Indentasi Aktif (Tab):</strong> Baris pertama menjorok ke dalam layaknya buku cetak atau surat resmi.'
                : 'Indentasi awal paragraf dimatikan.';
            }

            if (align) {
              el.querySelectorAll('[data-align]').forEach((b) => b.classList.remove('active-tool'));
              btn.classList.add('active-tool');
              para.style.textAlign = align;
              const notes = {
                left: '<strong>Rata Kiri (Left):</strong> Rapi di kiri, cocok untuk daftar poin atau catatan.',
                center: '<strong>Rata Tengah (Center):</strong> Cocok untuk judul, kop surat, puisi, dan sertifikat.',
                right: '<strong>Rata Kanan (Right):</strong> Cocok untuk tanggal surat di pojok kanan atas.',
                justify: '✅ <strong>Justify (Rata Kiri-Kanan):</strong> Sisi kiri dan kanan lurus sejajar—standar wajib laporan & surat resmi!'
              };
              status.innerHTML = notes[align];
            }

            if (spacing) {
              el.querySelectorAll('[data-spacing]').forEach((b) => b.classList.remove('active-tool'));
              btn.classList.add('active-tool');
              para.style.lineHeight = spacing;
              status.innerHTML = `<strong>Line Spacing ${spacing}:</strong> Mengatur ruang napas antarbaris agar mata pembaca tidak cepat lelah.`;
            }

            if (color) {
              el.querySelectorAll('[data-color]').forEach((b) => b.classList.remove('active-tool'));
              btn.classList.add('active-tool');
              if (color === 'yellow') {
                para.style.color = '#f0e040';
                status.innerHTML = '⚠️ <strong>Kontras Rendah!</strong> Lihat betapa sulitnya membaca teks kuning terang di atas kertas putih. Hindari warna ini untuk teks utama!';
              } else {
                para.style.color = '#111111';
                status.innerHTML = '✅ <strong>Kontras Tinggi!</strong> Teks gelap di atas kertas putih paling nyaman dibaca dan tajam saat dicetak.';
              }
            }

            if (wrap) {
              el.querySelectorAll('[data-wrap]').forEach((b) => b.classList.remove('active-tool'));
              btn.classList.add('active-tool');
              if (wrap === 'wrap') {
                img.style.position = 'static';
                img.style.float = 'left';
                img.style.margin = '0 14px 8px 0';
                img.style.opacity = '1';
                status.innerHTML = '✅ <strong>Wrap Text (Bungkus Teks):</strong> Paragraf otomatis mengalir rapi mengelilingi kotak gambar.';
              } else if (wrap === 'front') {
                img.style.float = 'none';
                img.style.position = 'absolute';
                img.style.top = '10px';
                img.style.left = '45px';
                img.style.margin = '0';
                img.style.opacity = '0.94';
                status.innerHTML = '❌ <strong>In Front of Text:</strong> Gambar melayang di lapisan depan dan <strong>menutupi tulisan</strong> di belakangnya!';
              } else if (wrap === 'break') {
                img.style.position = 'static';
                img.style.float = 'none';
                img.style.margin = '0 auto 12px';
                img.style.opacity = '1';
                status.innerHTML = '<strong>Break Text (Pisahkan Teks):</strong> Sisi kiri-kanan gambar dikosongkan; teks berada di atas atau bawah gambar saja.';
              }
            }

            styleBtns();
          });
        });

        styleBtns();
      }
    },

    // ==================== 4. SIMULATOR 2: LAB ARSITEK TABEL & HAK AKSES SHARE ====================
    {
      type: 'interactive',
      title: '4. Lab Arsitek Tabel & Simulasi Hak Akses Share',
      intro: 'Asah ketelitianmu melalui dua tantangan praktik: menentukan ukuran Kolom × Baris tabel dan memilih peran kolaborasi Share yang aman!',
      html: `
        <div id="docs-lab-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">
          <button class="tab-btn active" data-mode="tabel">📊 Tantangan A: Arsitek Tabel</button>
          <button class="tab-btn" data-mode="share">🔐 Tantangan B: Hak Akses Share</button>
        </div>

        <!-- PANEL TABEL -->
        <div id="panel-tabel">
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;" id="tbl-case-btns">
            <button class="filter-pill active" data-c="0">Kasus 1: Absensi Kelas</button>
            <button class="filter-pill" data-c="1">Kasus 2: Jadwal Piket</button>
            <button class="filter-pill" data-c="2">Kasus 3: Inventaris Lab</button>
          </div>
          <div id="tbl-brief" style="background:var(--beige-card);padding:14px 16px;border-radius:12px;border-left:4px solid var(--moss-green);margin-bottom:14px;font-size:14px;"></div>

          <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end;margin-bottom:14px;">
            <div>
              <label style="display:block;font-size:12.5px;font-weight:700;margin-bottom:4px;">Jumlah Kolom (Vertikal):</label>
              <input type="number" id="in-cols" min="1" max="15" value="3" style="width:110px;padding:8px 12px;border-radius:10px;border:2px solid var(--midnight-green);font-family:inherit;font-weight:700;font-size:15px;" />
            </div>
            <div style="font-weight:800;font-size:18px;padding-bottom:6px;">×</div>
            <div>
              <label style="display:block;font-size:12.5px;font-weight:700;margin-bottom:4px;">Jumlah Baris (Horizontal):</label>
              <input type="number" id="in-rows" min="1" max="50" value="30" style="width:110px;padding:8px 12px;border-radius:10px;border:2px solid var(--midnight-green);font-family:inherit;font-weight:700;font-size:15px;" />
            </div>
            <button id="btn-check-tbl" class="btn-primary">✅ Cek Ukuran Tabel</button>
          </div>

          <div id="tbl-fb" style="margin-bottom:12px;"></div>
          <div id="tbl-preview"></div>
        </div>

        <!-- PANEL SHARE -->
        <div id="panel-share" style="display:none;">
          <div id="share-list" style="display:flex;flex-direction:column;gap:12px;"></div>
        </div>
      `,
      onMount(el) {
        // --- LOGIKA TABEL ---
        const cases = [
          {
            brief:
              '<strong>Kasus 1:</strong> Buat daftar hadir kelas berisi kolom <em>Nomor, Nama Lengkap,</em> dan <em>Tanda Tangan</em> untuk <strong>30 orang siswa</strong> (baris pertama untuk judul kolom). Berapa Kolom × Baris yang tepat?',
            cols: 3,
            rows: 31,
            headers: ['No', 'Nama Lengkap', 'Tanda Tangan'],
            hint: 'Ingat! 30 baris untuk siswa + 1 baris paling atas untuk judul kolom (header) = 31 baris.'
          },
          {
            brief:
              '<strong>Kasus 2:</strong> Buat tabel Jadwal Piket dari hari <strong>Senin sampai Jumat</strong>. Setiap hari ada <strong>5 nama siswa</strong> yang piket, ditambah 1 baris nama hari di paling atas.',
            cols: 5,
            rows: 6,
            headers: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'],
            hint: 'Senin–Jumat = 5 kolom. 1 baris judul hari + 5 baris nama siswa = 6 baris.'
          },
          {
            brief:
              '<strong>Kasus 3:</strong> Buat daftar inventaris lab berisi <em>No, Nama Perangkat, Jumlah,</em> dan <em>Kondisi</em> untuk mencatat <strong>12 jenis perangkat</strong> beserta baris judulnya.',
            cols: 4,
            rows: 13,
            headers: ['No', 'Nama Perangkat', 'Jumlah', 'Kondisi'],
            hint: '4 jenis data = 4 kolom. 12 perangkat + 1 baris judul = 13 baris.'
          }
        ];

        let activeCase = 0;
        const briefEl = el.querySelector('#tbl-brief');
        const colsIn = el.querySelector('#in-cols');
        const rowsIn = el.querySelector('#in-rows');
        const fbEl = el.querySelector('#tbl-fb');
        const prevEl = el.querySelector('#tbl-preview');

        function loadCase(i) {
          activeCase = i;
          briefEl.innerHTML = cases[i].brief;
          colsIn.value = cases[i].cols;
          rowsIn.value = cases[i].rows - 1; // Sengaja kurang 1 agar siswa teliti
          fbEl.innerHTML = '';
          prevEl.innerHTML = '';
        }

        el.querySelectorAll('#tbl-case-btns button').forEach((b) => {
          b.addEventListener('click', () => {
            el.querySelectorAll('#tbl-case-btns button').forEach((x) => x.classList.remove('active'));
            b.classList.add('active');
            loadCase(Number(b.dataset.c));
          });
        });

        el.querySelector('#btn-check-tbl').addEventListener('click', () => {
          const c = Number(colsIn.value);
          const r = Number(rowsIn.value);
          const target = cases[activeCase];

          if (c === target.cols && r === target.rows) {
            fbEl.innerHTML = `<div class="callout callout-moss" style="margin:0;">🎉 <strong>Tepat sekali!</strong> Ukuran <strong>${c} Kolom × ${r} Baris</strong> sudah memperhitungkan baris judul (<em>header</em>) dan seluruh baris data.</div>`;
            const showRows = Math.min(r, 4);
            let tHtml = `<div class="table-wrap"><table class="styled-table"><thead><tr>${target.headers
              .map((h) => `<th>${h}</th>`)
              .join('')}</tr></thead><tbody>`;
            for (let row = 1; row < showRows; row++) {
              tHtml += `<tr>${target.headers.map((_, ci) => `<td>${ci === 0 && target.headers[0] === 'No' ? row : '...'}</td>`).join('')}</tr>`;
            }
            if (r > showRows) {
              tHtml += `<tr><td colspan="${c}" style="text-align:center;font-style:italic;opacity:0.75;">... berlanjut hingga baris data ke-${r - 1} (total ${r} baris termasuk header) ...</td></tr>`;
            }
            tHtml += `</tbody></table></div>`;
            prevEl.innerHTML = tHtml;
          } else {
            fbEl.innerHTML = `<div class="callout" style="margin:0;">❌ <strong>Belum pas!</strong> Kamu mengisi <strong>${c} Kolom × ${r} Baris</strong>. ${target.hint}</div>`;
            prevEl.innerHTML = '';
          }
        });

        loadCase(0);

        // --- LOGIKA SHARE ---
        const shareScenarios = [
          {
            title: 'Skenario 1: Mengirim Draf ke Guru Pembimbing',
            desc: 'Kamu ingin guru bisa memberi catatan koreksi di pinggir halaman <strong>tanpa mengubah langsung teks aslimu</strong>.',
            correct: 'Commenter',
            reason: 'Peran <strong>Commenter</strong> memungkinkan guru memberi saran perbaikan (komentar) sambil menjaga naskah aslimu tetap utuh.'
          },
          {
            title: 'Skenario 2: Membagikan Jadwal Ujian ke Grup Kelas',
            desc: 'Kamu ingin seluruh teman sekelas bisa membaca jadwal ujian di Google Docs, <strong>tanpa risiko ada yang tidak sengaja menghapus jadwalnya</strong>.',
            correct: 'Viewer',
            reason: 'Peran <strong>Viewer</strong> membatasi penerima hanya untuk melihat/membaca sehingga dokumen aman dari perubahan tak sengaja.'
          },
          {
            title: 'Skenario 3: Kerja Kelompok Makalah Bersama 3 Teman',
            desc: 'Kamu dan 3 anggota kelompok ingin mengetik bagian masing-masing secara serentak di satu file yang sama.',
            correct: 'Editor',
            reason: 'Peran <strong>Editor</strong> memberi akses penuh kepada anggota kelompok untuk mengetik dan merapikan dokumen bersama secara real-time.'
          }
        ];

        const shareList = el.querySelector('#share-list');
        shareList.innerHTML = shareScenarios
          .map(
            (s, idx) => `
          <div style="background:var(--beige-card);padding:16px;border-radius:12px;border:1.5px solid rgba(16,86,102,0.25);">
            <div style="font-weight:800;color:var(--midnight-green);margin-bottom:4px;">${s.title}</div>
            <p style="font-size:14px;margin-bottom:10px;">${s.desc}</p>
            <div style="display:flex;flex-wrap:wrap;gap:8px;" data-sh-idx="${idx}">
              <button class="quiz-opt" style="padding:7px 14px;" data-role="Viewer">👁️ Viewer</button>
              <button class="quiz-opt" style="padding:7px 14px;" data-role="Commenter">💬 Commenter</button>
              <button class="quiz-opt" style="padding:7px 14px;" data-role="Editor">✏️ Editor</button>
            </div>
            <div class="sh-fb" id="sh-fb-${idx}" style="margin-top:10px;font-size:13.5px;"></div>
          </div>
        `
          )
          .join('');

        shareList.querySelectorAll('[data-sh-idx]').forEach((wrap) => {
          const idx = Number(wrap.dataset.shIdx);
          const sc = shareScenarios[idx];
          const fb = shareList.querySelector(`#sh-fb-${idx}`);
          wrap.querySelectorAll('button').forEach((btn) => {
            btn.addEventListener('click', () => {
              wrap.querySelectorAll('button').forEach((b) => b.classList.remove('correct', 'wrong'));
              if (btn.dataset.role === sc.correct) {
                btn.classList.add('correct');
                fb.innerHTML = `<span style="color:var(--dark-green);font-weight:700;">✅ Tepat!</span> ${sc.reason}`;
              } else {
                btn.classList.add('wrong');
                fb.innerHTML = `<span style="color:#a94438;font-weight:700;">❌ Kurang tepat.</span> Coba perhatikan apakah penerima boleh mengubah teks atau hanya membaca/mengomentari.`;
              }
            });
          });
        });

        // Switch Mode Lab
        el.querySelectorAll('#docs-lab-tabs .tab-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#docs-lab-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const m = btn.dataset.mode;
            el.querySelector('#panel-tabel').style.display = m === 'tabel' ? 'block' : 'none';
            el.querySelector('#panel-share').style.display = m === 'share' ? 'block' : 'none';
          });
        });
      }
    },

    // ==================== 5. FLASHCARDS 3D ====================
    {
      type: 'flashcards',
      title: '5. Kartu Hafalan 3D Google Docs (Klik untuk Membalik)',
      intro: 'Klik setiap kartu untuk mengecek pemahamanmu terhadap istilah penting aplikasi pengolah kata.',
      cards: [
        {
          icon: '📄',
          front: 'Workspace & Kursor',
          back: '<strong>Workspace</strong> adalah area putih kertas kerja, sedangkan <strong>Kursor</strong> adalah garis berkedip penanda posisi ketikan.'
        },
        {
          icon: '📐',
          front: 'Justify',
          back: 'Perataan paragraf <strong>rata kiri dan kanan</strong> agar batas kedua sisi teks lurus rapi—standar wajib laporan & surat resmi.'
        },
        {
          icon: '🖼️',
          front: 'Wrap Text',
          back: 'Pengaturan tata letak gambar agar <strong>teks mengalir rapi mengelilingi gambar</strong> tanpa saling menutupi.'
        },
        {
          icon: '📏',
          front: 'Margin',
          back: 'Ruang kosong di tepi <strong>Atas, Bawah, Kiri, dan Kanan</strong> kertas agar dokumen lega dan aman saat dijilid.'
        },
        {
          icon: '✍️',
          front: 'Trik Border 0 pt',
          back: 'Menyembunyikan garis tabel 2 kolom agar bagian <strong>tanda tangan kiri & kanan surat resmi</strong> berdiri sejajar sempurna.'
        },
        {
          icon: '💬',
          front: 'Commenter',
          back: 'Hak akses <em>Share</em> yang mengizinkan guru/teman <strong>memberi catatan koreksi</strong> tanpa mengubah teks asli dokumen.'
        }
      ]
    },

    // ==================== 6. AKORDEON MISKONSEPSI & PROYEK PRAKTIK ====================
    {
      type: 'accordion',
      title: '6. Kebiasaan Keliru yang Harus Dihindari & Proyek Praktik',
      intro: 'Klik untuk membuka pelurusan kesalahan umum di Google Docs serta panduan proyek praktik di lab.',
      items: [
        {
          title: '❌ Kebiasaan Keliru: Menekan tombol Spasi berkali-kali untuk meluruskan tanda ":" atau tanda tangan.',
          content:
            '✅ <strong>Cara Profesional:</strong> Lebar tiap huruf berbeda sehingga deretan spasi akan bergeser saat dibuka di HP atau dicetak. Gunakan tombol <strong>Tab</strong> atau <strong>Tabel tanpa garis batas (Border 0 pt)</strong>.'
        },
        {
          title: '❌ Kebiasaan Keliru: Mengecilkan gambar dengan menarik titik di sisi tengah atas atau samping.',
          content:
            '✅ <strong>Cara Profesional:</strong> Menarik sisi tengah membuat gambar gepeng/peyang. Selalu tarik <strong>titik pegangan di POJOK / SUDUT gambar</strong> agar proporsi panjang dan lebar tetap seimbang.'
        },
        {
          title: '🏆 Proyek Praktik 1: Surat Undangan Kajian Remaja (Google Docs)',
          content:
            '<ol><li>Atur <strong>File → Page setup</strong>: kertas A4, Portrait, margin 2 cm.</li><li>Buat <strong>Kop Surat</strong> (tabel 2 kolom border 0 pt berisi logo + judul tebal rata tengah) dan garis pembatas bawah.</li><li>Ketik 1 paragraf isi surat berformat <strong>Justify</strong>, spasi 1.5, dan indentasi <strong>Tab</strong>.</li><li>Tambahkan <strong>Tabel 3 Kolom × 4 Baris</strong> jadwal acara dengan warna latar pada baris judul.</li><li>Buat <strong>tanda tangan sejajar</strong> (tabel 2 kolom border 0 pt) dan bagikan tautannya ke guru dengan peran <strong>Commenter</strong>.</li></ol>'
        },
        {
          title: '🌟 Proyek Praktik 2: Lembar Profil Tokoh Inspirasi Islam',
          content:
            'Buat 1 halaman profil tokoh sahabat Nabi ﷺ atau ilmuwan muslim di Google Docs: kertas A4, judul besar <strong>Bold & Center</strong>, 2 paragraf biografi <strong>Justify</strong> dengan istilah asing <em>Italic</em>, 1 gambar via <strong>Search the web</strong> dengan <strong>Wrap text</strong>, serta 1 tabel ringkas Biodata & Jasa Tokoh.'
        }
      ]
    },

    // ==================== 7. KUIS EVALUASI OTOMATIS (8 SOAL) ====================
    {
      type: 'quiz',
      title: '7. Kuis Uji Pemahaman Bab II (8 Soal)',
      intro: 'Pilih satu jawaban paling tepat untuk mengukur penguasaanmu pada Google Docs!',
      questions: [
        {
          question:
            'Di layar kerja Google Docs, garis vertikal hitam yang berkedip-kedip di atas kertas putih untuk menandakan posisi huruf akan muncul saat kita mengetik disebut...',
          options: ['Title Bar', 'Margin', 'Kursor (Cursor)', 'Header'],
          answer: 2,
          explanation:
            'Kursor (Cursor) adalah penanda posisi aktif di atas Workspace tempat karakter atau objek akan disisipkan.'
        },
        {
          question:
            'Fatimah mengetik esai berbahasa Indonesia di Google Docs dan menyisipkan kata bahasa Inggris "download" serta "software". Gaya huruf apa yang paling tepat diterapkan pada kedua kata tersebut?',
          options: [
            'Bold (Cetak Tebal)',
            'Italic (Cetak Miring)',
            'Underline (Garis Bawah)',
            'Strikethrough (Coretan)'
          ],
          answer: 1,
          explanation:
            'Sesuai kaidah penulisan baku, istilah bahasa asing atau bahasa daerah di dalam naskah berbahasa Indonesia dicetak miring (Italic / Ctrl + I).'
        },
        {
          question:
            'Kamu diminta membuat Jadwal Pelajaran kelas dengan kolom hari Senin hingga Sabtu yang cukup lebar. Pengaturan orientasi halaman (Page setup) yang paling sesuai adalah...',
          options: [
            'Portrait (Tegak)',
            'Landscape (Mendatar)',
            'Justify',
            'Line spacing 2.0'
          ],
          answer: 1,
          explanation:
            'Orientasi Landscape (mendatar) menyediakan ruang lebar ke samping sehingga cocok untuk tabel dengan banyak kolom seperti jadwal pelajaran.'
        },
        {
          question:
            'Zaid mengetik dokumen sepanjang 1 halaman penuh dengan pengaturan ukuran kertas Legal di Google Docs, tetapi kertas fisik yang dipasang di printer adalah ukuran A4. Dampak yang paling mungkin terjadi saat dicetak adalah...',
          options: [
            'Warna tulisan otomatis berubah menjadi hitam putih',
            'Tulisan di bagian bawah dokumen terpotong atau terdorong pindah halaman karena A4 lebih pendek dari Legal',
            'Seluruh tabel berubah menjadi rata tengah',
            'Printer menolak mencetak file dari Google Docs'
          ],
          answer: 1,
          explanation:
            'Kertas A4 panjangnya 29,7 cm sedangkan Legal 35,6 cm. Perbedaan hampir 6 cm ini menyebabkan bagian bawah dokumen terpotong atau berpindah ke halaman berikutnya.'
        },
        {
          question:
            'Saat menyisipkan foto masjid ke dalam artikel Google Docs, gambar tersebut menutupi teks di belakangnya sehingga tulisan tidak terbaca. Opsi apa pada toolbar melayang gambar yang harus dipilih agar teks mengalir rapi mengelilingi foto?',
          options: [
            'In front of text',
            'Wrap text (Bungkus teks)',
            'Delete image',
            'Center align'
          ],
          answer: 1,
          explanation:
            'Wrap text membuat teks paragraf otomatis bergeser dan mengelilingi bingkai gambar dengan rapi.'
        },
        {
          question:
            'Agar foto yang kamu perkecil di Google Docs tidak menjadi gepeng atau melebar secara tidak wajar, titik pegangan biru manakah yang harus kamu tarik?',
          options: [
            'Titik tengah bagian atas saja',
            'Titik tengah bagian samping kanan saja',
            'Titik di salah satu pojok / sudut gambar',
            'Tidak perlu ditarik, cukup tekan tombol Spasi'
          ],
          answer: 2,
          explanation:
            'Menarik titik di pojok/sudut menjaga rasio aspek (perbandingan panjang dan lebar) gambar tetap proporsional.'
        },
        {
          question:
            'Ketua kelas ingin membuat daftar hadir berisi 3 kolom (Nomor, Nama Siswa, Tanda Tangan) untuk 28 siswa, ditambah 1 baris judul di bagian paling atas. Ukuran tabel yang harus dipilih adalah...',
          options: [
            '3 Kolom × 28 Baris',
            '3 Kolom × 29 Baris',
            '28 Kolom × 3 Baris',
            '29 Kolom × 3 Baris'
          ],
          answer: 1,
          explanation:
            '3 jenis informasi = 3 Kolom; 1 baris judul (header) + 28 baris nama siswa = 29 Baris.'
        },
        {
          question:
            'Mengapa cara paling rapi untuk menyejajarkan dua kolom tanda tangan (kiri dan kanan) pada surat resmi di Google Docs adalah memakai tabel 2 kolom dengan Border 0 pt?',
          options: [
            'Karena tombol Spasi tidak berfungsi di bagian bawah kertas',
            'Karena posisi kiri dan kanan terkunci sejajar rapi serta tidak mudah bergeser saat teks di atasnya diedit atau dicetak',
            'Karena tabel 2 kolom otomatis menambahkan stempel sekolah',
            'Karena fitur Justify tidak bisa digunakan di surat resmi'
          ],
          answer: 1,
          explanation:
            'Tabel tanpa garis batas (Border 0 pt) mengunci tata letak dua penanda tangan agar sejajar presisi dan tidak berantakan seperti penggunaan spasi manual.'
        }
      ]
    }
  ]
};
