/* ==========================================================================
   Funnel Adder — Shared Site Script
   Injects the SAME header & footer (with class hooks) on every page from
   ONE place, so future changes only need to happen here.
   Also handles: mobile nav, dropdowns, FAQ accordions, sticky affiliate
   banner, back-to-top, newsletter + contact form submissions (Table API),
   and centralised affiliate link tracking.
   ========================================================================== */

/* ---------------------------------------------------------------------
   1. AFFILIATE LINKS — single source of truth for every CTA on the site.
   Update a link here and it updates everywhere via data-aff attributes.
   --------------------------------------------------------------------- */
const AFFILIATE_LINKS = {
  clickfunnels:    "https://www.clickfunnels.com/classic?cf_affiliate_id=2274259&affiliate_id=2274259",
  ofa:             "https://www.onefunnelaway.com/?aff=7c4de8fd-4690-404a-960f-1ee683c81c79",
  fbs:             "https://www.imallin.com/?aff=7c4de8fd-4690-404a-960f-1ee683c81c79",
  gohighlevel:     "https://www.gohighlevel.com/certifications?fp_ref=lutfar-rahman36",
  kartra:          "https://try.kartra.com/fnk9qkmx2fg3",
  systeme:         "https://systeme.io/",
  leadpages:       "https://www.leadpages.com/",
  activecampaign:  "https://www.activecampaign.com/",
  getresponse:     "https://www.getresponse.com/",
  convertkit:      "https://convertkit.com/"
};

/* Redirect-tracking (go-links) equivalent — matches .htaccess map so both
   environments (Apache /go/ redirects AND direct JS links) stay in sync. */
const GO_LINKS = {
  clickfunnels: "/go/clickfunnels",
  ofa: "/go/ofa",
  fbs: "/go/fbs",
  gohighlevel: "/go/gohighlevel",
  kartra: "/go/kartra",
  systeme: "/go/systeme",
  leadpages: "/go/leadpages",
  activecampaign: "/go/activecampaign",
  getresponse: "/go/getresponse",
  convertkit: "/go/convertkit"
};

/* ---------------------------------------------------------------------
   ROOT PATH HELPER — this site uses fully relative links so it works
   both locally/in-preview and when hosted at any path depth. Pages that
   live one folder deep (reviews/, comparisons/, blog/) need "../" prefixed
   to reach root-level assets & pages; root-level pages need nothing.
   --------------------------------------------------------------------- */
function getRootPath(){
  const path = window.location.pathname;
  const segments = path.split('/').filter(Boolean);
  // Remove the filename itself, count remaining folder depth
  if(segments.length > 0 && segments[segments.length-1].includes('.')) segments.pop();
  return segments.length > 0 ? '../'.repeat(segments.length) : '';
}
const ROOT = getRootPath();

/* Replace every [data-aff="key"] element's href with the real affiliate URL
   and enforce rel="nofollow sponsored noopener" + target=_blank + tracking */
function applyAffiliateLinks(){
  document.querySelectorAll('[data-aff]').forEach(el=>{
    const key = el.getAttribute('data-aff');
    if(AFFILIATE_LINKS[key]){
      el.setAttribute('href', AFFILIATE_LINKS[key]);
      el.setAttribute('rel','nofollow sponsored noopener');
      el.setAttribute('target','_blank');
      el.addEventListener('click', ()=>{
        try{
          const clicks = JSON.parse(localStorage.getItem('fa_aff_clicks')||'{}');
          clicks[key] = (clicks[key]||0)+1;
          localStorage.setItem('fa_aff_clicks', JSON.stringify(clicks));
          if(typeof gtag === 'function'){
            gtag('event','affiliate_click',{ 'affiliate_partner': key, 'page_path': window.location.pathname });
          }
        }catch(e){}
      });
    }
  });
}

/* ---------------------------------------------------------------------
   2. HEADER — single template used on every page.
   --------------------------------------------------------------------- */
