/**
 * HOTEL OCEAN BLISS — DIGHA, WEST BENGAL
 * Pure Vanilla JavaScript (ES Module)
 * Minimalist visual resort experience: Scroll progress, hero & media parallax,
 * curtain/stagger scroll animations, animated room icons, booking modal,
 * gallery lightbox, guest reviews slider, and validated contact inquiry.
 */

// ============================================================================
// 1. CONCISE DATA CATALOGS
// ============================================================================

const ROOMS_DATA = [
  {
    id: 'ac-deluxe-room',
    category: 'deluxe',
    categoryLabel: 'Deluxe',
    name: 'AC Deluxe Room',
    occupancyLabel: '2 Guests',
    image: 'src/assets/images/ac_deluxe_room.jpg',
    alt: 'AC Deluxe Room with air conditioning, double bed, dressing mirror, and full-length curtains',
    amenities: [
      { icon: 'wifi', label: 'Wi-Fi' },
      { icon: 'ac', label: 'AC' },
      { icon: 'view', label: 'Balcony' },
      { icon: 'geyser', label: 'Geyser' },
      { icon: 'tv', label: 'TV' },
      { icon: 'service', label: '24*7 Room Service' },
    ],
  },
  {
    id: 'ac-super-deluxe-suite',
    category: 'deluxe',
    categoryLabel: 'Super Deluxe',
    name: 'AC Super Deluxe Suite',
    occupancyLabel: '2 Guests',
    image: 'src/assets/images/ac_super_deluxe_suite.jpg',
    alt: 'AC Super Deluxe Suite with tufted headboard, wood-paneled TV wall, and double bed',
    amenities: [
      { icon: 'wifi', label: 'Wi-Fi' },
      { icon: 'ac', label: 'AC' },
      { icon: 'view', label: 'Terrace' },
      { icon: 'geyser', label: 'Geyser' },
      { icon: 'tv', label: 'TV' },
      { icon: 'service', label: '24*7 Room Service' },
    ],
  },
  {
    id: 'deluxe-royal-suite',
    category: 'deluxe',
    categoryLabel: 'Royal Suite',
    name: 'Deluxe Royal Suite',
    occupancyLabel: '3 Guests',
    image: 'src/assets/images/deluxe_royal_suite.jpg',
    alt: 'Deluxe Royal Suite with air conditioning, wardrobe, wall-mounted TV, and double bed',
    amenities: [
      { icon: 'wifi', label: 'Wi-Fi' },
      { icon: 'ac', label: 'AC' },
      { icon: 'geyser', label: 'Geyser' },
      { icon: 'tv', label: 'TV' },
      { icon: 'service', label: '24*7 Room Service' },
    ],
  },
  {
    id: 'super-deluxe-sea-facing',
    category: 'sea-view',
    categoryLabel: 'Sea Facing',
    name: 'Super Deluxe Sea Facing',
    occupancyLabel: '3 Guests',
    image: 'src/assets/images/super_deluxe_sea_facing.jpg',
    alt: 'Super Deluxe Sea Facing room with wide curtained ocean-facing windows and double bed',
    amenities: [
      { icon: 'wifi', label: 'Wi-Fi' },
      { icon: 'ac', label: 'AC' },
      { icon: 'view', label: 'Sea View' },
      { icon: 'geyser', label: 'Geyser' },
      { icon: 'tv', label: 'TV' },
      { icon: 'service', label: '24*7 Room Service' },
    ],
  },
  {
    id: 'deluxe-royal-xl-room',
    category: 'penthouse',
    categoryLabel: 'Royal XL',
    name: 'Deluxe Royal XL Room',
    occupancyLabel: '4 Guests',
    image: 'src/assets/images/deluxe_royal_xl_room.jpg',
    alt: 'Deluxe Royal XL Room featuring spacious seating lounge with sofa, coffee table, and double bed',
    amenities: [
      { icon: 'wifi', label: 'Wi-Fi' },
      { icon: 'ac', label: 'AC' },
      { icon: 'geyser', label: 'Geyser' },
      { icon: 'tv', label: 'TV' },
      { icon: 'service', label: '24*7 Room Service' },
    ],
  },
  {
    id: 'ac-executive-room',
    category: 'deluxe',
    categoryLabel: 'Executive',
    name: 'AC Executive Room',
    occupancyLabel: '2 Guests',
    image: 'src/assets/images/room%20image%201.jpg',
    alt: 'AC Executive Room with split air conditioner, double bed, dressing mirror, and curtains',
    amenities: [
      { icon: 'wifi', label: 'Wi-Fi' },
      { icon: 'ac', label: 'AC' },
      { icon: 'view', label: 'Balcony' },
      { icon: 'geyser', label: 'Geyser' },
      { icon: 'tv', label: 'TV' },
      { icon: 'service', label: '24*7 Room Service' },
    ],
  },
];

