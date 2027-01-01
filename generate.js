// Site generator for BK Media — run once with `node generate.js`, then delete.
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const SERVICES_DIR = path.join(ROOT, 'services');
if (!fs.existsSync(SERVICES_DIR)) fs.mkdirSync(SERVICES_DIR, { recursive: true });
if (!fs.existsSync(path.join(ROOT, 'css'))) fs.mkdirSync(path.join(ROOT, 'css'));
if (!fs.existsSync(path.join(ROOT, 'js'))) fs.mkdirSync(path.join(ROOT, 'js'));
if (!fs.existsSync(path.join(ROOT, 'images'))) fs.mkdirSync(path.join(ROOT, 'images'));

// Single source of truth for contact details — change here, not inline, then rerun `node generate.js`.
const CONTACT = {
  email: 'connect@bkmedia.co.in',
  phone: '+91 99043 99884',
  phoneHref: '+919904399884',
  addressShort: 'Ahmedabad, Gujarat',
  addressFull: 'Office No. 201-202, The Orion, Sarkhej - Gandhinagar Hwy, near Shree Balaji Temple, Ahmedabad, Gujarat 382481',
};

const SERVICES = [
  {
    slug: 'broadcasting', icon: 'broadcast', name: 'Live Streaming & Broadcasting',
    tagline: 'Live + Multi-Camera', seed: 'bkm-broadcast', realImage: 'images/broadcasting.png',
    summary: 'Professional live broadcasting and multi-camera production for events, conferences, and concerts — delivered with broadcast-grade reliability.',
    features: ['Multi-camera live switching (4–12 camera setups)', 'Live streaming to YouTube, Facebook, custom RTMP', 'Redundant signal paths & backup feeds', 'Professional vision mixing & graphics overlay', 'On-site & remote production control rooms', 'Satellite & fiber uplink coordination'],
    process: ['Site survey & camera plan', 'Signal & network testing', 'Rehearsal & cue sheet lock', 'Live production & switching', 'Archive delivery & highlights'],
    stat1: ['500+', 'Live Events Broadcast'], stat2: ['99.9%', 'Uptime Reliability'], stat3: ['12', 'Max Camera Setup'],
  },
  {
    slug: 'led-screen', icon: 'screen', name: 'LED Screen', tagline: 'LED Wall Rental', seed: 'bkm-led', realImage: 'images/led-screen.png',
    summary: 'High-resolution LED wall rental and installation for stages, exhibitions, and brand activations — vivid visuals, zero downtime.',
    features: ['Indoor & outdoor LED panels (P2.6–P4.8)', 'Custom shapes, curves & video walls', 'Rigging, trussing & structural engineering', 'Content playback & media servers', 'On-site technical crew throughout event', 'Rapid build & strike turnaround'],
    process: ['Venue & viewing-distance assessment', 'Panel resolution & layout design', 'Rigging & structural approval', 'Build, calibrate & content test', 'Live monitoring & strike'],
    stat1: ['10,000+', 'sq.ft Installed'], stat2: ['150+', 'Screen Events'], stat3: ['P2.6', 'Finest Pixel Pitch'],
  },
  {
    slug: 'sound', icon: 'sound', name: 'Sound Production', tagline: 'Audio Engineering', seed: 'bkm-sound', realImage: 'images/sound.png',
    summary: 'Concert-grade line array and audio engineering for events of every scale — crystal-clear coverage from front row to back.',
    features: ['Line array & point-source PA systems', 'Wireless mics, IEMs & stage monitoring', 'FOH & monitor engineering', 'Acoustic treatment for indoor venues', 'Multi-zone audio distribution', 'Live recording & broadcast mix feeds'],
    process: ['Venue acoustics assessment', 'System design & speaker placement', 'Load-in & line check', 'Live mixing & monitoring', 'Teardown & equipment audit'],
    stat1: ['300+', 'Shows Mixed'], stat2: ['40+', 'Venues Covered'], stat3: ['0', 'Feedback Incidents'],
  },
  {
    slug: 'photography', icon: 'camera', name: 'Photography', tagline: 'Event & Studio', seed: 'bkm-photo', realImage: 'images/photography.png',
    summary: 'Candid, corporate, and studio photography that captures the energy of your event and the polish your brand deserves.',
    features: ['Event & candid photography', 'Corporate headshots & team shoots', 'Product & studio photography', 'Drone & aerial photography', 'Same-day edited highlights', 'Print-ready & web-optimized delivery'],
    process: ['Shot list & mood board', 'On-site coverage', 'Culling & selection', 'Retouching & color grade', 'Gallery delivery'],
    stat1: ['20,000+', 'Photos Delivered Yearly'], stat2: ['48hr', 'Average Turnaround'], stat3: ['200+', 'Events Covered'],
  },
  {
    slug: 'videography', icon: 'video', name: 'Videography', tagline: 'Cinematic Coverage', seed: 'bkm-video', realImage: 'images/videography.png',
    summary: 'Cinematic event videography and corporate video production — from single-camera interviews to full multi-angle event coverage.',
    features: ['Multi-angle event videography', 'Corporate & brand video production', 'Interview & testimonial filming', 'Drone cinematography', 'Same-day edit (SDE) for events', 'Slow-motion & gimbal work'],
    process: ['Creative brief & storyboard', 'Shoot day coverage', 'Edit & color grade', 'Sound design & mix', 'Final delivery in all formats'],
    stat1: ['600+', 'Videos Produced'], stat2: ['4K/6K', 'Capture Resolution'], stat3: ['95%', 'Client Retention'],
  },
  {
    slug: 'post-production', icon: 'clapper', name: 'Post Production', tagline: 'Highlights, Reels', seed: 'bkm-post', realImage: 'images/post-production.png',
    summary: 'Fast-turnaround editing, highlight reels, and social-ready cuts that keep your event alive long after it ends.',
    features: ['Event highlight reels', 'Social media reels & shorts', 'Color grading & correction', 'Motion graphics & titling', 'Sound design & mixing', 'Multi-format exports (16:9, 9:16, 1:1)'],
    process: ['Footage ingest & organizing', 'Rough cut & client review', 'Color & sound finishing', 'Motion graphics pass', 'Final export & delivery'],
    stat1: ['1,200+', 'Edits Delivered'], stat2: ['24–72hr', 'Turnaround Options'], stat3: ['3', 'Revision Rounds Included'],
  },
  {
    slug: 'short-films', icon: 'film', name: 'Short Films & Documentary', tagline: 'Storytelling', seed: 'bkm-film', realImage: 'images/short-films.png',
    summary: 'Narrative-driven short films and documentaries that tell your brand or cause story with cinematic craft.',
    features: ['Concept development & scripting', 'Documentary-style interviews', 'Cinematic narrative shorts', 'Location scouting & permits', 'Original score & sound design', 'Festival & broadcast-ready masters'],
    process: ['Concept & script', 'Pre-production & scouting', 'Principal photography', 'Edit & post', 'Final mastering & delivery'],
    stat1: ['25+', 'Films Produced'], stat2: ['10', 'Festival Selections'], stat3: ['4K', 'Delivery Standard'],
  },
  {
    slug: 'digital-marketing', icon: 'chart', name: 'Digital Marketing', tagline: 'Growth & Performance', seed: 'bkm-digital', realImage: 'images/digital-marketing.png',
    summary: 'Data-driven digital marketing — SEO, paid ads, and campaign strategy that turns your media assets into measurable growth.',
    features: ['SEO & website optimization', 'Paid search & social campaigns', 'Email & WhatsApp marketing', 'Brand strategy & positioning', 'Landing page & funnel design', 'Monthly analytics & ROI reporting'],
    process: ['Discovery & audit', 'Strategy & channel plan', 'Campaign build & launch', 'Optimization & scaling', 'Reporting & review'],
    stat1: ['80+', 'Campaigns Run'], stat2: ['3.5x', 'Avg. ROAS'], stat3: ['60+', 'Clients Served'],
  },
  {
    slug: 'it-infra', icon: 'network', name: 'IT Infra', tagline: 'Website Development', seed: 'bkm-it', realImage: 'images/it-infra.png',
    summary: 'Websites that present your business well, from design and development to hosting and maintenance.',
    features: ['Structured network cabling', 'Event Wi-Fi & bandwidth management', 'Server & storage setup', 'On-site IT support staffing', 'Firewall & network security', 'Hardware procurement & leasing'],
    process: ['Understand your needs', 'Design the pages', 'Build the website', 'Test on mobile and desktop', 'Launch and maintain'],
    stat1: ['150+', 'Networks Deployed'], stat2: ['99.9%', 'Network Uptime'], stat3: ['24/7', 'On-site Support'],
  },
];

const ICONS = {
  broadcast: '<path d="M12 2a6 6 0 0 1 6 6c0 2.5-1.3 4.1-2 5h-8c-.7-.9-2-2.5-2-5a6 6 0 0 1 6-6z"/><circle cx="12" cy="8" r="2"/><path d="M8 22h8l-1-4h-6z"/>',
  screen: '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4"/>',
  sound: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="0.8"/>',
  camera: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l1.5-3h5L16 7"/><circle cx="12" cy="13.5" r="3.5"/>',
  video: '<rect x="2" y="6" width="13" height="12" rx="2"/><path d="M15 10l6-3v10l-6-3z"/>',
  clapper: '<path d="M3 9l16-3 1 4-16 3z"/><rect x="3" y="10" width="18" height="10" rx="1"/><path d="M7 10l-2-4M12 9l-2-4M17 8l-2-4"/>',
  megaphone: '<path d="M3 10v4h3l8 4V6l-8 4z"/><path d="M17 9a4 4 0 0 1 0 6"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
  cctv: '<path d="M3 7l9-3 9 3"/><rect x="9" y="9" width="10" height="5" rx="1"/><path d="M5 20l4-6M9 16l-1 4"/>',
  case: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M4 20h16"/><path d="M4 11l6-5 5 3 5-6"/>',
  network: '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v6M12 13l-6 4M12 13l6 4"/>',
};

