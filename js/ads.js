/**
 * I-Ching Oracle — Ad Configuration
 * Replace placeholder IDs with your real ad network IDs after signing up.
 *
 * QUICK START (pick one):
 *
 * 1. Adsterra (recommended for Chinese publishers, USD via PayPal/Wire)
 *    → Sign up at https://adsterra.com (2 min, just email + site URL)
 *    → Get your ad unit codes from Adsterra dashboard
 *    → Replace the ADSTERRA_* IDs below
 *
 * 2. A-ADS (Bitcoin, zero approval, instant)
 *    → Sign up at https://a-ads.com (1 min)
 *    → Get your ad unit ID
 *    → Replace AADS_ID below
 *
 * 3. Direct sponsorship (no platform fees)
 *    → Replace CONTACT_EMAIL below
 *    → Advertisers contact you directly
 */

const AD_CONFIG = {
  // ====== Adsterra (primary) ======
  // Sign up: https://beta.adsterra.com/publishers
  // Payout: $5 min via PayPal/Payoneer, $1000 via Wire
  adsterra: {
    enabled: false,
    // Replace with your Adsterra ad unit IDs after signing up
    bannerLeft:  'ADSTERRA_BANNER_LEFT_ID',   // 160x600
    bannerRight: 'ADSTERRA_BANNER_RIGHT_ID',  // 160x600
    inlineAd:    'ADSTERRA_INLINE_ID',        // 728x90 or native
  },

  // ====== A-ADS (Bitcoin fallback) ======
  // Sign up: https://a-ads.com (click "Advertise" then "Publisher")
  // Payout: BTC, minimum 0.001 BTC
  aads: {
    enabled: false,
    id: 'AADS_UNIT_ID', // Replace with your A-ADS ad unit ID
  },

  // ====== Direct Sponsorship ======
  // No platform fees. Advertisers pay you directly.
  sponsor: {
    enabled: true,
    email: 'your-email@example.com', // ← Replace with your real email
    price: '$50/month per slot',
  },
};

// ====== Render ads based on config ======
function renderAds() {
  const cfg = AD_CONFIG;

  // Adsterra
  if (cfg.adsterra.enabled) {
    renderAdsterraAd('ad-left-content',  cfg.adsterra.bannerLeft);
    renderAdsterraAd('ad-right-content', cfg.adsterra.bannerRight);
    renderAdsterraAd('ad-inline-content', cfg.adsterra.inlineAd);
  }

  // A-ADS (fallback if Adsterra disabled)
  if (cfg.aads.enabled && !cfg.adsterra.enabled) {
    renderAAds('ad-left-content', cfg.aads.id);
    renderAAds('ad-right-content', cfg.aads.id);
  }

  // Direct sponsorship (always show if no ad network)
  if (cfg.sponsor.enabled) {
    renderSponsorSlots();
  }

  // If nothing enabled, show sponsor by default
  if (!cfg.adsterra.enabled && !cfg.aads.enabled && !cfg.sponsor.enabled) {
    cfg.sponsor.enabled = true;
    renderSponsorSlots();
  }
}

function renderAdsterraAd(containerId, adUnitId) {
  const container = document.getElementById(containerId);
  if (!container || !adUnitId || adUnitId.startsWith('ADSTERRA_')) return;

  // Adsterra invoke script
  const script = document.createElement('script');
  script.async = true;
  script.dataset.cfasync = 'false';
  script.src = `//www.topcreativeformat.com/${adUnitId}/invoke.js`;
  container.innerHTML = `<div id="container-${adUnitId}"></div>`;
  container.appendChild(script);
}

function renderAAds(containerId, adUnitId) {
  const container = document.getElementById(containerId);
  if (!container || !adUnitId || adUnitId === 'AADS_UNIT_ID') return;

  const iframe = document.createElement('iframe');
  iframe.dataset.aa = adUnitId;
  iframe.src = `//acceptable.a-ads.com/${adUnitId}`;
  iframe.scrolling = 'no';
  iframe.style.cssText = 'border:0;padding:0;overflow:hidden;width:160px;height:600px;display:block;';
  container.innerHTML = '';
  container.appendChild(iframe);
}

function renderSponsorSlots() {
  const advertiseHTML = `
    <div style="display:flex;align-items:center;justify-content:center;height:100%;text-align:center;flex-direction:column;gap:0.5rem;padding:1rem;">
      <div style="font-size:2rem;opacity:0.3;">📢</div>
      <div style="font-size:0.7rem;color:var(--ink-4);line-height:1.5;">
        Your Ad Here<br>
        <a href="mailto:${AD_CONFIG.sponsor.email}"
           style="color:var(--cinnabar);text-decoration:none;font-weight:600;">
          ${AD_CONFIG.sponsor.price}
        </a>
      </div>
    </div>`;

  ['ad-left-content', 'ad-right-content'].forEach(id => {
    const el = document.getElementById(id);
    if (el && el.children.length === 0) {
      el.innerHTML = advertiseHTML;
    }
  });

  const inline = document.getElementById('ad-inline-content');
  if (inline && inline.children.length === 0) {
    inline.innerHTML = `
      <div style="padding:1rem;text-align:center;">
        <span style="font-size:0.75rem;color:var(--ink-4);">
          Advertise with us · <a href="mailto:${AD_CONFIG.sponsor.email}"
            style="color:var(--cinnabar);text-decoration:none;font-weight:600;">
            ${AD_CONFIG.sponsor.price}
          </a>
        </span>
      </div>`;
  }
}

// Auto-render on load
document.addEventListener('DOMContentLoaded', renderAds);
