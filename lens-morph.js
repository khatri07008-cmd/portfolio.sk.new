/* ==========================================================================
   GSAP 3 + SCROLLTRIGGER CHOREOGRAPHY
   Stage 1 (0–50%):   9-Blade Cinema Lens Aperture Opening
   Stage 2 (50–82%):  Editorial Split Hero Reveal & Sticky Nav Entry
   Stage 3 (82–100%): Lens Shrink, Translate & Morph to Docked Sony Alpha Camera
   ========================================================================== */

(function () {
  'use strict';

  function revealFallbackImmediate() {
    const heroContent = document.getElementById('hero-content');
    const lensStage = document.getElementById('lens-stage');
    const scrollPrompt = document.getElementById('scroll-prompt');
    const sonyDock = document.getElementById('sony-dock');
    const siteNav = document.getElementById('site-nav');

    if (lensStage) lensStage.style.display = 'none';
    if (scrollPrompt) scrollPrompt.style.display = 'none';
    if (heroContent) {
      heroContent.style.opacity = '1';
      heroContent.style.transform = 'none';
    }
    if (sonyDock) {
      sonyDock.style.opacity = '1';
      sonyDock.style.transform = window.innerWidth <= 600 ? 'translateX(-50%) scale(1)' : 'none';
      sonyDock.classList.add('is-interactive');
    }
    if (siteNav) siteNav.classList.add('is-visible');
  }

  function initLensChoreography() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      revealFallbackImmediate();
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    const heroStage = document.getElementById('hero-stage');
    const lensRig = document.getElementById('lens-rig');
    const lensOuterBarrel = document.getElementById('lens-outer-barrel');
    const lensInnerRing = document.getElementById('lens-inner-ring');
    const bladesGroup = document.getElementById('lens-blades-group');
    const blades = gsap.utils.toArray('.aperture-blade');
    const centerDot = document.querySelector('.lens-center-dot');
    const scrollPrompt = document.getElementById('scroll-prompt');
    const hudCorners = gsap.utils.toArray('.hero-hud-corner');
    const heroContent = document.getElementById('hero-content');
    const sonyDock = document.getElementById('sony-dock');
    const siteNav = document.getElementById('site-nav');

    if (!heroStage || !lensRig || !heroContent || !sonyDock) {
      revealFallbackImmediate();
      return;
    }

    // Helper: Calculate vector from center of lens-rig to center of sony-dock target
    function getDockDelta() {
      const stageRect = heroStage.getBoundingClientRect();
      const dockRect = sonyDock.getBoundingClientRect();
      const stageCx = stageRect.left + stageRect.width / 2;
      const stageCy = stageRect.top + stageRect.height / 2;
      const dockCx = dockRect.left + dockRect.width / 2;
      const dockCy = dockRect.top + dockRect.height / 2;
      return {
        x: dockCx - stageCx,
        y: dockCy - stageCy
      };
    }

    // Set initial optical state
    gsap.set(heroContent, { opacity: 0, scale: 0.94 });
    gsap.set(sonyDock, {
      opacity: 0,
      scale: 0.4,
      xPercent: window.innerWidth <= 600 ? -50 : 0
    });

    // Normalized 10-second timeline scrubbed across 160vh scroll (total stage = 260vh)
    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      scrollTrigger: {
        trigger: '#hero-stage',
        start: 'top top',
        end: '+=160%',
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (siteNav) {
            siteNav.classList.toggle('is-visible', p >= 0.48);
          }
          sonyDock.classList.toggle('is-interactive', p >= 0.88);
        }
      }
    });

    // ----------------------------------------------------------------------
    // STAGE 1 (0.0 -> 5.0 = 0% to 50% scroll): Open 9-Blade Aperture & Scale Lens
    // ----------------------------------------------------------------------
    tl.to(scrollPrompt, { opacity: 0, y: -14, duration: 0.8 }, 0)
      .to(centerDot, { opacity: 0, scale: 2.2, svgOrigin: '250 250', duration: 1.0 }, 0)
      .to(bladesGroup, { rotation: 38, svgOrigin: '250 250', duration: 4.5 }, 0.2)
      .to(blades, {
        rotation: 46,
        scale: 1.55,
        opacity: 0,
        svgOrigin: '250 250',
        duration: 4.2,
        stagger: 0.03
      }, 0.25)
      .to([lensOuterBarrel, lensInnerRing], {
        scale: 1.38,
        svgOrigin: '250 250',
        duration: 4.6
      }, 0.3)
      .to(hudCorners, { opacity: 0, duration: 1.4 }, 3.4);

    // ----------------------------------------------------------------------
    // STAGE 2 (5.0 -> 8.2 = 50% to 82% scroll): Split Hero Reveal
    // ----------------------------------------------------------------------
    tl.to(heroContent, {
        opacity: 1,
        scale: 1,
        duration: 2.8,
        ease: 'power3.out'
      }, 4.7)
      .to(lensRig, {
        opacity: 0.28,
        duration: 2.2
      }, 5.2);

    // ----------------------------------------------------------------------
    // STAGE 3 (8.2 -> 10.0 = 82% to 100% scroll): Shrink, Dock & Morph to Sony Alpha
    // ----------------------------------------------------------------------
    tl.to(lensRig, {
        x: () => getDockDelta().x,
        y: () => getDockDelta().y,
        scale: 0.16,
        rotation: 90,
        opacity: 0,
        duration: 1.8,
        ease: 'power2.inOut'
      }, 8.1)
      .to(sonyDock, {
        opacity: 1,
        scale: 1,
        xPercent: () => (window.innerWidth <= 600 ? -50 : 0),
        duration: 1.4,
        ease: 'back.out(1.4)'
      }, 8.5);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initLensChoreography();

    const sonyBtn = document.getElementById('sony-dock-btn');
    const filmsSection = document.getElementById('films');
    if (sonyBtn && filmsSection) {
      sonyBtn.addEventListener('click', () => {
        filmsSection.scrollIntoView({ behavior: 'smooth' });
      });
    }
  });
})();