function svgIcon(name, size = 24) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
}

function img(seed, w, h) {
  return `https://picsum.photos/seed/${seed}/${w}/${h}`;
}


function serviceImg(s, w, h, depth = 0) {
  const p = depth === 0 ? '' : '../';
  return s.realImage ? p + s.realImage : img(s.seed, w, h);
}

function nav(active, depth) {
  const p = depth === 0 ? '' : '../';
  const link = (href, label, key) => `<a href="${p}${href}" class="${active === key ? 'active' : ''}">${label}</a>`;
  return `
  <div class="bkx-float-nav">
    <a href="${p}index.html" class="bkx-float-brand"><img src="${p}images/bkmlogo.png" alt="BK Media"></a>
    <nav class="bkx-float-links">
      ${link('about.html', 'About Us', 'about')}
      ${link('services.html', 'Services', 'services')}
      ${link('portfolio.html', 'Work Showcase', 'portfolio')}
      ${link('contact.html', 'Contact', 'contact')}
    </nav>
    <div class="bkx-float-right">
      <a href="https://wa.me/919904399884" data-enquire class="bkx-float-cta">Start a Project</a>
    </div>
  </div>`;
}

function footer(depth) {
  const p = depth === 0 ? '' : '../';
  return `
  <footer class="site-footer">
    <div class="footer-glow footer-glow--a"></div>
    <div class="footer-glow footer-glow--b"></div>
    <div class="footer-dotgrid"></div>
    <div class="footer-watermark-wrap" aria-hidden="true">
      <span class="footer-watermark">BK Media</span>
    </div>

    <div class="container footer-top">
      <div class="footer-brand">
        <a href="${p}index.html" class="brand footer-brand-mark"><img src="${p}images/bkmlogo.png" alt="BK Media" class="brand-logo"></a>
        <p>End-to-end media and event solutions designed to create impactful experiences and deliver results.</p>
        <div class="social-row">
          <a href="https://www.instagram.com/bkmediaofficial/" target="_blank" rel="noopener" aria-label="Instagram"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1"/></svg></a>
          <a href="https://www.facebook.com/bkmediaservice" target="_blank" rel="noopener" aria-label="Facebook"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M15 8h-2a2 2 0 0 0-2 2v10M9 14h6"/><path d="M15 2H5a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V9"/></svg></a>
          <a href="https://www.youtube.com/channel/UCrzkuT6tGQSt8lP7KbJAdKw" target="_blank" rel="noopener" aria-label="YouTube"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor" stroke="none"/></svg></a>
          <a href="https://in.linkedin.com/company/bk-media-company" target="_blank" rel="noopener" aria-label="LinkedIn"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 10v7M7 7v.01M11 17v-4.5a2 2 0 0 1 4 0V17M11 12.5v4.5"/></svg></a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Services</h4>
        <a href="${p}services/broadcasting.html">Live Streaming &amp; Broadcasting</a><a href="${p}services/led-screen.html">LED Screen</a><a href="${p}services/sound.html">Sound Production</a><a href="${p}services/photography.html">Photography</a><a href="${p}services/videography.html">Videography</a><a href="${p}services/post-production.html">Post Production</a>
      </div>
      <div class="footer-col">
        <h4>More Services</h4>
        <a href="${p}services/short-films.html">Short Films & Documentary</a><a href="${p}services/digital-marketing.html">Digital Marketing</a><a href="${p}services/it-infra.html">IT Infra</a>
        <h4 class="footer-col-sub">Company</h4>
        <a href="${p}about.html">About Us</a>
        <a href="${p}portfolio.html">Work Showcase</a>
        <a href="${p}contact.html">Contact</a>
      </div>
      <div class="footer-col footer-col--contact">
        <h4>Get in touch</h4>
        <a href="mailto:connect@bkmedia.co.in" class="footer-contact-row">
          <span class="footer-contact-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/></svg></span>
          <span>connect@bkmedia.co.in</span>
        </a>
        <a href="tel:+919904399884" class="footer-contact-row">
          <span class="footer-contact-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 2 6a2 2 0 0 1 2-2z"/></svg></span>
          <span>+91 99043 99884</span>
        </a>
        <div class="footer-contact-row footer-contact-row--address">
          <span class="footer-contact-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s7-7.2 7-12.5A7 7 0 0 0 5 9.5C5 14.8 12 22 12 22z"/><circle cx="12" cy="9.5" r="2.4"/></svg></span>
          <span class="muted">Office No. 201-202, The Orion, Sarkhej - Gandhinagar Hwy, near Shree Balaji Temple, Ahmedabad, Gujarat 382481</span>
        </div>
      </div>
    </div>
    <div class="container footer-bottom">
      <p>&copy; <span id="year"></span> BK Media. All rights reserved.</p>
      <button class="back-to-top" id="backToTop" aria-label="Back to top">↑</button>
    </div>
  </footer>`;
}

function page({ title, description, active, depth = 0, body, extraHead = '', bodyClass = '', tailSection = '', hideNav = false }) {
  const p = depth === 0 ? '' : '../';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title} | BK Media</title>
<meta name="description" content="${description}">
<link rel="icon" href="data:,">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Sora:wght@500;600;700;800&family=Playfair+Display:ital@0;1&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${p}css/style.css">
${extraHead}
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
${hideNav ? `<a href="${p}index.html" class="bkx-home-logo"><img src="${p}images/bkmlogo-light.png" alt="BK Media"></a>` : nav(active, depth)}
${body}
${tailSection ? `<div class="bkx-cf-wrap">${tailSection}${footer(depth)}</div>` : footer(depth)}
<script src="${p}js/main.js"></script>
</body>
</html>`;
}

// ---------- HOME ----------
const PORTFOLIO_CATEGORY_SLUG = {
  'Broadcasting': 'broadcasting',
  'LED & Sound': 'led-screen',
  'Photography': 'photography',
  'Videography': 'videography',
  'Digital': 'digital-marketing',
};
const PROJECTS = [
  { title: 'Orbit Tech Product Launch', cat: 'Broadcasting', seed: 'bkm-port-0' },
  { title: 'Lumen Music Festival', cat: 'LED & Sound', seed: 'bkm-port-1' },
  { title: 'Verge Annual Summit', cat: 'Photography', seed: 'bkm-port-2' },
  { title: 'Atlas Corporate Film', cat: 'Videography', seed: 'bkm-port-3' },
  { title: 'Nova Brand Campaign', cat: 'Digital', seed: 'bkm-port-4' },
  { title: 'Pulse Convocation Ceremony', cat: 'Broadcasting', seed: 'bkm-port-5' },
  { title: 'Skyline Stage Experience', cat: 'LED & Sound', seed: 'bkm-port-6' },
  { title: 'Founders Day Portraits', cat: 'Photography', seed: 'bkm-port-7' },
  { title: 'Horizon Short Documentary', cat: 'Videography', seed: 'bkm-port-8' },
  { title: 'Meridian Social Rollout', cat: 'Digital', seed: 'bkm-port-9' },
  { title: 'Zenith Live Broadcast', cat: 'Broadcasting', seed: 'bkm-port-10' },
  { title: 'Cascade Wall Installation', cat: 'LED & Sound', seed: 'bkm-port-11' },
];

const MOTION_SLUGS = ['led-screen', 'broadcasting', 'sound', 'short-films', 'digital-marketing'];

const homeBody = `
<section class="bkx-canvas" id="bkxCanvas">

  <div class="bkx-slide bkx-slide--active">
    <div class="bkx-canvas-bg" aria-hidden="true"><img src="images/event-fireworks.jpg" alt="Event production fireworks"></div>
    <div class="container bkx-canvas-inner">
      <p class="bkx-canvas-tagline"><span></span>Creative / Production / Digital</p>
      <h1 class="bkx-canvas-headline">We turn ideas into<br><em class="bkx-slide-em">Experiences.</em></h1>
      <p class="bkx-canvas-sub">From the first spark to the final frame, BK Media brings brands to life through production, visuals, experiences and digital creativity.</p>
    </div>
  </div>

  <div class="bkx-slide">
    <div class="bkx-canvas-bg" aria-hidden="true"><img src="images/home-slide-temple-event.jpg" alt="Dignitaries and saints at a temple event covered by BK Media"></div>
    <div class="container bkx-canvas-inner">
      <p class="bkx-canvas-tagline"><span></span>Live Broadcast / Photography / Videography</p>
      <h1 class="bkx-canvas-headline">Every sacred moment,<br><em class="bkx-slide-em">Beautifully covered.</em></h1>
      <p class="bkx-canvas-sub">From temple festivals to VIP visits — multi-camera live broadcasting, photography and videography that capture every moment as it happens.</p>
    </div>
  </div>

  <div class="bkx-slide">
    <div class="bkx-canvas-bg" aria-hidden="true"><img src="images/home-slide-stage-show.jpg" alt="Grand stage with LED screens, lighting and fireworks at a night event" style="object-position:center 85%"></div>
    <div class="container bkx-canvas-inner">
      <p class="bkx-canvas-tagline"><span></span>LED Screen / Sound / Live Production</p>
      <h1 class="bkx-canvas-headline">Stages that light up<br><em class="bkx-slide-em">The Night.</em></h1>
      <p class="bkx-canvas-sub">Giant LED walls, concert-grade sound and multi-camera live production — complete technical support for grand events, from setup to showtime.</p>
    </div>
  </div>

  <div class="bkx-canvas-edgebar" aria-hidden="true"><span id="bkxCanvasProgress"></span></div>
  <nav class="bkx-slider-nav" aria-label="Slide navigation">
    <button class="bkx-slider-dot bkx-slider-dot--active" data-index="0" aria-label="Slide 1"></button>
    <button class="bkx-slider-dot" data-index="1" aria-label="Slide 2"></button>
    <button class="bkx-slider-dot" data-index="2" aria-label="Slide 3"></button>
  </nav>
