window.MATERI_DATA['k7-literasi-hoaks'] = {
  judul: 'BAB IV: Literasi Informasi & Anti-Hoaks',
  elemen: 'Literasi Digital',
  tujuan:
    'Memahami pentingnya menyaring informasi sebelum dibagikan, membedakan fakta, opini, dan hoaks (termasuk rekayasa AI), menilai kredibilitas sumber situs web, serta mempraktikkan langkah pemeriksaan kebenaran berita.',

  blocks: [
    // ==================== 1. PENGANTAR & PETA KONSEP ====================
    {
      type: 'html',
      title: '1. Mengapa Kita Perlu Menyaring Informasi?',
      content: `
        <p><em>Bismillahirrahmaanirrahiim.</em> Wahyu pertama yang turun kepada Rasulullah ﷺ adalah perintah <strong>"Iqra'"</strong> (bacalah). Membaca tidak hanya soal mengeja tulisan, tetapi juga memahami, menimbang, dan memastikan apakah informasi yang kita terima benar atau keliru.</p>
        <p>Dalam Surah Al-Hujurat ayat 6, Allah berfirman agar orang beriman selalu <strong>meneliti kebenaran suatu berita (<em>tabayyun</em>)</strong> sebelum memercayai atau meneruskannya. Rasulullah ﷺ juga mengingatkan: <em>"Cukuplah seseorang dikatakan pendusta apabila ia menceritakan semua yang ia dengar."</em> (HR. Muslim).</p>

        <div class="callout">
          <div class="callout-title">📌 Prinsip Dasar: Saring Sebelum Sharing</div>
          Setiap hari, ribuan pesan, foto, dan video beredar di grup WhatsApp maupun media sosial. Jika kita langsung menekan tombol <em>Forward</em> atau <em>Share</em> tanpa memeriksa isinya terlebih dahulu, ada tiga dampak buruk yang sering terjadi:
          <ol style="margin-top:8px;margin-bottom:0;">
            <li><strong>Menimbulkan kepanikan:</strong> misalnya menyebarkan isu gempa susulan atau wabah palsu yang belum tentu terjadi.</li>
            <li><strong>Menyebarkan fitnah:</strong> merusak nama baik seseorang atau lembaga karena kabar yang tidak berdasar.</li>
            <li><strong>Memicu penipuan (<em>phishing</em>):</strong> meneruskan tautan hadiah atau kuota gratis palsu yang bisa mencuri data pribadi dan rekening keluarga.</li>
          </ol>
        </div>

        <div class="mermaid" style="text-align:center;margin:16px 0;">
          flowchart TD
            A["Literasi Informasi & Anti-Hoaks"] --> B["Jenis Informasi"]
            A --> C["Kredibilitas Sumber"]
            A --> D["Hoaks & Rekayasa AI"]
            A --> E["Langkah Cek Fakta"]
            B --> B1["Fakta, Opini, Hoaks"]
            C --> C1["Domain, Penulis, Tanggal, Bahasa"]
            D --> D1["Clickbait & Deepfake"]
            E --> E1["STOP → Cek Sumber → Lateral Reading → Lacak Gambar"]
        </div>
      `
    },

    // ==================== 2. TAB MATERI INTI ====================
    {
      type: 'tabs',
      title: '2. Materi Inti: Fakta, Sumber Kredibel, dan Cara Cek Fakta',
      intro: 'Buka setiap tab berikut untuk mempelajari pokok bahasan secara berurutan.',
      tabs: [
        {
          label: '📄 Fakta, Opini & Hoaks',
          content: `
            <p>Sebelum menilai sebuah berita, kita perlu membedakan tiga jenis pernyataan yang paling sering muncul di internet:</p>

            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Kategori</th>
                    <th>Pengertian & Sifat</th>
                    <th>Ciri Kalimat</th>
                    <th>Contoh</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Fakta</strong></td>
                    <td>Keadaan atau peristiwa nyata yang dapat dibuktikan kebenarannya oleh siapa saja (<strong>objektif</strong>).</td>
                    <td>Memuat angka terukur, tanggal jelas, lokasi nyata, atau keputusan resmi.</td>
                    <td><em>"Danau Singkarak terletak di Provinsi Sumatera Barat."</em></td>
                  </tr>
                  <tr>
                    <td><strong>Opini</strong></td>
                    <td>Pendapat, perasaan, penilaian, atau perkiraan seseorang (<strong>subjektif</strong>; bisa berbeda antarorang).</td>
                    <td>Memakai kata sifat (<em>indah, lezat, terbaik</em>) atau perkiraan (<em>menurut saya, mungkin, sebaiknya</em>).</td>
                    <td><em>"Menurut saya, pemandangan sore di Danau Singkarak paling indah di Sumatera Barat."</em></td>
                  </tr>
                  <tr>
                    <td><strong>Hoaks</strong></td>
                    <td>Informasi palsu yang direkayasa atau dipelintir untuk menyesatkan pembaca.</td>
                    <td>Judul provokatif, huruf kapital berlebihan, tanpa sumber jelas, sering disertai paksaan <em>"VIRALKAN!"</em>.</td>
                    <td><em>"AWAS! Mulai besok air Danau Singkarak tercemar racun berbahaya! SEBARKAN!"</em></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="callout callout-moss">
              <div class="callout-title">Istilah Tambahan yang Perlu Dikenali</div>
              <ul>
                <li><strong>Disinformasi:</strong> Informasi keliru yang <strong>sengaja</strong> dibuat dan disebarkan untuk menipu atau mengadu domba.</li>
                <li><strong>Misinformasi:</strong> Informasi keliru yang disebarkan <strong>tanpa niat menipu</strong> karena pengirimnya sendiri ikut tertipu.</li>
                <li><strong>Clickbait (Umpan Klik):</strong> Judul yang sengaja dibesar-besarkan agar orang penasaran mengklik tautan demi keuntungan iklan, padahal isinya biasa saja.</li>
              </ul>
            </div>
          `
        },
        {
          label: '🏛️ Ciri Sumber Kredibel',
          content: `
            <p>Dalam ilmu hadits, para ulama selalu memeriksa <strong>sanad</strong>—yaitu siapa pembawa berita, apakah ia jujur, dan apakah riwayatnya jelas. Cara kerja yang sama berlaku saat kita membaca informasi di internet. Ada <strong>empat hal</strong> yang perlu dicek dari sebuah situs web:</p>

            <div class="compare-grid">
              <div class="compare-card">
                <h4>1. Alamat Situs (Domain)</h4>
                <p>Domain resmi seperti <code class="inline-code">.go.id</code> (pemerintah), <code class="inline-code">.ac.id</code> / <code class="inline-code">.edu</code> (kampus), dan <code class="inline-code">.sch.id</code> (sekolah) melalui pendaftaran ketat. Sebaliknya, blog gratisan (<code class="inline-code">.blogspot.com</code>, <code class="inline-code">.wordpress.com</code>) atau akun anonim dapat dibuat siapa saja tanpa pemeriksaan.</p>
              </div>
              <div class="compare-card accent-moss">
                <h4>2. Identitas Penulis</h4>
                <p>Artikel yang dapat dipertanggungjawabkan mencantumkan nama penulis atau tim redaksi. Untuk topik kesehatan atau sains, periksa apakah penulisnya memang memiliki latar belakang keahlian di bidang tersebut.</p>
              </div>
              <div class="compare-card accent-rosy">
                <h4>3. Tanggal Terbit</h4>
                <p>Informasi memiliki masa berlaku. Berita bencana bertahun-tahun lalu atau panduan teknis yang sudah usang bisa menyesatkan jika dibagikan seolah-olah kejadian hari ini.</p>
              </div>
              <div class="compare-card">
                <h4>4. Bahasa & Tampilan</h4>
                <p>Situs berita yang baik menggunakan bahasa baku, menyampaikan informasi secara berimbang, menyertakan rujukan, serta tidak dipenuhi iklan palsu yang menutupi layar.</p>
              </div>
            </div>
          `
        },
        {
          label: '🎭 Ciri Hoaks & Rekayasa AI',
          content: `
            <p>Pembuat hoaks biasanya mengincar <strong>emosi pembaca</strong>—rasa takut, marah, atau tergiur hadiah—karena saat emosi terpancing, orang cenderung lupa berpikir kritis.</p>

            <h4 style="margin:12px 0 8px;">Tanda Umum Pesan Hoaks / Penipuan</h4>
            <ul>
              <li>Judul atau isi penuh <strong>HURUF KAPITAL</strong> dan tanda seru bertumpuk (<code class="inline-code">!!!</code>).</li>
              <li>Meminta atau memaksa penerima meneruskan pesan (<em>"Kirim ke 10 grup agar akunmu tidak dihapus"</em>).</li>
              <li>Mencatut nama instansi pemerintah atau merek terkenal, tetapi tautannya memakai alamat aneh (misalnya berakhiran <code class="inline-code">.blogspot.com</code> atau <code class="inline-code">.xyz</code>).</li>
              <li>Tidak menyebutkan waktu, tempat, atau narasumber resmi yang bisa dikonfirmasi.</li>
            </ul>

            <div class="callout callout-midnight">
              <div class="callout-title">🤖 Waspada Manipulasi AI (Deepfake & Kloning Suara)</div>
              Teknologi kecerdasan buatan kini memungkinkan seseorang menempelkan wajah orang lain ke video (<strong><em>Deepfake</em></strong>) atau meniru suara tokoh tertentu. Saat melihat video yang terasa janggal, perhatikan empat petunjuk berikut:
              <ol style="margin-top:8px;margin-bottom:0;">
                <li><strong>Gerak bibir dan kedipan mata:</strong> terlihat kurang sinkron dengan ucapan atau tampak kaku.</li>
                <li><strong>Pencahayaan dan pinggiran wajah:</strong> cahaya di wajah berbeda dengan latar, atau tepi rambut/leher tampak kabur saat bergerak.</li>
                <li><strong>Detail tangan dan tulisan latar:</strong> gambar buatan AI kadang menampilkan jumlah jari yang aneh atau huruf di papan latar yang rusak.</li>
                <li><strong>Intonasi suara:</strong> jeda napas dan nada bicara terdengar terlalu rata dan kaku.</li>
              </ol>
            </div>
          `
        },
        {
          label: '🔍 4 Langkah Cek Fakta',
          content: `
            <p>Jika menerima berita atau pesan berantai yang meragukan, biasakan menjalankan empat langkah pemeriksaan ini secara berurutan:</p>

            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Langkah</th>
                    <th>Apa yang Dilakukan?</th>
                    <th>Tujuan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>1. Berhenti Sejenak (STOP)</strong></td>
                    <td>Jangan langsung percaya dan jangan langsung klik <em>Share</em> atau tautan di dalamnya.</td>
                    <td>Meredam reaksi emosi sesaat agar bisa berpikir jernih.</td>
                  </tr>
                  <tr>
                    <td><strong>2. Periksa Sumber & Tautan</strong></td>
                    <td>Cek domain situs, nama penulis, serta tanggal terbit berita.</td>
                    <td>Memastikan apakah informasi berasal dari lembaga resmi atau situs tak dikenal.</td>
                  </tr>
                  <tr>
                    <td><strong>3. Membaca Menyamping (<em>Lateral Reading</em>)</strong></td>
                    <td>Buka <strong>tab baru</strong> di browser, lalu cari topik yang sama di media nasional tepercaya, situs pemerintah (<code class="inline-code">.go.id</code>), atau kanal cek fakta (<code class="inline-code">turnbackhoax.id</code>).</td>
                    <td>Membandingkan kebenaran berita dengan sumber lain, bukan hanya percaya pada satu halaman.</td>
                  </tr>
                  <tr>
                    <td><strong>4. Lacak Gambar (<em>Reverse Image Search</em>)</strong></td>
                    <td>Unggah foto atau tangkapan layar ke <strong>Google Images</strong> (<code class="inline-code">images.google.com</code>) atau <strong>Google Lens</strong>.</td>
                    <td>Mengetahui kapan dan di mana foto itu pertama kali terbit, sehingga foto lama yang didaur ulang langsung ketahuan.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },

    // ==================== 3. LATIHAN INTERAKTIF 1: PILAH FAKTA, OPINI, HOAKS ====================
    {
      type: 'interactive',
      title: '3. Latihan: Bedakan Fakta, Opini, atau Hoaks',
      intro: 'Baca setiap pernyataan berikut dengan cermat, lalu tentukan apakah kalimat tersebut termasuk Fakta, Opini, atau Hoaks.',
      html: `<div id="foh-root"></div>`,
      onMount(el) {
        const items = [
          {
            text: 'Kota Solok terletak di Provinsi Sumatera Barat dan dikenal sebagai salah satu daerah penghasil beras.',
            ans: 'Fakta',
            reason: 'Letak geografis Kota Solok dan statusnya sebagai penghasil beras merupakan kenyataan objektif yang dapat dibuktikan.'
          },
          {
            text: 'Menurut saya, rendang daging sapi jauh lebih enak daripada semua makanan tradisional lainnya.',
            ans: 'Opini',
            reason: 'Ada frasa "Menurut saya" dan kata sifat "lebih enak" yang bersifat subjektif karena selera setiap orang berbeda.'
          },
          {
            text: 'PERINGATAN!! Mulai malam ini aplikasi WhatsApp berbayar Rp50.000 per bulan. Kirim pesan ini ke 10 orang agar akunmu tetap gratis!!',
            ans: 'Hoaks',
            reason: 'Ini pola pesan berantai palsu: menggunakan huruf kapital berlebihan, tidak ada pengumuman resmi, dan memaksa penerima menyebarkannya.'
          },
          {
            text: 'Suhu udara di ruang laboratorium hari ini terukur sebesar 27 derajat Celcius.',
            ans: 'Fakta',
            reason: 'Memuat hasil pengukuran angka yang pasti dan dapat dicek ulang menggunakan termometer.'
          },
          {
            text: 'Sepertinya besok sore akan turun hujan lebat sehingga kegiatan di lapangan sebaiknya dibatalkan saja.',
            ans: 'Opini',
            reason: 'Menggunakan kata perkiraan ("sepertinya") dan saran pribadi ("sebaiknya"), belum menjadi kejadian yang pasti.'
          },
          {
            text: 'VIRALKAN! Meminum campuran air garam dan kecap terbukti menyembuhkan segala jenis virus dalam 10 menit tanpa perlu ke dokter!',
            ans: 'Hoaks',
            reason: 'Klaim pengobatan instan tanpa dasar medis resmi dan disertai seruan "VIRALKAN!" adalah ciri khas hoaks kesehatan yang berbahaya.'
          }
        ];

        const root = el.querySelector('#foh-root');
        let idx = 0;
        let score = 0;
        let locked = false;

        function render() {
          if (idx >= items.length) {
            root.innerHTML = `
              <div style="text-align:center;padding:16px 10px;">
                <div style="font-size:40px;margin-bottom:8px;">📋</div>
                <h3>Latihan Selesai: ${score} dari ${items.length} Benar</h3>
                <p style="margin:8px 0 16px;">${
                  score === items.length
                    ? 'Semua pernyataan berhasil kamu klasifikasikan dengan tepat.'
                    : 'Masih ada beberapa pernyataan yang tertukar. Coba ulangi agar makin terbiasa membedakannya.'
                }</p>
                <button class="btn-primary" id="foh-retry">🔄 Ulangi Latihan</button>
              </div>
            `;
            root.querySelector('#foh-retry').addEventListener('click', () => {
              idx = 0;
              score = 0;
              render();
            });
            return;
          }

          locked = false;
          const item = items[idx];
          root.innerHTML = `
            <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:var(--midnight-green);margin-bottom:10px;">
              <span>Pernyataan ${idx + 1} dari ${items.length}</span>
              <span>Skor: ${score}</span>
            </div>
            <div style="background:var(--beige-card);border-left:5px solid var(--midnight-green);border-radius:12px;padding:18px 20px;font-size:15.5px;font-weight:600;margin-bottom:14px;">
              "${item.text}"
            </div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:12px;" id="foh-btns">
              <button class="quiz-opt" style="text-align:center;" data-v="Fakta">✅ Fakta</button>
              <button class="quiz-opt" style="text-align:center;" data-v="Opini">💭 Opini</button>
              <button class="quiz-opt" style="text-align:center;" data-v="Hoaks">⚠️ Hoaks</button>
            </div>
            <div id="foh-fb" style="font-size:14px;"></div>
            <div id="foh-next-wrap" style="display:none;justify-content:flex-end;margin-top:12px;">
              <button class="btn-primary" id="foh-next">${idx + 1 < items.length ? 'Pernyataan Berikutnya →' : 'Lihat Hasil'}</button>
            </div>
          `;

          const fb = root.querySelector('#foh-fb');
          const nextWrap = root.querySelector('#foh-next-wrap');
          const btns = root.querySelectorAll('#foh-btns button');

          btns.forEach((btn) => {
            btn.addEventListener('click', () => {
              if (locked) return;
              locked = true;
              const chosen = btn.dataset.v;
              btns.forEach((b) => (b.disabled = true));

              if (chosen === item.ans) {
                score++;
                btn.classList.add('correct');
                fb.innerHTML = `<div class="callout callout-moss" style="margin:0;"><strong>Benar (${item.ans}).</strong> ${item.reason}</div>`;
              } else {
                btn.classList.add('wrong');
                root.querySelector(`[data-v="${item.ans}"]`).classList.add('correct');
                fb.innerHTML = `<div class="callout" style="margin:0;"><strong>Kurang tepat.</strong> Jawaban yang benar adalah <strong>${item.ans}</strong>. ${item.reason}</div>`;
              }
              nextWrap.style.display = 'flex';
            });
          });

          root.querySelector('#foh-next').addEventListener('click', () => {
            idx++;
            render();
          });
        }

        render();
      }
    },

    // ==================== 4. LATIHAN INTERAKTIF 2: KLINIK CEK FAKTA ====================
    {
      type: 'interactive',
      title: '4. Simulasi Cek Fakta: Periksa Pesan & Berita',
      intro: 'Pilih salah satu kasus di bawah ini, periksa isi pesan dan alamat tautannya, lalu tentukan apakah informasi tersebut dapat dipercaya atau terindikasi hoaks.',
      html: `
        <div id="cf-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <button class="tab-btn active" data-case="0">📱 Kasus 1: Kuota Gratis</button>
          <button class="tab-btn" data-case="1">🌋 Kasus 2: Status Gunung Marapi</button>
          <button class="tab-btn" data-case="2">👟 Kasus 3: Hadiah Sepatu</button>
        </div>
        <div id="cf-stage"></div>
      `,
      onMount(el) {
        const cases = [
          {
            sender: 'Pesan Diteruskan Berkali-kali • Grup WhatsApp',
            body: 'SELAMAT!!! Dalam rangka Hari Pendidikan, Pemkot Solok membagikan kuota belajar 100 GB GRATIS untuk semua pelajar. Klik segera sebelum jam 12 malam di: <code class="inline-code">http://kuota-gratis-solok.blogspot.com</code> lalu sebarkan ke 5 grup kelasmu!',
            verdict: 'hoaks',
            checks: [
              '<strong>Domain tidak resmi:</strong> Situs resmi pemerintah daerah selalu memakai <code class="inline-code">.go.id</code> (misalnya <code class="inline-code">solokkota.go.id</code>), bukan blog gratisan <code class="inline-code">.blogspot.com</code> dengan <code class="inline-code">http://</code>.',
              '<strong>Ciri tekanan & provokasi:</strong> Ada batas waktu mendesak ("sebelum jam 12 malam"), huruf kapital berlebihan, dan perintah menyebarkan ke 5 grup.',
              '<strong>Langkah cek lanjutan:</strong> Jangan klik tautannya. Buka tab baru dan cek di situs resmi Pemkot Solok atau kanal cek fakta untuk memastikan tidak ada program tersebut.'
            ]
          },
          {
            sender: 'Siaran Pers Resmi • magma.esdm.go.id',
            body: 'Pusat Vulkanologi dan Mitigasi Bencana Geologi (PVMBG) mengumumkan pembaruan status aktivitas Gunung Marapi di Sumatera Barat pada Level Waspada. Masyarakat dan pendaki diimbau tidak memasuki radius yang ditetapkan sesuai laporan resmi tanggal terbit di situs <code class="inline-code">https://magma.esdm.go.id</code>.',
            verdict: 'kredibel',
            checks: [
              '<strong>Domain resmi pemerintah:</strong> Menggunakan protokol aman <code class="inline-code">https://</code> dan domain resmi Kementerian ESDM (<code class="inline-code">.go.id</code>).',
              '<strong>Narasumber jelas & berwenang:</strong> Informasi dikeluarkan langsung oleh PVMBG sebagai lembaga resmi pemantau gunung api di Indonesia.',
              '<strong>Gaya bahasa informatif:</strong> Tidak memancing kepanikan, tidak memakai huruf kapital berlebihan, dan berisi imbauan keselamatan yang terukur.'
            ]
          },
          {
            sender: 'Pesan Tautan • Grup Keluarga',
            body: 'Klaim hadiah sepatu olahraga GRATIS dari merek terkenal khusus hari ini! Cukup isi nama lengkap, nomor HP, dan kode OTP di: <code class="inline-code">http://hadiah-sepatu-gratiiis.xyz</code>. Stok terbatas!',
            verdict: 'hoaks',
            checks: [
              '<strong>Indikasi kuat <em>Phishing</em>:</strong> Meminta nomor HP dan <strong>kode OTP</strong>. Instansi atau merek resmi tidak pernah meminta kode OTP untuk pembagian hadiah.',
              '<strong>Alamat situs mencurigakan:</strong> Ejaan sengaja dipanjangkan (<code class="inline-code">gratiiis</code>) dan memakai akhiran domain tak resmi <code class="inline-code">.xyz</code> tanpa <code class="inline-code">https</code>.',
              '<strong>Adab merespons di grup keluarga:</strong> Jangan klik tautannya, lalu ingatkan pengirim dengan bahasa yang sopan bahwa tautan tersebut berisiko penipuan.'
            ]
          }
        ];

        const stage = el.querySelector('#cf-stage');
        const tabBtns = el.querySelectorAll('#cf-tabs .tab-btn');

        function renderCase(i) {
          const c = cases[i];
          stage.innerHTML = `
            <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:14px;padding:18px;margin-bottom:14px;">
              <div style="font-size:12px;font-weight:700;color:var(--midnight-green);margin-bottom:8px;">${c.sender}</div>
              <p style="margin:0;font-size:14.5px;line-height:1.65;">${c.body}</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:12px;" id="cf-actions">
              <button class="quiz-opt" style="flex:1;min-width:180px;text-align:center;" data-pick="kredibel">✅ Kredibel (Bisa Dipercaya)</button>
              <button class="quiz-opt" style="flex:1;min-width:180px;text-align:center;" data-pick="hoaks">🚫 Hoaks / Penipuan</button>
            </div>
            <div id="cf-result"></div>
          `;

          const btns = stage.querySelectorAll('#cf-actions button');
          const res = stage.querySelector('#cf-result');

          btns.forEach((btn) => {
            btn.addEventListener('click', () => {
              const pick = btn.dataset.pick;
              btns.forEach((b) => b.classList.remove('correct', 'wrong'));

              const isCorrect = pick === c.verdict;
              btn.classList.add(isCorrect ? 'correct' : 'wrong');
              if (!isCorrect) {
                stage.querySelector(`[data-pick="${c.verdict}"]`).classList.add('correct');
              }

              res.innerHTML = `
                <div class="callout ${isCorrect ? 'callout-moss' : ''}" style="margin:0;">
                  <div class="callout-title">${
                    isCorrect
                      ? '✅ Penilaianmu Tepat!'
                      : '❌ Penilaian Belum Tepat — Perhatikan Hasil Pengecekan:'
                  }</div>
                  <ul style="margin-bottom:0;">
                    ${c.checks.map((item) => `<li>${item}</li>`).join('')}
                  </ul>
                </div>
              `;
            });
          });
        }

        tabBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            tabBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            renderCase(Number(btn.dataset.case));
          });
        });

        renderCase(0);
      }
    },

    // ==================== 5. KARTU ISTILAH 3D ====================
    {
      type: 'flashcards',
      title: '5. Kartu Istilah Penting (Klik untuk Membalik)',
      intro: 'Klik setiap kartu untuk mengingat kembali pengertian istilah utama di bab ini.',
      cards: [
        {
          icon: '⚖️',
          front: 'Tabayyun',
          back: 'Sikap meneliti dan memastikan kebenaran suatu berita terlebih dahulu sebelum memercayai atau menyebarkannya.'
        },
        {
          icon: '📌',
          front: 'Fakta vs Opini',
          back: '<strong>Fakta</strong> dapat dibuktikan secara objektif dengan data nyata, sedangkan <strong>Opini</strong> adalah pendapat subjektif pribadi.'
        },
        {
          icon: '🎣',
          front: 'Clickbait',
          back: 'Judul berita yang dibuat sensasional atau berlebihan agar orang mengklik tautan demi keuntungan iklan.'
        },
        {
          icon: '🎭',
          front: 'Deepfake',
          back: 'Rekayasa video atau suara berbasis AI yang meniru wajah maupun suara seseorang sehingga tampak seperti asli.'
        },
        {
          icon: '📑',
          front: 'Lateral Reading',
          back: 'Membuka <strong>tab baru</strong> di browser untuk membandingkan suatu berita dengan media resmi atau situs cek fakta lainnya.'
        },
        {
          icon: '📷',
          front: 'Reverse Image Search',
          back: 'Melacak asal dan waktu terbit asli sebuah foto melalui Google Images atau Google Lens untuk membuktikan keasliannya.'
        }
      ]
    },

    // ==================== 6. HAL YANG SERING KELIRU & TUGAS PRAKTIK ====================
    {
      type: 'accordion',
      title: '6. Hal yang Sering Keliru Dipahami & Tugas Praktik',
      intro: 'Klik untuk membuka penjelasan pelurusan dan panduan praktik kelas.',
      items: [
        {
          title: 'Anggapan keliru: "Kalau sudah dikirim oleh keluarga atau teman dekat, pasti beritanya benar."',
          content:
            'Orang terdekat pun bisa tanpa sengaja ikut tertipu dan meneruskan informasi salah (<strong>misinformasi</strong>). Tetap periksa sumbernya dengan tenang, lalu sampaikan koreksi dengan bahasa yang santun.'
        },
        {
          title: 'Anggapan keliru: "Foto atau video tidak mungkin bohong karena terlihat langsung di layar."',
          content:
            'Foto lama dari kejadian di tempat lain sering dipakai ulang dengan keterangan baru, dan video kini bisa dimanipulasi memakai <strong>AI Deepfake</strong>. Gunakan <em>Reverse Image Search</em> dan bandingkan dengan berita resmi.'
        },
        {
          title: 'Aktivitas Kelas (Tanpa Komputer): Permainan Bisik Berantai & KTP Berita',
          content:
            '<ol><li><strong>Bisik Berantai:</strong> Enam siswa berbaris; siswa pertama membisikkan satu kalimat panjang berisi angka, warna, dan tempat secara berantai hingga siswa keenam. Bandingkan kalimat awal dan akhir untuk melihat bagaimana kabar mudah berubah jika tidak dicek ke sumber asli.</li><li><strong>KTP Berita:</strong> Bandingkan dua artikel cetak, lalu lingkari <strong>Domain Situs, Nama Penulis, dan Tanggal Terbit</strong> untuk menentukan mana sumber yang kredibel.</li></ol>'
        },
        {
          title: 'Tugas Praktik di Google Docs: Laporan Cek Fakta',
          content:
            'Buat satu halaman dokumen berjudul <strong>LAPORAN CEK FAKTA</strong> di Google Docs untuk menganalisis satu pesan berantai kuota gratis dari guru. Cantumkan: (1) Evaluasi alamat domain situs, (2) Minimal 2 ciri hoaks pada teks pesan, (3) Kata kunci yang kamu pakai saat <em>Lateral Reading</em>, (4) Kesimpulan (Fakta atau Hoaks), dan (5) Satu kalimat imbauan sopan bagi pembaca.'
        }
      ]
    },

    // ==================== 7. KUIS UJI PEMAHAMAN (8 SOAL) ====================
    {
      type: 'quiz',
      title: '7. Kuis Uji Pemahaman Bab IV (8 Soal)',
      intro: 'Pilih jawaban yang paling tepat untuk melihat skor dan pembahasannya secara langsung.',
      questions: [
        {
          question:
            'Dalam ajaran Islam, kita diperintahkan untuk melakukan tabayyun saat menerima kabar yang belum jelas kebenarannya. Penerapan tabayyun yang paling tepat saat menerima pesan heboh di grup WhatsApp adalah...',
          options: [
            'Langsung meneruskannya ke grup lain supaya orang lain ikut waspada',
            'Berhenti sejenak, tidak langsung menyebarkan, lalu mengecek kebenarannya di situs resmi atau media tepercaya',
            'Menghapus seluruh aplikasi chat dari ponsel',
            'Bertanya kepada teman yang juga menerima pesan berantai yang sama'
          ],
          answer: 1,
          explanation:
            'Tabayyun berarti menahan diri untuk tidak terburu-buru menyebarkan kabar dan memverifikasinya terlebih dahulu ke sumber resmi yang dapat dipertanggungjawabkan.'
        },
        {
          question:
            'Bacalah kalimat berikut: "Rendang daging sapi khas Minangkabau adalah makanan paling lezat di dunia." Kalimat tersebut termasuk kategori...',
          options: [
            'Fakta, karena rendang memang berasal dari Minangkabau',
            'Opini, karena penilaian "paling lezat" bersifat subjektif dan bergantung selera tiap orang',
            'Hoaks, karena rendang tidak terbuat dari daging sapi',
            'Fakta ilmiah yang sudah dibuktikan dengan pengukuran angka'
          ],
          answer: 1,
          explanation:
            'Kata "paling lezat" merupakan penilaian selera pribadi yang bersifat subjektif, sehingga kalimat tersebut tergolong opini.'
        },
        {
          question:
            'Manakah di antara pernyataan berikut yang merupakan sebuah FAKTA?',
          options: [
            'Menurut saya, udara di Kota Solok hari ini terlalu panas untuk berolahraga',
            'Danau Singkarak adalah tempat liburan akhir pekan terbaik',
            'Jarak antara Kota Padang dan Kota Solok sekitar 64 kilometer',
            'Sepertinya besok pagi akan turun hujan deras di seluruh Sumatera Barat'
          ],
          answer: 2,
          explanation:
            'Jarak antarwilayah merupakan data terukur yang dapat dibuktikan secara objektif melalui peta maupun pengukuran resmi.'
        },
        {
          question:
            'Untuk mencari data resmi jumlah kasus demam berdarah di Indonesia sebagai bahan tugas sekolah, alamat situs manakah yang paling dapat dipercaya?',
          options: [
            'www.kesehatan-kita.blogspot.com',
            'www.kemkes.go.id',
            'www.info-sehat-cepat.wordpress.com',
            'www.artikel-bebas-kesehatan.xyz'
          ],
          answer: 1,
          explanation:
            'Akhiran domain .go.id menandakan situs resmi instansi pemerintah Indonesia (Kementerian Kesehatan RI) yang datanya melalui verifikasi resmi.'
        },
        {
          question:
            'Mengapa tulisan di blog gratisan tanpa nama penulis yang jelas tidak disarankan menjadi rujukan utama tugas sekolah?',
          options: [
            'Karena blog gratisan selalu sulit dibuka di ponsel',
            'Karena tampilannya kurang berwarna',
            'Karena siapa saja bisa membuatnya dalam beberapa menit tanpa proses penyuntingan atau pemeriksaan fakta oleh editor',
            'Karena blog gratisan tidak bisa dicetak ke kertas A4'
          ],
          answer: 2,
          explanation:
            'Blog gratisan tanpa kejelasan identitas penulis tidak melewati proses verifikasi redaksi sehingga isinya rawan keliru atau sekadar opini pribadi.'
        },
        {
          question:
            'Saat menerapkan metode Lateral Reading (membaca menyamping) untuk memeriksa sebuah berita, tindakan apa yang sebenarnya kamu lakukan?',
          options: [
            'Membaca satu artikel dari atas ke bawah secara sangat teliti',
            'Memiringkan layar ponsel agar huruf terlihat lebih besar',
            'Membuka tab baru di browser lalu membandingkan berita tersebut dengan situs resmi atau media tepercaya lainnya',
            'Membaca kolom komentar di bawah unggahan media sosial'
          ],
          answer: 2,
          explanation:
            'Lateral Reading dilakukan dengan membuka tab baru untuk memeriksa apakah informasi yang sama juga dikonfirmasi oleh media tepercaya atau lembaga resmi.'
        },
        {
          question:
            'Beredar sebuah foto di media sosial yang memperlihatkan buaya besar berenang di jalanan banjir, disertai keterangan bahwa kejadian itu baru terjadi pagi ini di kota kita. Cara paling tepat untuk memeriksa asal-usul foto tersebut adalah...',
          options: [
            'Memperbesar foto berulang-ulang di galeri HP',
            'Melakukan Reverse Image Search menggunakan Google Lens atau Google Images',
            'Langsung membagikannya sambil menulis kalimat "semoga tidak benar"',
            'Menanyakan kebenarannya di kolom komentar akun anonim tersebut'
          ],
          answer: 1,
          explanation:
            'Reverse Image Search melacak kapan dan di mana foto itu pertama kali muncul di internet sehingga mudah mendeteksi foto lama yang dipakai ulang.'
        },
        {
          question:
            'Di grup keluarga, seorang kerabat membagikan tautan "http://hadiah-kuota-gratis.xyz" yang meminta pengisian nomor HP dan kode OTP. Sikap yang paling bijak dan beradab adalah...',
          options: [
            'Langsung mengisi formulirnya sebelum kuota habis',
            'Memarahi kerabat tersebut di grup karena menyebar penipuan',
            'Tidak mengklik tautannya, lalu mengingatkan dengan bahasa sopan bahwa tautan berdomain aneh yang meminta OTP adalah ciri penipuan (phishing)',
            'Meneruskannya ke teman sekelas untuk mengetes apakah tautannya berfungsi'
          ],
          answer: 2,
          explanation:
            'Menjaga keamanan data diri (tidak mengklik tautan phishing dan tidak memberi OTP) tetap perlu dibarengi adab berkomunikasi yang santun kepada keluarga.'
        }
      ]
    }
  ]
};
