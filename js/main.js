const CONSENT_KEY = 'asn-cookies-consent';

document.addEventListener('DOMContentLoaded', () => {
  if (typeof AOS !== 'undefined') AOS.init();
  initParallax();
  initMobileMenu();
  initCookieBanner();
  initMapPlaceholder();
  initConsentReset();
});

function initMobileMenu() {
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!menuToggle || !mobileMenu) return;

  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
    });
  });
}

function initParallax() {
  const parallaxElements = document.querySelectorAll('.parallax-bg');
  if (parallaxElements.length === 0) return;

  function updateParallax() {
    parallaxElements.forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.5;
      const rect = el.parentElement.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      const viewportCenter = window.innerHeight / 2;
      const offset = (centerY - viewportCenter) * speed;
      el.style.transform = `translate3d(0, ${-offset}px, 0)`;
    });
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateParallax();
        ticking = false;
      });
      ticking = true;
    }
  });

  updateParallax();
}

function initCookieBanner() {
  if (localStorage.getItem(CONSENT_KEY)) return;

  const banner = document.createElement('div');
  banner.className = 'cookie-banner';
  banner.setAttribute('role', 'dialog');
  banner.setAttribute('aria-label', 'Consentement aux cookies');
  banner.innerHTML = `
    <div class="cookie-banner-inner">
      <p>Ce site utilise Google Maps qui dépose des cookies tiers lors de l'affichage de la carte. Aucun autre traceur n'est utilisé. Plus d'infos dans notre <a href="/pages/confidentialite.html">politique de confidentialité</a>.</p>
      <div class="cookie-banner-actions">
        <button type="button" data-cookie-accept>Accepter</button>
        <button type="button" data-cookie-refuse>Refuser</button>
      </div>
    </div>
  `;
  document.body.appendChild(banner);

  banner.querySelector('[data-cookie-accept]').addEventListener('click', () => {
    localStorage.setItem(CONSENT_KEY, 'accepted');
    banner.remove();
    loadMapIfPresent();
  });

  banner.querySelector('[data-cookie-refuse]').addEventListener('click', () => {
    localStorage.setItem(CONSENT_KEY, 'refused');
    banner.remove();
  });
}

function initMapPlaceholder() {
  const placeholder = document.getElementById('map-placeholder');
  if (!placeholder) return;

  if (localStorage.getItem(CONSENT_KEY) === 'accepted') {
    loadMap(placeholder);
    return;
  }

  const btn = placeholder.querySelector('[data-load-map]');
  if (btn) {
    btn.addEventListener('click', () => {
      localStorage.setItem(CONSENT_KEY, 'accepted');
      loadMap(placeholder);
    });
  }
}

function loadMap(placeholder) {
  const src = placeholder.dataset.mapSrc;
  if (!src) return;
  const iframe = document.createElement('iframe');
  iframe.className = 'w-full h-96 rounded-xl';
  iframe.src = src;
  iframe.loading = 'lazy';
  iframe.setAttribute('allowfullscreen', '');
  iframe.setAttribute('frameborder', '0');
  iframe.setAttribute('title', 'Carte Google Maps - Localisation du cabinet');
  placeholder.replaceWith(iframe);
}

function loadMapIfPresent() {
  const placeholder = document.getElementById('map-placeholder');
  if (placeholder) loadMap(placeholder);
}

function initConsentReset() {
  document.querySelectorAll('[data-cookie-reset]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem(CONSENT_KEY);
      location.reload();
    });
  });
}