</section>

<section class="bkx-about" id="bkxAbout">
  <div class="container bkx-about-grid">
    <div class="bkx-about-brand reveal">
      <div class="bkx-about-logo"><img src="images/bkmlogo.png" alt="BK Media — Connect Globally"></div>
      <ul class="bkx-about-facts">
        <li><strong>2019</strong><span>Founded</span></li>
        <li><strong>120+</strong><span>Core Staff</span></li>
        <li><strong>India</strong><span>Nationwide Crews</span></li>
      </ul>
    </div>
    <div class="bkx-about-copy reveal">
      <span class="bkx-kicker">02 — Who We Are</span>
      <h2>One accountable team,<br><em>from concept to archive.</em></h2>
      <p class="bkx-about-lead">BK Media is a full-service media and event-production company offering everything from concept and planning to live broadcasting, post-production, and secure archiving.</p>
      <p>Founded in 2019, we provide photography, cinematography, AV films, motion graphics, and multi-camera broadcasting through a single, accountable team. With a 120+ core staff and the ability to scale crews nationwide, we deliver reliable, high-quality coverage supported by in-house control rooms, advanced networking, and strong data-security practices.</p>
      <p>Our end-to-end workflows, redundant infrastructure, and compliance with all legal registrations make BK Media a trusted partner for large-scale events and creative media projects across India.</p>
      <a href="about.html" class="bkx-text-link bkx-about-more">View About Us &rarr;</a>
    </div>
  </div>
</section>

<section class="bkx-services">
  <div class="bkx-services-bg" aria-hidden="true"></div>
  <span class="bkx-services-blob bkx-services-blob--a" aria-hidden="true"></span>
  <span class="bkx-services-blob bkx-services-blob--b" aria-hidden="true"></span>
  <div class="container bkx-section-head reveal">
    <span class="bkx-kicker">03 — Nine Services, One Creative Universe</span>
    <h2>What We Do</h2>
  </div>
  <div class="bkx-acc-wrap">
  <button type="button" class="bkx-acc-arrow bkx-acc-arrow--prev" data-dir="-1" aria-label="Previous service">←</button>
  <button type="button" class="bkx-acc-arrow bkx-acc-arrow--next" data-dir="1" aria-label="Next service">→</button>
  <div class="services-accordion-viewport reveal">
    <div class="services-accordion" id="homeServicesAccordion">
      ${Array(2).fill(SERVICES).flat().map((s, i) => `
      <a class="accordion-panel" href="services/${s.slug}.html">
        <div class="accordion-media">
          <div class="accordion-overlay"></div>
          <span class="accordion-num">${String((i % SERVICES.length) + 1).padStart(2, '0')}</span>
          <div class="accordion-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${HOME_ICONS[s.slug]}</svg></div>
          <div class="accordion-caption">
            <h3>${s.name}</h3>
            <span class="accordion-arrow">Explore →</span>
          </div>
        </div>
      </a>`).join('')}
    </div>
  </div>
  </div>
  <div class="container center bkx-acc-more">
    <a href="services.html" class="bkx-text-link">View all services →</a>
  </div>
</section>

<section class="bkx-work">
  <div class="bkx-work-bg" aria-hidden="true"></div>
  <span class="bkx-work-blob bkx-work-blob--a" aria-hidden="true"></span>
  <span class="bkx-work-blob bkx-work-blob--b" aria-hidden="true"></span>
  <span class="bkx-work-blob bkx-work-blob--c" aria-hidden="true"></span>
  <span class="bkx-work-ring bkx-work-ring--a" aria-hidden="true"></span>
  <span class="bkx-work-ring bkx-work-ring--b" aria-hidden="true"></span>
  <span class="bkx-work-ring bkx-work-ring--c" aria-hidden="true"></span>
  <span class="bkx-work-diagonal" aria-hidden="true"></span>
  <span class="bkx-work-dot-accent bkx-work-dot-accent--a" aria-hidden="true"></span>
  <span class="bkx-work-dot-accent bkx-work-dot-accent--b" aria-hidden="true"></span>
  <div class="container bkx-section-head">
    <span class="bkx-kicker">04 — The Work Wall</span>
    <h2 class="reveal split-text">Work Showcase</h2>
  </div>
  <div class="container bkx-work-grid bkx-work-grid--photos" id="bkxWorkGrid">
    <a class="bkx-work-item reveal" href="portfolio.html#mandvo-navratri">
      <img src="images/work-umiya-performers.jpg" alt="Mandvo Navratri — Vishv Umiya Foundation, Jaspur">
      <span class="bkx-work-item-arrow">↗</span>
      <div class="bkx-work-item-meta"><h3>Mandvo Navratri</h3></div>
    </a>
    <a class="bkx-work-item reveal" href="portfolio.html#gujarat-polo">
      <img src="images/work-polo-trophy.jpg" alt="Gujarat Polo Tournament — winning team lifting the trophy" style="object-position:center 9%">
      <span class="bkx-work-item-arrow">↗</span>
      <div class="bkx-work-item-meta"><h3>Gujarat Polo Tournament</h3></div>
    </a>
    <a class="bkx-work-item reveal" href="portfolio.html#holi-salangpur">
      <img src="images/work-holi-salangpur-colours.jpg" alt="Holi in Salangpur — colour blasts over the temple">
      <span class="bkx-work-item-arrow">↗</span>
      <div class="bkx-work-item-meta"><h3>Holi in Salangpur</h3></div>
    </a>
    <a class="bkx-work-item reveal" href="portfolio.html#king-of-salangpur">
      <img src="images/work-salangpur-inauguration.jpg" alt="King of Salangpur inauguration">
      <span class="bkx-work-item-arrow">↗</span>
      <div class="bkx-work-item-meta"><h3>King of Salangpur Inauguration</h3></div>
    </a>
    <a class="bkx-work-item reveal" href="portfolio.html#sgvp-annual-function">
      <img src="images/work-sgvp-fireworks.jpg" alt="SGVP Annual Function — fireworks over the campus">
      <span class="bkx-work-item-arrow">↗</span>
      <div class="bkx-work-item-meta"><h3>SGVP Annual Function</h3></div>
    </a>
    <a class="bkx-work-item reveal" href="portfolio.html#yatrik-bhuvan">
      <img src="images/work-yatrik-bhuvan-ribbon.jpg" alt="Shri Gopalanand Swami Yatrik Bhuvan opening ceremony">
      <span class="bkx-work-item-arrow">↗</span>
      <div class="bkx-work-item-meta"><h3>Yatrik Bhuvan Opening</h3></div>
    </a>
    <a class="bkx-work-item reveal" href="portfolio.html#mahuva-mahotsav">
      <img src="images/work-mahuva-mandap.jpg" alt="Mahuva Mahotsav — decorated mandap and stage">
      <span class="bkx-work-item-arrow">↗</span>
      <div class="bkx-work-item-meta"><h3>Mahuva Mahotsav</h3></div>
    </a>
    <a class="bkx-work-item reveal" href="portfolio.html#shatamrut-mahotsav">
      <img src="images/work-shatamrut-mahotsav.jpg" alt="Shatamrut Mahotsav">
      <span class="bkx-work-item-arrow">↗</span>
      <div class="bkx-work-item-meta"><h3>Shatamrut Mahotsav</h3></div>
    </a>
    <a class="bkx-work-item reveal" href="portfolio.html#gandhinagar-katha">
      <img src="images/work-gandhinagar-katha.jpg" alt="Hanuman Chalisa Katha, Gandhinagar">
      <span class="bkx-work-item-arrow">↗</span>
      <div class="bkx-work-item-meta"><h3>Hanuman Chalisa Katha — Gandhinagar</h3></div>
    </a>
    <div class="bkx-work-follow" id="bkxWorkFollow" aria-hidden="true"><span>View Project</span></div>
  </div>
  <div class="container center" style="margin-top:36px;">
    <a href="portfolio.html" class="bkx-text-link">View full portfolio →</a>
  </div>
</section>