const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    categories: ['rooms', 'landmarks'],
    categoryLabel: 'Hotel Ocean Bliss',
    title: 'Hotel Ocean Bliss Exterior',
    image: 'src/assets/images/hotel_ocean_bliss_exterior.jpg',
    alt: 'Hotel Ocean Bliss illuminated exterior facade at twilight',
    layoutClass: 'is-wide',
    objectPosition: 'center 48%',
  },
  {
    id: 'gal-2',
    categories: ['beach'],
    categoryLabel: 'Digha Beach',
    title: 'Golden Tide Shoreline',
    image: 'src/assets/images/digha_golden_waves_1796735830340.jpg',
    alt: 'Golden sunset waves rolling onto wet reflective sand at Digha Beach',
    layoutClass: '',
    objectPosition: 'center center',
  },
  {
    id: 'gal-3',
    categories: ['beach', 'landmarks'],
    categoryLabel: 'Digha Beach',
    title: 'Old Digha Beach Promenade',
    image: 'src/assets/images/digha_beach_promenade.jpg',
    alt: 'Aerial view of the Digha Sea Beach coastal promenade and Bay of Bengal shoreline',
    layoutClass: 'is-tall',
    objectPosition: 'center 38%',
  },
  {
    id: 'gal-4',
    categories: ['landmarks'],
    categoryLabel: 'Landmarks',
    title: 'Digha Jagannath Temple',
    image: 'src/assets/images/digha_jagannath_temple_day.jpg',
    alt: 'Digha Jagannath Temple complex in daylight with landscaped lawns',
    layoutClass: 'is-wide',
    objectPosition: 'center 52%',
  },
  {
    id: 'gal-5',
    categories: ['rooms'],
    categoryLabel: 'Rooms',
    title: 'Deluxe AC Room',
    image: 'src/assets/images/deluxe_ac_room.jpg',
    alt: 'Spacious Deluxe AC Room with air conditioning, warm lighting, and dressing mirror',
    layoutClass: '',
    objectPosition: 'center 55%',
  },
  {
    id: 'gal-6',
    categories: ['beach', 'rooms'],
    categoryLabel: 'Sea View',
    title: 'Balcony Bay View',
    image: 'src/assets/images/coastal_balcony_view.jpg',
    alt: 'Bay of Bengal sea view with palm trees seen from the hotel balcony',
    layoutClass: '',
    objectPosition: 'center 55%',
  },
];

// ============================================================================
// 2. STATE & HELPERS
// ============================================================================

const state = {
  galleryFilter: 'all',
  activeLightboxIndex: 0,
  filteredGallery: [...GALLERY_ITEMS],
};

/** @param {string} str */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * @param {string} title
 * @param {string} message
 */
function showToast(title, message) {
  const region = document.getElementById('toast-region');
  if (!region) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.innerHTML = `<span class="toast-title">${escapeHtml(title)}</span><span>${escapeHtml(message)}</span>`;
  region.appendChild(toast);

  window.setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'opacity 220ms ease, transform 220ms ease';
    window.setTimeout(() => toast.remove(), 240);
  }, 4200);
}

