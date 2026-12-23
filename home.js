// BK Media homepage — "The Moving Canvas". Isolated from main.js; only loaded on index.html.
document.addEventListener('DOMContentLoaded', () => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasHover = window.matchMedia('(hover: hover)').matches;

  // Impact counters — count up once visible
  const counters = document.querySelectorAll('.bkx-impact-item strong[data-count]');
  if (counters.length) {
    const animateCount = (el) => {
      const target = parseInt(el.getAttribute('data-count'), 10) || 0;
      if (reduced) { el.textContent = target; return; }
      const duration = 1400;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { animateCount(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => io.observe(el));
  }

  // Section 01: hero — scroll progress bar
  const canvasSection = document.getElementById('bkxCanvas');
  const canvasProgress = document.getElementById('bkxCanvasProgress');

  if (canvasSection) {
    const updateCanvasScroll = () => {
      const rect = canvasSection.getBoundingClientRect();
      const progress = rect.height > 0 ? Math.min(1, Math.max(0, -rect.top / rect.height)) : 0;
      if (canvasProgress) canvasProgress.style.height = `${progress * 100}%`;
      if (!reduced) {
        canvasSection.querySelectorAll('.bkx-canvas-inner').forEach(el => {
          el.style.transform = `translateY(${progress * -30}px)`;
          el.style.opacity = String(1 - progress * 0.7);
        });
      }
    };
    updateCanvasScroll();
    window.addEventListener('scroll', updateCanvasScroll, { passive: true });
  }

  // Hero 3-slide carousel
  const slides = document.querySelectorAll('.bkx-slide');
  const sliderDots = document.querySelectorAll('.bkx-slider-dot');
  const prevBtn = document.getElementById('bkxPrev');
  const nextBtn = document.getElementById('bkxNext');
  if (slides.length > 1) {
    let currentSlide = 0;
    let sliderTimer;

    const goToSlide = (idx) => {
      slides[currentSlide].classList.remove('bkx-slide--active');
      if (sliderDots[currentSlide]) sliderDots[currentSlide].classList.remove('bkx-slider-dot--active');
      currentSlide = (idx + slides.length) % slides.length;
      slides[currentSlide].classList.add('bkx-slide--active');
      if (sliderDots[currentSlide]) {
        const dot = sliderDots[currentSlide];
        dot.classList.remove('bkx-slider-dot--active');
        void dot.offsetWidth; // force reflow to restart CSS animation
        dot.classList.add('bkx-slider-dot--active');
      }
    };

    const startTimer = () => {
      clearInterval(sliderTimer);
      sliderTimer = setInterval(() => goToSlide(currentSlide + 1), 4000);
    };

    startTimer();
    if (prevBtn) prevBtn.addEventListener('click', () => { goToSlide(currentSlide - 1); startTimer(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { goToSlide(currentSlide + 1); startTimer(); });
    sliderDots.forEach((dot, i) => dot.addEventListener('click', () => { goToSlide(i); startTimer(); }));
    if (hasHover && canvasSection) {
      canvasSection.addEventListener('mouseenter', () => clearInterval(sliderTimer));
      canvasSection.addEventListener('mouseleave', startTimer);
    }
  }

  // Magnetic CTA buttons — pull toward the cursor on hover (desktop only)
  if (hasHover && !reduced) {
    document.querySelectorAll('.bkx-magnetic').forEach((magneticCta) => {
      const inner = magneticCta.querySelector('.bkx-magnetic-inner');
      if (!inner) return;
      magneticCta.addEventListener('mousemove', (e) => {
        const rect = magneticCta.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.35;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.35;
        inner.style.transform = `translate(${x}px, ${y}px)`;
      });
      magneticCta.addEventListener('mouseleave', () => { inner.style.transform = ''; });
    });
  }

  // Work Wall — cursor-following "View Project" label
  const workGrid = document.getElementById('bkxWorkGrid');
  const workFollow = document.getElementById('bkxWorkFollow');
  if (workGrid && workFollow && hasHover && !reduced) {
    workGrid.addEventListener('mousemove', (e) => {
      const rect = workGrid.getBoundingClientRect();
      workFollow.style.left = `${e.clientX - rect.left}px`;
      workFollow.style.top = `${e.clientY - rect.top}px`;
    });
    workGrid.querySelectorAll('.bkx-work-item').forEach(item => {
      item.addEventListener('mouseenter', () => workFollow.classList.add('active'));
      item.addEventListener('mouseleave', () => workFollow.classList.remove('active'));
    });
  }

  // Testimonial slider — auto-rotates, dots are clickable, pauses on hover
  const quoteSlides = document.querySelectorAll('.bkx-quote-slide');
  const quoteDots = document.querySelectorAll('.bkx-quote-dot');
  const quoteSection = document.getElementById('bkxQuote');
  if (quoteSlides.length && quoteSection) {
    let current = 0;
    let timer = null;
    const show = (index) => {
      current = index;
      quoteSlides.forEach(s => s.classList.toggle('active', s.getAttribute('data-index') === String(index)));
      quoteDots.forEach(d => d.classList.toggle('active', d.getAttribute('data-index') === String(index)));
    };
    const start = () => {
      if (reduced) return;
      timer = setInterval(() => show((current + 1) % quoteSlides.length), 5000);
    };
    const stop = () => { if (timer) clearInterval(timer); };
    quoteDots.forEach(dot => {
      dot.addEventListener('click', () => { show(parseInt(dot.getAttribute('data-index'), 10)); stop(); start(); });
    });
    const quotePrev = document.getElementById('bkxQuotePrev');
    const quoteNext = document.getElementById('bkxQuoteNext');
    if (quotePrev) quotePrev.addEventListener('click', () => { show((current - 1 + quoteSlides.length) % quoteSlides.length); stop(); start(); });
    if (quoteNext) quoteNext.addEventListener('click', () => { show((current + 1) % quoteSlides.length); stop(); start(); });
    quoteSection.addEventListener('mouseenter', stop);
    quoteSection.addEventListener('mouseleave', start);
    start();
  }

});