<section class="bkx-clients">
  <span class="bkx-clients-blob bkx-clients-blob--a" aria-hidden="true"></span>
  <div class="container bkx-section-head bkx-section-head--center reveal">
    <span class="bkx-kicker">05 — The Client Universe</span>
    <h2>Brands We've Teamed Up With</h2>
  </div>
  <div class="bkx-clients-wrap" id="bkxClientsWrap">
    <div class="bkx-clients-track">
      <span class="bkx-client-card"><span class="bkx-client-card-mark">A</span><span class="bkx-client-card-name">Amar Swarn Mandir</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">A</span><span class="bkx-client-card-name">Anand Gurukul</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">D</span><span class="bkx-client-card-name">Dholaka Mandir</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">D</span><span class="bkx-client-card-name">Dholeradham</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">D</span><span class="bkx-client-card-name">Droneshwar Gurukul</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">E</span><span class="bkx-client-card-name">Exovin</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">G</span><span class="bkx-client-card-name">Gadhpurdham</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">G</span><span class="bkx-client-card-name">Gandhinagar Gurukul</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">G</span><span class="bkx-client-card-name">Giribapu Katha</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">H</span><span class="bkx-client-card-name">Harinagar-Pij Mandir</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">H</span><span class="bkx-client-card-name">Hariprakash Swami Katha</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">H</span><span class="bkx-client-card-name">Himali Vyas Naik</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">J</span><span class="bkx-client-card-name">Jetalpur Mandir</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">J</span><span class="bkx-client-card-name">Junagadh Mandir</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">K</span><span class="bkx-client-card-name">Keisha Greens</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">A</span><span class="bkx-client-card-name">Amar Swarn Mandir</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">A</span><span class="bkx-client-card-name">Anand Gurukul</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">D</span><span class="bkx-client-card-name">Dholaka Mandir</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">D</span><span class="bkx-client-card-name">Dholeradham</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">D</span><span class="bkx-client-card-name">Droneshwar Gurukul</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">E</span><span class="bkx-client-card-name">Exovin</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">G</span><span class="bkx-client-card-name">Gadhpurdham</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">G</span><span class="bkx-client-card-name">Gandhinagar Gurukul</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">G</span><span class="bkx-client-card-name">Giribapu Katha</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">H</span><span class="bkx-client-card-name">Harinagar-Pij Mandir</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">H</span><span class="bkx-client-card-name">Hariprakash Swami Katha</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">H</span><span class="bkx-client-card-name">Himali Vyas Naik</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">J</span><span class="bkx-client-card-name">Jetalpur Mandir</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">J</span><span class="bkx-client-card-name">Junagadh Mandir</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">K</span><span class="bkx-client-card-name">Keisha Greens</span></span>
    </div>
    <div class="bkx-clients-track bkx-clients-track--reverse">
      <span class="bkx-client-card"><span class="bkx-client-card-mark">K</span><span class="bkx-client-card-name">Kubernagar Mandir</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">L</span><span class="bkx-client-card-name">Lightshades Films</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">L</span><span class="bkx-client-card-name">Loyadham Mandir</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">M</span><span class="bkx-client-card-name">Mandvo Navratri</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">M</span><span class="bkx-client-card-name">Moksh Media</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">N</span><span class="bkx-client-card-name">New Jersey Mandir</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">N</span><span class="bkx-client-card-name">Nexus</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">N</span><span class="bkx-client-card-name">Night Zero</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">N</span><span class="bkx-client-card-name">Nikol Gurukul</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">P</span><span class="bkx-client-card-name">Paralight Pictures</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">P</span><span class="bkx-client-card-name">Prabhu Prasad</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">R</span><span class="bkx-client-card-name">Radhika Fashion</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">R</span><span class="bkx-client-card-name">Rajkot Gurukul</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">R</span><span class="bkx-client-card-name">RK Decorators</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">S</span><span class="bkx-client-card-name">Sahaj Delight</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">K</span><span class="bkx-client-card-name">Kubernagar Mandir</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">L</span><span class="bkx-client-card-name">Lightshades Films</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">L</span><span class="bkx-client-card-name">Loyadham Mandir</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">M</span><span class="bkx-client-card-name">Mandvo Navratri</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">M</span><span class="bkx-client-card-name">Moksh Media</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">N</span><span class="bkx-client-card-name">New Jersey Mandir</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">N</span><span class="bkx-client-card-name">Nexus</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">N</span><span class="bkx-client-card-name">Night Zero</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">N</span><span class="bkx-client-card-name">Nikol Gurukul</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">P</span><span class="bkx-client-card-name">Paralight Pictures</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">P</span><span class="bkx-client-card-name">Prabhu Prasad</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">R</span><span class="bkx-client-card-name">Radhika Fashion</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">R</span><span class="bkx-client-card-name">Rajkot Gurukul</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">R</span><span class="bkx-client-card-name">RK Decorators</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">S</span><span class="bkx-client-card-name">Sahaj Delight</span></span>
    </div>
    <div class="bkx-clients-track">
      <span class="bkx-client-card"><span class="bkx-client-card-mark">S</span><span class="bkx-client-card-name">Saladit</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">S</span><span class="bkx-client-card-name">Salangpur Mandir</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">S</span><span class="bkx-client-card-name">Samved Media</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">S</span><span class="bkx-client-card-name">Sardardham</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">S</span><span class="bkx-client-card-name">Sarkar Jewellers</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">S</span><span class="bkx-client-card-name">SGVP Gurukul</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">S</span><span class="bkx-client-card-name">SJGP</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">S</span><span class="bkx-client-card-name">Soparivala</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">V</span><span class="bkx-client-card-name">Vachnamrut Sound</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">V</span><span class="bkx-client-card-name">Vadi Vadodara</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">V</span><span class="bkx-client-card-name">Vadtal Mandir</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">V</span><span class="bkx-client-card-name">Vibos</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">V</span><span class="bkx-client-card-name">Vishv Umiya Foundation</span></span>
      <span class="bkx-client-card"><span class="bkx-client-card-mark">V</span><span class="bkx-client-card-name">Voscart Labs</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">S</span><span class="bkx-client-card-name">Saladit</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">S</span><span class="bkx-client-card-name">Salangpur Mandir</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">S</span><span class="bkx-client-card-name">Samved Media</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">S</span><span class="bkx-client-card-name">Sardardham</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">S</span><span class="bkx-client-card-name">Sarkar Jewellers</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">S</span><span class="bkx-client-card-name">SGVP Gurukul</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">S</span><span class="bkx-client-card-name">SJGP</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">S</span><span class="bkx-client-card-name">Soparivala</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">V</span><span class="bkx-client-card-name">Vachnamrut Sound</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">V</span><span class="bkx-client-card-name">Vadi Vadodara</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">V</span><span class="bkx-client-card-name">Vadtal Mandir</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">V</span><span class="bkx-client-card-name">Vibos</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">V</span><span class="bkx-client-card-name">Vishv Umiya Foundation</span></span>
      <span class="bkx-client-card" aria-hidden="true"><span class="bkx-client-card-mark">V</span><span class="bkx-client-card-name">Voscart Labs</span></span>
    </div>
  </div>
</section>

`;

const homeFinalSection = `
<section class="bkx-final">
  <div class="container bkx-final-grid">
    <div class="bkx-final-inner reveal">
      <span class="bkx-kicker bkx-final-kicker">06 — Let's Build Something</span>
      <h2 class="split-text">YOUR NEXT IDEA<br>STARTS HERE.</h2>
      <div class="bkx-final-row">
        <a href="https://wa.me/919904399884" data-enquire class="bkx-final-cta bkx-magnetic">
          <span class="bkx-magnetic-inner">Start a project <span class="bkx-final-cta-arrow">→</span></span>
        </a>
      </div>
    </div>
    <div class="bkx-final-badge reveal" aria-hidden="true">
      <svg class="bkx-final-badge-ring" viewBox="0 0 200 200">
        <defs><path id="bkxFinalBadgePath" d="M 100,100 m -80,0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"/></defs>
        <text><textPath href="#bkxFinalBadgePath">START A PROJECT • LET'S TALK • </textPath></text>
      </svg>
      <span class="bkx-final-badge-arrow">↗</span>
    </div>
  </div>
</section>`;

const HOME_ICONS = {
  'broadcasting': '<circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19.1 4.9a10 10 0 0 1 0 14.2M4.9 19.1a10 10 0 0 1 0-14.2"/>',
  'led-screen': '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M6 12.5h.01M10 12.5h.01M14 12.5h.01M18 12.5h.01"/>',
  'sound': '<rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="14" r="4"/><circle cx="12" cy="14" r="1"/><path d="M12 6h.01"/>',
  'photography': '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3.5"/>',
  'videography': '<rect x="2" y="7" width="14" height="12" rx="2"/><path d="M16 11l6-3.5v11L16 15"/><circle cx="6" cy="4.5" r="2"/><circle cx="12" cy="4.5" r="2"/>',
  'post-production': '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>',
  'short-films': '<path d="M20.2 6L3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"/><path d="M6.2 5.3l3.1 3.9M12.4 3.4l3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  'digital-marketing': '<path d="M3 11l18-5v12L3 14z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  'it-infra': '<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01M11 7h7M11 17h7"/>'
};

fs.writeFileSync(path.join(ROOT, 'index.html'), page({
  title: 'Home', description: 'BK Media — end-to-end media and event solutions: broadcasting, LED screens, sound, photography, videography and digital marketing.',
  active: 'home', depth: 0, body: homeBody, tailSection: homeFinalSection,
  bodyClass: 'bkx-home', hideNav: true,
  extraHead: `<link rel="stylesheet" href="css/home.css">
<script src="js/home.js" defer></script>`,
}));

// ---------- ABOUT ----------
const aboutBody = `
<section class="ax-hero">
  <div class="container reveal">
    <span class="ax-tag">About the company</span>
    <h1>We are <em>BK Media.</em></h1>
    <p>A media and event-production company from Ahmedabad. We bring creative people and technical people under one roof, so your event is in one pair of hands.</p>
  </div>
</section>

