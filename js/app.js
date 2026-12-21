window.MATERI_DATA = window.MATERI_DATA || {};

(function () {
  const STORAGE_KEY = 'informatika_sabilulhaq_progress_v1';
  let activeFilter = 'semua';
  let searchQuery = '';

  // Inisialisasi Mermaid (tanpa start otomatis, dirender saat halaman tampil)
  if (window.mermaid) {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      themeVariables: {
        primaryColor: '#EFEBC4',
        primaryTextColor: '#0A3323',
        primaryBorderColor: '#105666',
        lineColor: '#105666',
        secondaryColor: '#D3968C',
        tertiaryColor: '#F7F4D5'
      }
    });
  }

  // ==================== PROGRES BELAJAR (localStorage) ====================
  function getCompleted() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function toggleCompleted(id) {
    const list = getCompleted();
    const idx = list.indexOf(id);
    if (idx > -1) list.splice(idx, 1);
    else list.push(id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    updateSidebarProgress();
    renderSidebarNav(getCurrentRoute());
  }

  function updateSidebarProgress() {
    const completed = getCompleted();
    const total = window.KURIKULUM.length;
    const pct = total ? Math.round((completed.length / total) * 100) : 0;
    const bar = document.getElementById('sidebar-progress-bar');
    const txt = document.getElementById('sidebar-progress-text');
    if (bar) bar.style.width = pct + '%';
    if (txt) txt.textContent = `${pct}% (${completed.length}/${total})`;
  }

  // ==================== ROUTING & SIDEBAR ====================
  function getCurrentRoute() {
    const hash = window.location.hash.replace('#', '').trim();
    return hash || 'beranda';
  }

  function renderSidebarNav(currentId) {
    const nav = document.getElementById('sidebar-nav');
    const completed = getCompleted();
    const q = searchQuery.toLowerCase();

    let html = `
      <a href="#beranda" class="nav-home-link ${currentId === 'beranda' ? 'active' : ''}">
        🏠 Beranda & Peta Belajar
      </a>
    `;

    [7, 8, 9].forEach((kls) => {
      const items = window.KURIKULUM.filter((b) => {
        if (b.kelas !== kls) return false;
        if (!q) return true;
        return (
          b.judul.toLowerCase().includes(q) ||
          b.ringkasan.toLowerCase().includes(q) ||
          b.kataKunci.toLowerCase().includes(q)
        );
      });

      if (items.length === 0) return;

      html += `<div class="nav-group"><div class="nav-group-title">Kelas ${kls}</div>`;
      items.forEach((bab) => {
        const isDone = completed.includes(bab.id);
        const isActive = currentId === bab.id;
        html += `
          <a href="#${bab.id}" class="nav-item ${isActive ? 'active' : ''}">
            <span class="nav-item-left">
              <span>${bab.ikon}</span>
              <span>${bab.judul}</span>
            </span>
            ${
              isDone
                ? '<span class="nav-check" title="Sudah selesai">✓</span>'
                : bab.status !== 'siap'
                ? '<span class="nav-soon">Segera</span>'
                : ''
            }
          </a>
        `;
      });
      html += `</div>`;
    });

    nav.innerHTML = html;
  }

  // ==================== HALAMAN BERANDA ====================
  function renderBeranda() {
    const container = document.getElementById('app-content');
    const breadcrumb = document.getElementById('breadcrumb');
    breadcrumb.textContent = '🏠 Beranda Buku Digital';

    const completed = getCompleted();
    const readyCount = window.KURIKULUM.filter((b) => b.status === 'siap').length;
    const q = searchQuery.toLowerCase();

    const filtered = window.KURIKULUM.filter((b) => {
      const matchKelas = activeFilter === 'semua' || b.kelas === Number(activeFilter);
      const matchQuery =
        !q ||
        b.judul.toLowerCase().includes(q) ||
        b.ringkasan.toLowerCase().includes(q) ||
        b.kataKunci.toLowerCase().includes(q);
      return matchKelas && matchQuery;
    });

    container.innerHTML = `
      <section class="hero-banner">
        <span class="hero-badge">✨ Kurikulum Merdeka • SMPIT Sabilul Haq Kota Solok</span>
        <h1>Buku Digital Interaktif Informatika</h1>
        <p>Belajar Informatika Kelas 7, 8, dan 9 tidak lagi membosankan. Dilengkapi kartu hafalan 3D, simulasi interaktif, diagram otomatis, dan kuis ber-skor langsung.</p>
        <div class="hero-stats">
          <div class="stat-pill"><strong>${window.KURIKULUM.length}</strong> Total Bab</div>
          <div class="stat-pill"><strong>${readyCount}</strong> Bab Interaktif Aktif</div>
          <div class="stat-pill"><strong>${completed.length}</strong> Bab Kamu Selesaikan</div>
        </div>
      </section>

      <div class="class-filter-bar">
        <button class="filter-pill ${activeFilter === 'semua' ? 'active' : ''}" data-filter="semua">Semua Kelas</button>
        <button class="filter-pill ${activeFilter === '7' ? 'active' : ''}" data-filter="7">Kelas 7</button>
        <button class="filter-pill ${activeFilter === '8' ? 'active' : ''}" data-filter="8">Kelas 8</button>
        <button class="filter-pill ${activeFilter === '9' ? 'active' : ''}" data-filter="9">Kelas 9</button>
      </div>

      ${
        filtered.length === 0
          ? `<div class="coming-soon-card"><h3>🔍 Materi tidak ditemukan</h3><p>Coba gunakan kata kunci lain di kotak pencarian.</p></div>`
          : `<div class="chapter-grid">
              ${filtered
                .map((bab) => {
                  const isDone = completed.includes(bab.id);
                  return `
                    <a href="#${bab.id}" class="chapter-card ${bab.status !== 'siap' ? 'is-soon' : ''}">
                      <div>
                        <div class="card-top">
                          <div class="card-icon">${bab.ikon}</div>
                          <div class="card-badges">
                            <span class="badge badge-kelas">Kelas ${bab.kelas}</span>
                            <span class="badge badge-sem">Sem ${bab.semester}</span>
                            ${isDone ? '<span class="badge badge-done">✓ Selesai</span>' : ''}
                          </div>
                        </div>
                        <h3>${bab.judul}</h3>
                        <p>${bab.ringkasan}</p>
                      </div>
                      <div class="card-footer">
                        <span>⏱️ ${bab.jp}</span>
                        <span>${bab.status === 'siap' ? 'Mulai Belajar →' : 'Segera Hadir'}</span>
                      </div>
                    </a>
                  `;
                })
                .join('')}
            </div>`
      }
    `;

    container.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        renderBeranda();
      });
    });
  }

  // ==================== MUAT & RENDER HALAMAN MATERI ====================
  function loadChapterScript(bab) {
    return new Promise((resolve, reject) => {
      if (window.MATERI_DATA[bab.id]) {
        resolve(window.MATERI_DATA[bab.id]);
        return;
      }
      const script = document.createElement('script');
      script.src = bab.file + '?v=' + Date.now();
      script.onload = () => {
        if (window.MATERI_DATA[bab.id]) resolve(window.MATERI_DATA[bab.id]);
        else reject(new Error('Data materi tidak ditemukan di file JS.'));
      };
      script.onerror = () => reject(new Error('File materi belum dibuat.'));
      document.body.appendChild(script);
    });
  }

  async function renderChapter(babId) {
    const container = document.getElementById('app-content');
    const breadcrumb = document.getElementById('breadcrumb');
    const babIndex = window.KURIKULUM.findIndex((b) => b.id === babId);
    const bab = window.KURIKULUM[babIndex];

    if (!bab) {
      renderBeranda();
      return;
    }

    breadcrumb.textContent = `Kelas ${bab.kelas} › Semester ${bab.semester} › ${bab.judul}`;
    container.innerHTML = `<div class="loading-box">Memuat materi interaktif...</div>`;

    try {
      const data = await loadChapterScript(bab);
      const isDone = getCompleted().includes(bab.id);
      const prevBab = window.KURIKULUM[babIndex - 1];
      const nextBab = window.KURIKULUM[babIndex + 1];

      let html = `
        <section class="chapter-hero">
          <div class="chapter-meta">
            <span class="badge badge-sem">Kelas ${bab.kelas} • Semester ${bab.semester}</span>
            <span class="badge badge-done">${bab.jp}</span>
            ${data.elemen ? `<span class="badge badge-sem">Elemen: ${data.elemen}</span>` : ''}
          </div>
          <h1>${bab.ikon} ${data.judul || bab.judul}</h1>
          <div class="chapter-goal">
            <strong>🎯 Tujuan Pembelajaran:</strong> ${data.tujuan}
          </div>
        </section>
      `;

      // Render setiap blok konten
      data.blocks.forEach((block, idx) => {
        html += renderBlock(block, idx);
      });

      // Baris Tandai Selesai & Navigasi Prev/Next
      html += `
        <div class="chapter-complete-bar">
          <div>
            <strong>${isDone ? '🎉 Hebat! Kamu sudah menyelesaikan bab ini.' : 'Sudah paham seluruh materi & menyelesaikan kuis?'}</strong>
            <div style="font-size:13px;opacity:0.85;">Progres tersimpan otomatis di perangkatmu.</div>
          </div>
          <button id="btn-toggle-done" class="${isDone ? 'btn-outline' : 'btn-accent'}">
            ${isDone ? '✓ Ditandai Selesai (Batal)' : '✅ Tandai Bab Selesai'}
          </button>
        </div>

        <div class="chapter-nav-footer">
          ${prevBab ? `<a href="#${prevBab.id}" class="btn-outline">← ${prevBab.judul}</a>` : '<span></span>'}
          ${nextBab ? `<a href="#${nextBab.id}" class="btn-primary">${nextBab.judul} →</a>` : ''}
        </div>
      `;

      container.innerHTML = html;

      // Aktifkan seluruh interaksi
      initTabs(container);
      initFlashcards(container);
      initAccordions(container);
      initCustomSimulators(container, data.blocks);
      initQuizzes(container, data.blocks);
      renderMathAndDiagrams(container);

      document.getElementById('btn-toggle-done').addEventListener('click', () => {
        toggleCompleted(bab.id);
        renderChapter(bab.id);
      });
    } catch (err) {
      container.innerHTML = `
        <div class="coming-soon-card">
          <div style="font-size:48px;margin-bottom:10px;">${bab.ikon}</div>
          <h2>${bab.judul}</h2>
          <p style="margin:10px auto 22px;max-width:500px;">
            Materi interaktif untuk bab ini sedang disiapkan dan akan segera tersedia.
          </p>
          <a href="#beranda" class="btn-primary">← Kembali ke Beranda</a>
        </div>
      `;
    }
  }

  // ==================== RENDER KOMPONEN BLOK ====================
  function renderBlock(block, idx) {
    if (block.type === 'html') {
      return `
        <section class="content-block">
          ${block.title ? `<h2 class="block-title">${block.title}</h2>` : ''}
          ${block.content}
        </section>
      `;
    }

    if (block.type === 'tabs') {
      return `
        <section class="content-block">
          ${block.title ? `<h2 class="block-title">${block.title}</h2>` : ''}
          ${block.intro ? `<p>${block.intro}</p>` : ''}
          <div class="tabs-container" data-tabs="${idx}">
            <div class="tabs-nav">
              ${block.tabs
                .map(
                  (t, i) =>
                    `<button class="tab-btn ${i === 0 ? 'active' : ''}" data-tab-idx="${i}">${t.label}</button>`
                )
                .join('')}
            </div>
            ${block.tabs
              .map(
                (t, i) =>
                  `<div class="tab-panel ${i === 0 ? 'active' : ''}" data-panel-idx="${i}">${t.content}</div>`
              )
              .join('')}
          </div>
        </section>
      `;
    }

    if (block.type === 'flashcards') {
      return `
        <section class="content-block">
          <h2 class="block-title">${block.title || '🃏 Kartu Istilah Interaktif (Klik untuk Membalik)'}</h2>
          ${block.intro ? `<p>${block.intro}</p>` : ''}
          <div class="flashcard-grid">
            ${block.cards
              .map(
                (c) => `
              <div class="flashcard" tabindex="0">
                <div class="flashcard-inner">
                  <div class="flashcard-front">
                    <div class="fc-icon">${c.icon || '💡'}</div>
                    <div class="fc-term">${c.front}</div>
                    <div class="fc-hint">Klik untuk balik ↻</div>
                  </div>
                  <div class="flashcard-back">${c.back}</div>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `;
    }

    if (block.type === 'accordion') {
      return `
        <section class="content-block">
          <h2 class="block-title">${block.title}</h2>
          ${block.intro ? `<p>${block.intro}</p>` : ''}
          <div>
            ${block.items
              .map(
                (it) => `
              <div class="accordion-item">
                <button class="accordion-header">
                  <span>${it.title}</span>
                  <span class="acc-arrow">▼</span>
                </button>
                <div class="accordion-body">${it.content}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `;
    }

    if (block.type === 'interactive') {
      return `
        <section class="content-block">
          <h2 class="block-title">${block.title}</h2>
          ${block.intro ? `<p>${block.intro}</p>` : ''}
          <div class="sim-box" data-sim-idx="${idx}">${block.html || ''}</div>
        </section>
      `;
    }

    if (block.type === 'quiz') {
      return `
        <section class="content-block">
          <h2 class="block-title">${block.title || '🏆 Kuis Uji Pemahaman Interaktif'}</h2>
          ${block.intro ? `<p>${block.intro}</p>` : ''}
          <div class="quiz-wrapper" data-quiz-idx="${idx}"></div>
        </section>
      `;
    }

    return '';
  }

  // ==================== INISIALISASI INTERAKSI ====================
  function initTabs(root) {
    root.querySelectorAll('.tabs-container').forEach((wrap) => {
      const btns = wrap.querySelectorAll('.tab-btn');
      const panels = wrap.querySelectorAll('.tab-panel');
      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = btn.dataset.tabIdx;
          btns.forEach((b) => b.classList.remove('active'));
          panels.forEach((p) => p.classList.remove('active'));
          btn.classList.add('active');
          const target = wrap.querySelector(`.tab-panel[data-panel-idx="${i}"]`);
          if (target) {
            target.classList.add('active');
            renderMathAndDiagrams(target);
          }
        });
      });
    });
  }

  function initFlashcards(root) {
    root.querySelectorAll('.flashcard').forEach((card) => {
      card.addEventListener('click', () => card.classList.toggle('flipped'));
    });
  }

  function initAccordions(root) {
    root.querySelectorAll('.accordion-header').forEach((header) => {
      header.addEventListener('click', () => {
        header.parentElement.classList.toggle('open');
      });
    });
  }

  function initCustomSimulators(root, blocks) {
    root.querySelectorAll('[data-sim-idx]').forEach((el) => {
      const block = blocks[Number(el.dataset.simIdx)];
      if (block && typeof block.onMount === 'function') {
        block.onMount(el);
      }
    });
  }

  function initQuizzes(root, blocks) {
    root.querySelectorAll('[data-quiz-idx]').forEach((el) => {
      const block = blocks[Number(el.dataset.quizIdx)];
      if (!block || !block.questions) return;

      let current = 0;
      let score = 0;

      function showQuestion() {
        const q = block.questions[current];
        el.innerHTML = `
          <div class="quiz-header">
            <span>Soal ${current + 1} dari ${block.questions.length}</span>
            <span>Skor Sementara: ${score}</span>
          </div>
          <div class="quiz-question">${q.question}</div>
          <div class="quiz-options">
            ${q.options
              .map((opt, i) => `<button class="quiz-opt" data-opt="${i}">${opt}</button>`)
              .join('')}
          </div>
          <div class="quiz-feedback" id="q-fb"></div>
          <div class="quiz-actions" style="display:none;" id="q-next-wrap">
            <button class="btn-primary" id="q-next-btn">
              ${current + 1 < block.questions.length ? 'Soal Berikutnya →' : 'Lihat Hasil Akhir 🏆'}
            </button>
          </div>
        `;

        const optBtns = el.querySelectorAll('.quiz-opt');
        const fb = el.querySelector('#q-fb');
        const nextWrap = el.querySelector('#q-next-wrap');

        optBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            const chosen = Number(btn.dataset.opt);
            optBtns.forEach((b) => (b.disabled = true));

            if (chosen === q.answer) {
              score++;
              btn.classList.add('correct');
              fb.className = 'quiz-feedback show fb-ok';
              fb.innerHTML = `<strong>✅ Tepat sekali!</strong> ${q.explanation}`;
            } else {
              btn.classList.add('wrong');
              optBtns[q.answer].classList.add('correct');
              fb.className = 'quiz-feedback show fb-no';
              fb.innerHTML = `<strong>❌ Kurang tepat.</strong> ${q.explanation}`;
            }
            nextWrap.style.display = 'flex';
          });
        });

        el.querySelector('#q-next-btn').addEventListener('click', () => {
          current++;
          if (current < block.questions.length) showQuestion();
          else showResult();
        });
      }

      function showResult() {
        const nilai = Math.round((score / block.questions.length) * 100);
        const pesan =
          nilai >= 80
            ? 'MasyaAllah, pemahamanmu sangat mantap!'
            : nilai >= 60
            ? 'Bagus! Coba ulas kembali bagian yang masih keliru ya.'
            : 'Tetap semangat! Baca ulang kartu materi di atas lalu coba lagi.';

        el.innerHTML = `
          <div class="quiz-result">
            <div class="quiz-score-circle">${nilai}</div>
            <h3>Hasil Kuis: ${score} dari ${block.questions.length} Benar</h3>
            <p style="margin:8px 0 18px;">${pesan}</p>
            <button class="btn-primary" id="q-retry">🔄 Ulangi Kuis</button>
          </div>
        `;
        el.querySelector('#q-retry').addEventListener('click', () => {
          current = 0;
          score = 0;
          showQuestion();
        });
      }

      showQuestion();
    });
  }

  function renderMathAndDiagrams(scope) {
    if (window.renderMathInElement) {
      renderMathInElement(scope, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
    if (window.mermaid) {
      const nodes = Array.from(scope.querySelectorAll('.mermaid')).filter(
        (el) => el.offsetParent !== null && !el.dataset.processed
      );
      if (nodes.length > 0) {
        mermaid.run({ nodes }).catch(() => {});
      }
    }
  }

  // ==================== EVENT GLOBAL ====================
  function handleRoute() {
    const route = getCurrentRoute();
    renderSidebarNav(route);
    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (route === 'beranda') renderBeranda();
    else renderChapter(route);
  }

  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');

  function openMobileSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('show');
  }

  function closeMobileSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
  }

  document.getElementById('open-sidebar').addEventListener('click', openMobileSidebar);
  document.getElementById('close-sidebar').addEventListener('click', closeMobileSidebar);
  overlay.addEventListener('click', closeMobileSidebar);

  document.getElementById('btn-print').addEventListener('click', () => window.print());

  document.getElementById('search-input').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderSidebarNav(getCurrentRoute());
    if (getCurrentRoute() === 'beranda') renderBeranda();
  });

  window.addEventListener('hashchange', handleRoute);

  // Mulai Aplikasi
  updateSidebarProgress();
  handleRoute();
})();