/** @param {string} type */
function getRoomMiniSvg(type) {
  switch (type) {
    case 'wifi':
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 12.55a11 11 0 0 1 14.08 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01" stroke-linecap="round"/></svg>`;
    case 'ac':
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" stroke-linecap="round"/></svg>`;
    case 'view':
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 16c2.2-1.5 4.4-1.5 6.6 0s4.4 1.5 6.6 0 4.4-1.5 6.8 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" stroke-linecap="round"/></svg>`;
    case 'geyser':
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="6" y="3" width="12" height="15" rx="3"/><path d="M10 18v3M14 18v3M12 8.5c1.5 1.8 2 2.9 2 4a2 2 0 1 1-4 0c0-1.1.5-2.2 2-4z" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    case 'tv':
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2" y="5" width="20" height="13" rx="2"/><path d="M8 21h8M12 18v3" stroke-linecap="round"/></svg>`;
    case 'service':
    default:
      return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 11V8M10 8h4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
}

// ============================================================================
// 3. STICKY NAVIGATION & MOBILE DRAWER
// ============================================================================

function initNavigation() {
  const header = document.getElementById('site-header');
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const closeBtn = document.getElementById('mobile-drawer-close');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const desktopLinks = document.querySelectorAll('.nav-link');

  const onScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 32);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const sections = document.querySelectorAll('main > section[id]');
  if ('IntersectionObserver' in window && sections.length > 0) {
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            desktopLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach((sec) => navObs.observe(sec));
  }

  const setDrawerOpen = (isOpen) => {
    if (!drawer || !backdrop || !toggleBtn) return;
    drawer.classList.toggle('is-open', isOpen);
    backdrop.classList.toggle('is-open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('no-scroll', isOpen);
  };

  toggleBtn?.addEventListener('click', () => setDrawerOpen(true));
  closeBtn?.addEventListener('click', () => setDrawerOpen(false));
  backdrop?.addEventListener('click', () => setDrawerOpen(false));
  mobileLinks.forEach((link) => link.addEventListener('click', () => setDrawerOpen(false)));
  drawer?.querySelector('[data-open-booking]')?.addEventListener('click', () => setDrawerOpen(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer?.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });
}

// ============================================================================
// 4. SCROLL CHOREOGRAPHY (Progress Bar, Curtain Unveil & Smooth Parallax)
// ============================================================================

/** @type {IntersectionObserver | null} */
let revealObserver = null;

function initScrollAnimations() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progressBar = document.getElementById('scroll-progress-bar');
  const heroCopy = document.getElementById('hero-parallax-copy');
  const parallaxEls = document.querySelectorAll('[data-parallax]');

  // 1. Curtain & Staggered Reveal Observer
  if (!prefersReduced && 'IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
    );
    observeRevealNodes(document);
  } else {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
  }

  // 2. rAF Scroll Loop: Golden Progress Bar + Subtle Parallax
  let ticking = false;
  const updateOnScroll = () => {
    ticking = false;
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${progress})`;
    }

    if (prefersReduced) return;

    // Gentle Hero Copy Fade & Rise on scroll
    if (heroCopy && scrollY < window.innerHeight) {
      const ratio = scrollY / window.innerHeight;
      heroCopy.style.transform = `translate3d(0, ${-ratio * 42}px, 0)`;
      heroCopy.style.opacity = String(Math.max(0, 1 - ratio * 1.35));
    }

    // Dual-Speed Parallax on featured photography (desktop & tablet)
    if (window.innerWidth >= 768) {
      const vh = window.innerHeight;
      parallaxEls.forEach((node) => {
        const el = /** @type {HTMLElement} */ (node);
        const speed = parseFloat(el.getAttribute('data-parallax') || '0.06');
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const shift = Math.max(-44, Math.min(44, centerOffset * speed));
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    },
    { passive: true }
  );

  updateOnScroll();
}

/** @param {ParentNode} root */
function observeRevealNodes(root) {
  const nodes = root.querySelectorAll('[data-reveal]:not(.is-visible)');
  if (!revealObserver) {
    nodes.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  nodes.forEach((el) => revealObserver?.observe(el));
}

// ============================================================================
// 5. ROOMS & SUITES SHOWCASE (CLEAN VISUAL CARDS)
// ============================================================================

function renderRooms() {
  const grid = document.getElementById('rooms-grid');
  if (!grid) return;

  grid.innerHTML = ROOMS_DATA
    .map(
      (room, idx) => `
      <article class="room-card" data-reveal="up" data-delay="${(idx % 3) + 1}" data-room-id="${room.id}" tabindex="0" role="button" aria-label="View details for ${escapeHtml(room.name)}">
        <div class="room-card-media media-frame">
          <img
            src="${room.image}"
            alt="${escapeHtml(room.alt)}"
            loading="lazy"
            referrerpolicy="no-referrer"
          />
          <span class="room-card-badge" aria-hidden="true">View Room</span>
        </div>
        <div class="room-card-body">
          <p class="room-meta-line">${escapeHtml(room.occupancyLabel)}</p>
          <h3 class="room-card-title">${escapeHtml(room.name)}</h3>

          <div class="room-icon-strip" aria-label="Room amenities">
            ${room.amenities
              .map(
                (a) => `
              <span class="room-mini-icon">
                ${getRoomMiniSvg(a.icon)}
                <span>${escapeHtml(a.label)}</span>
              </span>
            `
              )
              .join('')}
          </div>
        </div>
      </article>
    `
    )
    .join('');

  observeRevealNodes(grid);

  grid.querySelectorAll('.room-card').forEach((card) => {
    const id = card.getAttribute('data-room-id') || '';
    card.addEventListener('click', () => openRoomPreview(id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openRoomPreview(id);
      }
    });
  });
}

/** @param {string} roomId */
function openRoomPreview(roomId) {
  const room = ROOMS_DATA.find((r) => r.id === roomId);
  const modal = document.getElementById('room-preview-modal');
  if (!room || !modal) return;

  const imgEl = /** @type {HTMLImageElement | null} */ (document.getElementById('room-preview-img'));
  const metaEl = document.getElementById('room-preview-meta');
  const titleEl = document.getElementById('room-preview-title');
  const amenitiesEl = document.getElementById('room-preview-amenities');
  const waEl = /** @type {HTMLAnchorElement | null} */ (document.getElementById('room-preview-wa'));

  if (imgEl) {
    imgEl.src = room.image;
    imgEl.alt = room.alt;
  }
  if (metaEl) metaEl.textContent = `${room.categoryLabel} · ${room.occupancyLabel}`;
  if (titleEl) titleEl.textContent = room.name;
  if (amenitiesEl) {
    amenitiesEl.innerHTML = room.amenities
      .map(
        (a) => `
      <span class="room-mini-icon">
        ${getRoomMiniSvg(a.icon)}
        <span>${escapeHtml(a.label)}</span>
      </span>
    `
      )
      .join('');
  }
  if (waEl) {
    const msg = `Hi, I would like to inquire about the ${room.name} (${room.occupancyLabel}) at Hotel Ocean Bliss.`;
    waEl.href = `https://wa.me/919674469496?text=${encodeURIComponent(msg)}`;
  }

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  document.getElementById('room-preview-close')?.focus({ preventScroll: true });
}