<section class="ax-bento-sec">
  <div class="container ax-bento">
    <article class="ax-tile ax-story reveal">
      <h2>Our story</h2>
      <p>BK Media was founded in 2019. Today a core team of 120+ people works across nine services, from live broadcasting and LED screens to films, digital marketing and IT infrastructure.</p>
    </article>
    <figure class="ax-tile ax-office reveal"><img src="images/office-lobby.jpg" alt="BK Media office reception"><figcaption>Head office, Ahmedabad</figcaption></figure>
    <div class="ax-tile ax-num ax-num--blue reveal"><strong>2019</strong><span>Founded</span></div>
    <div class="ax-tile ax-num ax-num--pink reveal"><strong>120+</strong><span>Core staff</span></div>
    <article class="ax-tile ax-people ax-people--design reveal"><h3>Designers</h3><p>Stage visuals, motion graphics, posters and social media creatives.</p></article>
    <article class="ax-tile ax-people ax-people--video reveal"><h3>Video makers</h3><p>AV films, highlight videos, documentaries and editing.</p></article>
    <article class="ax-tile ax-people ax-people--tech reveal"><h3>Technicians</h3><p>Cameras, sound, LED screens, control rooms and networking.</p></article>
    <div class="ax-tile ax-num ax-num--dark reveal"><strong>India</strong><span>Crews scale nationwide</span></div>
  </div>
</section>

<section class="ax-believe">
  <div class="container">
    <span class="ax-tag reveal">What we stand for</span>
    <ul>
      <li class="reveal"><h2>Own the job.</h2><p>One accountable team, from the first idea to the archive.</p></li>
      <li class="reveal"><h2>Be ready.</h2><p>In-house control rooms and backup infrastructure for show day.</p></li>
      <li class="reveal"><h2>Keep it safe.</h2><p>Strong data-security practices and all legal registrations in place.</p></li>
    </ul>
  </div>
</section>

<section class="ax-end">
  <div class="container reveal">
    <h2>Let's work together.</h2>
    <a href="contact.html" class="ax-btn">Contact Us</a>
  </div>
</section>
`;

fs.writeFileSync(path.join(ROOT, 'about.html'), page({
  title: 'About Us', description: 'About BK Media, a media and event-production company in Ahmedabad.',
  active: 'about', depth: 0, body: aboutBody,
}));

// ---------- SERVICES OVERVIEW ----------
const servicesBody = `
<section class="svc-hero">
  <div class="svc-hero-bg" aria-hidden="true"><img src="images/home-slide-stage-show.jpg" alt=""></div>
  <div class="container svc-hero-inner reveal">
    <p class="work-hero-eyebrow"><span></span>Our Services</p>
    <h1>Nine disciplines.<br><em>One accountable studio.</em></h1>
    <p class="work-hero-sub">End-to-end media and event solutions designed to create impactful experiences and deliver results. Explore each service below.</p>
    <nav class="svc-chips" aria-label="Jump to a service">
      ${SERVICES.map(s => `<a href="#svc-${s.slug}">${svgIcon(s.icon, 22)}<span>${s.name}</span></a>`).join('')}
    </nav>
  </div>
</section>

<section class="section svc-grid-section">
  <div class="container svc-grid">
    ${SERVICES.map((s, i) => `
    <a class="svc-card reveal" id="svc-${s.slug}" href="services/${s.slug}.html">
      <div class="svc-card-media"><img src="images/home-service-${s.slug}.jpg" alt="${s.name}" loading="lazy"><b>${String(i + 1).padStart(2, '0')}</b></div>
      <div class="svc-card-body">
        <span class="svc-card-icon">${svgIcon(s.icon, 22)}</span>
        <span class="svc-card-tag">${s.tagline}</span>
        <h3>${s.name}</h3>
        <p>${s.summary}</p>
        <span class="svc-card-link">Explore service <i>&rarr;</i></span>
      </div>
    </a>`).join('')}
  </div>
</section>

<section class="section services-dir-cta">
  <div class="container services-dir-cta-inner reveal">
    <span class="services-dir-cta-dotgrid" aria-hidden="true"></span>
    <span class="services-dir-cta-glow services-dir-cta-glow--a" aria-hidden="true"></span>
    <span class="services-dir-cta-glow services-dir-cta-glow--b" aria-hidden="true"></span>
    <div class="services-dir-cta-text">
      <h2>Not sure which<br>service fits?</h2>
      <p class="services-dir-cta-sub">Tell us about your event and we'll map the right mix of services to your budget.</p>
      <a href="contact.html" class="btn btn-primary btn-lg">Talk to a Producer<span class="btn-arrow">→</span></a>
    </div>
    <div class="services-dir-cta-ring" aria-hidden="true">
      <div class="services-dir-cta-ring-center">${SERVICES.length}<small>Services</small></div>
      ${SERVICES.slice(0, 6).map((s, i) => `<span class="services-dir-cta-ring-icon services-dir-cta-ring-icon--${i}">${svgIcon(s.icon, 18)}</span>`).join('')}
    </div>
  </div>
</section>
`;

fs.writeFileSync(path.join(ROOT, 'services.html'), page({
  title: 'Services', description: 'Explore all BK Media services: broadcasting, LED screen, sound, photography, videography, post-production, social media marketing, short films, CCTV, digital marketing, and IT infrastructure.',
  active: 'services', depth: 0, body: servicesBody,
}));

// ---------- INDIVIDUAL SERVICE PAGES ----------
// Service pages with their own gallery photos (images/<file>-1..3.jpg)
const GALLERIES = {
  'sound': { file: 'sound-gallery',
    titles: ['Line Array Rig', 'Front of House Mixing', 'Flown Line Array'],
    alts: ['Line array speakers hung from a lighting truss', 'Digital mixing console facing a temple-style stage inside a large festival pavilion', 'Line array speakers chain-hoisted on a truss tower against a blue sky'] },
  'led-screen': { file: 'led-gallery',
    titles: ['Bhagwat Saptah, Ganeshpura', 'Krishna Stage Backdrop', 'GIFA Awards 2025'],
    alts: ['LED screens on the Rajtaj Parivar Bhagwat Saptah stage', 'LED backdrop showing Krishna with a flute, under a floral ceiling', 'LED stage for the GIFA 2025 film awards'] },
  'photography': { file: 'photography-gallery',
    titles: ['Gimbal Camera Crew', 'Event Photographer', 'Tripod Coverage'],
    alts: ['Two BK Media camera operators with headsets filming on a gimbal', 'Photographer checking a camera with flash at a festival venue', 'Camera operator on a tripod in front of a temple-style stage'] },
  'videography': { file: 'videography-gallery',
    titles: ['Cinematic Gimbal Shot', 'Dual-Camera Operator', 'Broadcast Camera'],
    alts: ['Videographer in a white kurta filming with a gimbal in front of a temple-style stage', 'Camera operator with a gimbal rig beside a tripod camera at the main stage', 'Camera operator using a long lens on a tripod inside a large festival venue'] },
  'digital-marketing': { file: 'digital-marketing-gallery',
    titles: ['Social Media Management', 'SEO', 'Reports &amp; Analytics'],
    alts: ['Laptop showing a social media marketing chart, surrounded by social app icons', 'SEO graphic showing search engine, keywords, rankings, meta tags, backlinks and traffic', 'Hands typing on a laptop showing a spreadsheet report'] },
};

// Service pages whose top photo differs from the home page one
const HERO_PHOTOS = {
  'sound': { file: 'sound-hero', shape: 'tall' },
  'it-infra': { file: 'it-infra-hero', shape: 'square' },
  'videography': { file: 'videography-hero', shape: 'tall' },
  'photography': { file: 'photography-hero', shape: 'tall' },
  'led-screen': { file: 'led-screen-hero', shape: 'wide' },
  'digital-marketing': { file: 'digital-marketing-hero', shape: 'square' },
};

SERVICES.forEach((s, idx) => {
  const prev = SERVICES[(idx - 1 + SERVICES.length) % SERVICES.length];
  const next = SERVICES[(idx + 1) % SERVICES.length];
  const related = SERVICES.filter(x => x.slug !== s.slug).sort(() => 0.5 - (idx * 7 % 13) / 13).slice(0, 3);

  const body = `
<section class="sd-hero${HERO_PHOTOS[s.slug] ? ' sd-hero--' + HERO_PHOTOS[s.slug].shape : ''}">
  <div class="sd-hero-bg" aria-hidden="true"><img src="../images/${HERO_PHOTOS[s.slug] ? HERO_PHOTOS[s.slug].file : 'home-service-' + s.slug}.jpg" alt=""></div>
  <span class="sd-hero-num" aria-hidden="true">${String(idx + 1).padStart(2, '0')}</span>
  <div class="container sd-hero-inner">
    <a href="../services.html" class="back-link reveal">← All Services</a>
    <div class="sd-hero-grid">
      <div class="sd-hero-copy reveal">
        <p class="sd-hero-eyebrow"><span></span>${s.tagline}</p>
        <h1>${s.name}</h1>
        <p class="sd-hero-summary">${s.summary}</p>
        <div class="sd-hero-meta" aria-hidden="true"><i>${svgIcon(s.icon, 22)}</i><b>${String(idx + 1).padStart(2, '0')}</b> / 09</div>
      </div>
      <figure class="sd-hero-frame reveal">
        <img src="../images/${HERO_PHOTOS[s.slug] ? HERO_PHOTOS[s.slug].file : 'home-service-' + s.slug}.jpg" alt="${s.name} by BK Media">
      </figure>
    </div>
  </div>
</section>

