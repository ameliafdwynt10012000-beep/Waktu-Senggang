/* =========================================================
   WAKTU SENGGANG — VISUAL PROTOTYPE INTERACTIONS
   Pure Vanilla JS
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-cta');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  // 1. Dynamic Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Active Navigation Highlight (Homepage anchor links only)
  const handleScroll = () => {
    const anchorLinks = Array.from(navLinks).filter((l) => (l.getAttribute('href') || '').startsWith('#'));
    if (anchorLinks.length === 0 || sections.length === 0) return;

    let currentId = 'home';
    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.getAttribute('id') || currentId;
      }
    });

    anchorLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 3. Mobile Navigation Drawer
  const setDrawerState = (open) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      setDrawerState(!mobileDrawer.classList.contains('open'));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerState(false));
    });
  }

  // 4. Scroll Reveal
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }

  // 5. Interactive Activity Pillars Catalog
  const pillarData = {
    create: {
      title: 'Create',
      badgeClass: 'bg-terracotta',
      img: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=900&q=80',
      alt: 'Workshop seni melukis dan kerajinan tangan',
      desc: 'Dari kelas cat air, merangkai bunga segar, hingga membuat kerajinan tanah liat. Kami menyediakan alat dan bahan agar kamu bisa langsung bereksperimen dengan warna dan bentuk.',
      examples: ['Watercolor Session', 'Flower Arranging', 'Clay & Craft']
    },
    move: {
      title: 'Move',
      badgeClass: 'bg-olive',
      img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80',
      alt: 'Perempuan berolahraga yoga dan pilates bersama',
      desc: 'Yoga pagi, mat pilates, dan jalan santai di ruang terbuka Situbondo. Kelas dirancang ramah pemula agar tubuh bergerak tanpa tekanan kompetisi.',
      examples: ['Morning Yoga', 'Mat Pilates', 'Outdoor Walk']
    },
    connect: {
      title: 'Connect',
      badgeClass: 'bg-purple',
      img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
      alt: 'Pertemuan hangat dan kolaborasi antar perempuan',
      desc: 'Piknik akhir pekan, tukar buku, dan kumpul santai untuk mengenal perempuan lain di Situbondo. Banyak kolaborasi dan pertemanan lahir dari meja ngobrol ini.',
      examples: ['Community Picnic', 'Book Swap', 'Local Collab']
    },
    grow: {
      title: 'Grow',
      badgeClass: 'bg-blue',
      img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
      alt: 'Sesi berbagi keterampilan dan pengembangan diri',
      desc: 'Sesi berbagi keterampilan praktis, journaling, dan diskusi ringan bersama narasumber lokal untuk menambah wawasan baru di luar rutinitas.',
      examples: ['Sharing Session', 'Skill Workshop', 'Journaling']
    }
  };

  const catalogItems = document.querySelectorAll('.catalog-item');
  const stageImg = document.getElementById('stage-img');
  const stageBadge = document.getElementById('stage-badge');
  const stageTitle = document.getElementById('stage-title');
  const stageDesc = document.getElementById('stage-desc');
  const stageExamples = document.getElementById('stage-examples');

  catalogItems.forEach((item) => {
    item.addEventListener('click', () => {
      const key = item.dataset.pillar;
      const data = pillarData[key];
      if (!data) return;

      catalogItems.forEach((btn) => {
        const isCurrent = btn === item;
        btn.classList.toggle('active', isCurrent);
        btn.setAttribute('aria-selected', String(isCurrent));
      });

      if (stageImg) {
        stageImg.src = data.img;
        stageImg.alt = data.alt;
      }
      if (stageBadge) {
        stageBadge.textContent = data.title;
        stageBadge.className = `stage-badge ${data.badgeClass}`;
      }
      if (stageTitle) stageTitle.textContent = data.title;
      if (stageDesc) stageDesc.textContent = data.desc;
      if (stageExamples) {
        stageExamples.innerHTML = data.examples.map((ex) => `<span>${ex}</span>`).join('');
      }
    });
  });

  // 6. Event Details Modal
  const eventModal = document.getElementById('event-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalMeta = document.getElementById('modal-meta');
  const modalDesc = document.getElementById('modal-desc');
  const modalJoinBtn = document.getElementById('modal-join-btn');
  const detailButtons = document.querySelectorAll('.event-details-btn');

  const closeEventModal = () => {
    if (!eventModal) return;
    eventModal.classList.remove('open');
    eventModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  detailButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!eventModal) return;
      const cat = btn.dataset.category || 'Create';
      modalCategory.textContent = cat;
      modalCategory.className = `cat-label cat-${cat.toLowerCase()}`;
      modalTitle.textContent = btn.dataset.title || '';
      modalMeta.textContent = `${btn.dataset.date || ''} · ${btn.dataset.location || ''}`;
      modalDesc.textContent = btn.dataset.desc || '';

      eventModal.classList.add('open');
      eventModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeEventModal);
  if (modalJoinBtn) modalJoinBtn.addEventListener('click', closeEventModal);
  if (eventModal) {
    eventModal.addEventListener('click', (e) => {
      if (e.target === eventModal) closeEventModal();
    });
  }

  // 7. Scrapbook & Masonry Gallery Lightbox
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const galleryItems = document.querySelectorAll('.scrap-frame, .masonry-card');

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  galleryItems.forEach((item) => {
    item.setAttribute('tabindex', '0');
    const openItem = () => {
      const img = item.querySelector('img');
      if (!img || !lightbox) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = item.dataset.caption || img.alt;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    item.addEventListener('click', openItem);
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openItem();
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // 8. Shared Category Filter Bars (Journal, Gallery, Events)
  const filterBars = document.querySelectorAll('.filter-bar');
  filterBars.forEach((bar) => {
    const targetSelector = bar.dataset.target;
    const buttons = bar.querySelectorAll('.filter-btn');
    const items = targetSelector ? document.querySelectorAll(targetSelector) : [];

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter || 'all';
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        items.forEach((item) => {
          const cat = item.dataset.category || '';
          const match = filter === 'all' || cat === filter;
          item.classList.toggle('is-hidden', !match);
        });
      });
    });
  });

  // 9. Journal Load More Interaction
  const loadMoreBtn = document.getElementById('load-more-btn');
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      const hiddenCards = document.querySelectorAll('.article-card.is-hidden-batch');
      hiddenCards.forEach((card) => card.classList.remove('is-hidden-batch', 'is-hidden'));
      loadMoreBtn.style.display = 'none';
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setDrawerState(false);
      closeEventModal();
      closeLightbox();
    }
  });
});
