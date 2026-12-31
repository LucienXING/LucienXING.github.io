/* 邢皓 Lucien XING — personal website interactions */
(() => {
  'use strict';

  const root = document.documentElement;
  const header = document.querySelector('.site-header');

  /* ---------- header state ---------- */
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile nav ---------- */
  const menuBtn = document.querySelector('.menu-toggle');
  const nav = document.getElementById('main-nav');
  const setNav = (open) => {
    document.body.classList.toggle('nav-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  };
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => setNav(!document.body.classList.contains('nav-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) setNav(false);
    });
  }

  /* ---------- reveal on scroll ---------- */
  document.querySelectorAll('[data-stagger]').forEach((parent) => {
    [...parent.children].forEach((el, i) => el.style.setProperty('--d', `${i * 70}ms`));
  });

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- active nav link ---------- */
  const navLinks = [...document.querySelectorAll('.main-nav a')];
  const sections = [...document.querySelectorAll('main section[id]')];
  const setActive = (id) => navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`));
  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- language toggle ---------- */
  const langButtons = [...document.querySelectorAll('[data-set-lang]')];
  const metaDesc = document.querySelector('meta[name="description"]');
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDesc = document.querySelector('meta[property="og:description"]');
  const copy = {
    zh: {
      title: '邢皓 Lucien XING｜美声男高音 × AI 开发者',
      desc: '邢皓 Lucien XING，美声男高音。现就读于香港中文大学（深圳）音乐学院音乐表演专业（美声方向），同时修读人工智能学院 AI 开发方向课程。这里收录他的演出经历、获奖记录与影像。'
    },
    en: {
      title: 'Lucien XING — Tenor & AI Developer',
      desc: 'Xing Hao (Lucien Xing) is a tenor studying vocal performance at the School of Music, CUHK-Shenzhen, and exploring AI development. Performances, honors, and media.'
    }
  };
  const setLang = (lang, persist = true) => {
    const l = lang === 'en' ? 'en' : 'zh';
    root.dataset.lang = l;
    root.lang = l === 'zh' ? 'zh-CN' : 'en';
    langButtons.forEach((b) => {
      const on = b.dataset.setLang === l;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    document.title = copy[l].title;
    if (metaDesc) metaDesc.setAttribute('content', copy[l].desc);
    if (ogTitle) ogTitle.setAttribute('content', copy[l].title);
    if (ogDesc) ogDesc.setAttribute('content', copy[l].desc);
    if (persist) {
      try { localStorage.setItem('lx-lang', l); } catch (e) { /* ignore */ }
    }
  };
  let saved = null;
  try { saved = localStorage.getItem('lx-lang'); } catch (e) { /* ignore */ }
  setLang(saved === 'en' ? 'en' : 'zh', false);
  langButtons.forEach((b) => b.addEventListener('click', () => setLang(b.dataset.setLang)));

  /* ---------- video modal ---------- */
  const videoDialog = document.getElementById('video-dialog');
  const videoFrame = document.getElementById('video-frame');
  const videoSrc = 'https://player.bilibili.com/player.html?bvid=BV1842sz9EbH&page=1&high_quality=1&danmaku=0&autoplay=1';
  if (videoDialog && videoFrame) {
    document.querySelectorAll('[data-open-video]').forEach((btn) => {
      btn.addEventListener('click', () => {
        videoFrame.src = videoSrc;
        videoDialog.showModal();
      });
    });
    videoDialog.addEventListener('close', () => { videoFrame.removeAttribute('src'); });
    videoDialog.addEventListener('click', (e) => { if (e.target === videoDialog) videoDialog.close(); });
  }

  /* ---------- lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lightboxImg = lightbox.querySelector('img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    document.querySelectorAll('[data-lightbox]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const fig = btn.closest('figure');
        const img = fig.querySelector('img');
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.innerHTML = fig.querySelector('figcaption').innerHTML;
        lightbox.showModal();
      });
    });
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
  }

  /* ---------- generic dialog close ---------- */
  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dialog = btn.closest('dialog');
      if (dialog) dialog.close();
    });
  });
})();
