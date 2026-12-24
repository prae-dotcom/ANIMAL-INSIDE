/* =========================================================
   ANIMAL INSIDE — Vintage Soft Blue Edition
   Shared Script: js/main.js (v3 — Visual FX + Shared Utilities)
   ใช้ร่วมกันได้ทุกหน้า (index.html, about.html, quiz.html, result.html)
   วางไฟล์นี้ทับที่ js/main.js ได้เลย
   ========================================================= */

(() => {
  'use strict';

  const STORAGE_KEY = 'animalInsideResult';
  const ANIMAL_ORDER = ['fox', 'owl', 'wolf', 'dolphin', 'elephant', 'cat', 'raven', 'deer'];

  const prefersReducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const isFinePointer = () =>
    Boolean(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);

  const isResultPage = () => document.body.classList.contains('result-page');
  const isAboutPage = () => document.body.classList.contains('about-page');
  const isArchiveMode = () => document.body.classList.contains('is-archive-mode');

  /* ---------------------------------------------------------
     0. ฉีดสไตล์เอฟเฟกต์ (Vintage Soft Blue) อัตโนมัติ
        - แยกคลาสขึ้นต้นด้วย .ai- เพื่อไม่ให้ชนกับสไตล์เดิม
        - ไม่ยุ่งกับ .site-header, ไม่ใส่แถบ progress และไม่มีปุ่มวงกลม #ai-back-to-top
     --------------------------------------------------------- */
  function injectEffectStyles() {
    if (document.getElementById('ai-fx-styles')) return;

    const style = document.createElement('style');
    style.id = 'ai-fx-styles';
    style.textContent = `
      /* แก้ overflow-x: hidden ทั้ง 4 หน้า */
      @supports (overflow-x: clip) {
        body.home-page,
        body.about-page,
        body.quiz-page,
        body.result-page {
          overflow-x: clip !important;
        }
      }

      /* 1. เฟดนุ่ม ๆ ตอนเปิด/เปลี่ยนหน้า */
      body.ai-page-leaving {
        opacity: 0;
        transform: translateY(-6px);
        transition: opacity 0.24s ease, transform 0.24s ease;
        pointer-events: none;
      }

      @keyframes aiPageArrive {
        from {
          opacity: 0.01;
          transform: translateY(6px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      body.ai-page-enter > main,
      body.ai-page-enter > .site-footer {
        animation: aiPageArrive 0.48s cubic-bezier(0.22, 1, 0.36, 1) both;
      }

      /* 2. Scroll Reveal ที่เห็นชัดและละมุน */
      .ai-reveal {
        opacity: 0;
        transform: translateY(30px) scale(0.985);
        transition:
          opacity 0.68s cubic-bezier(0.22, 1, 0.36, 1),
          transform 0.68s cubic-bezier(0.22, 1, 0.36, 1);
        transition-delay: var(--ai-delay, 0ms);
        will-change: opacity, transform;
      }

      .ai-reveal.ai-reveal-in {
        opacity: 1;
        transform: translateY(0) scale(1);
      }

      /* 3. บรรยากาศเมืองสีน้ำเงิน: ละอองดาว & แสงจันทร์ตามเมาส์ */
      #ai-ambient-layer {
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: 0;
        overflow: hidden;
      }

      .ai-mote {
        position: absolute;
        border-radius: 50%;
        opacity: 0;
        animation: aiMoteDrift var(--mote-dur, 14s) ease-in-out var(--mote-delay, 0s) infinite;
        will-change: transform, opacity;
      }

      @keyframes aiMoteDrift {
        0% {
          opacity: 0;
          transform: translate3d(0, 18px, 0) scale(0.8);
        }
        20% {
          opacity: var(--mote-op, 0.45);
        }
        55% {
          transform: translate3d(var(--mote-dx, 14px), -28px, 0) scale(1.1);
        }
        80% {
          opacity: var(--mote-op, 0.45);
        }
        100% {
          opacity: 0;
          transform: translate3d(calc(var(--mote-dx, 14px) * -0.5), -68px, 0) scale(0.85);
        }
      }

      #ai-cursor-aura {
        position: fixed;
        top: 0;
        left: 0;
        width: 300px;
        height: 300px;
        border-radius: 50%;
        pointer-events: none;
        z-index: 0;
        background: radial-gradient(
          circle,
          rgba(142, 164, 188, 0.19) 0%,
          rgba(147, 166, 138, 0.08) 42%,
          rgba(245, 243, 237, 0) 72%
        );
        transform: translate3d(-999px, -999px, 0);
        opacity: 0;
        transition: opacity 0.4s ease;
        will-change: transform, opacity;
      }

      #ai-cursor-aura.is-active {
        opacity: 1;
      }

      /* 4. การ์ดสัตว์ + Pillar + Step: 3D Tilt, แสงกวาด & Ripple */
      .creature-card,
      .ab-pillar,
      .ab-step,
      .btn-quiz {
        position: relative;
        overflow: hidden;
      }

      .creature-card.ai-tilting {
        transition:
          transform 0.09s ease-out,
          box-shadow 0.25s ease,
          border-color 0.25s ease !important;
        border-color: rgba(82, 109, 139, 0.72);
        box-shadow: 0 18px 36px rgba(38, 59, 86, 0.13);
        z-index: 2;
      }

      .ai-card-sheen {
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: 0;
        border-radius: inherit;
        background: radial-gradient(
          260px circle at var(--mx, 50%) var(--my, 50%),
          rgba(142, 164, 188, 0.22),
          rgba(238, 242, 236, 0.10) 40%,
          transparent 72%
        );
        transition: opacity 0.28s ease;
      }

      .creature-card:hover .ai-card-sheen,
      .ab-pillar:hover .ai-card-sheen,
      .ab-step:hover .ai-card-sheen {
        opacity: 1;
      }

      .creature-card .creature-frame {
        transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease;
      }

      .creature-card:hover .creature-frame {
        transform: translateY(-2px) rotate(-2deg) scale(1.045);
        box-shadow: 0 10px 20px rgba(38, 59, 86, 0.11);
      }

      .ab-pillar,
      .ab-step {
        transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease, border-color 0.28s ease;
      }

      .ab-pillar:hover,
      .ab-step:hover {
        transform: translateY(-4px);
        box-shadow: 0 12px 24px rgba(38, 59, 86, 0.08);
        border-color: rgba(82, 109, 139, 0.48);
      }

      /* ประกายหมึก/หมอกตอนคลิกการ์ดหรือปุ่ม */
      .ai-ripple {
        position: absolute;
        border-radius: 50%;
        pointer-events: none;
        transform: translate(-50%, -50%) scale(0);
        background: radial-gradient(circle, rgba(142, 164, 188, 0.36) 0%, rgba(124, 146, 129, 0.14) 60%, transparent 100%);
        animation: aiRippleWave 0.62s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }

      @keyframes aiRippleWave {
        to {
          transform: translate(-50%, -50%) scale(1);
          opacity: 0;
        }
      }

      /* ประกายดาว ✦ ขยับนุ่ม ๆ ตอน Parallax */
      .ab-sparkle,
      .ab-blob,
      .ql-sparkle,
      .res-sparkle,
      .decor-blob,
      .res-blob {
        will-change: transform;
      }

      /* รองรับโหมดลดการเคลื่อนไหวของระบบ */
      @media (prefers-reduced-motion: reduce) {
        body.ai-page-enter > main,
        body.ai-page-enter > .site-footer,
        body.ai-page-leaving,
        .ai-mote,
        .ai-ripple {
          animation: none !important;
          transition: none !important;
        }

        .ai-reveal {
          opacity: 1 !important;
          transform: none !important;
          transition: none !important;
        }

        #ai-cursor-aura {
          display: none !important;
        }
      }
    `;

    document.head.appendChild(style);
  }

  /* ---------------------------------------------------------
     1. Utilities สำหรับจัดการข้อมูลผลลัพธ์ (localStorage)
        รองรับโครงสร้างเดียวกับ result.html ครบทุกฟังก์ชัน
     --------------------------------------------------------- */
  function isValidAnimal(key) {
    return typeof key === 'string' && ANIMAL_ORDER.includes(key);
  }

  function normalizeScores(rawScores) {
    const scores = {};
    ANIMAL_ORDER.forEach((key) => {
      const value = Number(rawScores && rawScores[key]);
      scores[key] = Number.isFinite(value) && value > 0 ? value : 0;
    });
    return scores;
  }

  function findRunnerUp(scoresObj, activeKey) {
    const normalized = normalizeScores(scoresObj);
    const candidates = ANIMAL_ORDER
      .filter((key) => key !== activeKey)
      .sort((a, b) => {
        if (normalized[b] !== normalized[a]) {
          return normalized[b] - normalized[a];
        }
        return ANIMAL_ORDER.indexOf(a) - ANIMAL_ORDER.indexOf(b);
      });
    return candidates[0] || null;
  }

  // แปลงคะแนนดิบเป็นเปอร์เซ็นต์ด้วย Largest Remainder Method ให้ผลรวมเท่ากับ 100%
  function calculatePercentages(scoresObj, activeKey) {
    const normalized = normalizeScores(scoresObj);
    const items = ANIMAL_ORDER.map((key, orderIndex) => ({
      key,
      orderIndex,
      score: normalized[key]
    }));

    const totalScore = items.reduce((sum, item) => sum + item.score, 0);
    if (totalScore <= 0) {
      return items.map((item) => ({ ...item, percent: 0 }));
    }

    const withBase = items.map((item) => {
      const exact = (item.score / totalScore) * 100;
      const base = Math.floor(exact + 1e-9);
      return {
        ...item,
        percent: base,
        remainder: Math.max(0, exact - base)
      };
    });

    const baseSum = withBase.reduce((sum, item) => sum + item.percent, 0);
    const remaining = 100 - baseSum;

    if (remaining > 0) {
      const sortedForRemainder = [...withBase].sort((a, b) => {
        if (Math.abs(b.remainder - a.remainder) > 1e-9) {
          return b.remainder - a.remainder;
        }
        if (a.key === activeKey && b.key !== activeKey) return -1;
        if (b.key === activeKey && a.key !== activeKey) return 1;
        if (b.score !== a.score) return b.score - a.score;
        return a.orderIndex - b.orderIndex;
      });

      for (let i = 0; i < remaining; i += 1) {
        sortedForRemainder[i].percent += 1;
      }
    }

    return withBase
      .map(({ remainder, ...rest }) => rest)
      .sort((a, b) => {
        if (b.percent !== a.percent) return b.percent - a.percent;
        if (a.key === activeKey && b.key !== activeKey) return -1;
        if (b.key === activeKey && a.key !== activeKey) return 1;
        if (b.score !== a.score) return b.score - a.score;
        return a.orderIndex - b.orderIndex;
      });
  }

  function getSavedResult() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !isValidAnimal(parsed.animal)) return null;
      return parsed;
    } catch (err) {
      return null;
    }
  }

  function saveResult(payload) {
    if (!payload || !isValidAnimal(payload.animal)) return null;

    const scores = normalizeScores(payload.scores);
    const runnerUp =
      isValidAnimal(payload.runnerUp) && payload.runnerUp !== payload.animal
        ? payload.runnerUp
        : findRunnerUp(scores, payload.animal);

    const record = {
      animal: payload.animal,
      scores,
      runnerUp,
      savedAt: payload.savedAt || new Date().toISOString()
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
      return record;
    } catch (err) {
      return null;
    }
  }

  function clearSavedResult() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      return true;
    } catch (err) {
      return false;
    }
  }

  function buildResultUrl(animal, scoresObj) {
    if (!isValidAnimal(animal)) return 'result.html';
    const params = new URLSearchParams();
    params.set('animal', animal);

    if (scoresObj) {
      const normalized = normalizeScores(scoresObj);
      const sum = ANIMAL_ORDER.reduce((acc, key) => acc + normalized[key], 0);
      if (sum > 0) {
        const encoded = ANIMAL_ORDER
          .map((key) => Math.max(0, Math.round(normalized[key])))
          .join(',');
        params.set('s', encoded);
      }
    }

    return `result.html?${params.toString()}`;
  }

  /* ---------------------------------------------------------
     2. ไฮไลต์เมนูนำทาง
     --------------------------------------------------------- */
  function initActiveNav() {
    const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
    if (navLinks.length === 0) return;

    const presetActive = navLinks.find((link) => link.classList.contains('active'));
    if (presetActive) {
      presetActive.setAttribute('aria-current', 'page');
      return;
    }

    const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const matched = navLinks.find((link) => {
      const href = (link.getAttribute('href') || '').split('?')[0].split('#')[0].toLowerCase();
      return href === currentFile || (currentFile === '' && href === 'index.html');
    });

    if (matched) {
      matched.classList.add('active');
      matched.setAttribute('aria-current', 'page');
    }
  }

  /* ---------------------------------------------------------
     3. Scroll Reveal แบบนุ่มนวลเห็นชัด (Staggered Floating Up)
        - ไม่ปล่อยให้การ์ดค้าง opacity: 0 ไม่ว่าผู้ใช้จะเลื่อนเร็วแค่ไหน
     --------------------------------------------------------- */
  function initScrollReveal() {
    const selectors = [
      '.ab-pillar',
      '.ab-step',
      '.creatures-header',
      '.creature-card',
      '.about-note-box',
      '.about-cta-section',
      '.hero-frame',
      '.hero-cta',
      '.hero-intro',
      '.res-duo-grid .res-mini-panel',
      '.res-subcard',
      '.res-chart-wrap',
      '[data-reveal]'
    ];

    const targets = Array.from(document.querySelectorAll(selectors.join(',')));
    if (targets.length === 0) return;

    if (prefersReducedMotion()) {
      targets.forEach((el) => {
        el.classList.remove('ai-reveal');
        el.classList.add('ai-reveal-in');
      });
      return;
    }

    const pending = new Set();

    const finishReveal = (el) => {
      if (el.dataset.aiRevealed === 'true') return;
      el.dataset.aiRevealed = 'true';
      pending.delete(el);
      el.classList.add('ai-reveal-in');

      const delayMs = parseFloat(el.style.getPropertyValue('--ai-delay')) || 0;
      window.setTimeout(() => {
        el.classList.remove('ai-reveal', 'ai-reveal-in');
        el.style.removeProperty('--ai-delay');
      }, 740 + delayMs);
    };

    const foldLine = window.innerHeight * 0.96;

    targets.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0) return;

      const isInitiallyVisible = rect.top <= foldLine;
      el.classList.add('ai-reveal');

      if (isInitiallyVisible) {
        const stagger = Math.min(idx % 6, 5) * 65;
        el.style.setProperty('--ai-delay', `${stagger}ms`);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => finishReveal(el));
        });
      } else {
        pending.add(el);
      }
    });

    if (pending.size === 0) return;

    let observer = null;
    if (typeof window.IntersectionObserver === 'function') {
      observer = new window.IntersectionObserver(
        (entries) => {
          let batch = 0;
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const delay = Math.min(batch * 80, 320);
            el.style.setProperty('--ai-delay', `${delay}ms`);
            finishReveal(el);
            observer.unobserve(el);
            batch += 1;
          });
        },
        {
          threshold: 0.08,
          rootMargin: '0px 0px -30px 0px'
        }
      );

      pending.forEach((el) => observer.observe(el));
    }

    const sweepVisible = () => {
      const limit = window.innerHeight * 0.95;
      let batch = 0;
      Array.from(pending).forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= limit) {
          el.style.setProperty('--ai-delay', `${Math.min(batch * 65, 240)}ms`);
          finishReveal(el);
          if (observer) observer.unobserve(el);
          batch += 1;
        }
      });
    };

    window.addEventListener('scroll', sweepVisible, { passive: true });
    window.addEventListener('resize', sweepVisible, { passive: true });
    window.addEventListener('pageshow', () => {
      Array.from(pending).forEach((el) => {
        if (observer) observer.unobserve(el);
        finishReveal(el);
      });
    });
  }

  /* ---------------------------------------------------------
     4. บรรยากาศเมืองสีน้ำเงิน: Parallax ✦ + ละอองดาว + Cursor Aura
     --------------------------------------------------------- */
  function initAtmosphereFX() {
    if (prefersReducedMotion()) return;

    if (!document.getElementById('ai-ambient-layer')) {
      const layer = document.createElement('div');
      layer.id = 'ai-ambient-layer';
      layer.setAttribute('aria-hidden', 'true');

      const colors = ['#8EA4BC', '#93A68A', '#7C9281', '#A6BACF', '#B8C5B1'];
      const moteConfigs = [
        { left: '8%',  top: '28%', size: 5, dur: 13, delay: 0,   dx: 14,  op: 0.42 },
        { left: '16%', top: '68%', size: 4, dur: 15, delay: 2.2, dx: -16, op: 0.36 },
        { left: '24%', top: '86%', size: 6, dur: 17, delay: 4.1, dx: 18,  op: 0.32 },
        { left: '37%', top: '92%', size: 4, dur: 14, delay: 1.5, dx: -12, op: 0.38 },
        { left: '52%', top: '80%', size: 5, dur: 16, delay: 5.0, dx: 16,  op: 0.30 },
        { left: '66%', top: '94%', size: 4, dur: 13, delay: 3.1, dx: -14, op: 0.40 },
        { left: '78%', top: '74%', size: 6, dur: 18, delay: 0.8, dx: -18, op: 0.34 },
        { left: '87%', top: '42%', size: 5, dur: 15, delay: 6.2, dx: -12, op: 0.44 },
        { left: '92%', top: '84%', size: 4, dur: 12, delay: 2.8, dx: -16, op: 0.38 },
        { left: '12%', top: '52%', size: 3, dur: 11, delay: 7.1, dx: 10,  op: 0.46 }
      ];

      moteConfigs.forEach((cfg, i) => {
        const dot = document.createElement('span');
        dot.className = 'ai-mote';
        dot.style.left = cfg.left;
        dot.style.top = cfg.top;
        dot.style.width = `${cfg.size}px`;
        dot.style.height = `${cfg.size}px`;
        dot.style.backgroundColor = colors[i % colors.length];
        dot.style.boxShadow = `0 0 ${cfg.size * 2.2}px ${colors[i % colors.length]}`;
        dot.style.setProperty('--mote-dur', `${cfg.dur}s`);
        dot.style.setProperty('--mote-delay', `${cfg.delay}s`);
        dot.style.setProperty('--mote-dx', `${cfg.dx}px`);
        dot.style.setProperty('--mote-op', String(cfg.op));
        layer.appendChild(dot);
      });

      document.body.prepend(layer);
    }

    const sparkles = Array.from(document.querySelectorAll('.ab-sparkle, .ql-sparkle, .res-sparkle'));
    const blobs = Array.from(document.querySelectorAll('.ab-blob, .decor-blob, .res-blob'));

    let aura = null;
    if (isFinePointer()) {
      aura = document.getElementById('ai-cursor-aura');
      if (!aura) {
        aura = document.createElement('div');
        aura.id = 'ai-cursor-aura';
        aura.setAttribute('aria-hidden', 'true');
        document.body.prepend(aura);
      }
    }

    let targetMx = window.innerWidth * 0.5;
    let targetMy = window.innerHeight * 0.5;
    let curMx = targetMx;
    let curMy = targetMy;
    let pointerActive = false;
    let rafId = null;

    const tick = () => {
      curMx += (targetMx - curMx) * 0.1;
      curMy += (targetMy - curMy) * 0.1;

      const nx = (curMx / Math.max(window.innerWidth, 1)) - 0.5;
      const ny = (curMy / Math.max(window.innerHeight, 1)) - 0.5;
      const sy = window.scrollY || 0;

      sparkles.forEach((el, idx) => {
        const depth = (idx % 3) + 1;
        const moveX = nx * (18 + depth * 12) * (idx % 2 === 0 ? 1 : -1);
        const moveY = ny * (14 + depth * 10) - (sy * (0.04 + depth * 0.025));
        const rot = nx * (16 + depth * 6) + sy * 0.02 * (idx % 2 === 0 ? 1 : -1);
        el.style.transform = `translate3d(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
      });

      blobs.forEach((el, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1;
        const bx = nx * 16 * dir;
        const by = ny * 12 * dir + sy * 0.03 * dir;
        el.style.transform = `translate3d(${bx.toFixed(1)}px, ${by.toFixed(1)}px, 0)`;
      });

      if (aura) {
        aura.style.transform = `translate3d(${(curMx - 150).toFixed(1)}px, ${(curMy - 150).toFixed(1)}px, 0)`;
      }

      const delta = Math.abs(targetMx - curMx) + Math.abs(targetMy - curMy);
      if (delta > 0.35 || pointerActive) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if (isFinePointer()) {
      document.addEventListener(
        'pointermove',
        (event) => {
          targetMx = event.clientX;
          targetMy = event.clientY;
          if (!pointerActive && aura) {
            pointerActive = true;
            aura.classList.add('is-active');
          }
          scheduleTick();
        },
        { passive: true }
      );

      document.addEventListener('pointerleave', () => {
        pointerActive = false;
        if (aura) aura.classList.remove('is-active');
      });
    }

    window.addEventListener('scroll', scheduleTick, { passive: true });
    scheduleTick();
  }

  /* ---------------------------------------------------------
     5. ลูกเล่นการ์ด & ปุ่ม: 3D Tilt + แสงกวาดตามเมาส์ + Ripple
     --------------------------------------------------------- */
  function initCardInteractions() {
    const sheenTargets = Array.from(
      document.querySelectorAll('.creature-card, .ab-pillar, .ab-step')
    );

    sheenTargets.forEach((card) => {
      if (!card.querySelector('.ai-card-sheen')) {
        const sheen = document.createElement('span');
        sheen.className = 'ai-card-sheen';
        sheen.setAttribute('aria-hidden', 'true');
        card.appendChild(sheen);
      }

      if (isFinePointer() && !prefersReducedMotion()) {
        const isCreature = card.classList.contains('creature-card');

        card.addEventListener('pointermove', (event) => {
          const rect = card.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          card.style.setProperty('--mx', `${x.toFixed(1)}px`);
          card.style.setProperty('--my', `${y.toFixed(1)}px`);

          if (isCreature) {
            const rx = ((y / Math.max(rect.height, 1)) - 0.5) * -8;
            const ry = ((x / Math.max(rect.width, 1)) - 0.5) * 9;
            card.classList.add('ai-tilting');
            card.style.transform = `perspective(920px) translateY(-5px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
          }
        });

        card.addEventListener('pointerleave', () => {
          card.classList.remove('ai-tilting');
          if (isCreature) {
            card.style.transform = '';
          }
        });
      }
    });

    if (!prefersReducedMotion()) {
      document.addEventListener('pointerdown', (event) => {
        const target = event.target.closest('.creature-card, .btn-quiz');
        if (!target) return;

        const rect = target.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 1.45;
        const ripple = document.createElement('span');
        ripple.className = 'ai-ripple';
        ripple.setAttribute('aria-hidden', 'true');
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${event.clientX - rect.left}px`;
        ripple.style.top = `${event.clientY - rect.top}px`;

        target.appendChild(ripple);
        window.setTimeout(() => ripple.remove(), 660);
      });
    }
  }

  /* ---------------------------------------------------------
     6. เอฟเฟกต์เฟดเปลี่ยนหน้า
     --------------------------------------------------------- */
  function initPageTransitions() {
    if (prefersReducedMotion()) return;

    if (!isArchiveMode()) {
      document.body.classList.add('ai-page-enter');
      window.setTimeout(() => {
        document.body.classList.remove('ai-page-enter');
      }, 650);
    }

    window.addEventListener('pageshow', () => {
      document.body.classList.remove('ai-page-leaving');
    });

    document.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target.closest('a[href]');
      if (!link) return;
      if (link.hasAttribute('download') || link.target === '_blank') return;

      const rawHref = link.getAttribute('href') || '';
      if (
        !rawHref ||
        rawHref.startsWith('#') ||
        rawHref.startsWith('mailto:') ||
        rawHref.startsWith('tel:') ||
        rawHref.startsWith('javascript:')
      ) {
        return;
      }

      let destUrl = null;
      try {
        destUrl = new URL(link.href, window.location.href);
      } catch (err) {
        return;
      }

      if (destUrl.origin !== window.location.origin) return;
      if (destUrl.pathname === window.location.pathname && destUrl.search === window.location.search) {
        return;
      }

      event.preventDefault();
      document.body.classList.add('ai-page-leaving');
      window.setTimeout(() => {
        window.location.href = destUrl.href;
      }, 220);
    });
  }

  /* ---------------------------------------------------------
     7. Smooth Anchor, ลิงก์ดูผลลัพธ์ล่าสุด และปีลิขสิทธิ์
     --------------------------------------------------------- */
  function initSmoothAnchors() {
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;

      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;

      let target = null;
      try {
        target = document.querySelector(hash);
      } catch (err) {
        return;
      }
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start'
      });

      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', hash);
      }
    });
  }

  function initSavedResultLinks() {
    const saved = getSavedResult();

    document.querySelectorAll('[data-show-if-result]').forEach((el) => {
      el.hidden = !saved;
    });

    if (!saved) return;

    const url = buildResultUrl(saved.animal);
    document.querySelectorAll('[data-last-result-link]').forEach((link) => {
      link.setAttribute('href', url);
    });
  }

  function initFooterYear() {
    const currentYear = new Date().getFullYear();

    document.querySelectorAll('[data-year]').forEach((el) => {
      el.textContent = String(currentYear);
    });

    document.querySelectorAll('.site-footer p').forEach((p) => {
      const text = p.textContent || '';
      const match = text.match(/©\s*(\d{4})/);
      if (!match) return;
      const shownYear = Number(match[1]);
      if (currentYear > shownYear) {
        p.textContent = text.replace(match[0], `© ${currentYear}`);
      }
    });
  }

  /* ---------------------------------------------------------
     Expose Helper กลางให้ quiz.html และหน้าอื่นเรียกใช้ได้ทันที
     --------------------------------------------------------- */
  window.AnimalInside = Object.freeze({
    STORAGE_KEY,
    ANIMAL_ORDER: Object.freeze([...ANIMAL_ORDER]),
    isValidAnimal,
    normalizeScores,
    findRunnerUp,
    calculatePercentages,
    getSavedResult,
    saveResult,
    clearSavedResult,
    buildResultUrl,
    hasSavedResult: () => Boolean(getSavedResult())
  });

  function init() {
    injectEffectStyles();
    initActiveNav();
    initScrollReveal();
    initAtmosphereFX();
    initCardInteractions();
    initPageTransitions();
    initSmoothAnchors();
    initSavedResultLinks();
    initFooterYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();