<section class="section alt service-doc">
  <div class="container service-doc-layout">
    <aside class="service-doc-sidebar">
      <div class="service-doc-sidebar-inner reveal">
        <div class="service-doc-icon">${svgIcon(s.icon, 24)}</div>
        <h3>${s.name}</h3>
        <p>${s.tagline}</p>
        <nav class="service-doc-nav" id="serviceDocNav">
          <a href="#overview" class="active">Overview</a>
          <a href="#process">Process</a>
          <a href="#gallery">Gallery</a>
          <a href="#related">Related</a>
        </nav>
${s.slug === 'it-infra' ? `
        <div class="service-doc-channels">
          <h4>What we build</h4>
          <ul>
            <li>Business websites</li>
            <li>Event pages</li>
            <li>Registration forms</li>
            <li>Hosting</li>
            <li>Maintenance</li>
          </ul>
        </div>` : s.slug === 'digital-marketing' ? `
        <div class="service-doc-channels">
          <h4>What we handle</h4>
          <ul>
            <li>SEO</li>
            <li>Paid Ads</li>
            <li>Social Media</li>
            <li>WhatsApp</li>
            <li>Email</li>
            <li>Branding</li>
          </ul>
        </div>` : `
        <div class="service-doc-stats">
          <div><strong>${s.stat1[0]}</strong><span>${s.stat1[1]}</span></div>
          <div><strong>${s.stat2[0]}</strong><span>${s.stat2[1]}</span></div>
          <div><strong>${s.stat3[0]}</strong><span>${s.stat3[1]}</span></div>
        </div>`}
      </div>
    </aside>

    <div class="service-doc-content stack-cards">
      <div class="service-doc-section stack-card" id="overview" style="top:${96}px;z-index:1;">
        <span class="service-doc-tag">01 — Overview</span>
        <h2 class="split-text">What's included</h2>
        ${s.slug === 'it-infra' ? `<div class="itx-cols">
          <div class="itx-col reveal">
            <h3>Website</h3>
            <ul>
              <li>Website design and development</li>
              <li>Mobile-friendly pages</li>
              <li>Event pages and online registration</li>
              <li>Domain, hosting and SSL setup</li>
              <li>Website updates and maintenance</li>
            </ul>
          </div>
        </div>` : `<div class="included-list included-list--doc">
          ${s.features.map((f, i) => `
          <div class="included-row reveal">
            <span class="included-row-accent"></span>
            <span class="included-row-num">${String(i + 1).padStart(2, '0')}</span>
            <p>${f}</p>
            <span class="included-row-check">✓</span>
          </div>`).join('')}
        </div>`}
      </div>

      <div class="service-doc-section stack-card" id="process" style="top:${118}px;z-index:2;">
        <span class="service-doc-tag">02 — Process</span>
        <h2 class="split-text">How we deliver ${s.name}</h2>
        <ol class="service-doc-steps">
          ${s.process.map((p, i) => `
          <li class="reveal"><span>${String(i + 1).padStart(2, '0')}</span><p>${p}</p></li>`).join('')}
        </ol>
      </div>

      <div class="service-doc-section stack-card" id="gallery" style="top:${140}px;z-index:3;">
        <span class="service-doc-tag">03 — Gallery</span>
        <h2>Deployments</h2>
        ${s.slug === 'it-infra' ? `<div class="portfolio-masonry portfolio-masonry--doc">
          <a class="portfolio-masonry-item reveal" href="../contact.html">
            <div class="portfolio-masonry-media"><img src="../images/it-infra-card-1.jpg" alt="Dholera Dham Mahotsav website home page"></div>
            <div class="portfolio-masonry-overlay">
              <span class="portfolio-simple-cat">IT Infra</span>
              <h3>Dholera Dham Website</h3>
              <span class="portfolio-masonry-arrow">↗</span>
            </div>
          </a>
          <a class="portfolio-masonry-item reveal" href="../contact.html">
            <div class="portfolio-masonry-media"><img src="../images/it-infra-card-2.jpg" alt="Ecommerce Bazar website home page"></div>
            <div class="portfolio-masonry-overlay">
              <span class="portfolio-simple-cat">IT Infra</span>
              <h3>Ecommerce Bazar Website</h3>
              <span class="portfolio-masonry-arrow">↗</span>
            </div>
          </a>
          <a class="portfolio-masonry-item reveal" href="../contact.html">
            <div class="portfolio-masonry-media"><img src="../images/it-infra-card-3.jpg" alt="Salangpur PRO temple management dashboard"></div>
            <div class="portfolio-masonry-overlay">
              <span class="portfolio-simple-cat">IT Infra</span>
              <h3>Salangpur PRO Dashboard</h3>
              <span class="portfolio-masonry-arrow">↗</span>
            </div>
          </a>
        </div>` : `<div class="portfolio-masonry portfolio-masonry--doc">
          ${[1,2,3].map(i => `
          <a class="portfolio-masonry-item reveal" href="../contact.html">
            <div class="portfolio-masonry-media zoom-scroll"><img src="${GALLERIES[s.slug] ? '../images/' + GALLERIES[s.slug].file + '-' + i + '.jpg' : img(s.seed + '-g' + i, 700, 700)}" alt="${GALLERIES[s.slug] ? GALLERIES[s.slug].alts[i - 1] : s.name + ' gallery ' + i}"></div>
            <div class="portfolio-masonry-overlay">
              <span class="portfolio-simple-cat">${s.name}</span>
              <h3>${GALLERIES[s.slug] ? GALLERIES[s.slug].titles[i - 1] : 'Deployment ' + String(i).padStart(2, '0')}</h3>
              <span class="portfolio-masonry-arrow">↗</span>
            </div>
          </a>`).join('')}
        </div>`}
      </div>

      <div class="service-doc-section stack-card" id="related" style="top:${162}px;z-index:4;">
        <span class="service-doc-tag">04 — Explore More</span>
        <h2>Related services</h2>
        <div class="services-doc-related">
          ${related.map((r, i) => `
          <a class="services-doc-related-item reveal" href="${r.slug}.html">
            <span class="services-doc-related-num">${String(i + 1).padStart(2, '0')}</span>
            <span class="services-doc-related-icon">${svgIcon(r.icon)}</span>
            <div>
              <h3>${r.name}</h3>
              <p>${r.tagline}</p>
            </div>
            <span class="services-doc-related-arrow">↗</span>
          </a>`).join('')}
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section cta-band section-dark service-doc-ctaband">
  <span class="section-dark-dotgrid" aria-hidden="true"></span>
  <span class="section-dark-blob section-dark-blob--a" aria-hidden="true"></span>
  <span class="section-dark-blob section-dark-blob--b" aria-hidden="true"></span>
  <div class="container cta-band-inner service-doc-cta-inner reveal">
    <h2>Ready to bring ${s.name} to your event?</h2>
    <p>Get a tailored quote within 24 hours.</p>
    <a href="https://wa.me/919904399884" data-enquire class="btn btn-primary btn-lg">Request a Quote</a>
  </div>
