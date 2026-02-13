/* ==========================================================
   HEXAVIEW TECHNOLOGIES — INDIA AI SUMMIT 2026
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- NAVBAR ---------- */
  const navbar   = document.getElementById('navbar');
  const navLinks = document.getElementById('navLinks');
  const toggle   = document.getElementById('mobileToggle');

  // scroll class
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // mobile menu
  toggle?.addEventListener('click', () => {
    toggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // close menu on link click
  navLinks?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      toggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  /* ---------- SMOOTH SCROLL ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const id = anchor.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });

  /* ---------- ACTIVE NAV LINK ---------- */
  const sections = document.querySelectorAll('section[id]');
  const links    = navLinks?.querySelectorAll('a') ?? [];

  const highlightNav = () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const h   = sec.offsetHeight;
      const id  = sec.getAttribute('id');
      if (scrollY >= top && scrollY < top + h) {
        links.forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
        });
      }
    });
  };
  window.addEventListener('scroll', highlightNav, { passive: true });

  /* ---------- REVEAL ON SCROLL ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // stagger siblings
        const delay = [...entry.target.parentElement.children]
          .filter(c => c.hasAttribute('data-reveal'))
          .indexOf(entry.target) * 100;
        setTimeout(() => entry.target.classList.add('revealed'), delay);
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => revealObs.observe(el));

  /* ---------- SOLUTIONS CAROUSEL (AUTO-SCROLLING CIRCULAR) ---------- */
  const track = document.querySelector('.carousel-track');
  const dotsContainer = document.querySelector('.carousel-dots');
  const carouselSection = document.getElementById('solutions');
  
  if (track && dotsContainer) {
    const cards = Array.from(track.children);
    const totalSlides = cards.length;
    let currentIndex = 0;
    let autoScrollInterval = null;
    let isPaused = false;

    // Create dots
    cards.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.classList.add('carousel-dot');
      dot.setAttribute('aria-label', `Go to solution ${index + 1}`);
      if (index === 0) dot.classList.add('active');
      dot.addEventListener('click', () => {
        goToSlide(index);
        resetAutoScroll(); // Reset timer when manually navigating
      });
      dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.children);

    function updateCarousel() {
      // Calculate transform to center the active card
      const viewport = track.parentElement;
      if (!viewport) return;
      
      const viewportWidth = viewport.offsetWidth;
      if (!viewportWidth) return;
      
      const cardWidth = viewportWidth * 0.5 - 10; // 50% - 10px
      const gap = 20;
      const totalCardWidth = cardWidth + gap;
      
      // Calculate offset: move by card width * index, then center
      const offset = currentIndex * totalCardWidth;
      const centerAdjustment = (viewportWidth / 2) - (cardWidth / 2);
      const finalOffset = -offset + centerAdjustment;
      
      track.style.transform = `translateX(${finalOffset}px)`;
      
      // Update active card class
      cards.forEach((card, index) => {
        card.classList.toggle('active', index === currentIndex);
      });
      
      // Update dots
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
      });
    }
    
    // Handle window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        updateCarousel();
      }, 250);
    });

    function goToSlide(index) {
      // Normalize index to valid range (circular)
      currentIndex = ((index % totalSlides) + totalSlides) % totalSlides;
      updateCarousel();
    }

    function goToNext() {
      // Circular: if at last, go to first
      currentIndex = (currentIndex + 1) % totalSlides;
      updateCarousel();
    }

    function startAutoScroll() {
      // Auto-scroll every 2.5 seconds
      autoScrollInterval = setInterval(() => {
        if (!isPaused) {
          goToNext();
        }
      }, 2500);
    }

    function stopAutoScroll() {
      if (autoScrollInterval) {
        clearInterval(autoScrollInterval);
        autoScrollInterval = null;
      }
    }

    function resetAutoScroll() {
      stopAutoScroll();
      startAutoScroll();
    }

    // Pause auto-scroll on hover
    if (carouselSection) {
      carouselSection.addEventListener('mouseenter', () => {
        isPaused = true;
      });
      
      carouselSection.addEventListener('mouseleave', () => {
        isPaused = false;
      });
    }

    // Keyboard navigation (circular)
    if (carouselSection) {
      carouselSection.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
          updateCarousel();
          resetAutoScroll();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          goToNext();
          resetAutoScroll();
        }
      });
    }

    // Touch/swipe support (circular)
    let touchStartX = 0;
    let touchEndX = 0;
    let touchStartTime = 0;

    track.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartTime = Date.now();
      isPaused = true; // Pause auto-scroll during swipe
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const touchDuration = Date.now() - touchStartTime;
      handleSwipe(touchDuration);
      // Resume auto-scroll after a delay
      setTimeout(() => {
        isPaused = false;
      }, 2000);
    }, { passive: true });

    function handleSwipe(duration) {
      const swipeThreshold = 50;
      const minSwipeSpeed = 0.3; // pixels per ms
      const swipeDistance = Math.abs(touchEndX - touchStartX);
      const swipeSpeed = swipeDistance / duration;
      
      if (swipeDistance < swipeThreshold && swipeSpeed < minSwipeSpeed) return;
      
      // Circular swipe: always allow navigation
      if (touchStartX - touchEndX > swipeThreshold) {
        goToNext();
      } else if (touchEndX - touchStartX > swipeThreshold) {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateCarousel();
      }
    }

    // Initialize
    updateCarousel();
    startAutoScroll();
    
    // Make carousel section focusable for keyboard navigation
    carouselSection?.setAttribute('tabindex', '0');
  }

  /* ---------- YEAR ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- KEYBOARD ---------- */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      toggle?.classList.remove('active');
      navLinks?.classList.remove('open');
    }
  });
});