function renderHeader(){
  const mount = document.getElementById('site-header');
  if(!mount) return;
  mount.className = 'site-header fa-header';
  mount.innerHTML = `
    <div class="topbar">
      <div class="container topbar-inner">
        <span class="topbar-text"><strong>One Funnel Away Challenge:</strong> Was $100 — Now FREE for a limited time</span>
        <a class="topbar-cta" data-aff="ofa" href="#">Claim Your Free Seat <i class="fa-solid fa-arrow-right"></i></a>
      </div>
    </div>
    <div class="container header-inner">
      <a href="https://funneladder.com/" class="logo" aria-label="Funnel Adder Home">
        <i class="fa-solid fa-filter-circle-dollar"></i> Funnel<span>Adder</span>
      </a>
      <nav class="main-nav" aria-label="Primary navigation">
        <a href="${ROOT}index.html">Home</a>
        <div class="nav-dropdown">
          <a>Reviews <i class="fa-solid fa-chevron-down"></i></a>
          <div class="dropdown-menu">
            <a href="${ROOT}reviews.html">All Reviews</a>
            <a href="${ROOT}reviews/clickfunnels-review.html">ClickFunnels Review</a>
            <a href="${ROOT}reviews/gohighlevel-review.html">GoHighLevel Review</a>
            <a href="${ROOT}reviews/systeme-io-review.html">Systeme.io Review</a>
            <a href="${ROOT}reviews/kartra-review.html">Kartra Review</a>
            <a href="${ROOT}reviews/leadpages-review.html">Leadpages Review</a>
            <a href="${ROOT}reviews/getresponse-review.html">GetResponse Review</a>
            <a href="${ROOT}reviews/activecampaign-review.html">ActiveCampaign Review</a>
            <a href="${ROOT}reviews/convertkit-review.html">ConvertKit Review</a>
            <a href="${ROOT}reviews/one-funnel-away-challenge-review.html">One Funnel Away Challenge</a>
            <a href="${ROOT}reviews/funnel-builder-secrets-review.html">Funnel Builder Secrets</a>
          </div>
        </div>
        <div class="nav-dropdown">
          <a>Compare <i class="fa-solid fa-chevron-down"></i></a>
          <div class="dropdown-menu">
            <a href="${ROOT}comparisons.html">All Comparisons</a>
            <a href="${ROOT}comparisons/clickfunnels-vs-gohighlevel.html">ClickFunnels vs GoHighLevel</a>
            <a href="${ROOT}comparisons/clickfunnels-vs-systeme-io.html">ClickFunnels vs Systeme.io</a>
            <a href="${ROOT}comparisons/clickfunnels-vs-getresponse.html">ClickFunnels vs GetResponse</a>
            <a href="${ROOT}comparisons/clickfunnels-vs-kartra.html">ClickFunnels vs Kartra</a>
            <a href="${ROOT}comparisons/best-funnel-builders-for-beginners.html">Best for Beginners</a>
            <a href="${ROOT}comparisons/best-sales-funnel-software-small-business.html">Best for Small Business</a>
          </div>
        </div>
        <a href="${ROOT}blog.html">Blog</a>
        <a href="${ROOT}resources.html">Resources</a>
        <a href="${ROOT}about.html">About</a>
        <a href="${ROOT}contact.html">Contact</a>
      </nav>
      <div class="header-actions">
        <a href="#" data-aff="clickfunnels" class="btn btn-cta btn-sm">Try ClickFunnels Free</a>
        <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle menu"><i class="fa-solid fa-bars"></i></button>
      </div>
    </div>
    <nav class="mobile-nav" id="mobileNav" aria-label="Mobile navigation">
      <a href="${ROOT}index.html">Home</a>
      <details>
        <summary>Reviews</summary>
        <div class="sub-links">
          <a href="${ROOT}reviews.html">All Reviews</a>
          <a href="${ROOT}reviews/clickfunnels-review.html">ClickFunnels Review</a>
          <a href="${ROOT}reviews/gohighlevel-review.html">GoHighLevel Review</a>
          <a href="${ROOT}reviews/systeme-io-review.html">Systeme.io Review</a>
          <a href="${ROOT}reviews/kartra-review.html">Kartra Review</a>
          <a href="${ROOT}reviews/leadpages-review.html">Leadpages Review</a>
          <a href="${ROOT}reviews/getresponse-review.html">GetResponse Review</a>
          <a href="${ROOT}reviews/activecampaign-review.html">ActiveCampaign Review</a>
          <a href="${ROOT}reviews/convertkit-review.html">ConvertKit Review</a>
          <a href="${ROOT}reviews/one-funnel-away-challenge-review.html">One Funnel Away Challenge</a>
          <a href="${ROOT}reviews/funnel-builder-secrets-review.html">Funnel Builder Secrets</a>
        </div>
      </details>
      <details>
        <summary>Compare</summary>
        <div class="sub-links">
          <a href="${ROOT}comparisons.html">All Comparisons</a>
          <a href="${ROOT}comparisons/clickfunnels-vs-gohighlevel.html">ClickFunnels vs GoHighLevel</a>
          <a href="${ROOT}comparisons/clickfunnels-vs-systeme-io.html">ClickFunnels vs Systeme.io</a>
          <a href="${ROOT}comparisons/clickfunnels-vs-getresponse.html">ClickFunnels vs GetResponse</a>
          <a href="${ROOT}comparisons/clickfunnels-vs-kartra.html">ClickFunnels vs Kartra</a>
          <a href="${ROOT}comparisons/best-funnel-builders-for-beginners.html">Best for Beginners</a>
          <a href="${ROOT}comparisons/best-sales-funnel-software-small-business.html">Best for Small Business</a>
        </div>
      </details>
      <a href="${ROOT}blog.html">Blog</a>
      <a href="${ROOT}resources.html">Resources</a>
      <a href="${ROOT}about.html">About</a>
      <a href="${ROOT}contact.html">Contact</a>
      <a href="#" data-aff="clickfunnels" class="btn btn-cta btn-block mobile-cta">Try ClickFunnels Free</a>
    </nav>
  `;

  const btn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('mobileNav');
  if(btn && nav){
    btn.addEventListener('click', ()=>{
      nav.classList.toggle('open');
      btn.innerHTML = nav.classList.contains('open') ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });
  }
}

