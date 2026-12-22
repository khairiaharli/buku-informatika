window.MATERI_DATA['k9-riset-tematik'] = {
  judul: 'BAB I: Proyek Riset Tematik Kolaboratif',
  elemen: 'Praktik Lintas Bidang (PLB)',
  tujuan:
    'Merancang topik dan rumusan masalah riset tematik secara berkelompok, menyusun instrumen pengumpulan data yang objektif dengan Google Forms, mengolah dan memvisualisasikan hasil survei di Google Sheets, serta menyusun laporan ilmiah digital dan presentasi hasil riset dengan sitasi yang jujur.',

  blocks: [
    // ==================== 1. PENGANTAR & PETA KONSEP ====================
    {
      type: 'html',
      title: '1. Memecahkan Masalah Nyata Berbasis Data',
      content: `
        <p><em>Bismillahirrahmaanirrahiim.</em> Di Kelas 7 dan Kelas 8, kamu telah mempelajari keterampilan menggunakan aplikasi pengolah kata, presentasi, mesin pencari, lembar kerja, hingga etika digital secara terpisah. Di Kelas 9, seluruh keterampilan tersebut digabungkan untuk mengerjakan <strong>proyek riset tematik kolaboratif</strong>.</p>
        <p>Riset bukan sekadar menyalin bacaan dari internet. Riset adalah proses sistematis untuk menjawab suatu pertanyaan nyata di lingkungan sekitar menggunakan <strong>bukti dan data yang dapat dipertanggungjawabkan</strong>. Dalam Islam, sikap jujur terhadap data dan tidak memanipulasi hasil merupakan wujud amanah ilmiah serta penerapan prinsip <em>tabayyun</em>.</p>

        <div class="callout">
          <div class="callout-title">📌 Alur Integrasi Aplikasi (Google Workspace)</div>
          Dalam proyek berdurasi 36 JP ini, setiap aplikasi memiliki peran spesifik dalam satu rangkaian kerja kelompok:
          <ul style="margin-top:6px;margin-bottom:0;">
            <li><strong>Google Forms:</strong> Mengumpulkan data survei dari responden secara rapi dan otomatis.</li>
            <li><strong>Google Sheets:</strong> Membersihkan data, menghitung rekap (SUM, AVERAGE, persentase), dan membuat grafik.</li>
            <li><strong>Google Docs:</strong> Menyusun laporan riset tertulis secara kolaboratif lengkap dengan daftar pustaka.</li>
            <li><strong>Google Slides:</strong> Menyajikan temuan utama dan rekomendasi riset dalam sidang presentasi kelas.</li>
          </ul>
        </div>

        <div class="mermaid" style="text-align:center;margin:16px 0;">
          flowchart TD
            A["1. Perencanaan & Rumusan Masalah"] --> B["2. Pengumpulan Data (Google Forms & Pustaka)"]
            B --> C["3. Pengolahan & Grafik (Google Sheets)"]
            C --> D["4. Laporan Ilmiah Digital (Google Docs)"]
            D --> E["5. Presentasi & Evaluasi (Google Slides)"]
        </div>
      `
    },

    // ==================== 2. TAB MATERI INTI ====================
    {
      type: 'tabs',
      title: '2. Materi Inti: Tahapan Riset, Instrumen Survei, Analisis & Laporan',
      intro: 'Buka keempat tab berikut secara berurutan untuk mempelajari tahapan pelaksanaan proyek riset kelompok.',
      tabs: [
        {
          label: '🧭 Perencanaan & Peran Tim',
          content: `
            <p>Proyek kelompok berjalan lancar apabila memiliki <strong>rumusan masalah yang jelas</strong> dan <strong>pembagian tugas yang adil</strong> sejak pertemuan pertama.</p>

            <h4 style="margin:12px 0 8px;">1. Merumuskan Topik dan Pertanyaan Riset</h4>
            <p>Pilih topik yang dekat dengan kehidupan sekolah agar data mudah dikumpulkan dan hasilnya bermanfaat. Rumusan masalah yang baik bersifat <strong>spesifik, terukur, dan netral</strong>:</p>
            <div class="compare-grid">
              <div class="compare-card accent-rosy">
                <h4>❌ Terlalu Luas / Tidak Terukur</h4>
                <ul>
                  <li>"Bagaimana bahaya HP bagi semua pelajar di dunia?"</li>
                  <li>"Mengapa sampah plastik di sekolah sangat buruk?"</li>
                </ul>
              </div>
              <div class="compare-card accent-moss">
                <h4>✅ Spesifik & Terukur</h4>
                <ul>
                  <li>"Berapa rata-rata durasi penggunaan gawai siswa kelas 7–9 di hari sekolah, dan apa dampaknya terhadap jam tidur?"</li>
                  <li>"Jenis kemasan plastik apa yang paling banyak dihasilkan di kantin sekolah dalam satu minggu?"</li>
                </ul>
              </div>
            </div>

            <h4 style="margin:16px 0 8px;">2. Pembagian Peran Kolaborasi (Tim 3–4 Orang)</h4>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Peran</th>
                    <th>Tanggung Jawab Utama</th>
                    <th>Alat Utama</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Koordinator & Penulis Laporan</strong></td>
                    <td>Menjaga jadwal kerja tim, merapikan struktur laporan, dan memastikan tata bahasa konsisten.</td>
                    <td>Google Docs (Comment & Suggesting)</td>
                  </tr>
                  <tr>
                    <td><strong>Desainer Survei & Pengumpul Data</strong></td>
                    <td>Menyusun kuesioner, mengumpulkan literatur kredibel, dan mengawal pengisian responden.</td>
                    <td>Google Forms & Mesin Pencari</td>
                  </tr>
                  <tr>
                    <td><strong>Analis Data</strong></td>
                    <td>Membersihkan data mentah, menghitung ringkasan statistik, dan membuat visualisasi grafik.</td>
                    <td>Google Sheets</td>
                  </tr>
                  <tr>
                    <td><strong>Desainer Presentasi</strong></td>
                    <td>Meringkas isi laporan menjadi salindia visual yang ringkas untuk dipresentasikan seluruh tim.</td>
                    <td>Google Slides / Canva</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          label: '📋 Pengumpulan Data & Kuesioner',
          content: `
            <p>Dalam riset sekolah, data diperoleh dari dua sumber yang saling melengkapi:</p>
            <ul>
              <li><strong>Data Primer:</strong> Data yang dikumpulkan langsung oleh kelompokmu melalui survei (Google Forms), wawancara singkat, atau pengamatan langsung di lapangan.</li>
              <li><strong>Data Sekunder:</strong> Data pendukung dari sumber kredibel yang sudah tersedia (buku pelajaran, laporan lembaga pemerintah <code class="inline-code">.go.id</code>, atau jurnal universitas <code class="inline-code">.ac.id</code>).</li>
            </ul>

            <h4 style="margin:14px 0 8px;">Memilih Jenis Pertanyaan yang Tepat di Google Forms</h4>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Tipe Pertanyaan</th>
                    <th>Kapan Digunakan?</th>
                    <th>Kelebihan Saat Diolah di Sheets</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Pilihan Ganda (<em>Multiple Choice</em>)</strong></td>
                    <td>Responden hanya boleh memilih <strong>satu</strong> jawaban (misal: Kelas 7/8/9, rentang waktu belajar).</td>
                    <td>Sangat seragam; mudah langsung dihitung jumlah dan persentasenya.</td>
                  </tr>
                  <tr>
                    <td><strong>Kotak Centang (<em>Checkboxes</em>)</strong></td>
                    <td>Responden boleh memilih <strong>lebih dari satu</strong> opsi (misal: aplikasi belajar yang digunakan).</td>
                    <td>Memetakan kebiasaan majemuk, namun perlu ketelitian saat menghitung tiap item.</td>
                  </tr>
                  <tr>
                    <td><strong>Skala Linear (<em>Linear Scale</em>)</strong></td>
                    <td>Mengukur tingkat persetujuan atau kepuasan (misal skala 1 = Sangat Tidak Setuju hingga 5 = Sangat Setuju).</td>
                    <td>Berbentuk angka murni sehingga bisa langsung dihitung nilai rata-ratanya (<code class="inline-code">AVERAGE</code>).</td>
                  </tr>
                  <tr>
                    <td><strong>Jawaban Singkat / Paragraf</strong></td>
                    <td>Menggali alasan atau saran terbuka dari responden.</td>
                    <td>Memberi wawasan mendalam, tetapi hanya gunakan seperlunya karena harus dibaca satu per satu.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="callout callout-moss">
              <div class="callout-title">Aturan Pertanyaan Bebas Bias & Privasi Responden</div>
              <ul style="margin-bottom:0;">
                <li><strong>Jangan mengarahkan jawaban:</strong> Hindari kalimat seperti <em>"Setujukah kamu bahwa kantin sekolah sangat kotor?"</em>. Ganti menjadi pertanyaan netral: <em>"Bagaimana penilaianmu terhadap kebersihan area kantin sekolah? (Skala 1–5)"</em>.</li>
                <li><strong>Jaga privasi responden:</strong> Jika nama responden tidak diperlukan dalam analisis, jangan mewajibkan pengisian nama lengkap atau nomor HP agar responden berani menjawab jujur.</li>
              </ul>
            </div>
          `
        },
        {
          label: '📊 Pengolahan Data & Integrasi Grafik',
          content: `
            <p>Setelah responden mengisi Google Forms, klik tab <strong>Responses → Link to Sheets</strong> agar seluruh jawaban otomatis masuk ke tabel terstruktur di Google Sheets.</p>

            <h4 style="margin:12px 0 8px;">4 Langkah Mengolah Data Hasil Survei</h4>
            <ol>
              <li><strong>Pembersihan Data (<em>Data Cleaning</em>):</strong> Periksa apakah ada isian ganda (satu orang mengirim dua kali), jawaban kosong, atau salah ketik pada kolom isian teks. Jangan pernah menghapus data hanya karena hasilnya tidak sesuai dugaanmu!</li>
              <li><strong>Membuat Tabel Rekapitulasi:</strong> Buat sheet baru bernama <code class="inline-code">Rekap_Analisis</code> untuk merangkum hitungan memakai rumus seperti <code class="inline-code">=COUNTIF(rentang; "kriteria")</code>, <code class="inline-code">=AVERAGE()</code>, <code class="inline-code">=MAX()</code>, dan persentase.</li>
              <li><strong>Menyusun Grafik yang Sesuai:</strong> Gunakan Grafik Batang untuk perbandingan kategori, Diagram Lingkaran untuk persentase total 100%, dan Grafik Garis untuk data berurutan waktu.</li>
              <li><strong>Menghubungkan Grafik ke Laporan (<em>Link to Spreadsheet</em>):</strong> Saat menyalin grafik dari Google Sheets ke Google Docs atau Slides, pilih opsi <strong>Link to spreadsheet</strong>. Jika data di Sheets diperbarui, grafik di laporan cukup diklik tombol <strong>Update</strong> tanpa perlu menyalin ulang.</li>
            </ol>

            <div class="callout callout-midnight">
              <div class="callout-title">Bedakan Fakta Data dengan Asumsi</div>
              Kesimpulan riset wajib bertumpu pada angka yang ditemukan. Contoh kalimat berbasis data: <em>"Sebanyak 65% dari 40 responden (26 siswa) menggunakan gawai lebih dari 3 jam per hari di hari sekolah."</em> Hindari mengklaim <em>"Semua siswa kecanduan gawai"</em> jika datanya tidak menunjukkan 100%.
            </div>
          `
        },
        {
          label: '📑 Struktur Laporan & Sitasi',
          content: `
            <p>Laporan riset ilmiah digital disusun di <strong>Google Docs</strong> menggunakan format rapi (kertas A4, huruf konsisten, perataan <em>Justify</em>, spasi 1.5, dan nomor halaman) dengan susunan lima bagian pokok:</p>

            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Bagian Laporan</th>
                    <th>Isi Pokok</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><strong>Halaman Sampul</strong></td><td>Judul riset yang jelas, nama anggota kelompok, kelas, nama sekolah, dan tahun.</td></tr>
                  <tr><td><strong>Bab 1: Pendahuluan</strong></td><td>Latar belakang masalah, rumusan masalah (1–2 pertanyaan fokus), dan tujuan riset.</td></tr>
                  <tr><td><strong>Bab 2: Metode Riset</strong></td><td>Cara mengumpulkan data (survei/observasi), jumlah responden, waktu pelaksanaan, dan aplikasi yang dipakai.</td></tr>
                  <tr><td><strong>Bab 3: Hasil & Pembahasan</strong></td><td>Tabel ringkasan data, grafik dari Google Sheets, dan penjelasan makna angka yang ditemukan.</td></tr>
                  <tr><td><strong>Bab 4: Penutup & Daftar Pustaka</strong></td><td>Kesimpulan yang menjawab rumusan masalah, saran praktis, serta daftar seluruh sumber rujukan yang digunakan.</td></tr>
                </tbody>
              </table>
            </div>

            <h4 style="margin:14px 0 8px;">Aturan Penulisan Sumber Rujukan (Gaya Sederhana APA)</h4>
            <ul>
              <li><strong>Sumber Artikel Situs Web:</strong> Nama Penulis / Lembaga. (Tahun). <em>Judul Artikel</em>. Nama Situs. Tautan URL.</li>
              <li><strong>Sumber Buku:</strong> Nama Penulis. (Tahun). <em>Judul Buku</em>. Nama Penerbit.</li>
              <li><strong>Kejujuran Penulisan:</strong> Tulis ulang informasi rujukan dengan kalimatmu sendiri (<em>parafrase</em>) lalu cantumkan sumbernya. Menyalin mentah-mentah tanpa sumber adalah plagiarisme.</li>
            </ul>
          `
        }
      ]
    },

    // ==================== 3. LAB 1: PERANCANG KUESIONER & DETEKSI BIAS ====================
    {
      type: 'interactive',
      title: '3. Lab Perancang Kuesioner: Deteksi Pertanyaan Bias & Pilih Tipe Google Forms',
      intro: 'Uji kejelianmu sebelum menyebar survei! Pilih pernyataan perbaikan yang netral dan tipe input Google Forms yang paling mudah diolah datanya.',
      html: `<div id="qst-lab-root"></div>`,
      onMount(el) {
        const cases = [
          {
            topic: 'Kasus 1: Menanyakan Durasi Penggunaan Gawai',
            draft: '"Kamu pasti main HP terlalu lama ya setiap hari, kira-kira berapa jam?" (Tipe: Jawaban Singkat / Teks Bebas)',
            problem: 'Pertanyaan mengarahkan responden (bias) dan jawaban teks bebas sulit dihitung (ada yang menulis "3 jam", "tiga jam", atau "lumayan lama").',
            question: 'Manakah rancangan pertanyaan Google Forms yang paling objektif dan mudah diolah di Google Sheets?',
            options: [
              'Mengubah kalimat menjadi: "Berapa rata-rata durasi penggunaan gawai di luar jam belajar per hari?" dengan tipe Pilihan Ganda (< 1 jam, 1–2 jam, 3–4 jam, > 4 jam).',
              'Membiarkan kalimat aslinya tetapi mewajibkan responden menulis nama lengkap dan nomor HP.',
              'Menggunakan tipe Paragraf agar responden bercerita panjang tentang merek HP yang dipakai.'
            ],
            answer: 0,
            explain:
              'Kalimat yang netral tidak menghakimi responden, dan opsi Pilihan Ganda dengan rentang waktu seragam membuat data langsung bisa dihitung persentase dan grafiknya di Google Sheets.'
          },
          {
            topic: 'Kasus 2: Mengukur Kepuasan Layanan Perpustakaan',
            draft: '"Setujukah kamu bahwa perpustakaan sekolah kita kurang nyaman dan bukunya sedikit?"',
            problem: 'Pertanyaan bersifat menuntun (leading question) sekaligus menanyakan dua hal berbeda (kenyamanan ruang dan jumlah buku) dalam satu kalimat.',
            question: 'Bagaimana perbaikan instrumen yang paling tepat?',
            options: [
              'Menggabungkan semua keluhan ke satu pertanyaan Ya/Tidak agar cepat selesai.',
              'Memisahkan menjadi dua pertanyaan netral menggunakan Skala Linear 1–5: (1) Tingkat kenyamanan ruang baca, dan (2) Kelengkapan koleksi buku.',
              'Menghapus pertanyaan tentang perpustakaan agar semua jawaban terlihat baik.'
            ],
            answer: 1,
            explain:
              'Satu pertanyaan sebaiknya hanya mengukur satu aspek. Penggunaan Skala Linear 1–5 menghasilkan data numerik murni yang bisa dihitung rata-ratanya dengan fungsi AVERAGE.'
          },
          {
            topic: 'Kasus 3: Mendata Jenis Sampah Kemasan di Kantin',
            draft: '"Sebutkan satu saja sampah yang biasa kamu beli!" (Tipe: Pilihan Ganda)',
            problem: 'Siswa sering membeli lebih dari satu jenis kemasan (misal botol minum sekaligus bungkus makanan ringan), sehingga pilihan tunggal tidak menggambarkan kenyataan.',
            question: 'Tipe pertanyaan Google Forms apa yang paling cocok untuk mendata semua jenis kemasan yang pernah dibeli siswa dalam seminggu?',
            options: [
              'Skala Linear 1 sampai 5',
              'Kotak Centang (Checkboxes) dengan daftar pilihan kemasan (Botol plastik, Gelas plastik, Kemasan sachet, Kertas bungkus, Lainnya)',
              'Upload File foto struk jajan'
            ],
            answer: 1,
            explain:
              'Kotak Centang (Checkboxes) memungkinkan responden memilih lebih dari satu jawaban yang sesuai dengan kebiasaannya secara jujur.'
          },
          {
            topic: 'Kasus 4: Etika Pengisian Data Responden',
            draft: 'Kelompok riset ingin mengetahui kebiasaan menyontek atau kesulitan belajar siswa, lalu mewajibkan kolom "Nama Lengkap" dan "Nomor WhatsApp" di halaman pertama kuesioner.',
            problem: 'Mewajibkan identitas pribadi pada topik sensitif membuat responden takut menjawab jujur dan melanggar prinsip minimisasi data pribadi.',
            question: 'Langkah terbaik agar data tetap akurat sekaligus menjaga privasi teman sekelas adalah...',
            options: [
              'Tetap mewajibkan nama lengkap supaya kelompok tahu siapa yang kesulitan belajar.',
              'Menjadikan survei bersifat anonim (hanya menanyakan tingkat kelas seperti 7, 8, atau 9) tanpa meminta nama lengkap dan nomor HP.',
              'Membagikan hasil jawaban individu siswa ke grup kelas.'
            ],
            answer: 1,
            explain:
              'Survei anonim melindungi privasi responden dan meningkatkan kejujuran jawaban karena responden merasa aman datanya hanya digunakan untuk rekap statistik.'
          }
        ];

        const root = el.querySelector('#qst-lab-root');
        let cur = 0;
        let score = 0;
        let answered = false;

        function render() {
          if (cur >= cases.length) {
            root.innerHTML = `
              <div style="text-align:center;padding:16px 10px;">
                <div style="font-size:40px;margin-bottom:8px;">📋</div>
                <h3>Latihan Perancangan Kuesioner Selesai: ${score} / ${cases.length} Tepat</h3>
                <p style="margin:8px 0 16px;">${
                  score === cases.length
                    ? 'Semua kasus bias dan pemilihan tipe pertanyaan berhasil kamu perbaiki dengan tepat.'
                    : 'Masih ada beberapa kaidah kuesioner yang perlu diperhatikan. Ulangi latihan agar instrumen risetmu makin rapi.'
                }</p>
                <button class="btn-primary" id="qst-retry">🔄 Ulangi Latihan</button>
              </div>
            `;
            root.querySelector('#qst-retry').addEventListener('click', () => {
              cur = 0;
              score = 0;
              render();
            });
            return;
          }

          answered = false;
          const c = cases[cur];
          root.innerHTML = `
            <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:var(--midnight-green);margin-bottom:10px;">
              <span>${c.topic} (${cur + 1}/${cases.length})</span>
              <span>Skor: ${score}</span>
            </div>
            <div style="background:var(--beige-card);border:1.5px solid var(--rosy-brown);border-radius:12px;padding:15px 17px;margin-bottom:12px;">
              <div style="font-size:12px;font-weight:800;color:#8c3d32;margin-bottom:4px;">Draf Awal yang Bermasalah:</div>
              <div style="font-size:14.5px;font-weight:600;margin-bottom:8px;">${c.draft}</div>
              <div style="font-size:13px;color:rgba(10,51,35,0.82);"><strong>Catatan Masalah:</strong> ${c.problem}</div>
            </div>
            <div style="font-weight:800;color:var(--dark-green);font-size:14.5px;margin-bottom:10px;">${c.question}</div>
            <div id="qst-opts" style="display:flex;flex-direction:column;gap:9px;margin-bottom:12px;">
              ${c.options.map((o, i) => `<button class="quiz-opt" data-i="${i}">${o}</button>`).join('')}
            </div>
            <div id="qst-fb"></div>
            <div id="qst-next-wrap" style="display:none;justify-content:flex-end;margin-top:12px;">
              <button class="btn-primary" id="qst-next">${cur + 1 < cases.length ? 'Kasus Berikutnya →' : 'Lihat Hasil'}</button>
            </div>
          `;

          const btns = root.querySelectorAll('#qst-opts button');
          const fb = root.querySelector('#qst-fb');
          const nextWrap = root.querySelector('#qst-next-wrap');

          btns.forEach((btn) => {
            btn.addEventListener('click', () => {
              if (answered) return;
              answered = true;
              const pick = Number(btn.dataset.i);
              btns.forEach((b) => (b.disabled = true));

              if (pick === c.answer) {
                score++;
                btn.classList.add('correct');
                fb.innerHTML = `<div class="callout callout-moss" style="margin:0;"><strong>✅ Tepat!</strong> ${c.explain}</div>`;
              } else {
                btn.classList.add('wrong');
                btns[c.answer].classList.add('correct');
                fb.innerHTML = `<div class="callout" style="margin:0;"><strong>❌ Kurang tepat.</strong> ${c.explain}</div>`;
              }
              nextWrap.style.display = 'flex';
            });
          });

          root.querySelector('#qst-next').addEventListener('click', () => {
            cur++;
            render();
          });
        }

        render();
      }
    },

    // ==================== 4. LAB 2: SIMULASI DATA KE KESIMPULAN & GENERATOR SITASI ====================
    {
      type: 'interactive',
      title: '4. Studio Analisis Singkat & Penyusun Daftar Pustaka',
      intro: 'Gunakan dua alat bantu di bawah ini untuk melihat cara mengubah angka hasil survei menjadi kalimat kesimpulan objektif serta berlatih menyusun daftar pustaka yang benar.',
      html: `
        <div id="riset-lab-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">
          <button class="tab-btn active" data-mode="kesimpulan">📊 Alat A: Dari Angka ke Kesimpulan</button>
          <button class="tab-btn" data-mode="sitasi">📚 Alat B: Penyusun Daftar Pustaka</button>
        </div>

        <!-- PANEL A: DATA KE KESIMPULAN -->
        <div id="panel-kesimpulan">
          <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:12px;padding:16px;margin-bottom:14px;">
            <div style="font-size:13.5px;font-weight:800;color:var(--midnight-green);margin-bottom:8px;">
              Simulasi Hasil Survei: Durasi Penggunaan Gawai Siswa di Hari Sekolah (Total 40 Responden)
            </div>
            <p style="font-size:13px;margin-bottom:12px;">Ubah jumlah responden pada tiap kategori untuk melihat perubahan persentase, grafik batang, dan draf kalimat kesimpulan berbasis data:</p>
            <div id="srv-inputs" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;"></div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px;align-items:start;">
            <div style="background:#fff;border:1.5px solid rgba(16,86,102,0.28);border-radius:12px;padding:14px;">
              <div style="font-size:12.5px;font-weight:800;color:var(--midnight-green);margin-bottom:10px;">Ringkasan Proporsi Responden:</div>
              <div id="srv-bars" style="display:flex;flex-direction:column;gap:9px;"></div>
            </div>
            <div style="background:var(--beige-card);border:1.5px solid var(--moss-green);border-radius:12px;padding:14px;">
              <div style="font-size:12.5px;font-weight:800;color:var(--midnight-green);margin-bottom:8px;">📝 Contoh Kalimat Temuan (Berbasis Data):</div>
              <div id="srv-summary" style="font-size:13.5px;line-height:1.65;"></div>
            </div>
          </div>
        </div>

        <!-- PANEL B: PENYUSUN DAFTAR PUSTAKA -->
        <div id="panel-sitasi" style="display:none;">
          <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:12px;padding:16px;margin-bottom:14px;">
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
              <button type="button" class="filter-pill active" data-src="web" style="padding:5px 12px;font-size:12.5px;">🌐 Sumber Situs Web</button>
              <button type="button" class="filter-pill" data-src="buku" style="padding:5px 12px;font-size:12.5px;">📖 Sumber Buku</button>
            </div>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;">
              <div>
                <label style="display:block;font-size:12px;font-weight:700;margin-bottom:4px;">Nama Penulis / Lembaga:</label>
                <input type="text" id="cit-author" value="Kementerian Kesehatan RI" style="width:100%;padding:8px 10px;border-radius:8px;border:1.5px solid var(--midnight-green);font-family:inherit;font-size:13.5px;background:#fff;" />
              </div>
              <div>
                <label style="display:block;font-size:12px;font-weight:700;margin-bottom:4px;">Tahun Terbit:</label>
                <input type="text" id="cit-year" value="2025" style="width:100%;padding:8px 10px;border-radius:8px;border:1.5px solid var(--midnight-green);font-family:inherit;font-size:13.5px;background:#fff;" />
              </div>
              <div>
                <label style="display:block;font-size:12px;font-weight:700;margin-bottom:4px;">Judul Artikel / Buku:</label>
                <input type="text" id="cit-title" value="Panduan Durasi Layar Sehat bagi Remaja" style="width:100%;padding:8px 10px;border-radius:8px;border:1.5px solid var(--midnight-green);font-family:inherit;font-size:13.5px;background:#fff;" />
              </div>
              <div>
                <label id="cit-pub-lbl" style="display:block;font-size:12px;font-weight:700;margin-bottom:4px;">Nama Situs & Tautan URL:</label>
                <input type="text" id="cit-pub" value="kemkes.go.id. https://ayosehat.kemkes.go.id/panduan-layar-remaja" style="width:100%;padding:8px 10px;border-radius:8px;border:1.5px solid var(--midnight-green);font-family:inherit;font-size:13.5px;background:#fff;" />
              </div>
            </div>
          </div>

          <div style="background:var(--dark-green);color:var(--beige);border-radius:12px;padding:16px 18px;border-left:5px solid var(--rosy-brown);">
            <div style="font-size:11.5px;color:var(--rosy-brown);font-weight:800;letter-spacing:0.6px;margin-bottom:6px;">HASIL FORMAT DAFTAR PUSTAKA:</div>
            <div id="cit-preview" style="font-size:14.5px;line-height:1.6;padding-left:22px;text-indent:-22px;"></div>
          </div>
          <div style="font-size:12.5px;margin-top:8px;opacity:0.85;">
            <em>Catatan: Urutkan seluruh sumber di halaman Daftar Pustaka berdasarkan abjad nama penulis/lembaga (A–Z).</em>
          </div>
        </div>
      `,
      onMount(el) {
        // --- PANEL A: SURVEI ---
        const cats = [
          { label: '< 1 jam', val: 6, color: '#839958' },
          { label: '1–2 jam', val: 14, color: '#105666' },
          { label: '3–4 jam', val: 13, color: '#D3968C' },
          { label: '> 4 jam', val: 7, color: '#0A3323' }
        ];

        const srvInputs = el.querySelector('#srv-inputs');
        const srvBars = el.querySelector('#srv-bars');
        const srvSummary = el.querySelector('#srv-summary');

        function renderSurveyInputs() {
          srvInputs.innerHTML = cats
            .map(
              (c, i) => `
              <div>
                <label style="display:block;font-size:12px;font-weight:700;margin-bottom:4px;">Kategori ${c.label} (orang):</label>
                <input type="number" min="0" max="100" value="${c.val}" data-srv="${i}"
                  style="width:100%;padding:7px 10px;border-radius:8px;border:1.5px solid var(--midnight-green);font-family:'JetBrains Mono',monospace;font-weight:700;font-size:14px;background:#fff;color:var(--dark-green);" />
              </div>
            `
            )
            .join('');

          srvInputs.querySelectorAll('input').forEach((inp) => {
            inp.addEventListener('input', () => {
              const idx = Number(inp.dataset.srv);
              let v = Number(inp.value);
              if (isNaN(v) || v < 0) v = 0;
              cats[idx].val = v;
              renderSurveyOutput();
            });
          });
        }

        function renderSurveyOutput() {
          const total = cats.reduce((s, c) => s + c.val, 0);
          if (total === 0) {
            srvBars.innerHTML = '<div style="font-size:13px;opacity:0.7;">Masukkan minimal 1 responden.</div>';
            srvSummary.innerHTML = 'Belum ada data responden untuk dianalisis.';
            return;
          }

          srvBars.innerHTML = cats
            .map((c) => {
              const pct = ((c.val / total) * 100).toFixed(1);
              return `
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;margin-bottom:3px;">
                    <span>${c.label}</span>
                    <span style="font-family:'JetBrains Mono',monospace;">${c.val} siswa (${pct}%)</span>
                  </div>
                  <div style="height:12px;background:#eceae0;border-radius:99px;overflow:hidden;">
                    <div style="height:100%;width:${pct}%;background:${c.color};border-radius:99px;transition:width 0.25s;"></div>
                  </div>
                </div>
              `;
            })
            .join('');

          const topCat = cats.reduce((a, b) => (b.val > a.val ? b : a), cats[0]);
          const topPct = ((topCat.val / total) * 100).toFixed(1);
          const highUse = cats[2].val + cats[3].val;
          const highPct = ((highUse / total) * 100).toFixed(1);

          srvSummary.innerHTML = `
            "Berdasarkan survei terhadap <strong>${total} responden</strong>, kelompok terbesar berada pada durasi <strong>${topCat.label}</strong> yaitu sebanyak <strong>${topCat.val} siswa (${topPct}%)</strong>. Secara keseluruhan, siswa yang menggunakan gawai selama 3 jam atau lebih per hari mencapai <strong>${highUse} siswa (${highPct}%)</strong>."
            <div style="margin-top:8px;font-size:12.5px;color:var(--midnight-green);">
              <strong>Perhatikan:</strong> Kalimat di atas menyebutkan jumlah responden, angka mutlak, dan persentase secara objektif tanpa melebih-lebihkan.
            </div>
          `;
        }

        renderSurveyInputs();
        renderSurveyOutput();

        // --- PANEL B: SITASI ---
        let srcType = 'web';
        const authorIn = el.querySelector('#cit-author');
        const yearIn = el.querySelector('#cit-year');
        const titleIn = el.querySelector('#cit-title');
        const pubIn = el.querySelector('#cit-pub');
        const pubLbl = el.querySelector('#cit-pub-lbl');
        const citPrev = el.querySelector('#cit-preview');

        function updateCitation() {
          const a = authorIn.value.trim() || '[Nama Penulis/Lembaga]';
          const y = yearIn.value.trim() || 't.t.';
          const t = titleIn.value.trim() || '[Judul]';
          const p = pubIn.value.trim() || (srcType === 'web' ? '[Nama Situs & URL]' : '[Nama Penerbit]');
          citPrev.innerHTML = `${a}. (${y}). <em>${t}</em>. ${p}.`;
        }

        el.querySelectorAll('[data-src]').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('[data-src]').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            srcType = btn.dataset.src;
            if (srcType === 'web') {
              pubLbl.textContent = 'Nama Situs & Tautan URL:';
              authorIn.value = 'Kementerian Kesehatan RI';
              yearIn.value = '2025';
              titleIn.value = 'Panduan Durasi Layar Sehat bagi Remaja';
              pubIn.value = 'kemkes.go.id. https://ayosehat.kemkes.go.id/panduan-layar-remaja';
            } else {
              pubLbl.textContent = 'Nama Penerbit:';
              authorIn.value = 'Wijaya, M. C., dkk';
              yearIn.value = '2022';
              titleIn.value = 'Informatika untuk SMP/MTs Kelas IX';
              pubIn.value = 'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi';
            }
            updateCitation();
          });
        });

        [authorIn, yearIn, titleIn, pubIn].forEach((inp) => inp.addEventListener('input', updateCitation));
        updateCitation();

        // Switch Tab Alat
        el.querySelectorAll('#riset-lab-tabs .tab-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            el.querySelectorAll('#riset-lab-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const m = btn.dataset.mode;
            el.querySelector('#panel-kesimpulan').style.display = m === 'kesimpulan' ? 'block' : 'none';
            el.querySelector('#panel-sitasi').style.display = m === 'sitasi' ? 'block' : 'none';
          });
        });
      }
    },

    // ==================== 5. KARTU ISTILAH 3D ====================
    {
      type: 'flashcards',
      title: '5. Kartu Istilah Penting (Klik untuk Membalik)',
      intro: 'Klik setiap kartu untuk mengingat kembali istilah kunci dalam riset tematik kolaboratif.',
      cards: [
        {
          icon: '🎯',
          front: 'Rumusan Masalah',
          back: 'Pertanyaan fokus, spesifik, dan terukur yang ingin dijawab melalui pengumpulan serta analisis data riset.'
        },
        {
          icon: '📋',
          front: 'Data Primer vs Sekunder',
          back: '<strong>Primer</strong> dikumpulkan langsung lewat survei/observasi; <strong>Sekunder</strong> diambil dari literatur atau laporan resmi yang sudah ada.'
        },
        {
          icon: '⚖️',
          front: 'Pertanyaan Bias',
          back: 'Pertanyaan kuesioner yang menggiring responden ke satu jawaban tertentu sehingga merusak objektivitas hasil survei.'
        },
        {
          icon: '🧹',
          front: 'Data Cleaning',
          back: 'Tahap memeriksa dan merapikan data mentah dari isian ganda, kesalahan ejaan, atau kolom kosong sebelum dihitung.'
        },
        {
          icon: '🔗',
          front: 'Link to Spreadsheet',
          back: 'Opsi menautkan grafik dari Google Sheets ke Docs/Slides agar grafik bisa diperbarui otomatis saat angka data berubah.'
        },
        {
          icon: '📚',
          front: 'Parafrase & Sitasi',
          back: 'Menulis ulang gagasan rujukan dengan bahasamu sendiri disertai pencantuman sumber resmi agar terhindar dari plagiarisme.'
        }
      ]
    },

    // ==================== 6. PANDUAN PROYEK 36 JP & RUBRIK PENILAIAN ====================
    {
      type: 'accordion',
      title: '6. Panduan Pelaksanaan Proyek 36 JP & Kriteria Penilaian',
      intro: 'Klik setiap bagian berikut untuk melihat pilihan tema riset, linimasa pengerjaan, dan rubrik penilaian proyek.',
      items: [
        {
          title: 'Pilihan Tema Riset Sekolah (Bisa Disesuaikan Kelompok)',
          content:
            '<ol><li><strong>Kesehatan Digital:</strong> Pola durasi penggunaan gawai siswa pada hari sekolah dan pengaruhnya terhadap waktu belajar/tidur.</li><li><strong>Lingkungan Sekolah:</strong> Pemetaan jenis sampah plastik harian di lingkungan sekolah dan usulan program pengurangan sampah.</li><li><strong>Literasi Membaca:</strong> Minat baca buku cetak vs buku digital siswa SMP serta hambatan kunjungan ke perpustakaan.</li><li><strong>Kebiasaan Jajan Sehat:</strong> Pilihan jenis makanan dan minuman favorit siswa di kantin berdasarkan kriteria gizi seimbang.</li></ol>'
        },
        {
          title: 'Linimasa Pengerjaan Proyek (Total 36 JP / 1 Semester)',
          content:
            '<ul><li><strong>Tahap 1 — Perencanaan (6 JP):</strong> Pembentukan tim, pembagian peran, pemilihan topik, rumusan masalah, dan kajian minimal 3 sumber kredibel.</li><li><strong>Tahap 2 — Instrumen & Survei (8 JP):</strong> Pembuatan kuesioner Google Forms, uji coba ke 3 teman, revisi pertanyaan bias, dan pengumpulan minimal 30 responden.</li><li><strong>Tahap 3 — Analisis Data (8 JP):</strong> Pembersihan data di Google Sheets, rekap rumus (<code class="inline-code">SUM, AVERAGE, COUNTIF</code>), dan pembuatan minimal 2 grafik yang sesuai.</li><li><strong>Tahap 4 — Penyusunan Laporan (8 JP):</strong> Penulisan laporan 4 bab di Google Docs secara kolaboratif lengkap dengan tautan grafik dan daftar pustaka.</li><li><strong>Tahap 5 — Presentasi & Refleksi (6 JP):</strong> Pembuatan slide ringkas (maksimal 8 slide) di Google Slides, presentasi kelompok, tanya jawab, dan refleksi kinerja tim.</li></ul>'
        },
        {
          title: 'Kesalahan yang Harus Dihindari dalam Riset Kelompok',
          content:
            '<ul><li><strong>Mengarang data responden sendiri</strong> karena malas menyebar survei—ini pelanggaran kejujuran ilmiah yang berat.</li><li><strong>Hanya satu orang yang bekerja:</strong> Manfaatkan riwayat versi (<strong>Version History</strong> di Google Docs/Sheets) agar kontribusi setiap anggota tercatat adil.</li><li><strong>Menyalin grafik mentah dari Google Forms tanpa cek kesesuaian:</strong> Olah data di Google Sheets agar judul grafik, label, dan jenis grafiknya tepat sasaran.</li></ul>'
        },
        {
          title: '4 Aspek Utama Penilaian Proyek Riset',
          content:
            '<ol><li><strong>Kualitas Perencanaan & Instrumen (25%):</strong> Rumusan masalah fokus, kuesioner bebas bias, dan pemilihan tipe pertanyaan tepat.</li><li><strong>Akurasi Pengolahan Data & Visualisasi (25%):</strong> Rumus Sheets benar, grafik sesuai jenis data, dan kesimpulan didukung angka nyata.</li><li><strong>Kerapian Laporan & Kejujuran Sitasi (25%):</strong> Struktur laporan lengkap di Google Docs, bahasa baku, bebas plagiarisme, dan daftar pustaka sesuai format.</li><li><strong>Kolaborasi & Presentasi Lisan (25%):</strong> Kontribusi merata di riwayat dokumen, slide ringkas, serta kemampuan seluruh anggota menjawab pertanyaan.</li></ol>'
        }
      ]
    },

    // ==================== 7. KUIS UJI PEMAHAMAN (8 SOAL) ====================
    {
      type: 'quiz',
      title: '7. Kuis Uji Pemahaman Bab I (8 Soal)',
      intro: 'Kerjakan soal studi kasus riset kolaboratif berikut untuk mengukur kesiapanmu sebelum memulai proyek.',
      questions: [
        {
          question:
            'Sebuah kelompok riset menuliskan rumusan masalah: "Apakah gawai berbahaya bagi semua manusia di bumi?" Mengapa rumusan masalah tersebut kurang tepat untuk proyek riset sekolah?',
          options: [
            'Karena tidak mencantumkan merek ponsel tertentu',
            'Karena terlalu luas dan tidak terukur untuk diteliti dalam skala sekolah',
            'Karena gawai tidak boleh diteliti pada mata pelajaran Informatika',
            'Karena rumusan masalah seharusnya berbentuk paragraf panjang'
          ],
          answer: 1,
          explanation:
            'Rumusan masalah riset sekolah harus spesifik, terjangkau ruang lingkupnya (misalnya siswa kelas 7–9 di sekolah sendiri), dan dapat diukur dengan data.'
        },
        {
          question:
            'Perhatikan pertanyaan survei berikut: "Setujukah kamu bahwa jajanan di kantin sekolah harganya terlalu mahal?" Kesalahan utama pada kalimat pertanyaan tersebut adalah...',
          options: [
            'Kalimatnya terlalu singkat untuk dibaca siswa',
            'Bersifat bias (mengarahkan responden) sehingga hasil survei menjadi tidak objektif',
            'Tidak bisa dibuat di Google Forms',
            'Tidak menanyakan nama lengkap responden'
          ],
          answer: 1,
          explanation:
            'Kata "setujukah kamu ... terlalu mahal" menggiring responden untuk setuju. Pertanyaan yang baik harus netral, misalnya menanyakan penilaian keterjangkauan harga pada skala 1–5.'
        },
        {
          question:
            'Kelompok A ingin mengukur tingkat kepuasan siswa terhadap kenyamanan ruang perpustakaan agar nanti dapat dihitung nilai RATA-RATA skornya di Google Sheets. Tipe pertanyaan Google Forms manakah yang paling tepat dipilih?',
          options: [
            'Paragraf panjang',
            'Skala Linear (Linear Scale 1–5)',
            'Upload File',
            'Tanggal (Date)'
          ],
          answer: 1,
          explanation:
            'Skala Linear menghasilkan data angka murni (1 sampai 5) yang langsung dapat dihitung rata-ratanya memakai fungsi AVERAGE di Google Sheets.'
        },
        {
          question:
            'Data hasil pengisian kuesioner Google Forms oleh 45 teman sekelas yang dilakukan langsung oleh kelompokmu termasuk jenis data...',
          options: [
            'Data sekunder',
            'Data primer',
            'Data tidak terstruktur',
            'Data plagiarisme'
          ],
          answer: 1,
          explanation:
            'Data primer adalah data yang dikumpulkan secara langsung oleh peneliti dari responden atau pengamatan lapangan.'
        },
        {
          question:
            'Saat memeriksa tabel hasil survei di Google Sheets, analis data menemukan satu responden yang tidak sengaja menekan tombol kirim dua kali berturut-turut dengan jawaban persis sama. Tindakan yang tepat pada tahap Data Cleaning adalah...',
          options: [
            'Menghapus satu baris duplikat agar satu responden hanya terhitung satu kali',
            'Menghapus seluruh data responden yang jawabannya berbeda dari dugaan kelompok',
            'Menambahkan 10 baris data buatan sendiri supaya jumlah responden genap',
            'Membiarkan data ganda tersebut agar jumlah responden tampak lebih banyak'
          ],
          answer: 0,
          explanation:
            'Data Cleaning bertujuan membersihkan kesalahan teknis seperti duplikasi kiriman, bukan memanipulasi atau menghapus jawaban jujur responden.'
        },
        {
          question:
            'Saat menyalin grafik dari Google Sheets ke dalam laporan kelompok di Google Docs, mengapa sebaiknya memilih opsi "Link to spreadsheet"?',
          options: [
            'Agar grafik berubah menjadi tabel teks biasa',
            'Agar jika ada perbaikan angka di Google Sheets, grafik di laporan Google Docs dapat diperbarui otomatis dengan sekali klik Update',
            'Agar orang lain tidak bisa melihat grafik di laporan',
            'Agar warna latar belakang kertas berubah otomatis'
          ],
          answer: 1,
          explanation:
            'Opsi Link to spreadsheet menjaga sinkronisasi antara data sumber di Google Sheets dan tampilan grafik di Google Docs maupun Slides.'
        },
        {
          question:
            'Dari 50 siswa yang disurvei, 30 siswa memilih buku fiksi, 15 siswa memilih buku sains populer, dan 5 siswa memilih biografi. Kalimat kesimpulan yang paling tepat dan objektif adalah...',
          options: [
            'Semua siswa di sekolah hanya menyukai buku fiksi dan membenci biografi',
            'Berdasarkan survei terhadap 50 responden, buku fiksi menjadi pilihan terbanyak sebesar 60% (30 siswa), diikuti sains populer 30%, dan biografi 10%',
            'Buku biografi harus segera dibuang dari perpustakaan karena tidak ada peminatnya',
            'Kemungkinan besar hampir seluruh siswa tidak suka membaca buku'
          ],
          answer: 1,
          explanation:
            'Kesimpulan ilmiah menyampaikan temuan berdasarkan angka dan persentase nyata tanpa melebih-lebihkan atau membuat asumsi di luar data.'
        },
        {
          question:
            'Untuk memantau pembagian kerja yang adil dan melacak siapa saja anggota kelompok yang berkontribusi menulis laporan di Google Docs, fitur apa yang dapat digunakan oleh guru maupun koordinator tim?',
          options: [
            'Page Setup',
            'Version History (Riwayat Versi)',
            'Word Count',
            'Slide Show'
          ],
          answer: 1,
          explanation:
            'Version History mencatat secara otomatis waktu perubahan serta nama akun setiap anggota kelompok yang menambah atau menyunting bagian dokumen.'
        }
      ]
    }
  ]
};