function closeRoomPreview() {
  const modal = document.getElementById('room-preview-modal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

function initRoomPreviewModal() {
  const modal = document.getElementById('room-preview-modal');
  const closeBtn = document.getElementById('room-preview-close');

  closeBtn?.addEventListener('click', closeRoomPreview);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeRoomPreview();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('is-open')) {
      closeRoomPreview();
    }
  });
}

// ============================================================================
// 6. DIRECT BOOKING MODAL (CALL & WHATSAPP)
// ============================================================================

function openBookingModal() {
  const modal = document.getElementById('booking-modal');
  if (!modal) return;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  document.getElementById('booking-modal-close')?.focus({ preventScroll: true });
}

function closeBookingModal() {
  const modal = document.getElementById('booking-modal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

function initBookingModal() {
  const modal = document.getElementById('booking-modal');
  const closeBtn = document.getElementById('booking-modal-close');
  let autoOpenedOrInteracted = false;

  const autoOpenTimer = window.setTimeout(() => {
    const lightboxOpen = document.getElementById('lightbox-modal')?.classList.contains('is-open');
    const drawerOpen = document.getElementById('mobile-drawer')?.classList.contains('is-open');
    const roomPreviewOpen = document.getElementById('room-preview-modal')?.classList.contains('is-open');
    if (!autoOpenedOrInteracted && !lightboxOpen && !drawerOpen && !roomPreviewOpen && !modal?.classList.contains('is-open')) {
      autoOpenedOrInteracted = true;
      openBookingModal();
    }
  }, 5000);

  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => {
      autoOpenedOrInteracted = true;
      window.clearTimeout(autoOpenTimer);
      openBookingModal();
    });
  });

  const handleClose = () => {
    autoOpenedOrInteracted = true;
    window.clearTimeout(autoOpenTimer);
    closeBookingModal();
  };

  closeBtn?.addEventListener('click', handleClose);

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) handleClose();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('is-open')) {
      handleClose();
    }
  });
}