</section>
`;

  fs.writeFileSync(path.join(SERVICES_DIR, `${s.slug}.html`), page({
    title: s.name, description: s.summary, active: 'services', depth: 1, body,
  }));
});

// ---------- PORTFOLIO ----------
const PORTFOLIO_CATEGORIES = ['Broadcasting', 'LED & Sound', 'Photography', 'Videography', 'Digital'];
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const portfolioBody = `
<section class="work-hero">
  <span class="work-hero-glow work-hero-glow--a" aria-hidden="true"></span>
  <span class="work-hero-glow work-hero-glow--b" aria-hidden="true"></span>
  <div class="container work-hero-inner reveal">
    <p class="work-hero-eyebrow"><span></span>Our Work</p>
    <h1>Selected <em>Productions.</em></h1>
    <p class="work-hero-sub">Temples, festivals, stages and arenas. Pick a frame to step into the event.</p><a href="workcase2.html" class="work-year-btn">See events by year <b aria-hidden="true">&rarr;</b></a>    <div class="work-hero-stats">
      <div><strong>Many</strong><span>Featured Events</span></div>
      <div><strong>3 Lakh+</strong><span>Largest Gathering</span></div>
    </div>
  </div>
  <div class="work-reel">
    <div class="work-reel-track">
        <a class="work-reel-card" href="#mandvo-navratri"><img src="images/thumbs/umiya-performers.jpg" alt=""><span><b>01</b>Mandvo Navratri</span></a>
        <a class="work-reel-card" href="#yatrik-bhuvan"><img src="images/thumbs/yatrik-bhuvan-ribbon.jpg" alt=""><span><b>02</b>Yatrik Bhuvan Opening</span></a>
        <a class="work-reel-card" href="#vadtal-mahotsav"><img src="images/thumbs/vadtal-mahotsav-hall.jpg" alt=""><span><b>03</b>Vadtal Mahotsav</span></a>
        <a class="work-reel-card" href="#king-of-salangpur"><img src="images/thumbs/salangpur-inauguration.jpg" alt=""><span><b>04</b>King of Salangpur</span></a>
        <a class="work-reel-card" href="#shatamrut-mahotsav"><img src="images/thumbs/shatamrut-mahotsav.jpg" alt=""><span><b>05</b>Shatamrut Mahotsav</span></a>
        <a class="work-reel-card" href="#gandhinagar-katha"><img src="images/thumbs/gandhinagar-katha.jpg" alt=""><span><b>06</b>Gandhinagar Katha</span></a>
        <a class="work-reel-card" href="#surat-katha"><img src="images/thumbs/surat-katha-crowd.jpg" alt=""><span><b>07</b>Surat Yuva Katha</span></a>
        <a class="work-reel-card" href="#gujarat-polo"><img src="images/thumbs/polo-match.jpg" alt=""><span><b>08</b>Gujarat Polo Tournament</span></a>
        <a class="work-reel-card" href="#holi-salangpur"><img src="images/thumbs/holi-salangpur-colours.jpg" alt=""><span><b>09</b>Holi in Salangpur</span></a>
        <a class="work-reel-card" href="#sgvp-annual-function"><img src="images/thumbs/sgvp-fireworks.jpg" alt=""><span><b>10</b>SGVP Annual Function</span></a>
        <a class="work-reel-card" href="#mahuva-mahotsav"><img src="images/thumbs/mahuva-mandap.jpg" alt=""><span><b>11</b>Mahuva Mahotsav</span></a>
        <a class="work-reel-card" href="#hanuman-jayanti"><img src="images/thumbs/hanuman-jayanti-stage.jpg" alt=""><span><b>12</b>Hanuman Jayanti</span></a>
        <a class="work-reel-card" href="#mandvo-navratri" tabindex="-1" aria-hidden="true"><img src="images/thumbs/umiya-performers.jpg" alt=""><span><b>01</b>Mandvo Navratri</span></a>
        <a class="work-reel-card" href="#yatrik-bhuvan" tabindex="-1" aria-hidden="true"><img src="images/thumbs/yatrik-bhuvan-ribbon.jpg" alt=""><span><b>02</b>Yatrik Bhuvan Opening</span></a>
        <a class="work-reel-card" href="#vadtal-mahotsav" tabindex="-1" aria-hidden="true"><img src="images/thumbs/vadtal-mahotsav-hall.jpg" alt=""><span><b>03</b>Vadtal Mahotsav</span></a>
        <a class="work-reel-card" href="#king-of-salangpur" tabindex="-1" aria-hidden="true"><img src="images/thumbs/salangpur-inauguration.jpg" alt=""><span><b>04</b>King of Salangpur</span></a>
        <a class="work-reel-card" href="#shatamrut-mahotsav" tabindex="-1" aria-hidden="true"><img src="images/thumbs/shatamrut-mahotsav.jpg" alt=""><span><b>05</b>Shatamrut Mahotsav</span></a>
        <a class="work-reel-card" href="#gandhinagar-katha" tabindex="-1" aria-hidden="true"><img src="images/thumbs/gandhinagar-katha.jpg" alt=""><span><b>06</b>Gandhinagar Katha</span></a>
        <a class="work-reel-card" href="#surat-katha" tabindex="-1" aria-hidden="true"><img src="images/thumbs/surat-katha-crowd.jpg" alt=""><span><b>07</b>Surat Yuva Katha</span></a>
        <a class="work-reel-card" href="#gujarat-polo" tabindex="-1" aria-hidden="true"><img src="images/thumbs/polo-match.jpg" alt=""><span><b>08</b>Gujarat Polo Tournament</span></a>
        <a class="work-reel-card" href="#holi-salangpur" tabindex="-1" aria-hidden="true"><img src="images/thumbs/holi-salangpur-colours.jpg" alt=""><span><b>09</b>Holi in Salangpur</span></a>
        <a class="work-reel-card" href="#sgvp-annual-function" tabindex="-1" aria-hidden="true"><img src="images/thumbs/sgvp-fireworks.jpg" alt=""><span><b>10</b>SGVP Annual Function</span></a>
        <a class="work-reel-card" href="#mahuva-mahotsav" tabindex="-1" aria-hidden="true"><img src="images/thumbs/mahuva-mandap.jpg" alt=""><span><b>11</b>Mahuva Mahotsav</span></a>
        <a class="work-reel-card" href="#hanuman-jayanti" tabindex="-1" aria-hidden="true"><img src="images/thumbs/hanuman-jayanti-stage.jpg" alt=""><span><b>12</b>Hanuman Jayanti</span></a>
    </div>
  </div>
</section>

<section class="section work-events" id="portfolioGrid">
  <div class="container">
    <article class="work-event" id="mandvo-navratri">
      <div class="work-event-copy reveal">
        <span class="work-event-num">01</span>
        <h2>Mandvo Navratri</h2>
        <p class="work-event-tagline">Vishv Umiya Foundation, Jaspur</p>
        <h3>The event</h3>
        <p>A Navratri night of live folk music and Garba, hosted by the <strong>Vishv Umiya Foundation</strong>, with a packed ground of celebrants in festive dress.</p>
        <h3>On stage</h3>
        <ul><li>Live singers and musicians</li><li>Truss-built stage with concert lighting</li><li>LED wall backdrop and large-format sound</li></ul>
      </div>
      <div class="work-event-media reveal">
        <img src="images/work-umiya-performers.jpg" alt="Mandvo Navratri — Vishv Umiya Foundation, Jaspur - singers performing" loading="lazy">
        <img src="images/work-umiya-stage.jpg" alt="Mandvo Navratri — Vishv Umiya Foundation, Jaspur - aerial view of the stage and crowd" loading="lazy">
      </div>
    </article>
    <article class="work-event work-event--flip" id="yatrik-bhuvan">
      <div class="work-event-copy reveal">
        <span class="work-event-num">02</span>
        <h2>Shri Gopalanand Swami Yatrik Bhuvan Opening</h2>
        <h3>Scale of event</h3>
        <p>More than <strong>1 lakh</strong> visitors.</p>
        <h3>High-profile presence</h3>
        <p>Hosted <strong>Home Minister Shri Amit Shah and his family</strong>, along with other key dignitaries.</p>
      </div>
      <div class="work-event-media reveal">
        <img src="images/work-yatrik-bhuvan-ribbon.jpg" alt="Shri Gopalanand Swami Yatrik Bhuvan Opening" loading="lazy">
        <img src="images/work-yatrik-bhuvan-stage.jpg" alt="Shri Gopalanand Swami Yatrik Bhuvan Opening" loading="lazy">
      </div>
    </article>
    <article class="work-event" id="vadtal-mahotsav">
      <div class="work-event-copy reveal">
        <span class="work-event-num">03</span>
        <h2>Vadtal Dwishatabdi Mahotsav</h2>
        <h3>Scale of event</h3>
        <p><strong>10-day</strong> spiritual festival with over <strong>1 lakh</strong> daily visitors.</p>
        <h3>High-profile presence</h3>
        <p>Successfully hosted a <strong>2-way live online session</strong> with <strong>Prime Minister Shri Narendra Modi</strong>.</p>
      </div>
      <div class="work-event-media reveal">
        <img src="images/work-vadtal-mahotsav-hall.jpg" alt="Vadtal Dwishatabdi Mahotsav" loading="lazy">
        <img src="images/work-vadtal-live-session.jpg" alt="Vadtal Dwishatabdi Mahotsav" loading="lazy">
      </div>
    </article>
    <article class="work-event work-event--flip" id="king-of-salangpur">
      <div class="work-event-copy reveal">
        <span class="work-event-num">04</span>
        <h2>King of Salangpur Inauguration</h2>
        <h3>Scale of event</h3>
        <p>More than <strong>2 lakh</strong> visitors.</p>
        <h3>High-profile presence</h3>
        <p>Hosted <strong>Home Minister Shri Amit Shah and his family</strong>, along with other key dignitaries.</p>
      </div>
      <div class="work-event-media reveal">
        <img src="images/work-salangpur-inauguration.jpg" alt="King of Salangpur Inauguration" loading="lazy">
      </div>
    </article>
    <article class="work-event" id="shatamrut-mahotsav">
      <div class="work-event-copy reveal">
        <span class="work-event-num">05</span>
        <h2>Shatamrut Mahotsav</h2>
        <h3>Scale of event</h3>
        <p>A <strong>7-day</strong> event with over <strong>70 thousand+</strong> visitors daily.</p>
        <h3>High-profile presence</h3>
        <ul><li>Shri Vijaybhai Rupani — Former Chief Minister, Gujarat</li><li>Shri Vaju Bhai Wala — The Governor of Karnataka</li><li>Shri Govind Giri Ji Maharaj — Treasurer of Shri Ram Janmabhoomi Teerth Kshetra Trust</li><li>Shri Bhupendrasinh Chudasama — Political Leader</li><li>Shri Tridandi Srimannarayana Ramanuja Chinna Jeeyar Swami</li></ul>
      </div>
      <div class="work-event-media reveal">
        <img src="images/work-shatamrut-mahotsav.jpg" alt="Shatamrut Mahotsav" loading="lazy">
      </div>
    </article>
    <article class="work-event work-event--flip" id="gandhinagar-katha">
      <div class="work-event-copy reveal">
        <span class="work-event-num">06</span>
        <h2>Hanuman Chalisa Katha — Gandhinagar</h2>
        <h3>Scale of event</h3>
        <p>A <strong>7-day</strong> event with over <strong>70 thousand+</strong> visitors daily.</p>
        <h3>High-profile presence</h3>
        <ul><li>Shri Harshbhai Sanghvi — Home Minister, Gujarat</li><li>Spiritual Leaders</li></ul>
      </div>
      <div class="work-event-media reveal">
        <img src="images/work-gandhinagar-katha.jpg" alt="Hanuman Chalisa Katha — Gandhinagar" loading="lazy">
      </div>
    </article>
    <article class="work-event" id="surat-katha">
      <div class="work-event-copy reveal">
        <span class="work-event-num">07</span>
        <h2>Hanuman Chalisa Yuva Katha — Surat</h2>
        <h3>Scale of event</h3>
        <p>More than <strong>3 lakh</strong> visitors.</p>
        <h3>High-profile presence</h3>
        <ul><li>Acharyashri Devvratji — Governor, Gujarat</li><li>Shri Mansukh Mandaviya — Minister of Labour and Employment of India</li><li>Spiritual Leaders</li></ul>
      </div>
      <div class="work-event-media reveal">
        <img src="images/work-surat-katha-crowd.jpg" alt="Hanuman Chalisa Yuva Katha — Surat" loading="lazy">
        <img src="images/work-surat-katha-speakers.jpg" alt="Hanuman Chalisa Yuva Katha — Surat" loading="lazy">
      </div>
    </article>
    <article class="work-event work-event--portraits work-event--flip" id="gujarat-polo">
      <div class="work-event-copy reveal">
        <span class="work-event-num">08</span>
        <h2>Gujarat Polo Tournament</h2>
        <p class="work-event-tagline">Ahmedabad Polo Tournament — Gujarat Polo Club</p>
        <h3>The event</h3>
        <p>High-speed polo under the floodlights, from the first chukker to the trophy lift.</p>
        <h3>Highlights</h3>
        <ul><li>Fast-paced night matches on the arena</li><li><strong>Pune Warriors</strong> crowned the winning team</li><li>Trophy presentation ceremony</li></ul>
      </div>
      <div class="work-event-media reveal">
        <img src="images/work-polo-match.jpg" alt="Gujarat Polo Tournament — players contesting the ball" loading="lazy">
        <img src="images/work-polo-player.jpg" alt="Gujarat Polo Tournament — Pune Warriors player in action" loading="lazy">
      </div>
    </article>
    <article class="work-event" id="holi-salangpur">
      <div class="work-event-copy reveal">
        <span class="work-event-num">09</span>
        <h2>Holi in Salangpur</h2>
        <p class="work-event-tagline">Rangotsav at Salangpurdham</p>
        <h3>The event</h3>
        <p>The festival of colours at <strong>Salangpurdham</strong>, with a vast crowd waving saffron flags around the richly decorated temple as clouds of colour fill the sky.</p>
        <h3>Highlights</h3>
        <ul><li>Grand colour blasts over the temple</li><li>Temple dressed in multicolour drapes</li><li>Festive procession through a sea of devotees</li></ul>
      </div>
      <div class="work-event-media reveal">
        <img src="images/work-holi-salangpur-colours.jpg" alt="Holi in Salangpur — colour blasts over the temple" loading="lazy">
        <img src="images/work-holi-salangpur-crowd.jpg" alt="Holi in Salangpur — crowd with saffron flags" loading="lazy">
      </div>
    </article>
    <article class="work-event work-event--flip" id="sgvp-annual-function">
      <div class="work-event-copy reveal">
        <span class="work-event-num">10</span>
        <h2>SGVP Annual Function</h2>
        <p class="work-event-tagline">Rishtey — The threads that connect us</p>
        <h3>The event</h3>
        <p>A grand annual function with students performing on stage, a large audience seated across the lawn and fireworks lighting up the SGVP campus.</p>
        <h3>Highlights</h3>
        <ul><li>Fireworks over the illuminated campus building</li><li>Truss-built stage with a giant LED backdrop</li><li>Stage lighting and smoke-jet effects</li></ul>
      </div>
      <div class="work-event-media reveal">
        <img src="images/work-sgvp-fireworks.jpg" alt="SGVP Annual Function — fireworks over the campus" loading="lazy">
        <img src="images/work-sgvp-stage.jpg" alt="SGVP Annual Function — students performing on stage" loading="lazy">
      </div>
    </article>
    <article class="work-event" id="mahuva-mahotsav">
      <div class="work-event-copy reveal">
        <span class="work-event-num">11</span>
        <h2>Mahuva Mahotsav</h2>
        <p class="work-event-tagline">Mahuva Murti Pratishtha Mahotsav</p>
        <h3>The event</h3>
        <p>A grand murti pratishtha celebration at <strong>Mahuva</strong>, with saints and devotees gathered in a richly decorated mandap and festivities continuing into the night.</p>
        <h3>Highlights</h3>
        <ul><li>Vast decorated mandap with a temple-style stage</li><li>LED screen and stage lighting</li><li>Night-time performances before a large gathering</li></ul>
      </div>
      <div class="work-event-media reveal">
        <img src="images/work-mahuva-mandap.jpg" alt="Mahuva Mahotsav — decorated mandap and stage" loading="lazy">
        <img src="images/work-mahuva-celebration.jpg" alt="Mahuva Mahotsav — night performance before the gathering" loading="lazy">
      </div>
    </article>
    <article class="work-event work-event--flip" id="hanuman-jayanti">
      <div class="work-event-copy reveal">
        <span class="work-event-num">12</span>
        <h2>Hanuman Jayanti</h2>
        <p class="work-event-tagline">Celebrations at Salangpurdham</p>
        <h3>The event</h3>
        <p>Hanuman Jayanti at <strong>Salangpurdham</strong>, with the temple complex glowing in festive lights and a vast gathering before the towering King of Salangpur statue.</p>
        <h3>Highlights</h3>
        <ul><li>Temple and campus lit up across the night</li><li>Live music on an open stage beside the statue</li><li>LED screens and truss-mounted lighting for the crowd</li></ul>
      </div>
      <div class="work-event-media reveal">
        <img src="images/work-hanuman-jayanti-stage.jpg" alt="Hanuman Jayanti — King of Salangpur statue, stage and crowd" loading="lazy">
        <img src="images/work-hanuman-jayanti-temple.jpg" alt="Hanuman Jayanti — aerial view of the illuminated temple" loading="lazy">
      </div>
    </article>
  </div>
