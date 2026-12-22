window.MATERI_DATA['k7-pengayaan-digital'] = {
  judul: 'Pengayaan 2: Keseimbangan Digital & Algoritma Sandi',
  elemen: 'Literasi Digital',
  tujuan:
    'Memahami karakteristik ruang publik virtual dan keterkaitannya dengan dunia nyata, merancang keseimbangan waktu layar (screen time), membedakan informasi personal dan informasi privat, serta menyusun algoritma kata sandi yang kuat dan unik untuk setiap akun.',

  blocks: [
    // ==================== 1. PENGANTAR & PETA KONSEP ====================
    {
      type: 'html',
      title: '1. Menjaga Diri, Waktu, dan Privasi di Ruang Publik Virtual',
      content: `
        <p><em>Bismillahirrahmaanirrahiim.</em> Di zaman sekarang, kita hidup di dua ruang sekaligus: <strong>ruang publik nyata</strong> (sekolah, taman, pasar) dan <strong>ruang publik virtual</strong> (grup WhatsApp, Instagram, YouTube, dan platform belajar daring). Apa pun yang kita unggah, komentari, atau bagikan di ruang virtual dapat berdampak langsung pada kehidupan nyata kita.</p>
        <p>Agar teknologi benar-benar menjadi sarana belajar dan kebaikan—bukan sumber kecanduan atau kebocoran data—kamu perlu menguasai tiga kebiasaan penting: <strong>menyeimbangkan waktu layar</strong>, <strong>memilah data pribadi yang boleh dan tidak boleh dibagikan</strong>, serta <strong>melindungi akun dengan algoritma kata sandi yang kuat</strong>.</p>

        <div class="mermaid" style="text-align:center;margin:16px 0;">
          flowchart TD
            A["Keseimbangan & Keamanan Digital"] --> B["Ruang Publik Virtual"]
            A --> C["Keseimbangan Media"]
            A --> D["Privasi Data"]
            A --> E["Algoritma Kata Sandi"]
            B --> B1["Interaksi Online & Dampak Nyata"]
            C --> C1["Atur Screen Time & Aktivitas Fisik"]
            D --> D1["Informasi Personal vs Privat"]
            E --> E1["Unik per Akun & Pengaman Ganda (2FA)"]
        </div>
      `
    },

    // ==================== 2. TAB MATERI INTI ====================
    {
      type: 'tabs',
      title: '2. Materi Inti: Ruang Virtual, Keseimbangan, Privasi & Kata Sandi',
      intro: 'Buka keempat tab berikut secara berurutan untuk memahami konsep penting hidup sehat dan aman di dunia digital.',
      tabs: [
        {
          label: '🌐 Ruang Publik Virtual',
          content: `
            <p><strong>Ruang publik virtual</strong> adalah lingkungan digital tempat banyak orang dari berbagai lokasi dapat berkumpul, berdiskusi, berbagi informasi, dan berkolaborasi secara daring (contoh: media sosial, forum, ruang obrolan, dan kelas daring).</p>
            <div class="compare-grid">
              <div class="compare-card accent-moss">
                <h4>✅ Manfaat Ruang Publik Virtual</h4>
                <ul>
                  <li>Memperluas akses belajar dan kolaborasi lintas daerah.</li>
                  <li>Memudahkan komunikasi keluarga serta gerakan sosial/amal.</li>
                  <li>Membuka ruang berkarya positif (tulisan, poster, video edukasi).</li>
                </ul>
              </div>
              <div class="compare-card accent-rosy">
                <h4>⚠️ Risiko Jika Tidak Bijak</h4>
                <ul>
                  <li>Penyebaran berita bohong (hoaks) dan ujaran kebencian.</li>
                  <li>Perundungan dunia maya (<em>cyberbullying</em>) dan perasaan iri/cemas.</li>
                  <li>Pencurian data profil untuk akun palsu atau penipuan.</li>
                </ul>
              </div>
            </div>
          `
        },
        {
          label: '⚖️ Keseimbangan Media',
          content: `
            <p><strong>Keseimbangan media</strong> adalah kemampuan mengatur penggunaan gawai secara sadar agar dunia digital tidak mengorbankan kesehatan, ibadah, belajar, dan interaksi langsung bersama keluarga.</p>
            <ul>
              <li><strong>Kenali tanda kelebihan <em>screen time</em>:</strong> mata cepat lelah, sakit leher/punggung, jam tidur mundur, sulit fokus belajar, atau gelisah saat jauh dari ponsel.</li>
              <li><strong>Prinsip ganti kebiasaan:</strong> Mengurangi waktu layar tidak cukup hanya dengan melarang diri sendiri; siapkan <strong>aktivitas pengganti di dunia nyata</strong> (membaca buku cetak, olahraga, membantu orang tua, atau mengobrol dengan keluarga).</li>
              <li><strong>Aturan sederhana harian:</strong> Buat zona bebas gawai saat makan bersama dan hentikan layar minimal 30 menit sebelum tidur.</li>
            </ul>
          `
        },
        {
          label: '🛡️ Informasi Personal vs Privat',
          content: `
            <p>Tidak semua informasi tentang dirimu aman ditulis di profil media sosial atau formulir daring. Bedakan dua kategori berikut:</p>
            <div class="table-wrap">
              <table class="styled-table">
                <thead>
                  <tr>
                    <th>Kategori</th>
                    <th>Pengertian</th>
                    <th>Contoh</th>
                    <th>Aturan Berbagi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Informasi Personal</strong></td>
                    <td>Informasi umum tentang dirimu yang <strong>tidak dapat</strong> dipakai untuk melacak identitas atau lokasi aslimu.</td>
                    <td>Hobi, makanan favorit, warna kesukaan, genre musik, jumlah saudara, nama hewan peliharaan.</td>
                    <td>Relatif aman dibagikan secara wajar, tetapi tetap hindari obrolan pribadi dengan orang asing.</td>
                  </tr>
                  <tr>
                    <td><strong>Informasi Privat (Sensitif)</strong></td>
                    <td>Informasi yang <strong>dapat mengidentifikasi atau melacak</strong> dirimu secara langsung.</td>
                    <td>Nama lengkap, alamat rumah, nomor HP, tanggal lahir, alamat surel, kata sandi, nomor KIA/NIK, nama ibu kandung, foto berseragam lengkap dengan lokasi.</td>
                    <td><strong>Wajib dirahasiakan!</strong> Jangan dibagikan ke publik; jika dibutuhkan untuk pendaftaran resmi, minta izin orang tua/wali.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="callout callout-midnight">
              <div class="callout-title">Prinsip Persetujuan yang Diinformasikan (Informed Consent)</div>
              Sebelum memasang aplikasi atau mengisi formulir online, periksa data apa saja yang diminta aplikasi tersebut. Aplikasi yang etis selalu menjelaskan tujuan pengumpulan datamu secara terbuka.
            </div>
          `
        },
        {
          label: '🔑 Algoritma Kata Sandi Aman',
          content: `
            <p>Menggunakan <strong>satu kata sandi yang sama</strong> untuk semua akun sangat berbahaya: jika satu aplikasi bocor, seluruh akunmu yang lain (termasuk email utama) ikut terancam. Namun, menghafal belasan sandi acak tentu merepotkan.</p>
            <p>Solusinya adalah menerapkan berpikir komputasional: <strong>hafalkan satu algoritma (rumus pribadi)</strong> yang menghasilkan sandi berbeda untuk setiap aplikasi!</p>

            <div class="callout callout-moss">
              <div class="callout-title">Contoh Algoritma Kata Sandi (Minimal 8 Karakter)</div>
              Aturan pribadi: <strong>[2 huruf awal aplikasi (Kapital+kecil)] + [Kata kunci rahasia] + [Angka unik] + [Simbol]</strong><br/>
              • Untuk <strong>Instagram</strong> → <code class="inline-code">InBintang47#</code><br/>
              • Untuk <strong>Gmail</strong> → <code class="inline-code">GmBintang47#</code><br/>
              • Untuk <strong>Canva</strong> → <code class="inline-code">CaBintang47#</code><br/>
              <em>Catatan: Hindari memakai tanggal lahir atau nama sendiri sebagai angka/kata kunci, dan aktifkan <strong>Autentikasi Dua Faktor (2FA)</strong> sebagai pengaman lapis kedua.</em>
            </div>
          `
        }
      ]
    },

    // ==================== 3. LAB 1: SORTIR INFORMASI PERSONAL VS PRIVAT ====================
    {
      type: 'interactive',
      title: '3. Simulator Pilah Data: Informasi Personal vs Informasi Privat',
      intro: 'Klik kategori yang tepat (Personal / Aman atau Privat / Rahasia) untuk setiap jenis data di bawah ini agar kamu terbiasa melindungi identitas digitalmu.',
      html: `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          <span style="font-size:13.5px;font-weight:800;color:var(--midnight-green);">Tentukan status keamanan 8 informasi berikut:</span>
          <span id="prv-score" class="badge badge-sem" style="font-size:13px;padding:5px 12px;">Terjawab Benar: 0 / 8</span>
        </div>
        <div id="prv-list" style="display:flex;flex-direction:column;gap:9px;margin-bottom:12px;"></div>
        <button type="button" id="prv-reset" class="btn-outline">🔄 Ulangi Simulasi</button>
      `,
      onMount(el) {
        const items = [
          { text: 'Alamat rumah lengkap dan patokan gang', type: 'privat', why: 'Alamat rumah dapat dipakai untuk melacak keberadaan fisikmu.' },
          { text: 'Makanan favorit (misal: nasi goreng)', type: 'personal', why: 'Makanan favorit tidak bisa dipakai untuk mengidentifikasi siapa dirimu.' },
          { text: 'Nomor telepon / WhatsApp pribadi', type: 'privat', why: 'Nomor telepon bersifat unik per individu dan rawan disalahgunakan untuk penipuan.' },
          { text: 'Hobi membaca buku dan menggambar', type: 'personal', why: 'Hobi adalah informasi personal umum yang aman dibagikan.' },
          { text: 'Tanggal lahir lengkap & nama ibu kandung', type: 'privat', why: 'Sering dipakai sebagai pertanyaan verifikasi keamanan bank dan akun penting.' },
          { text: 'Warna kesukaan (hijau dan biru)', type: 'personal', why: 'Warna kesukaan tidak mengungkap identitas pribadi.' },
          { text: 'Nomor Kartu Identitas Anak (KIA) / NIK', type: 'privat', why: 'Nomor identitas resmi negara wajib dijaga ketat dari pencurian identitas.' },
          { text: 'Nama tokoh inspiratif atau genre musik favorit', type: 'personal', why: 'Minat umum tidak dapat melacak identitas pribadimu.' }
        ];

        const state = items.map(() => null);
        const listEl = el.querySelector('#prv-list');
        const scoreEl = el.querySelector('#prv-score');

        function render() {
          const correctCount = state.filter((s, i) => s === items[i].type).length;
          scoreEl.textContent = `Terjawab Benar: ${correctCount} / ${items.length}`;
          scoreEl.className = correctCount === items.length ? 'badge badge-done' : 'badge badge-sem';

          listEl.innerHTML = items
            .map((it, idx) => {
              const pick = state[idx];
              const isOk = pick === it.type;
              return `
                <div style="background:var(--beige-card);border:1.5px solid ${
                  pick === null ? 'rgba(16,86,102,0.25)' : isOk ? 'var(--moss-green)' : '#a94438'
                };border-radius:12px;padding:12px 14px;">
                  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
                    <strong style="font-size:14px;color:var(--dark-green);">${idx + 1}. ${it.text}</strong>
                    <div style="display:flex;gap:6px;">
                      <button type="button" data-idx="${idx}" data-pick="personal" class="filter-pill ${
                        pick === 'personal' ? 'active' : ''
                      }" style="padding:5px 11px;font-size:12px;">🙂 Personal (Aman)</button>
                      <button type="button" data-idx="${idx}" data-pick="privat" class="filter-pill ${
                        pick === 'privat' ? 'active' : ''
                      }" style="padding:5px 11px;font-size:12px;">🔒 Privat (Rahasia)</button>
                    </div>
                  </div>
                  ${
                    pick !== null
                      ? `<div style="margin-top:8px;font-size:12.5px;color:${
                          isOk ? 'var(--dark-green)' : '#8c3d32'
                        };"><strong>${isOk ? '✅ Tepat!' : '❌ Kurang tepat.'}</strong> ${it.why}</div>`
                      : ''
                  }
                </div>
              `;
            })
            .join('');

          listEl.querySelectorAll('button[data-idx]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const i = Number(btn.dataset.idx);
              state[i] = btn.dataset.pick;
              render();
            });
          });
        }

        el.querySelector('#prv-reset').addEventListener('click', () => {
          for (let i = 0; i < state.length; i++) state[i] = null;
          render();
        });

        render();
      }
    },

    // ==================== 4. LAB 2: STUDIO ALGORITMA KATA SANDI AMAN ====================
    {
      type: 'interactive',
      title: '4. Studio Algoritma Kata Sandi Aman',
      intro: 'Susun satu rumus kata sandimu sendiri (jangan gunakan nama asli atau tanggal lahir), lalu lihat bagaimana satu algoritma menghasilkan sandi unik untuk 4 akun berbeda!',
      html: `
        <div style="background:var(--beige-card);border:1.5px solid rgba(16,86,102,0.3);border-radius:14px;padding:16px;margin-bottom:14px;">
          <div style="font-size:13px;font-weight:800;color:var(--midnight-green);margin-bottom:10px;">
            Rumus: [2 Huruf Awal Aplikasi] + [Kata Kunci Rahasia] + [Angka Unik] + [Simbol]
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;">
            <div>
              <label for="pw-word" style="display:block;font-size:12px;font-weight:700;margin-bottom:4px;">Kata Kunci Rahasia (4–8 huruf):</label>
              <input type="text" id="pw-word" value="Pelita" maxlength="10"
                style="width:100%;padding:8px 10px;border-radius:9px;border:1.5px solid var(--midnight-green);font-family:'JetBrains Mono',monospace;font-weight:700;background:#fff;" />
            </div>
            <div>
              <label for="pw-num" style="display:block;font-size:12px;font-weight:700;margin-bottom:4px;">Angka Unik (bukan tgl lahir):</label>
              <input type="text" id="pw-num" value="49" maxlength="4"
                style="width:100%;padding:8px 10px;border-radius:9px;border:1.5px solid var(--midnight-green);font-family:'JetBrains Mono',monospace;font-weight:700;background:#fff;" />
            </div>
            <div>
              <label for="pw-sym" style="display:block;font-size:12px;font-weight:700;margin-bottom:4px;">Pilih Simbol Khusus:</label>
              <select id="pw-sym" style="width:100%;padding:8px 10px;border-radius:9px;border:1.5px solid var(--midnight-green);font-family:'JetBrains Mono',monospace;font-weight:700;background:#fff;">
                <option value="#"># (Pagar)</option>
                <option value="!">! (Seru)</option>
                <option value="@">@ (At)</option>
                <option value="*">* (Bintang)</option>
                <option value="$">$ (Dolar)</option>
              </select>
            </div>
          </div>
        </div>

        <div id="pw-strength" class="callout callout-moss" style="margin:0 0 12px;font-size:13.5px;"></div>

        <div class="table-wrap" style="margin:0;">
          <table class="styled-table">
            <thead>
              <tr>
                <th>Platform / Aplikasi</th>
                <th>2 Huruf Awal</th>
                <th>Hasil Kata Sandi Unik</th>
                <th>Panjang</th>
              </tr>
            </thead>
            <tbody id="pw-tbody"></tbody>
          </table>
        </div>
      `,
      onMount(el) {
        const apps = ['Gmail', 'Instagram', 'Canva', 'Classroom'];
        const wordIn = el.querySelector('#pw-word');
        const numIn = el.querySelector('#pw-num');
        const symIn = el.querySelector('#pw-sym');
        const tbody = el.querySelector('#pw-tbody');
        const strengthEl = el.querySelector('#pw-strength');

        function render() {
          const w = (wordIn.value || '').replace(/\s+/g, '');
          const n = (numIn.value || '').replace(/\D/g, '');
          const s = symIn.value;

          tbody.innerHTML = apps
            .map((app) => {
              const prefix = app.slice(0, 2);
              const pw = `${prefix}${w}${n}${s}`;
              return `
                <tr>
                  <td><strong>${app}</strong></td>
                  <td><code class="inline-code">${prefix}</code></td>
                  <td><code class="inline-code" style="font-size:14px;font-weight:800;">${pw}</code></td>
                  <td>${pw.length} karakter</td>
                </tr>
              `;
            })
            .join('');

          const sample = `Gm${w}${n}${s}`;
          const hasUpper = /[A-Z]/.test(sample);
          const hasLower = /[a-z]/.test(sample);
          const hasNum = /\d/.test(sample);
          const hasSym = /[^A-Za-z0-9]/.test(sample);
          const longEnough = sample.length >= 8;

          if (hasUpper && hasLower && hasNum && hasSym && longEnough) {
            strengthEl.className = 'callout callout-moss';
            strengthEl.innerHTML = `✅ <strong>Algoritma Kuat (${sample.length} karakter)!</strong> Memenuhi kombinasi huruf besar, huruf kecil, angka, simbol, dan otomatis unik di setiap platform.`;
          } else {
            strengthEl.className = 'callout';
            strengthEl.innerHTML = `⚠️ <strong>Perlu diperkuat:</strong> Pastikan hasil kata sandi minimal <strong>8 karakter</strong> serta mengandung huruf besar, huruf kecil, angka, dan simbol.`;
          }
        }

        wordIn.addEventListener('input', render);
        numIn.addEventListener('input', render);
        symIn.addEventListener('change', render);
        render();
      }
    },

    // ==================== 5. KARTU ISTILAH 3D ====================
    {
      type: 'flashcards',
      title: '5. Kartu Istilah Penting (Klik untuk Membalik)',
      intro: 'Klik setiap kartu untuk mengingat kembali istilah kunci keseimbangan digital dan keamanan akun.',
      cards: [
        {
          icon: '🌐',
          front: 'Ruang Publik Virtual',
          back: 'Lingkungan daring (seperti media sosial, forum, dan grup chat) tempat banyak orang berinteraksi dan berbagi informasi.'
        },
        {
          icon: '⚖️',
          front: 'Keseimbangan Media',
          back: 'Pengelolaan waktu layar secara bijak agar aktivitas digital selaras dengan ibadah, belajar, istirahat, dan kehidupan sosial nyata.'
        },
        {
          icon: '🙂',
          front: 'Informasi Personal',
          back: 'Data umum tentang diri sendiri (seperti hobi atau warna kesukaan) yang <strong>tidak dapat</strong> dipakai untuk melacak identitas asli.'
        },
        {
          icon: '🔒',
          front: 'Informasi Privat',
          back: 'Data sensitif (alamat rumah, nomor HP, NIK/KIA, tanggal lahir, sandi) yang <strong>dapat mengidentifikasi dirimu</strong> dan wajib dirahasiakan.'
        },
        {
          icon: '🔑',
          front: 'Algoritma Kata Sandi',
          back: 'Aturan atau rumus pribadi untuk membentuk kata sandi kuat yang berbeda-beda di tiap aplikasi tanpa harus menghafal semuanya.'
        },
        {
          icon: '📲',
          front: 'Autentikasi Dua Faktor (2FA)',
          back: 'Pengaman lapis kedua setelah kata sandi (misalnya kode OTP di ponsel) agar akun tetap aman meski sandi diketahui orang lain.'
        }
      ]
    },

    // ==================== 6. AKTIVITAS REFLEKSI BUKU BOS ====================
    {
      type: 'accordion',
      title: '6. Aktivitas Refleksi & Tantangan Pribadi (Pendamping Buku BOS VII)',
      intro: 'Klik setiap bagian berikut untuk mengerjakan latihan refleksi di buku catatanmu.',
      items: [
        {
          title: 'Aktivitas 1: Cek Kebiasaan & Tantangan Keseimbangan Media',
          content:
            'Tuliskan di buku kerja:<ol style="margin-top:6px;margin-bottom:0;"><li>Berapa jam rata-rata waktu layarmu di luar jam belajar setiap hari?</li><li>Pilih <strong>1 kebiasaan digital</strong> yang ingin kamu perbaiki pekan ini (misal: berhenti menggulir media sosial pukul 21.00).</li><li>Tuliskan <strong>1 kegiatan nyata pengganti</strong> yang akan kamu lakukan pada jam tersebut.</li></ol>'
        },
        {
          title: 'Aktivitas 2: Audit Profil Media Sosial',
          content:
            'Periksa bio akun media sosial atau profil aplikasi chat milikmu. Pastikan tidak ada <strong>informasi privat</strong> yang terbuka untuk umum (seperti alamat rumah, tanggal lahir lengkap, atau foto kartu pelajar yang menampilkan NISN/alamat).'
        },
        {
          title: 'Aktivitas 3: Merancang Algoritma Kata Sandi Pribadi (Jangan Dibagikan!)',
          content:
            'Buatlah satu algoritma kata sandi unik minimal 8 karakter di catatan pribadimu (<strong>jangan pernah menuliskan kata sandi aslimu di lembar tugas yang dikumpulkan</strong>). Cukup tuliskan pola/langkah algoritmanya secara umum tanpa membocorkan kata kunci rahasiamu.'
        }
      ]
    },

    // ==================== 7. KUIS UJI PEMAHAMAN (8 SOAL) ====================
    {
      type: 'quiz',
      title: '7. Kuis Uji Pemahaman Pengayaan 2 (8 Soal)',
      intro: 'Kerjakan 8 soal berikut untuk menguji pemahamanmu tentang ruang publik virtual, keseimbangan digital, privasi, dan kata sandi.',
      questions: [
        {
          question:
            'Manakah di antara contoh berikut yang merupakan manfaat positif dari ruang publik virtual bagi pelajar?',
          options: [
            'Membagikan alamat rumah kepada orang asing agar cepat terkenal',
            'Berkolaborasi mengerjakan tugas kelompok dan berbagi materi belajar lintas jarak',
            'Menghabiskan waktu tidur untuk bermain media sosial hingga larut malam',
            'Meneruskan berita viral tanpa mengecek kebenarannya'
          ],
          answer: 1,
          explanation:
            'Ruang publik virtual bermanfaat besar untuk kolaborasi belajar, pertukaran pengetahuan, dan komunikasi positif.'
        },
        {
          question:
            'Ketika mencoba mengurangi kebiasaan terlalu lama menonton video pendek di ponsel, langkah paling efektif menurut prinsip keseimbangan media adalah...',
          options: [
            'Membuang ponsel tanpa memberi tahu orang tua',
            'Menyiapkan aktivitas nyata pengganti (seperti membaca buku atau olahraga) dan membatasi screen time',
            'Mengganti menonton video dengan bermain game online selama 5 jam',
            'Mematikan lampu kamar sambil tetap menatap layar ponsel'
          ],
          answer: 1,
          explanation:
            'Mengubah kebiasaan digital jauh lebih berhasil bila disertai aktivitas nyata pengganti dan jadwal screen time yang jelas.'
        },
        {
          question:
            'Manakah kelompok data berikut yang seluruhnya termasuk INFORMASI PERSONAL (aman dibagikan secara wajar)?',
          options: [
            'Nama lengkap, alamat rumah, dan nomor HP',
            'Hobi, makanan favorit, dan genre musik kesukaan',
            'Tanggal lahir, nomor KIA, dan alamat surel',
            'Nama ibu kandung, kata sandi, dan foto kartu pelajar'
          ],
          answer: 1,
          explanation:
            'Hobi, makanan favorit, dan genre musik tidak dapat digunakan untuk melacak identitas atau lokasi seseorang.'
        },
        {
          question:
            'Mengapa menempelkan stiker berisi nama lengkap ayah, ibu, dan anak beserta nama sekolah di kaca belakang mobil berisiko bagi keamanan?',
          options: [
            'Karena menghalangi sinyal Wi-Fi di dalam mobil',
            'Karena termasuk informasi privat yang dapat dimanfaatkan pelaku kejahatan untuk melacak atau menipu keluarga',
            'Karena membuat warna mobil cepat pudar',
            'Karena stiker tersebut tidak menggunakan kata sandi'
          ],
          answer: 1,
          explanation:
            'Gabungan nama lengkap anggota keluarga dan sekolah adalah informasi privat yang rawan disalahgunakan untuk penipuan atau penculikan.'
        },
        {
          question:
            'Sebuah aplikasi gratis menawarkan tema lucu untuk ponsel, tetapi diam-diam mengambil daftar kontak dan riwayat pencarian tanpa memberi tahu pengguna. Tindakan aplikasi tersebut melanggar prinsip...',
          options: [
            'Optimasi penjadwalan',
            'Persetujuan yang diinformasikan (Informed Consent) dan hukum privasi',
            'Konversi bilangan biner',
            'Keseimbangan media'
          ],
          answer: 1,
          explanation:
            'Pengumpulan data tanpa pemberitahuan dan persetujuan pengguna melanggar prinsip informed consent serta hak privasi.'
        },
        {
          question:
            'Mengapa kita TIDAK disarankan memakai satu kata sandi yang sama persis untuk semua akun (email, media sosial, dan akun belajar)?',
          options: [
            'Karena sistem komputer melarang panjang sandi yang sama',
            'Karena jika satu akun bocor, pelaku dapat langsung membobol seluruh akun lainnya dengan sandi tersebut',
            'Karena kata sandi yang sama membuat koneksi internet melambat',
            'Karena akun media sosial otomatis menghapus sandi yang sama'
          ],
          answer: 1,
          explanation:
            'Satu kebocoran data pada satu layanan akan membuka akses ke seluruh akun lain jika semuanya memakai kata sandi yang sama.'
        },
        {
          question:
            'Keunggulan utama menggunakan "algoritma kata sandi" pribadi dalam mengelola banyak akun adalah...',
          options: [
            'Cukup menghafal satu pola aturan untuk menghasilkan sandi kuat yang berbeda-beda di setiap platform',
            'Kata sandi boleh dibagikan ke teman dekat tanpa risiko',
            'Kata sandi cukup terdiri dari 4 angka tanggal lahir saja',
            'Tidak perlu lagi memperbarui perangkat lunak'
          ],
          answer: 0,
          explanation:
            'Algoritma kata sandi memudahkan kita mengingat satu rumus saja sementara hasil sandinya unik untuk setiap aplikasi.'
        },
        {
          question:
            'Selain membuat kata sandi yang kuat, fitur apakah yang sebaiknya diaktifkan sebagai pengaman lapis kedua saat login ke akun penting seperti Gmail?',
          options: [
            'Auto-save password di komputer umum',
            'Autentikasi Dua Faktor (Two-Factor Authentication / 2FA)',
            'Membagikan sandi ke grup kelas sebagai cadangan',
            'Menghapus semua huruf kapital pada sandi'
          ],
          answer: 1,
          explanation:
            'Autentikasi Dua Faktor (2FA) menambah lapisan verifikasi kedua (seperti kode OTP atau persetujuan di ponsel) sehingga akun tetap terlindungi.'
        }
      ]
    }
  ]
};