// ============================================================================
// 7. DIGHA GALLERY & LIGHTBOX
// ============================================================================

function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  state.filteredGallery = GALLERY_ITEMS.filter(
    (item) => state.galleryFilter === 'all' || item.categories.includes(state.galleryFilter)
  );

  grid.innerHTML = state.filteredGallery
    .map((item, idx) => {
      const spanClass = state.galleryFilter === 'all' ? item.layoutClass : '';
      return `
        <button
          type="button"
          class="gallery-item media-frame ${spanClass}"
          data-lightbox-index="${idx}"
          data-reveal="curtain"
          aria-label="Open full-screen view: ${escapeHtml(item.title)}"
        >
          <img
            src="${item.image}"
            alt="${escapeHtml(item.alt)}"
            style="object-position: ${item.objectPosition || 'center center'}"
            loading="lazy"
            referrerpolicy="no-referrer"
          />
          <span class="gallery-caption-overlay">
            <span class="gallery-caption-title">${escapeHtml(item.title)}</span>
          </span>
        </button>
      `;
    })
    .join('');

  grid.querySelectorAll('[data-lightbox-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(Number(btn.getAttribute('data-lightbox-index')) || 0);
    });
  });

  observeRevealNodes(grid);
}

/** @param {number} index */
function updateLightboxView(index) {
  const total = state.filteredGallery.length;
  if (total === 0) return;

  state.activeLightboxIndex = ((index % total) + total) % total;
  const item = state.filteredGallery[state.activeLightboxIndex];

  const imgEl = /** @type {HTMLImageElement | null} */ (document.getElementById('lightbox-img'));
  const counterEl = document.getElementById('lightbox-counter');
  const catEl = document.getElementById('lightbox-category');
  const titleEl = document.getElementById('lightbox-title');

  if (imgEl) {
    imgEl.src = item.image;
    imgEl.alt = item.alt;
  }
  if (counterEl) counterEl.textContent = `${state.activeLightboxIndex + 1} / ${total}`;
  if (catEl) catEl.textContent = item.categoryLabel;
  if (titleEl) titleEl.textContent = item.title;
}

/** @param {number} index */
function openLightbox(index) {
  const modal = document.getElementById('lightbox-modal');
  if (!modal) return;
  updateLightboxView(index);
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  document.getElementById('lightbox-close')?.focus();
}

function closeLightbox() {
  const modal = document.getElementById('lightbox-modal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

function initGalleryAndLightbox() {
  const tabs = document.querySelectorAll('#gallery-filter-tabs .filter-tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.getAttribute('data-gallery-filter') || 'all';
      state.galleryFilter = cat;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderGallery();
    });
  });

  renderGallery();

  const modal = document.getElementById('lightbox-modal');
  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => updateLightboxView(state.activeLightboxIndex - 1));
  document.getElementById('lightbox-next')?.addEventListener('click', () => updateLightboxView(state.activeLightboxIndex + 1));

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!modal?.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') updateLightboxView(state.activeLightboxIndex - 1);
    if (e.key === 'ArrowRight') updateLightboxView(state.activeLightboxIndex + 1);
  });
}

// ============================================================================
// 9. CONTACT FORM VALIDATION
// ============================================================================