</section>

<section class="section cta-band section-dark portfolio-cta-dark">
  <span class="section-dark-dotgrid" aria-hidden="true"></span>
  <span class="portfolio-cta-blob portfolio-cta-blob--c" aria-hidden="true"></span>
  <span class="portfolio-cta-ghost" aria-hidden="true">LET'S TALK</span>
  <div class="container portfolio-cta-split reveal">
    <div class="portfolio-cta-split-left">
      <h2>Want results<br>like these?</h2>
    </div>
    <div class="portfolio-cta-split-right">
      <p>Let's scope your next production — tell us what you're planning and we'll take it from there.</p>
      <a href="https://wa.me/919904399884" data-enquire class="btn btn-primary btn-lg">Start a Project</a>
    </div>
  </div>
</section>
`;

fs.writeFileSync(path.join(ROOT, 'portfolio.html'), page({
  title: 'Work Showcase', description: 'Browse BK Media\'s portfolio of events, broadcasts, photography, videography, and digital campaigns.',
  active: 'portfolio', depth: 0, body: portfolioBody,
}));

// ---------- CONTACT ----------
const contactBody = `
<section class="ct-hero">
  <div class="container reveal">
    <p class="work-hero-eyebrow"><span></span>Contact</p>
    <h1>Let's <em>talk.</em></h1>
    <p class="work-hero-sub">Tell us about your event. We reply within one business day.</p>
  </div>
</section>

<section class="ct-body">
  <div class="container ct-wrap">
    <div class="ct-tiles">
      <a class="ct-tile reveal" href="tel:+919904399884">
        <span class="ct-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 2 6a2 2 0 0 1 2-2z"/></svg></span>
        <h3>Contact</h3>
        <p>+91 99043 99884</p>
      </a>
      <a class="ct-tile reveal" href="mailto:connect@bkmedia.co.in">
        <span class="ct-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/></svg></span>
        <h3>Email</h3>
        <p>connect@bkmedia.co.in</p>
      </a>
      <a class="ct-tile reveal" href="https://www.google.com/maps/search/?api=1&amp;query=The+Orion+Sarkhej+Gandhinagar+Highway+Ahmedabad+382481" target="_blank" rel="noopener">
        <span class="ct-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-7.2 7-12.5A7 7 0 0 0 5 9.5C5 14.8 12 22 12 22z"/><circle cx="12" cy="9.5" r="2.4"/></svg></span>
        <h3>Visit ↗</h3>
        <p>201-202, The Orion, S.G. Highway, Ahmedabad</p>
      </a>
    </div>

    <form class="ct-card reveal" id="contactForm">
      <div class="ct-card-side">
        <svg class="ct-plane" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></svg>
        <h2>Send a <em>message.</em></h2>
        <p>We are here to answer any question you may have.</p>
      </div>
      <div class="ct-card-fields">
        <div class="ct-field">
          <input type="text" id="name" name="name" required placeholder=" ">
          <label for="name">Your name</label>
        </div>
        <div class="ct-field">
          <input type="tel" id="phone" name="phone" required placeholder=" ">
          <label for="phone">Phone number</label>
        </div>
        <div class="ct-field">
          <input type="email" id="email" name="email" placeholder=" ">
          <label for="email">Email (optional)</label>
        </div>
        <div class="ct-field">
          <textarea id="message" name="message" rows="3" placeholder=" "></textarea>
          <label for="message">Message</label>
        </div>
        <button type="submit" class="ct-send">Send Message <span aria-hidden="true">→</span></button>
        <p class="form-note" id="formNote"></p>
      </div>
    </form>
  </div>
</section>
`;

fs.writeFileSync(path.join(ROOT, 'contact.html'), page({
  title: 'Contact', description: 'Get in touch with BK Media to plan broadcasting, LED, sound, photography, videography, or marketing for your next event.',
  active: 'contact', depth: 0, body: contactBody,
}));

// ---------- START A PROJECT ----------

console.log('Generated', 3 + SERVICES.length + 3, 'pages.');
