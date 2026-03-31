/* ========================================
   PORTFOLIO WEBSITE — EDITORIAL SCRIPTS
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ---- Mobile Navigation Toggle ----
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      // Animate hamburger to X
      const spans = navToggle.querySelectorAll('span');
      navToggle.classList.toggle('open');
      if (navToggle.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
      }
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('.nav__link').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.classList.remove('open');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
      });
    });
  }

  // ---- Sticky Nav Shadow on Scroll ----
  const nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener(
      'scroll',
      () => {
        if (window.scrollY > 50) {
          nav.classList.add('scrolled');
        } else {
          nav.classList.remove('scrolled');
        }
      },
      { passive: true },
    );
  }

  // ---- Scroll Reveal Animation ----
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    },
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // ---- Smooth Scroll for Nav Links ----
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        const navHeight = nav ? nav.offsetHeight : 0;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight - 10;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth',
        });
      }
    });
  });

  // ---- Contact Form Handler (Formspree) ----
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = document.getElementById('form-submit');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
        .then((response) => {
          if (response.ok) {
            submitBtn.textContent = 'Message Sent ✓';
            submitBtn.style.backgroundColor = '#6d5a43';
            submitBtn.style.borderColor = '#6d5a43';
            form.reset();
            setTimeout(() => {
              submitBtn.textContent = originalText;
              submitBtn.disabled = false;
              submitBtn.style.backgroundColor = '';
              submitBtn.style.borderColor = '';
            }, 3000);
          } else {
            throw new Error('Failed');
          }
        })
        .catch(() => {
          submitBtn.textContent = 'Failed — Try Again';
          submitBtn.disabled = false;
          setTimeout(() => {
            submitBtn.textContent = originalText;
          }, 3000);
        });
    });
  }

  // ================================
  // PROJECT CAROUSEL
  // ================================
  document.querySelectorAll('.project-carousel').forEach((carousel) => {
    const track = carousel.querySelector('.project-carousel__track');
    const slides = carousel.querySelectorAll('.project-carousel__slide');
    const dotsContainer = carousel.querySelector('.project-carousel__dots');
    const counter = carousel.querySelector('.project-carousel__counter');
    const prevBtn = carousel.querySelector('.project-carousel__arrow--prev');
    const nextBtn = carousel.querySelector('.project-carousel__arrow--next');
    let current = 0;
    let isAnimating = false;

    if (slides.length <= 1) {
      // Hide nav if only one slide
      const nav = carousel.querySelector('.project-carousel__nav');
      if (nav) nav.style.display = 'none';
      if (counter) counter.style.display = 'none';
      updateTrackHeight();
      return;
    }

    // Generate dots
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.classList.add('project-carousel__dot');
      if (i === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', `Go to project ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });

    // Update counter
    function updateCounter() {
      if (counter) {
        const cur = String(current + 1).padStart(2, '0');
        const total = String(slides.length).padStart(2, '0');
        counter.textContent = `${cur} / ${total}`;
      }
    }

    function updateDots() {
      dotsContainer.querySelectorAll('.project-carousel__dot').forEach((d, i) => {
        d.classList.toggle('active', i === current);
      });
    }

    function updateTrackHeight() {
      const activeSlide = slides[current];
      if (activeSlide) {
        requestAnimationFrame(() => {
          track.style.minHeight = activeSlide.offsetHeight + 'px';
        });
      }
    }

    function goToSlide(index, direction) {
      if (isAnimating || index === current) return;
      isAnimating = true;

      const dir = direction || (index > current ? 'next' : 'prev');
      const oldSlide = slides[current];
      const newSlide = slides[index];

      // Exit direction
      oldSlide.classList.remove('active');
      oldSlide.classList.add(dir === 'next' ? 'slide-out-left' : 'slide-out-right');

      // Enter: prepare position, then animate in
      newSlide.style.transform = dir === 'next' ? 'translateX(60px)' : 'translateX(-60px)';
      newSlide.style.opacity = '0';
      newSlide.classList.remove('slide-out-left', 'slide-out-right');

      requestAnimationFrame(() => {
        newSlide.style.transform = '';
        newSlide.style.opacity = '';
        newSlide.classList.add('active');
      });

      current = index;
      updateDots();
      updateCounter();
      updateTrackHeight();

      setTimeout(() => {
        oldSlide.classList.remove('slide-out-left', 'slide-out-right');
        isAnimating = false;
      }, 550);
    }

    prevBtn.addEventListener('click', () => {
      const prev = current === 0 ? slides.length - 1 : current - 1;
      goToSlide(prev, 'prev');
    });

    nextBtn.addEventListener('click', () => {
      const next = current === slides.length - 1 ? 0 : current + 1;
      goToSlide(next, 'next');
    });

    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true },
    );

    track.addEventListener(
      'touchend',
      (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
          if (diff > 0) {
            nextBtn.click();
          } else {
            prevBtn.click();
          }
        }
      },
      { passive: true },
    );

    // Keyboard navigation
    carousel.setAttribute('tabindex', '0');
    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') prevBtn.click();
      if (e.key === 'ArrowRight') nextBtn.click();
    });

    // Initial state
    updateCounter();
    updateTrackHeight();

    // Recalculate height on resize
    window.addEventListener('resize', updateTrackHeight);
  });

  // ================================
  // IMAGE LIGHTBOX / PREVIEW
  // ================================
  (function initLightbox() {
    // Create lightbox DOM dynamically
    const lightbox = document.createElement('div');
    lightbox.classList.add('lightbox');
    lightbox.innerHTML = `
      <button class="lightbox__close" aria-label="Close preview">✕</button>
      <div class="lightbox__zoom-controls">
        <button class="lightbox__zoom-btn" data-zoom="in" aria-label="Zoom in">+</button>
        <span class="lightbox__zoom-level">100%</span>
        <button class="lightbox__zoom-btn" data-zoom="out" aria-label="Zoom out">−</button>
      </div>
      <img class="lightbox__image" src="" alt="" draggable="false" />
      <p class="lightbox__caption"></p>
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('.lightbox__image');
    const lightboxCaption = lightbox.querySelector('.lightbox__caption');
    const closeBtn = lightbox.querySelector('.lightbox__close');
    const zoomLevelEl = lightbox.querySelector('.lightbox__zoom-level');
    const zoomInBtn = lightbox.querySelector('[data-zoom="in"]');
    const zoomOutBtn = lightbox.querySelector('[data-zoom="out"]');

    let scale = 1;
    let translateX = 0;
    let translateY = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragStartTransX = 0;
    let dragStartTransY = 0;
    const MIN_SCALE = 0.5;
    const MAX_SCALE = 5;
    const ZOOM_STEP = 0.3;

    function updateTransform() {
      lightboxImg.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
      zoomLevelEl.textContent = Math.round(scale * 100) + '%';
      // Update cursor based on zoom level
      if (scale > 1) {
        lightboxImg.style.cursor = isDragging ? 'grabbing' : 'grab';
      } else {
        lightboxImg.style.cursor = 'zoom-in';
      }
    }

    function resetZoom() {
      scale = 1;
      translateX = 0;
      translateY = 0;
      updateTransform();
    }

    function zoomTo(newScale, centerX, centerY) {
      const clampedScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, newScale));
      if (clampedScale === scale) return;

      // If center point provided, zoom towards that point
      if (centerX !== undefined && centerY !== undefined) {
        const rect = lightboxImg.getBoundingClientRect();
        const imgCenterX = rect.left + rect.width / 2;
        const imgCenterY = rect.top + rect.height / 2;
        const dx = centerX - imgCenterX;
        const dy = centerY - imgCenterY;
        const ratio = 1 - clampedScale / scale;
        translateX += dx * ratio;
        translateY += dy * ratio;
      }

      scale = clampedScale;

      // If zoomed out to 1 or below, reset position
      if (scale <= 1) {
        translateX = 0;
        translateY = 0;
      }

      updateTransform();
    }

    function openLightbox(src, alt, caption) {
      lightboxImg.src = src;
      lightboxImg.alt = alt || '';
      lightboxCaption.textContent = caption || '';
      resetZoom();
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
      resetZoom();
      setTimeout(() => {
        lightboxImg.src = '';
      }, 300);
    }

    // Close events
    closeBtn.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === '+' || e.key === '=') zoomTo(scale + ZOOM_STEP);
      if (e.key === '-') zoomTo(scale - ZOOM_STEP);
      if (e.key === '0') resetZoom();
    });

    // Click on overlay (not image) to close
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    // Click on image to toggle zoom
    lightboxImg.addEventListener('click', (e) => {
      if (isDragging) return;
      if (scale > 1) {
        resetZoom();
      } else {
        zoomTo(2.5, e.clientX, e.clientY);
      }
    });

    // Mouse wheel zoom
    lightbox.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -ZOOM_STEP : ZOOM_STEP;
      zoomTo(scale + delta, e.clientX, e.clientY);
    }, { passive: false });

    // Drag to pan when zoomed
    let didDrag = false;

    lightboxImg.addEventListener('mousedown', (e) => {
      if (scale <= 1) return;
      e.preventDefault();
      isDragging = true;
      didDrag = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragStartTransX = translateX;
      dragStartTransY = translateY;
      lightboxImg.style.cursor = 'grabbing';
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) didDrag = true;
      translateX = dragStartTransX + dx;
      translateY = dragStartTransY + dy;
      updateTransform();
    });

    document.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      if (scale > 1) {
        lightboxImg.style.cursor = 'grab';
      }
    });

    // Prevent click-to-toggle-zoom after drag
    lightboxImg.addEventListener('click', (e) => {
      if (didDrag) {
        e.stopImmediatePropagation();
        didDrag = false;
      }
    }, true);

    // Zoom control buttons
    zoomInBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      zoomTo(scale + ZOOM_STEP);
    });
    zoomOutBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      zoomTo(scale - ZOOM_STEP);
    });

    // Attach click to all project card images
    document.querySelectorAll('.project-card__image-wrapper').forEach((wrapper) => {
      wrapper.addEventListener('click', () => {
        const img = wrapper.querySelector('.project-card__image');
        if (!img) return;
        const card = wrapper.closest('.project-card');
        const titleEl = card ? card.querySelector('.project-card__title') : null;
        const caption = titleEl ? titleEl.textContent : '';
        openLightbox(img.src, img.alt, caption);
      });
    });
  })();
});