function initContactForm() {
  const form = /** @type {HTMLFormElement | null} */ (document.getElementById('contact-form'));
  if (!form) return;

  const nameInput = /** @type {HTMLInputElement | null} */ (document.getElementById('contact-name'));
  const phoneInput = /** @type {HTMLInputElement | null} */ (document.getElementById('contact-phone'));
  const emailInput = /** @type {HTMLInputElement | null} */ (document.getElementById('contact-email'));
  const messageInput = /** @type {HTMLTextAreaElement | null} */ (document.getElementById('contact-message'));

  const errName = document.getElementById('error-contact-name');
  const errPhone = document.getElementById('error-contact-phone');
  const errEmail = document.getElementById('error-contact-email');
  const errMessage = document.getElementById('error-contact-message');

  [
    [nameInput, errName],
    [phoneInput, errPhone],
    [emailInput, errEmail],
    [messageInput, errMessage],
  ].forEach(([input, errEl]) => {
    input?.addEventListener('input', () => {
      input.classList.remove('is-invalid');
      if (errEl) errEl.textContent = '';
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    const nameVal = nameInput?.value.trim() || '';
    const phoneVal = phoneInput?.value.trim() || '';
    const emailVal = emailInput?.value.trim() || '';
    const messageVal = messageInput?.value.trim() || '';

    if (nameVal.length < 2) {
      if (errName) errName.textContent = 'Enter your name.';
      nameInput?.classList.add('is-invalid');
      isValid = false;
    }

    const digits = phoneVal.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      if (errPhone) errPhone.textContent = 'Enter a valid 10-digit phone.';
      phoneInput?.classList.add('is-invalid');
      isValid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      if (errEmail) errEmail.textContent = 'Enter a valid email.';
      emailInput?.classList.add('is-invalid');
      isValid = false;
    }

    if (messageVal.length < 8) {
      if (errMessage) errMessage.textContent = 'Enter a short message.';
      messageInput?.classList.add('is-invalid');
      isValid = false;
    }

    if (!isValid) return;

    showToast('Inquiry Sent', `Thank you, ${nameVal}. Our concierge will reply shortly.`);
    form.reset();
  });
}

// ============================================================================
// ABOUT STACKED CARD-DECK SWIPE
// ============================================================================

function initAboutCardDeck() {
  const deck = document.getElementById('about-card-deck');
  if (!deck) return;

  const cards = Array.from(deck.querySelectorAll('.about-card'));
  if (cards.length < 2) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let frontIdx = 0;
  let step = 0;
  let isAnimating = false;
  let paused = false;
  let intervalId = 0;

  const swapCards = () => {
    if (isAnimating) return;
    isAnimating = true;

    const frontCard = cards[frontIdx];
    const backIdx = (frontIdx + 1) % cards.length;
    const backCard = cards[backIdx];
    const swipeClass = step % 2 === 0 ? 'is-swipe-left' : 'is-swipe-right';
    step += 1;

    frontCard.classList.remove('is-front');
    frontCard.classList.add(swipeClass);

    window.setTimeout(() => {
      backCard.classList.remove('is-back');
      backCard.classList.add('is-front');
    }, 90);

    window.setTimeout(() => {
      frontCard.classList.remove(swipeClass);
      frontCard.classList.add('is-back');
      frontIdx = backIdx;
      isAnimating = false;
    }, 520);
  };

  const startAutoCycle = () => {
    window.clearInterval(intervalId);
    intervalId = window.setInterval(() => {
      if (!paused) swapCards();
    }, 2400);
  };

  deck.addEventListener('mouseenter', () => {
    paused = true;
  });
  deck.addEventListener('mouseleave', () => {
    paused = false;
  });
  deck.addEventListener('click', () => {
    swapCards();
    startAutoCycle();
  });

  startAutoCycle();
}

// ============================================================================
// FAQ ACCORDION & FLOATING CONCIERGE DOCK
// ============================================================================

function initFloatingDock() {
  const topBtn = document.getElementById('back-to-top-btn');
  if (!topBtn) return;

  const toggleTop = () => {
    topBtn.classList.toggle('is-visible', window.scrollY > 420);
  };
  toggleTop();
  window.addEventListener('scroll', toggleTop, { passive: true });

  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ============================================================================
// INIT
// ============================================================================

function initApp() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initNavigation();
  initScrollAnimations();
  initAboutCardDeck();
  renderRooms();
  initRoomPreviewModal();
  initBookingModal();
  initGalleryAndLightbox();
  initFloatingDock();
  initContactForm();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