/* ---------------------------------------------------------------------
   3. FOOTER — single template used on every page.
   --------------------------------------------------------------------- */
function renderFooter(){
  const mount = document.getElementById('site-footer');
  if(!mount) return;
  mount.className = 'site-footer fa-footer';
  const year = new Date().getFullYear();
  mount.innerHTML = `
    <div class="container footer-grid">
      <div class="footer-brand">
        <a href="https://funneladder.com/" class="logo"><i class="fa-solid fa-filter-circle-dollar"></i> Funnel<span>Adder</span></a>
        <p>Funnel Adder helps entrepreneurs, coaches, and digital marketers choose the right funnel-building and marketing automation software through honest reviews, in-depth comparisons, and actionable tutorials.</p>
        <div class="footer-social">
          <a href="https://www.facebook.com/7figurefunnelss/" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="https://www.youtube.com/@7FigureFunnels" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
          <a href="https://www.instagram.com/7figurefunnels_/" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
          <a href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Explore</h4>
        <ul>
          <li><a href="${ROOT}reviews.html">Software Reviews</a></li>
          <li><a href="${ROOT}comparisons.html">Comparisons</a></li>
          <li><a href="${ROOT}blog.html">Blog</a></li>
          <li><a href="${ROOT}resources.html">Free Resources</a></li>
          <li><a href="${ROOT}about.html">About Us</a></li>
          <li><a href="${ROOT}contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Top Tools</h4>
        <ul>
          <li><a href="${ROOT}reviews/clickfunnels-review.html">ClickFunnels</a></li>
          <li><a href="${ROOT}reviews/gohighlevel-review.html">GoHighLevel</a></li>
          <li><a href="${ROOT}reviews/systeme-io-review.html">Systeme.io</a></li>
          <li><a href="${ROOT}reviews/kartra-review.html">Kartra</a></li>
          <li><a href="${ROOT}reviews/leadpages-review.html">Leadpages</a></li>
          <li><a href="${ROOT}reviews/getresponse-review.html">GetResponse</a></li>
        </ul>
      </div>
      <div class="footer-col footer-newsletter">
        <h4>Get Free Funnel Tips</h4>
        <p style="font-size:.88rem;color:#94A3B8;margin-bottom:14px;">Weekly strategies to grow your business with sales funnels.</p>
        <form class="newsletter-form" data-source="footer">
          <input type="email" required placeholder="Your best email" aria-label="Email address">
          <button type="submit">Subscribe <i class="fa-solid fa-paper-plane"></i></button>
        </form>
        <p class="form-note footer-form-note"></p>
      </div>
    </div>
    <div class="container footer-disclosure">
      <strong>Affiliate Disclosure:</strong> Funnel Adder participates in affiliate programs including ClickFunnels, GoHighLevel, Kartra, Systeme.io, Leadpages, ActiveCampaign, GetResponse, ConvertKit, One Funnel Away Challenge, and Funnel Builder Secrets. We may earn a commission when you purchase through links on this site at no additional cost to you. We only recommend tools we genuinely believe can help grow your business. See our <a href="${ROOT}about.html" style="color:#A5B4FC;">About page</a> for more.
    </div>
    <div class="container footer-bottom">
      <span>&copy; ${year} Funnel Adder. All rights reserved.</span>
      <div class="footer-legal">
        <a href="${ROOT}Privacy-Policy.html">Privacy Policy</a>
        <a href="${ROOT}terms-and-conditions">Terms and Conditions</a>
        <a href="${ROOT}contact.html">Contact</a>
      </div>
    </div>
  `;

  const form = mount.querySelector('.newsletter-form');
  if(form) attachNewsletterForm(form);
}

