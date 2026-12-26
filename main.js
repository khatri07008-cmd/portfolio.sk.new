/* ==========================================================================
   MAIN PORTFOLIO CONTROLLER
   - Hydrates sections from window.PORTFOLIO_DATA
   - Short Film Screening Room switcher & multi-format player (MP4 / YT / Drive)
   - Keyboard-navigable Lightbox (<dialog>) for Certificates & Gallery
   - Scroll-spy Navigation & Mobile Drawer
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  // Safe HTML escaping helper
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Thin 1.25px stroke SVG icons
  const ICONS = {
    expand: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>`,
    spark: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3"></circle></svg>`,
    play: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true"><polygon points="7 4 20 12 7 20 7 4"></polygon></svg>`,
    pause: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>`
  };

  // ------------------------------------------------------------------------
  // 1. HYDRATE PORTRAIT & EDITORIAL SECTIONS
  // ------------------------------------------------------------------------
  function renderPortrait() {
    const img = document.getElementById('hero-portrait-img');
    if (img && DATA.portrait) {
      img.src = DATA.portrait.src;
      img.alt = DATA.portrait.alt;
    }
  }

  function renderCoreValues() {
    const container = document.getElementById('values-grid');
    if (!container) return;
    container.innerHTML = DATA.coreValues.map((v) => `
      <article class="value-cell">
        <div class="value-cell__top">
          <span class="mono-label">${escapeHtml(v.index)}</span>
          ${ICONS.spark}
        </div>
        <h3 class="value-cell__title">${escapeHtml(v.title)}</h3>
        <p class="value-cell__desc">${escapeHtml(v.description)}</p>
      </article>
    `).join('');
  }

  function renderSkills() {
    const container = document.getElementById('skills-columns');
    if (!container) return;
    container.innerHTML = DATA.skills.map((col) => `
      <div class="skill-col">
        <div class="skill-col__header">
          <h3 class="skill-col__title">${escapeHtml(col.category)}</h3>
          <span class="mono-label">${escapeHtml(col.code)}</span>
        </div>
        <ul class="skill-list">
          ${col.items.map((item, idx) => `
            <li class="skill-list__item">
              <span>${escapeHtml(item)}</span>
              <span class="skill-list__idx">${String(idx + 1).padStart(2, '0')}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    `).join('');
  }

  function renderAcademics() {
    const container = document.getElementById('academics-ledger');
    if (!container) return;
    container.innerHTML = DATA.academics.map((a) => `
      <article class="ledger-cell">
        <span class="mono-label">${escapeHtml(a.index)}</span>
        <h3 class="ledger-cell__title">${escapeHtml(a.title)}</h3>
        <p class="ledger-cell__sub">${escapeHtml(a.description)}</p>
        <span class="ledger-cell__tag">${escapeHtml(a.tag)}</span>
      </article>
    `).join('');
  }

  function renderProjects() {
    const flagshipEl = document.getElementById('flagship-project');
    const fp = DATA.flagshipProject;
    if (flagshipEl && fp) {
      flagshipEl.innerHTML = `
        <div class="flagship-header">
          <div>
            <span class="mono-index">${escapeHtml(fp.code)}</span>
            <h3 class="flagship-title">Ai<em>i</em>S — AI Integrated Irrigation System</h3>
            <p class="prose-limit" style="margin-top: 1rem;">${escapeHtml(fp.overview)}</p>
          </div>
          <div class="flagship-specs">
            ${fp.specs.map((s) => `
              <div class="spec-row">
                <span class="spec-row__key">${escapeHtml(s.key)}</span>
                <span class="spec-row__val">${escapeHtml(s.val)}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="flagship-pillars">
          ${fp.pillars.map((p) => `
            <div class="pillar-cell">
              <span class="mono-label">${escapeHtml(p.index)}</span>
              <h4 class="pillar-cell__title">${escapeHtml(p.title)}</h4>
              <p class="pillar-cell__desc">${escapeHtml(p.description)}</p>
            </div>
          `).join('')}
        </div>

        <div class="flagship-visuals">
          ${fp.visuals.map((vis) => `
            <figure class="visual-slot">
              <div class="visual-slot__frame">
                <img src="${escapeHtml(vis.src)}" alt="${escapeHtml(vis.alt)}" loading="lazy">
              </div>
              <figcaption class="visual-slot__cap">
                <span>${escapeHtml(vis.label)}</span>
                <span>${escapeHtml(vis.spec)}</span>
              </figcaption>
            </figure>
          `).join('')}
        </div>

        <div class="flagship-impact">
          <p class="flagship-impact__quote">“${escapeHtml(fp.impact)}”</p>
          <span class="mono-label">AGRICULTURAL WATER CONSERVATION · INDIA</span>
        </div>
      `;
    }

    const gridEl = document.getElementById('projects-grid');
    if (gridEl) {
      gridEl.innerHTML = DATA.projects.map((proj) => `
        <article class="project-entry">
          <span class="mono-label">${escapeHtml(proj.code)}</span>
          <h4 class="project-entry__title">${escapeHtml(proj.title)}</h4>
          <p class="project-entry__desc">${escapeHtml(proj.description)}</p>
          <div class="project-entry__tags">
            ${proj.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}
          </div>
        </article>
      `).join('');
    }
  }

  function renderLeadership() {
    const container = document.getElementById('leadership-grid');
    if (!container) return;
    container.innerHTML = `
      <div class="role-list">
        ${DATA.leadership.roles.map((r) => `
          <article class="role-row">
            <span class="role-row__period">${escapeHtml(r.period)}</span>
            <div>
              <h3 class="role-row__title">${escapeHtml(r.title)}</h3>
              <p class="role-row__desc">${escapeHtml(r.description)}</p>
            </div>
          </article>
        `).join('')}
      </div>

      <aside class="events-panel" aria-label="Major event collaborations">
        <span class="mono-index">MAJOR EVENT COLLABORATIONS</span>
        <div class="events-list">
          ${DATA.leadership.events.map((ev) => `
            <div class="event-item">
              <div>
                <p class="event-item__name">${escapeHtml(ev.name)}</p>
                <p class="event-item__role">${escapeHtml(ev.role)}</p>
              </div>
              <span class="event-item__date">${escapeHtml(ev.date)}</span>
            </div>
          `).join('')}
        </div>
      </aside>
    `;
  }

  function renderWorkshops() {
    const container = document.getElementById('workshops-timeline');
    if (!container) return;
    container.innerHTML = DATA.workshops.map((w) => `
      <article class="workshop-node">
        <span class="workshop-node__date">${escapeHtml(w.date)}</span>
        <h3 class="workshop-node__title">${escapeHtml(w.title)}</h3>
        <p class="workshop-node__org">${escapeHtml(w.org)}</p>
        <p class="workshop-node__desc">${escapeHtml(w.description)}</p>
      </article>
    `).join('');
  }

  function renderVision() {
    const container = document.getElementById('vision-split');
    if (!container) return;
    container.innerHTML = `
      <div>
        <span class="mono-index" style="margin-bottom: 1.25rem;">SHORT-TERM GOALS</span>
        <div class="goals-list">
          ${DATA.vision.shortTermGoals.map((g) => `
            <div class="goal-row">
              <span class="goal-row__num">${escapeHtml(g.num)}</span>
              <div>
                <h3 class="goal-row__title">${escapeHtml(g.title)}</h3>
                <p class="goal-row__desc">${escapeHtml(g.description)}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="vision-manifesto">
        <div>
          <span class="mono-index" style="margin-bottom: 1.25rem;">LONG-TERM MANIFESTO</span>
          <p class="vision-manifesto__text">“${escapeHtml(DATA.vision.manifesto)}”</p>
        </div>

        <div>
          <span class="mono-label" style="display: block; margin-bottom: 0.75rem;">FIELDS OF IMPACT</span>
          <div class="impact-tags">
            ${DATA.vision.impactTags.map((tag) => `<span class="impact-tag">${escapeHtml(tag)}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // ------------------------------------------------------------------------
  // 2. SCREENING ROOM — SHORT FILM PLAYER & REEL SWITCHER
  // ------------------------------------------------------------------------
  let activeFilmIndex = 0;
  let activeVideoEl = null;

  function resolveYoutubeUrl(src) {
    if (/^[a-zA-Z0-9_-]{11}$/.test(src)) {
      return `https://www.youtube.com/embed/${src}?autoplay=1&rel=0`;
    }
    const sep = src.includes('?') ? '&' : '?';
    return `${src}${sep}autoplay=1&rel=0`;
  }

  function resolveDriveUrl(src) {
    return src.includes('/view') ? src.replace('/view', '/preview') : src;
  }

  function selectFilm(index) {
    activeFilmIndex = index;
    const film = DATA.films[index];
    if (!film) return;

    const overlay = document.getElementById('screening-overlay');
    const mediaEl = document.getElementById('screening-media');
    const posterImg = document.getElementById('screening-poster-img');
    const titleEl = document.getElementById('screening-title');
    const awardEl = document.getElementById('screening-award-badge');
    const synEl = document.getElementById('screening-synopsis');
    const genreEl = document.getElementById('screening-genre');
    const runtimeEl = document.getElementById('screening-runtime');
    const creditsEl = document.getElementById('screening-credits-text');
    const statusEl = document.getElementById('screening-reel-status');
    const muteBtn = document.getElementById('ctrl-mute');
    const playLabel = document.getElementById('ctrl-play-label');

    activeVideoEl = null;
    if (mediaEl) mediaEl.innerHTML = '';
    if (overlay) overlay.classList.remove('is-hidden');
    if (posterImg) {
      posterImg.src = film.poster;
      posterImg.alt = `${film.title} poster`;
    }
    if (titleEl) titleEl.textContent = film.title;
    if (awardEl) awardEl.textContent = film.award;
    if (synEl) synEl.textContent = film.synopsis;
    if (genreEl) genreEl.textContent = film.genre;
    if (runtimeEl) runtimeEl.textContent = `RUNTIME · ${film.runtime}`;
    if (creditsEl) creditsEl.textContent = film.credits;
    if (statusEl) statusEl.textContent = `${film.reel} · STANDBY`;
    if (muteBtn) muteBtn.disabled = true;
    if (playLabel) playLabel.textContent = 'Play';

    document.querySelectorAll('.reel-item').forEach((btn, idx) => {
      const selected = idx === index;
      btn.classList.toggle('is-active', selected);
      btn.setAttribute('aria-selected', selected ? 'true' : 'false');
    });
  }

  function startScreeningPlayback() {
    const film = DATA.films[activeFilmIndex];
    const mediaEl = document.getElementById('screening-media');
    const overlay = document.getElementById('screening-overlay');
    const statusEl = document.getElementById('screening-reel-status');
    const muteBtn = document.getElementById('ctrl-mute');
    const playLabel = document.getElementById('ctrl-play-label');
    if (!film || !mediaEl || !overlay) return;

    mediaEl.innerHTML = '';
    activeVideoEl = null;

    if (film.type === 'video' && film.src) {
      const video = document.createElement('video');
      video.src = film.src;
      video.poster = film.poster;
      video.controls = true;
      video.playsInline = true;
      video.autoplay = true;
      mediaEl.appendChild(video);
      activeVideoEl = video;
      if (muteBtn) muteBtn.disabled = false;
      if (playLabel) playLabel.textContent = 'Pause';
      video.addEventListener('play', () => {
        if (playLabel) playLabel.textContent = 'Pause';
      });
      video.addEventListener('pause', () => {
        if (playLabel) playLabel.textContent = 'Play';
      });
      overlay.classList.add('is-hidden');
      if (statusEl) statusEl.textContent = `${film.reel} · PLAYING`;
      return;
    }

    if (film.type === 'youtube' && film.src) {
      const iframe = document.createElement('iframe');
      iframe.src = resolveYoutubeUrl(film.src);
      iframe.title = film.title;
      iframe.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
      iframe.allowFullscreen = true;
      mediaEl.appendChild(iframe);
      overlay.classList.add('is-hidden');
      if (statusEl) statusEl.textContent = `${film.reel} · STREAMING`;
      return;
    }

    if (film.type === 'drive' && film.src) {
      const iframe = document.createElement('iframe');
      iframe.src = resolveDriveUrl(film.src);
      iframe.title = film.title;
      iframe.allow = 'autoplay; fullscreen';
      iframe.allowFullscreen = true;
      mediaEl.appendChild(iframe);
      overlay.classList.add('is-hidden');
      if (statusEl) statusEl.textContent = `${film.reel} · DRIVE STREAM`;
      return;
    }

    // Editorial Preview Slate when local .mp4 or embed URL is not yet linked
    mediaEl.innerHTML = `
      <div style="width:100%;height:100%;display:grid;place-items:center;padding:2rem;text-align:center;background:radial-gradient(circle at 50% 45%,#24160E 0%,#0B0604 80%);">
        <div style="max-width:520px;display:flex;flex-direction:column;gap:0.9rem;align-items:center;">
          <span class="mono-index">${escapeHtml(film.reel)} · DIRECTOR'S SLATE</span>
          <h4 style="font-family:var(--font-display);font-size:clamp(1.6rem,3vw,2.4rem);font-weight:400;color:var(--cream);">${escapeHtml(film.title)}</h4>
          <p style="font-size:0.92rem;color:var(--cream-muted);">${escapeHtml(film.synopsis)}</p>
          <p class="mono-label" style="color:var(--amber);border:1px solid var(--mocha);padding:0.55rem 0.9rem;">
            READY FOR MEDIA SOURCE IN JS/DATA.JS (MP4 / YOUTUBE / DRIVE)
          </p>
        </div>
      </div>
    `;
    overlay.classList.add('is-hidden');
    if (statusEl) statusEl.textContent = `${film.reel} · SLATE ACTIVE`;
  }

  function initScreeningRoom() {
    const reelEl = document.getElementById('filmstrip-reel');
    if (!reelEl) return;

    reelEl.innerHTML = DATA.films.map((film, idx) => `
      <button type="button" class="reel-item${idx === 0 ? ' is-active' : ''}" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}" data-film-index="${idx}">
        <div class="reel-item__thumb">
          <img src="${escapeHtml(film.poster)}" alt="${escapeHtml(film.title)} thumbnail" loading="lazy">
        </div>
        <div>
          <span class="mono-label">${escapeHtml(film.reel)} · ${escapeHtml(film.runtime)}</span>
          <p class="reel-item__title">${escapeHtml(film.title)}</p>
          <p class="reel-item__award">${escapeHtml(film.award)}</p>
        </div>
      </button>
    `).join('');

    reelEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.reel-item');
      if (!btn) return;
      selectFilm(Number(btn.dataset.filmIndex));
    });

    const playBtn = document.getElementById('screening-play-btn');
    const toggleBtn = document.getElementById('ctrl-toggle-play');
    const muteBtn = document.getElementById('ctrl-mute');
    const resetBtn = document.getElementById('ctrl-reset');

    if (playBtn) playBtn.addEventListener('click', startScreeningPlayback);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        if (activeVideoEl) {
          if (activeVideoEl.paused) activeVideoEl.play();
          else activeVideoEl.pause();
        } else {
          startScreeningPlayback();
        }
      });
    }

    if (muteBtn) {
      muteBtn.addEventListener('click', () => {
        if (!activeVideoEl) return;
        activeVideoEl.muted = !activeVideoEl.muted;
        const lbl = document.getElementById('ctrl-mute-label');
        if (lbl) lbl.textContent = activeVideoEl.muted ? 'Muted' : 'Audio';
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => selectFilm(activeFilmIndex));
    }

    selectFilm(0);
  }

  // ------------------------------------------------------------------------
  // 3. AWARDS & GALLERY + UNIFIED KEYBOARD LIGHTBOX (<dialog>)
  // ------------------------------------------------------------------------
  let lightboxItems = [];
  let lightboxIndex = 0;

  function updateLightboxView() {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;

    const counter = document.getElementById('lightbox-counter');
    const img = document.getElementById('lightbox-img');
    const kicker = document.getElementById('lightbox-kicker');
    const title = document.getElementById('lightbox-title');
    const sub = document.getElementById('lightbox-sub');
    const desc = document.getElementById('lightbox-desc');

    if (counter) {
      counter.textContent = `ITEM ${String(lightboxIndex + 1).padStart(2, '0')} / ${String(lightboxItems.length).padStart(2, '0')}`;
    }
    if (img) {
      img.src = item.src;
      img.alt = item.title;
    }
    if (kicker) kicker.textContent = item.kicker;
    if (title) title.textContent = item.title;
    if (sub) sub.textContent = item.sub;
    if (desc) desc.textContent = item.desc;
  }

  function openLightbox(items, startIndex) {
    const dialog = document.getElementById('lightbox');
    if (!dialog || !items.length) return;
    lightboxItems = items;
    lightboxIndex = startIndex;
    updateLightboxView();
    if (!dialog.open) dialog.showModal();
  }

  function stepLightbox(delta) {
    if (!lightboxItems.length) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    updateLightboxView();
  }

  function renderAwardsAndGallery() {
    const awardsGrid = document.getElementById('awards-grid');
    if (awardsGrid) {
      awardsGrid.innerHTML = DATA.awards.map((a, idx) => `
        <button type="button" class="award-card" data-award-idx="${idx}" aria-label="View certificate: ${escapeHtml(a.title)}">
          <div class="award-card__preview">
            <img src="${escapeHtml(a.image)}" alt="${escapeHtml(a.title)} certificate" loading="lazy">
          </div>
          <div>
            <span class="mono-label">${escapeHtml(a.index)} · ${escapeHtml(a.category)}</span>
            <h3 class="award-card__title" style="margin-top:0.4rem;">${escapeHtml(a.title)}</h3>
            <p class="award-card__issuer" style="margin-top:0.3rem;">${escapeHtml(a.issuer)}</p>
          </div>
          <div class="award-card__foot">
            <span>${escapeHtml(a.year)}</span>
            <span style="display:inline-flex;align-items:center;gap:0.4rem;">Inspect ${ICONS.expand}</span>
          </div>
        </button>
      `).join('');

      const mappedAwards = DATA.awards.map((a) => ({
        src: a.image,
        kicker: `${a.index} / ${a.category}`,
        title: a.title,
        sub: `${a.issuer} · ${a.year}`,
        desc: a.detail
      }));

      awardsGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.award-card');
        if (!card) return;
        openLightbox(mappedAwards, Number(card.dataset.awardIdx));
      });
    }

    const galleryMasonry = document.getElementById('gallery-masonry');
    if (galleryMasonry) {
      galleryMasonry.innerHTML = DATA.gallery.map((frame, idx) => `
        <button type="button" class="gallery-frame" data-gallery-idx="${idx}" aria-label="View photograph: ${escapeHtml(frame.title)}">
          <img src="${escapeHtml(frame.src)}" alt="${escapeHtml(frame.title)} — ${escapeHtml(frame.caption)}" loading="lazy">
          <span class="gallery-frame__caption">
            <span>
              <span class="gallery-frame__spec" style="display:block;">FRAME ${escapeHtml(frame.index)} · ${escapeHtml(frame.spec)}</span>
              <span class="gallery-frame__title">${escapeHtml(frame.title)}</span>
            </span>
            ${ICONS.expand}
          </span>
        </button>
      `).join('');

      const mappedGallery = DATA.gallery.map((g) => ({
        src: g.src,
        kicker: `FRAME ${g.index} / PHOTOGRAPHY`,
        title: g.title,
        sub: g.spec,
        desc: g.caption
      }));

      galleryMasonry.addEventListener('click', (e) => {
        const frame = e.target.closest('.gallery-frame');
        if (!frame) return;
        openLightbox(mappedGallery, Number(frame.dataset.galleryIdx));
      });
    }

    const dialog = document.getElementById('lightbox');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    if (closeBtn && dialog) closeBtn.addEventListener('click', () => dialog.close());
    if (prevBtn) prevBtn.addEventListener('click', () => stepLightbox(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepLightbox(1));

    if (dialog) {
      // Close on backdrop click
      dialog.addEventListener('click', (e) => {
        if (e.target === dialog) dialog.close();
      });

      dialog.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepLightbox(-1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepLightbox(1);
        }
      });
    }
  }

  // ------------------------------------------------------------------------
  // 4. SCROLL-SPY NAVIGATION & MOBILE DRAWER
  // ------------------------------------------------------------------------
  function initNavigation() {
    const navLinks = Array.from(document.querySelectorAll('.site-nav__link'));
    const sections = navLinks
      .map((link) => document.getElementById(link.dataset.navTarget))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((lnk) => {
                lnk.classList.toggle('is-active', lnk.dataset.navTarget === id);
              });
            }
          });
        },
        { rootMargin: '-38% 0px -50% 0px', threshold: 0.01 }
      );
      sections.forEach((sec) => observer.observe(sec));
    }

    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (toggle && drawer) {
      const setDrawer = (open) => {
        drawer.classList.toggle('is-open', open);
        drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      };

      toggle.addEventListener('click', () => {
        setDrawer(!drawer.classList.contains('is-open'));
      });

      drawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => setDrawer(false));
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          setDrawer(false);
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderPortrait();
    renderCoreValues();
    renderSkills();
    renderAcademics();
    renderProjects();
    renderLeadership();
    renderWorkshops();
    renderVision();
    initScreeningRoom();
    renderAwardsAndGallery();
    initNavigation();
  });
})();
