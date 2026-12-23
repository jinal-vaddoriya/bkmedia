// BK Media — shared site behavior
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Split headline text into words for a Framer-style staggered reveal
  document.querySelectorAll('.split-text').forEach(el => {
    const walker = (node) => {
      Array.from(node.childNodes).forEach(child => {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(chunk => {
            if (chunk.trim() === '') { frag.appendChild(document.createTextNode(chunk)); return; }
            const wrap = document.createElement('span');
            wrap.className = 'word-wrap';
            const word = document.createElement('span');
            word.className = 'word';
            word.textContent = chunk;
            wrap.appendChild(word);
            frag.appendChild(wrap);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          walker(child);
        }
      });
    };
    walker(el);
    el.querySelectorAll('.word').forEach((w, i) => { w.style.transitionDelay = `${i * 35}ms`; });
  });

  // Hero image slider
  const slider = document.getElementById('heroSlider');
  if (slider) {
    const slides = Array.from(slider.querySelectorAll('.hero-slide'));
    const dots = Array.from(document.querySelectorAll('.hero-dot'));
    let current = 0, timer;
    const goTo = (i) => {
      slides[current].classList.remove('active');
      dots[current] && dots[current].classList.remove('active');
      current = (i + slides.length) % slides.length;
      slides[current].classList.add('active');
      dots[current] && dots[current].classList.add('active');
    };
    const start = () => { timer = setInterval(() => goTo(current + 1), 5000); };
    start();
    dots.forEach((dot, i) => dot.addEventListener('click', () => { goTo(i); clearInterval(timer); start(); }));
  }

  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      toggle.classList.toggle('active');
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  // Sliding underline indicator for the main nav
  const mainNav = document.getElementById('mainNav');
  const navIndicator = document.getElementById('navIndicator');
  if (mainNav && navIndicator) {
    const topLevelLinks = Array.from(mainNav.children).filter(el =>
      el.tagName === 'A' || el.classList.contains('nav-dropdown')
    );
    const moveIndicatorTo = (el) => {
      navIndicator.style.left = `${el.offsetLeft}px`;
      navIndicator.style.width = `${el.offsetWidth}px`;
    };
    const activeLink = topLevelLinks.find(el => (el.matches('a') ? el : el.querySelector('a')).classList.contains('active'));
    if (activeLink) { moveIndicatorTo(activeLink); navIndicator.classList.add('ready'); }
    topLevelLinks.forEach(el => {
      el.addEventListener('mouseenter', () => { moveIndicatorTo(el); navIndicator.classList.add('ready'); });
    });
    mainNav.addEventListener('mouseleave', () => {
      if (activeLink) moveIndicatorTo(activeLink);
      else navIndicator.classList.remove('ready');
    });
  }

  // Scroll-driven word-by-word testimonial reveal
  const scrollType = document.getElementById('scrollType');
  if (scrollType) {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      scrollType.classList.add('reduced-motion');
      const cite = document.getElementById('scrollTypeCite');
      if (cite) cite.classList.add('visible');
      const bar = document.getElementById('scrollTypeBar');
      if (bar) bar.style.width = '100%';
    } else {
      // wrap text nodes into word spans, preserving punctuation/spacing and paragraph breaks
      Array.from(scrollType.querySelectorAll('p')).forEach(p => {
        const text = p.textContent;
        p.textContent = '';
        text.split(/(\s+)/).forEach(chunk => {
          if (chunk.trim() === '') { p.appendChild(document.createTextNode(chunk)); return; }
          const span = document.createElement('span');
          span.className = 'word';
          span.textContent = chunk;
          p.appendChild(span);
        });
      });
      const words = Array.from(scrollType.querySelectorAll('.word'));
      const progressBar = document.getElementById('scrollTypeBar');
      const citeEl = document.getElementById('scrollTypeCite');
      const cursor = document.createElement('span');
      cursor.className = 'type-cursor';
      let lastRevealCount = -1;
      let ticking = false;
      const updateScrollType = () => {
        const rect = scrollType.getBoundingClientRect();
        const vh = window.innerHeight;
        // 0 when section bottom hits viewport bottom, 1 when section top passes ~35% up the viewport
        const start = vh * 0.92;
        const end = vh * 0.32;
        const raw = (start - rect.top) / (start - end);
        const progress = Math.max(0, Math.min(1, raw));
        const revealCount = Math.round(progress * words.length);
        if (revealCount !== lastRevealCount) {
          words.forEach((w, i) => {
            w.classList.toggle('typed', i < revealCount);
            w.classList.toggle('typing-now', i === revealCount - 1);
          });
          const caretWord = words[revealCount - 1];
          if (caretWord && progress > 0 && progress < 1) {
            caretWord.insertAdjacentElement('afterend', cursor);
            cursor.style.display = '';
          } else {
            cursor.style.display = 'none';
          }
          lastRevealCount = revealCount;
        }
        if (progressBar) progressBar.style.width = `${progress * 100}%`;
        if (citeEl) citeEl.classList.toggle('visible', progress >= 0.98);
        ticking = false;
      };
      updateScrollType();
      window.addEventListener('scroll', () => {
        if (!ticking) { requestAnimationFrame(updateScrollType); ticking = true; }
      }, { passive: true });
      window.addEventListener('resize', updateScrollType);
    }
  }

  // Service detail page sidebar nav: highlight the section currently in view
  const docNav = document.getElementById('serviceDocNav');
  if (docNav) {
    const navLinks = Array.from(docNav.querySelectorAll('a'));
    const targets = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const setActive = (id) => {
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
    };
    if ('IntersectionObserver' in window) {
      const navIo = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
      }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });
      targets.forEach(t => navIo.observe(t));
    }
  }

  const header = document.getElementById('siteHeader');
  if (header) {
    const syncHeader = () => header.classList.toggle('scrolled', window.scrollY > 20);
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  // Stagger reveal timing for items inside grid containers (Framer-style appear)
  document.querySelectorAll('.services-grid, .bento-grid, .process-grid, .values-grid, .team-grid, .portfolio-grid, .portfolio-masonry, .stats-strip, .timeline, .faq-list, .included-list, .service-pager-v2, .service-doc-steps, .services-doc-related').forEach(group => {
    Array.from(group.children).forEach((child, i) => {
      if (child.classList.contains('reveal')) {
        child.style.transitionDelay = `${Math.min(i * 70, 420)}ms`;
      }
    });
  });

  const revealEls = document.querySelectorAll('.reveal, .split-text');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  // Services accordion: tap-to-expand on touch devices (hover handles desktop)
  const accordion = document.getElementById('servicesAccordion');
  if (accordion && window.matchMedia && !window.matchMedia('(hover: hover)').matches) {
    const panels = Array.from(accordion.querySelectorAll('.accordion-panel'));
    panels.forEach(panel => {
      panel.addEventListener('click', (e) => {
        if (!panel.classList.contains('active')) {
          e.preventDefault();
          panels.forEach(p => p.classList.remove('active'));
          panel.classList.add('active');
        }
      });
    });
  }

  // Cursor-follow spotlight on bento service cards
  document.querySelectorAll('.bento-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      card.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
    });
  });

  // Scroll-scrubbed zoom in/out on bento service images (Webflow/Framer style)
  const zoomEls = Array.from(document.querySelectorAll('.zoom-scroll img'));
  if (zoomEls.length) {
    let ticking = false;
    const updateZoom = () => {
      const vh = window.innerHeight;
      zoomEls.forEach(img => {
        const r = img.parentElement.getBoundingClientRect();
        const center = r.top + r.height / 2;
        const dist = (center - vh / 2) / vh; // 0 at viewport center .. 1 at edges
        const clamped = Math.max(-1, Math.min(1, dist));
        const closeness = 1 - Math.abs(clamped); // 1 at center, 0 at edges
        // zooms IN toward the center of the viewport, then back OUT as it scrolls past
        const scale = 1.05 + closeness * 0.28;
        if (!img.matches(':hover')) img.style.transform = `scale(${scale})`;
      });
      ticking = false;
    };
    updateZoom();
    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(updateZoom); ticking = true; }
    }, { passive: true });
    window.addEventListener('resize', updateZoom);
  }

  // Mouse-move parallax tilt on the hero slider image
  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    heroSection.addEventListener('mousemove', (e) => {
      const r = heroSection.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      const activeSlide = heroSection.querySelector('.hero-slide.active img');
      if (activeSlide) activeSlide.style.transform = `scale(1.08) translate(${x * -14}px, ${y * -10}px)`;
    });
    heroSection.addEventListener('mouseleave', () => {
      const activeSlide = heroSection.querySelector('.hero-slide.active img');
      if (activeSlide) activeSlide.style.transform = '';
    });
  }

  // Subtle hero parallax on scroll
  const heroBg = document.querySelector('.hero-bg img, .service-hero-bg img');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const y = Math.min(window.scrollY, 600);
      heroBg.style.transform = `translateY(${y * 0.18}px) scale(1.05)`;
    }, { passive: true });
  }

  // Magnetic hover lift on primary buttons
  document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.12;
      const y = (e.clientY - r.top - r.height / 2) * 0.3;
      btn.style.transform = `translate(${x}px, ${y - 2}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });

  // Portfolio archive — tab switcher (one discipline panel visible at a time)
  const portfolioTabs = document.querySelectorAll('.portfolio-tab');
  const portfolioPanels = document.querySelectorAll('.portfolio-panel');
  const portfolioTabIndicator = document.getElementById('portfolioTabIndicator');
  if (portfolioTabs.length && portfolioPanels.length) {
    const moveIndicator = (tab) => {
      if (!portfolioTabIndicator || !tab) return;
      portfolioTabIndicator.style.transform = `translateX(${tab.offsetLeft - 6}px)`;
      portfolioTabIndicator.style.width = `${tab.offsetWidth}px`;
    };
    const activate = (tab) => {
      const target = tab.dataset.target;
      portfolioTabs.forEach(t => {
        const isActive = t === tab;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', String(isActive));
      });
      portfolioPanels.forEach(p => p.classList.toggle('active', p.id === target));
      moveIndicator(tab);
    };
    portfolioTabs.forEach(tab => tab.addEventListener('click', () => activate(tab)));
    requestAnimationFrame(() => moveIndicator(document.querySelector('.portfolio-tab.active')));
    window.addEventListener('resize', () => moveIndicator(document.querySelector('.portfolio-tab.active')));
  }


  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = document.getElementById('formNote');
      note.textContent = "Thanks — this is a demo form. We'll connect it to email delivery once the site goes live.";
      contactForm.reset();
    });
  }

  // Every "Start a Project" / "Request a Quote" button opens this tap-to-chat popup
  const enquireButtons = document.querySelectorAll('[data-enquire], .bkx-final-badge');
  if (enquireButtons.length && window.HTMLDialogElement) {
    const occasions = [['Wedding', '\u{1F48D}'], ['Corporate event', '\u{1F4BC}'], ['Religious festival', '\u{1F6D5}'], ['Concert or show', '\u{1F3A4}'], ['Sports event', '\u{1F3C6}'], ['Something else', '\u2728']];
    const icons = { 'broadcasting': '\u{1F4E1}', 'led-screen': '\u{1F5A5}\uFE0F', 'sound': '\u{1F50A}', 'photography': '\u{1F4F7}', 'videography': '\u{1F3AC}', 'post-production': '\u{1F39E}\uFE0F', 'short-films': '\u{1F3A5}', 'digital-marketing': '\u{1F4E3}', 'it-infra': '\u{1F4BB}' };
    const services = {
      'broadcasting': 'Live Streaming & Broadcasting', 'led-screen': 'LED Screen', 'sound': 'Sound Production',
      'photography': 'Photography', 'videography': 'Videography', 'post-production': 'Post Production',
      'short-films': 'Short Films', 'digital-marketing': 'Digital Marketing', 'it-infra': 'IT Infra'
    };
    const chip = (type, name, value, icon) =>
      `<label class="enq-chip"><input type="${type}" name="${name}" value="${value}"><span><i aria-hidden="true">${icon}</i>${value}</span></label>`;

    const popup = document.createElement('dialog');
    popup.className = 'enq';
    popup.setAttribute('aria-labelledby', 'enqTitle');
    popup.innerHTML = `
      <span class="enq-wave" aria-hidden="true"></span><span class="enq-wave" aria-hidden="true"></span>
      <form class="enq-chat">
        <header class="enq-head">
          <span class="enq-avatar">BK<b aria-hidden="true"></b></span>
          <h2 id="enqTitle">Let&rsquo;s plan your event<small>3 quick taps, then we chat on WhatsApp</small></h2>
          <button type="button" class="enq-close" aria-label="Close">&times;</button>
          <ol class="enq-steps" aria-hidden="true"><li><b>1</b>Event</li><li><b>2</b>Needs</li><li><b>3</b>Send</li></ol>
        </header>
        <div class="enq-body">
          <p class="enq-bubble">Hi! What are you planning? &#128075;</p>
          <div class="enq-chips">${occasions.map(o => chip('radio', 'occasion', o[0], o[1])).join('')}</div>
          <p class="enq-bubble">Great. What do you need from us?</p>
          <div class="enq-chips">${Object.entries(services).map(s => chip('checkbox', 'services', s[1], icons[s[0]])).join('')}</div>
          <p class="enq-you-label">Your message</p>
          <p class="enq-bubble enq-bubble--you" aria-live="polite"></p>
        </div>
        <footer class="enq-foot">
          <button type="submit" class="enq-send">Send on WhatsApp</button>
          <a href="tel:+919904399884" class="enq-call">Call us</a>
          <p class="enq-note" aria-live="polite"></p>
        </footer>
      </form>`;
    document.body.appendChild(popup);
    const form = popup.querySelector('form');
    const note = popup.querySelector('.enq-note');
    const preview = popup.querySelector('.enq-bubble--you');

    const compose = () => {
      const data = new FormData(form);
      const occasion = data.get('occasion');
      const picked = data.getAll('services');
      let message = 'Hi BK Media, ';
      message += !occasion ? 'I am planning an event.'
        : occasion === 'Something else' ? 'I am planning something special.'
        : 'I am planning an event (' + occasion + ').';
      if (picked.length) message += ' I need: ' + picked.join(', ') + '.';
      return message + ' Please contact me.';
    };
    const steps = popup.querySelectorAll('.enq-steps li');
    const update = () => {
      preview.textContent = compose(); note.textContent = '';
      const data = new FormData(form);
      const done = [!!data.get('occasion'), data.getAll('services').length > 0, !!data.get('occasion') && data.getAll('services').length > 0];
      steps.forEach((s, i) => s.classList.toggle('done', done[i]));
    };

    // on a service page, that service is ticked already
    const page = services[location.pathname.split('/').pop().replace('.html', '')];
    if (page) form.querySelector(`[value="${page}"]`).checked = true;
    update();
    form.addEventListener('change', update);

    enquireButtons.forEach(button => button.addEventListener('click', (e) => {
      e.preventDefault();
      // the ripple starts from the button that was pressed
      const box = button.getBoundingClientRect();
      popup.style.setProperty('--x', (e.clientX || box.left + box.width / 2) + 'px');
      popup.style.setProperty('--y', (e.clientY || box.top + box.height / 2) + 'px');
      note.textContent = '';
      popup.showModal();
    }));
    popup.querySelector('.enq-close').addEventListener('click', () => popup.close());
    popup.addEventListener('click', (e) => { if (e.target === popup) popup.close(); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      window.open('https://wa.me/919904399884?text=' + encodeURIComponent(compose()), '_blank', 'noopener');
      note.textContent = 'Opening WhatsApp. Press send there so your message reaches us.';
    });
  }

  // Arrows for the home services slider: jump one card along the running auto-scroll
  const accTrack = document.getElementById('homeServicesAccordion');
  if (accTrack) {
    let busy = false;
    document.querySelectorAll('.bkx-acc-arrow').forEach(btn => {
      btn.addEventListener('click', () => {
        const anim = accTrack.getAnimations && accTrack.getAnimations()[0];
        const cards = accTrack.children;
        if (!anim || cards.length < 2 || busy) return;
        busy = true;
        const duration = anim.effect.getTiming().duration;
        const step = cards[1].offsetLeft - cards[0].offsetLeft;
        const shift = Number(btn.dataset.dir) * duration * step / (accTrack.scrollWidth / 2);
        const from = Number(anim.currentTime) || 0;
        let start = null;
        const tick = (now) => {
          if (start === null) start = now;
          const t = Math.min((now - start) / 450, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          anim.currentTime = (((from + shift * eased) % duration) + duration) % duration;
          if (t < 1) requestAnimationFrame(tick); else busy = false;
        };
        requestAnimationFrame(tick);
      });
    });
  }
});