/* ---------------------------------------------------------------------
   4. STICKY AFFILIATE BANNER
   --------------------------------------------------------------------- */
function renderStickyBanner(){
  const mount = document.getElementById('sticky-banner');
  if(!mount) return;
  if(sessionStorage.getItem('fa_sticky_closed') === '1') return;
  document.body.classList.add('has-sticky-banner');
  mount.innerHTML = `
    <div class="container sticky-banner-inner">
      <span><i class="fa-solid fa-fire" style="color:#FDBA74;"></i> <strong>Limited Offer:</strong> Join the One Funnel Away Challenge FREE (usually $100) + get Funnel Builder Secrets ($9,349 value bundle)</span>
      <div class="sticky-banner-actions">
        <a href="#" data-aff="ofa" class="btn-cta-sm">Claim Free Access</a>
        <button class="sticky-banner-close" id="stickyBannerClose" aria-label="Close banner">&times;</button>
      </div>
    </div>
  `;
  applyAffiliateLinks();
  document.getElementById('stickyBannerClose').addEventListener('click', ()=>{
    mount.classList.add('closed');
    document.body.classList.remove('has-sticky-banner');
    sessionStorage.setItem('fa_sticky_closed','1');
  });
}

/* ---------------------------------------------------------------------
   5. FAQ ACCORDION
   --------------------------------------------------------------------- */
function initFaqAccordions(){
  document.querySelectorAll('.faq-item .faq-question').forEach(q=>{
    q.addEventListener('click', ()=>{
      const item = q.closest('.faq-item');
      item.classList.toggle('open');
    });
  });
}

/* ---------------------------------------------------------------------
   6. BACK TO TOP
   --------------------------------------------------------------------- */
function initBackToTop(){
  const btn = document.getElementById('backToTop');
  if(!btn) return;
  window.addEventListener('scroll', ()=>{
    btn.classList.toggle('show', window.scrollY > 500);
  });
  btn.addEventListener('click', ()=> window.scrollTo({top:0,behavior:'smooth'}));
}

/* ---------------------------------------------------------------------
   7. FORMS — Newsletter (Table API: subscribers) & Contact (contact_messages)
   --------------------------------------------------------------------- */
function attachNewsletterForm(form){
  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const note = form.parentElement.querySelector('.form-note') || form.nextElementSibling;
    const email = input.value.trim();
    if(!email) return;
    const source = form.getAttribute('data-source') || 'unknown';
    try{
      await fetch('tables/subscribers', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ email, name:'', source })
      });
      if(note){ note.textContent = "You're in! Check your inbox for confirmation."; note.classList.add('success'); }
      form.reset();
    }catch(err){
      if(note){ note.textContent = "Something went wrong. Please try again."; }
    }
  });
}

function initAllNewsletterForms(){
  document.querySelectorAll('.newsletter-form').forEach(form=>{
    if(form.closest('#site-footer')) return; // handled in renderFooter
    attachNewsletterForm(form);
  });
}

function initContactForm(){
  const form = document.getElementById('contactForm');
  if(!form) return;
  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const note = document.getElementById('contactFormNote');
    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      subject: form.subject.value.trim(),
      message: form.message.value.trim(),
      status: 'new'
    };
    try{
      await fetch('tables/contact_messages', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(data)
      });
      note.textContent = "Thanks! Your message has been sent. We'll reply within 24-48 hours.";
      note.classList.add('success');
      form.reset();
    }catch(err){
      note.textContent = "Something went wrong sending your message. Please email us directly.";
    }
  });
}

/* ---------------------------------------------------------------------
   8. INIT
   --------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', ()=>{
  renderHeader();
  renderFooter();
  renderStickyBanner();
  applyAffiliateLinks();
  initFaqAccordions();
  initBackToTop();
  initAllNewsletterForms();
  initContactForm();
});
