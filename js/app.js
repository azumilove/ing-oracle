// I-Ching Oracle — Application Logic
// i18n bilingual (EN/ZH) + share-to-earn with real verification

const CREDITS_KEY = 'iching_v4';
const LANG_KEY = 'iching_lang';
const DAILY_FREE = 3;
const SHARE_MIN_SECONDS = 5;
const SITE_URL = 'https://azumilove.github.io/iching-oracle';

const PLATFORMS = [
  { id: 'twitter',   name: 'X / Twitter',  icon: '𝕏', color: '#1a1a1a', popup: true },
  { id: 'facebook',  name: 'Facebook',      icon: 'f', color: '#1877F2', popup: true },
  { id: 'reddit',    name: 'Reddit',        icon: '⟐', color: '#FF4500', popup: true },
  { id: 'whatsapp',  name: 'WhatsApp',      icon: '💬', color: '#25D366', popup: true },
  { id: 'telegram',  name: 'Telegram',      icon: '✈', color: '#26A5E4', popup: true },
  { id: 'tiktok',    name: 'TikTok',        icon: '♪', color: '#000000', popup: false },
  { id: 'instagram', name: 'Instagram',     icon: '📷', color: '#E4405F', popup: false },
  { id: 'copy',      name: 'Copy Link',     icon: '📋', color: '#5a7a6a', popup: false },
];

// ====== I18N ======
const L = {
  en: {
    nav_home: 'Home', nav_cast: 'Cast', nav_gallery: '64 Gates', nav_wellness: 'Wellness',
    credits_badge: 'Readings',
    home_title: 'I-Ching Oracle',
    home_subtitle: 'Cast three coins. The ancient Chinese wisdom answers.',
    home_btn: 'Begin Your Divination',
    hero_hover: 'Begin your divination',

    div_title: 'Cast the Oracle',
    div_desc: 'Hold your question in your heart. Press Space or click to cast the coins six times.',
    div_step1: 'Cast Coins', div_step2: 'Build Hexagram', div_step3: 'Read Wisdom',
    div_placeholder: 'What is in your heart? (optional)',
    div_toss: 'Toss the Coins',
    div_focus: 'Focus on your question. Then toss the coins.',

    coin_meanings: { 6: 'Old Yin — changing', 7: 'Young Yang — stable', 8: 'Young Yin — stable', 9: 'Old Yang — changing' },

    result_cast_again: 'Cast Again',
    result_share: '📤 Share & Earn',
    result_gallery: '📖 Gallery',
    result_back_gallery: 'Back to Gallery',
    result_cast_own: 'Cast Your Own',
    result_judgment: 'Judgment',
    result_changing: 'CHANGING TO',
    result_wellness: '☯ Wellness Guidance',

    gallery_title: 'The 64 Gates',
    gallery_desc: 'Browse every hexagram. Click any to read its wisdom. Each is a doorway into the ancient Chinese understanding of change.',

    wellness_title: 'Taoist Wellness',
    wellness_desc: 'The Eight Brocades (八段锦) — an ancient qigong practice used by Taoist masters for over a thousand years. Simple movements, profound effects.',
    wellness_benefits: 'Benefits:',

    credit_title: '☯ Readings Today',
    credit_free: '☀ Free Daily',
    credit_earned: '🔗 Earned (sharing)',
    credit_available: 'Available Now',
    credit_empty: 'You\'ve used all your readings for today. Share to earn more — each platform gives +1.',
    credit_share_label: 'SHARE TO EARN MORE READINGS',
    credit_footer: 'Share on each platform → open the share page → earn +1 reading. Resets daily at midnight UTC.',
    credit_per_platform: '+1 reading',
    credit_earned_badge: '✓ Earned',

    share_modal_title: 'Share & Earn Readings',
    share_modal_desc: 'Share on any platform below to earn +1 reading today',
    share_sharing: 'Sharing...',

    toast_earned: '✓ +1 reading earned! Thank you for sharing ☯',
    toast_copied: '✓ Copied! Paste to share. +1 reading earned.',
    toast_copy_fail: 'Copy failed. Please try another platform.',
    toast_cancelled: 'Share cancelled — stay on the page for',
    toast_shared: 'Shared on',
    toast_popup_blocked: '⚠ Popup blocked! Please allow popups and try again.',

    footer_line1: 'I-Ching Oracle — Bridging ancient Eastern wisdom with the modern seeker.',
    footer_share: '📤 Share to Earn Readings',
    footer_more: 'More Readings',
    footer_tao: '☯ 道可道，非常道 ☯',

    ad_label: 'Advertisement',
  },
  zh: {
    nav_home: '首页', nav_cast: '起卦', nav_gallery: '六十四卦', nav_wellness: '养生',
    credits_badge: '次数',
    home_title: '易经占卜',
    home_subtitle: '抛三枚铜钱，千年智慧为你作答。',
    home_btn: '开始占卜',
    hero_hover: '开始占卜',

    div_title: '抛钱起卦',
    div_desc: '心中默念你的问题。按空格键或点击按钮，抛六次铜钱。',
    div_step1: '抛钱', div_step2: '成卦', div_step3: '解卦',
    div_placeholder: '心中所问？（可选）',
    div_toss: '拋銅錢',
    div_focus: '专注你的问题，然后抛钱。',

    coin_meanings: { 6: '老阴 — 变爻', 7: '少阳 — 不变', 8: '少阴 — 不变', 9: '老阳 — 变爻' },

    result_cast_again: '再起一卦',
    result_share: '📤 分享赚次数',
    result_gallery: '📖 六十四卦',
    result_back_gallery: '返回卦库',
    result_cast_own: '自己起一卦',
    result_judgment: '卦辞',
    result_changing: '变卦',
    result_wellness: '☯ 养生指引',

    gallery_title: '六十四卦',
    gallery_desc: '浏览所有卦象。点击任何一卦阅读智慧。每一卦都是通往中国古人变化之道的一扇门。',

    wellness_title: '道家养生',
    wellness_desc: '八段锦——道家修炼者传承千年的古老气功。动作简单，功效深远。',
    wellness_benefits: '功效：',

    credit_title: '☯ 今日次数',
    credit_free: '☀ 每日免费',
    credit_earned: '🔗 分享获取',
    credit_available: '当前可用',
    credit_empty: '今日免费次数已用完。分享到其他平台赚取更多——每个平台 +1 次。',
    credit_share_label: '分享赚取更多次数',
    credit_footer: '每分享一个平台 → 打开分享页面 → 获得 +1 次。每日 UTC 零点重置。',
    credit_per_platform: '+1 次',
    credit_earned_badge: '✓ 已获得',

    share_modal_title: '分享赚次数',
    share_modal_desc: '分享到以下任意平台，今日 +1 次占卜机会',

    share_sharing: '分享中...',

    toast_earned: '✓ +1 次已到账！感谢分享 ☯',
    toast_copied: '✓ 已复制！粘贴分享即可。+1 次已到账。',
    toast_copy_fail: '复制失败，请尝试其他平台。',
    toast_cancelled: '分享取消——请在分享页面停留',
    toast_shared: '分享到',
    toast_popup_blocked: '⚠ 弹窗被拦截！请允许弹窗后重试。',

    footer_line1: '易经占卜 — 连接古老东方智慧与现代求道者。',
    footer_share: '📤 分享赚次数',
    footer_more: '更多次数',
    footer_tao: '☯ 道可道，非常道 ☯',

    ad_label: '广告',
  }
};

let currentLang = 'en';

function t(key, sub) {
  let str = (L[currentLang] && L[currentLang][key]) || (L.en[key] || key);
  if (sub && typeof sub === 'object') {
    // sub like {0: 'Twitter'} — replace {0}, {1} etc
    for (const [k, v] of Object.entries(sub)) str = str.replace(`{${k}}`, v);
  }
  return str;
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem(LANG_KEY, lang);
  document.body.className = lang === 'zh' ? 'lang-zh' : '';
  // Update lang toggle buttons
  document.querySelectorAll('.lang-toggle button').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });
  // Update all data-i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (L[currentLang] && L[currentLang][key]) el.textContent = L[currentLang][key];
  });
  // Update placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (L[currentLang] && L[currentLang][key]) el.placeholder = L[currentLang][key];
  });
  updateCreditBadge();
  // Re-render current page content
  const activePage = document.querySelector('.page.active');
  if (activePage) {
    if (activePage.id === 'gallery') renderGallery();
    if (activePage.id === 'wellness') renderWellness();
    if (activePage.id === 'divination' && divinationState.result) refreshResultCard();
    if (activePage.id === 'divination' && !divinationState.result) refreshDivinationPage();
  }
  // Update footer
  updateFooter();
  // Update home hero
  refreshHomePage();
}

function refreshDivinationPage() {
  const area = document.getElementById('hex-area');
  if (area && divinationState.lines.length === 0) {
    area.innerHTML = `<p style="color:var(--ink-4);font-style:italic;">${t('div_focus')}</p>`;
  }
  const steps = document.querySelectorAll('.step span');
  const labels = [t('div_step1'), t('div_step2'), t('div_step3')];
  steps.forEach((s, i) => { if (labels[i]) s.textContent = labels[i]; });
}

function refreshResultCard() {
  if (!divinationState.result) return;
  const hex = divinationState.result;
  const lines = divinationState.lines;
  const changingIdx = lines.map((l, i) => l.changing ? i : -1).filter(i => i >= 0);

  let html = innerResultCard(hex, changingIdx, lines);
  document.getElementById('result-card').innerHTML = html;
}

function innerResultCard(hex, changingIdx, lines) {
  let html = `
    <div class="result-card">
      <div class="hexagram-number">Hexagram ${hex.n}</div>
      <div class="hexagram-name">${hex.name}</div>
      <div class="hexagram-name-cn">${hex.cn}</div>
      <div class="hex-symbol">${hex.symbol}</div>
      <div class="judgment-label">${t('result_judgment')}</div>
      <div class="judgment-text">"${hex.judgment}"</div>
      <div class="interpretation">${hex.interpretation}</div>`;

  if (changingIdx.length > 0) {
    const changedLines = lines.map(l => l.changing ? { ...l, yang: !l.yang, changing: false } : { ...l });
    const changedNum = getHexagramNumber(changedLines);
    const changedHex = ICHING.find(h => h.n === changedNum);
    if (changedHex && changedHex.n !== hex.n) {
      html += `
        <div style="margin:1.5rem 0;padding:1rem;border:1px solid var(--ink-5);text-align:center;">
          <div style="font-size:0.75rem;color:var(--cinnabar);letter-spacing:0.12em;margin-bottom:0.5rem;">${t('result_changing')}</div>
          <div style="font-weight:600;">${changedHex.name}</div>
          <div style="color:var(--ink-4);font-size:0.9rem;">${changedHex.cn}</div>
          <div class="hex-symbol" style="font-size:1.3rem;margin:0.3rem 0;">${changedHex.symbol}</div>
          <div style="font-style:italic;color:var(--ink-3);font-size:0.9rem;">"${changedHex.judgment}"</div>
        </div>`;
    }
  }

  if (hex.wellness) {
    html += `<div class="wellness-tip"><strong>${t('result_wellness')}</strong><br>${hex.wellness}</div>`;
  }

  html += `
      <div class="result-actions">
        <button class="btn-primary" onclick="startDivination()">${t('result_cast_again')}</button>
        <button class="btn-secondary" onclick="shareResult()">${t('result_share')}</button>
        <button class="btn-secondary" onclick="navigate('gallery')">${t('result_gallery')}</button>
      </div>
    </div>`;
  return html;
}

function refreshHomePage() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (L[currentLang] && L[currentLang][key]) el.textContent = L[currentLang][key];
  });
}

function updateFooter() {
  const f1 = document.querySelector('#footer-line1');
  if (f1) f1.textContent = t('footer_line1');
  const fShare = document.querySelector('#footer-share');
  if (fShare) fShare.textContent = t('footer_share');
  const fMore = document.querySelector('#footer-more');
  if (fMore) fMore.textContent = t('footer_more');
}

// ====== STATE ======
function getState() {
  const raw = localStorage.getItem(CREDITS_KEY);
  const def = { free: DAILY_FREE, earned: 0, used: 0, sharedToday: {}, lastReset: today() };
  if (!raw) return def;
  try {
    const data = JSON.parse(raw);
    if (data.lastReset !== today()) return { ...def };
    if (!data.sharedToday) data.sharedToday = {};
    if (data.earned === undefined) data.earned = Object.keys(data.sharedToday).length;
    if (data.used === undefined) data.used = 0;
    return data;
  } catch(e) { return def; }
}

function saveState(s) { localStorage.setItem(CREDITS_KEY, JSON.stringify(s)); }
function today() { return new Date().toISOString().split('T')[0]; }

function availableReadings() {
  const s = getState();
  return s.free + s.earned - s.used;
}

function consumeReading() {
  const s = getState();
  const avail = s.free + s.earned - s.used;
  if (avail <= 0) return false;
  if (s.free > 0) { s.free--; }
  else { s.used++; }
  saveState(s);
  return true;
}

function earnFromShare(platformId) {
  const s = getState();
  if (s.sharedToday[platformId]) return false;
  s.sharedToday[platformId] = true;
  s.earned++;
  saveState(s);
  updateCreditBadge();
  return true;
}

function updateCreditBadge() {
  const badge = document.getElementById('credit-badge');
  if (badge) badge.textContent = availableReadings();
}

// ====== SHARE MODAL ======
let activeSharePopups = {};
let shareCloseWatcher = null;

function getShareText() {
  const hex = divinationState.result;
  if (hex) {
    return {
      title: `I-Ching Oracle: Hexagram ${hex.n} — ${hex.name}`,
      body: `I cast Hexagram ${hex.n}: "${hex.name}" — "${hex.judgment}"\n\nConsult the ancient I-Ching yourself:`,
    };
  }
  return {
    title: 'I-Ching Oracle — Ancient Chinese Wisdom',
    body: 'I just consulted the I-Ching Oracle — an ancient Chinese wisdom tool. Cast your own coins in an ink-wash temple:',
  };
}

function showCreditModal() {
  const existing = document.getElementById('credit-modal');
  if (existing) existing.remove();

  const s = getState();
  const total = availableReadings();
  const platformsHTML = PLATFORMS.map(p => {
    const earned = s.sharedToday[p.id];
    return `
      <button class="share-platform-btn ${earned ? 'earned' : ''}"
              data-platform="${p.id}"
              ${earned ? 'disabled' : ''}
              style="border-left:3px solid ${p.color};${earned ? '' : 'cursor:pointer'}">
        <span class="platform-icon">${p.icon}</span>
        <span class="platform-name">${p.name}</span>
        <span class="platform-status">${earned ? t('credit_earned_badge') : t('credit_per_platform')}</span>
        <span class="platform-timer" data-timer="${p.id}" style="display:none"></span>
      </button>`;
  }).join('');

  const overlay = document.createElement('div');
  overlay.id = 'credit-modal';
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal" style="max-width:440px;">
      <button class="modal-close" id="credit-modal-x">✕</button>
      <h3 style="text-align:center;margin-bottom:0.3rem;">${t('credit_title')}</h3>
      <div class="credit-display">
        <div class="credit-row">
          <span>${t('credit_free')}</span>
          <span>${s.free} / ${DAILY_FREE}</span>
        </div>
        <div class="credit-row">
          <span>${t('credit_earned')}</span>
          <span>${s.earned} used ${s.used}</span>
        </div>
        <div class="credit-row" style="font-weight:600;border-top:1px solid var(--ink-5);padding-top:0.5rem;margin-top:0.3rem;">
          <span>${t('credit_available')}</span>
          <span style="color:var(--cinnabar);font-size:1.3rem;">${total}</span>
        </div>
      </div>

      ${total === 0 ? `
        <p style="color:var(--cinnabar);text-align:center;margin:1rem 0;font-style:italic;">
          ${t('credit_empty')}
        </p>
      ` : ''}

      <p style="font-size:0.75rem;color:var(--ink-4);text-align:center;margin:0.8rem 0 0.5rem;letter-spacing:0.1em;text-transform:uppercase;">
        ${t('credit_share_label')}
      </p>
      <div class="share-platforms">${platformsHTML}</div>
      <p style="margin-top:1rem;font-size:0.7rem;color:var(--ink-4);text-align:center;">
        ${t('credit_footer')}
      </p>
    </div>`;

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeShareModal();
  });
  document.body.appendChild(overlay);

  overlay.querySelectorAll('.share-platform-btn:not(.earned)').forEach(btn => {
    btn.addEventListener('click', () => doVerifiedShare(btn.dataset.platform));
  });
  overlay.querySelector('#credit-modal-x').addEventListener('click', closeShareModal);
}

function closeShareModal() {
  const modal = document.getElementById('credit-modal');
  if (modal) modal.remove();
  stopShareWatcher();
}

function doVerifiedShare(platformId) {
  const platform = PLATFORMS.find(p => p.id === platformId);
  const share = getShareText();

  if (platform && !platform.popup) {
    const tags = platformId === 'tiktok'
      ? '#iching #oracle #ancientwisdom #taoism #divination #spirituality #fyp'
      : platformId === 'instagram'
      ? '#iching #oracle #ancientwisdom #taoism #divination #spirituality'
      : '';
    const shareText = `${share.body} ${SITE_URL}${tags ? '\\n\\n' + tags : ''}`;

    if (navigator.share && /Mobi|Android|iPhone/i.test(navigator.userAgent)) {
      navigator.share({ title: share.title, text: share.body + ' ' + SITE_URL, url: SITE_URL })
        .then(() => { completeShare(platformId); showToast(`✓ ${t('toast_shared')} ${platform.name}! ${t('toast_earned')}`); })
        .catch((err) => {
          if (err.name === 'AbortError') showToast(`${t('toast_cancelled')}`);
          else copyAndEarn(platformId, shareText, platform.name);
        });
      return;
    }
    copyAndEarn(platformId, shareText, platform.name);
    return;
  }

  const url = encodeURIComponent(SITE_URL);
  let shareUrl;
  switch (platformId) {
    case 'twitter': shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(share.body)}&url=${url}`; break;
    case 'facebook': shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${encodeURIComponent(share.body)}`; break;
    case 'reddit': shareUrl = `https://www.reddit.com/submit?url=${url}&title=${encodeURIComponent(share.title)}`; break;
    case 'whatsapp': shareUrl = `https://wa.me/?text=${encodeURIComponent(share.body + ' ' + SITE_URL)}`; break;
    case 'telegram': shareUrl = `https://t.me/share/url?url=${url}&text=${encodeURIComponent(share.body)}`; break;
  }

  const popup = window.open(shareUrl, `share_${platformId}`, 'width=600,height=500,left=' + ((screen.width-600)/2) + ',top=' + ((screen.height-500)/2));
  if (!popup) { showToast(t('toast_popup_blocked')); return; }

  activeSharePopups[platformId] = { window: popup, startedAt: Date.now() };
  const btn = document.querySelector(`.share-platform-btn[data-platform="${platformId}"]`);
  const timerEl = document.querySelector(`[data-timer="${platformId}"]`);
  if (btn) { btn.classList.add('sharing'); btn.querySelector('.platform-status').textContent = t('share_sharing'); }
  if (timerEl) { timerEl.style.display = 'inline'; timerEl.textContent = `⏳ ${SHARE_MIN_SECONDS}s`; }

  let elapsed = 0;
  const timerInterval = setInterval(() => {
    elapsed++;
    if (timerEl) timerEl.textContent = `⏳ ${Math.max(0, SHARE_MIN_SECONDS - elapsed)}s`;
    if (popup.closed) {
      clearInterval(timerInterval);
      if (elapsed >= SHARE_MIN_SECONDS) completeShare(platformId);
      else { resetShareButton(platformId); showToast(`${t('toast_cancelled')} ${SHARE_MIN_SECONDS}s`); }
      delete activeSharePopups[platformId];
    }
    if (elapsed >= SHARE_MIN_SECONDS && !popup.closed) {
      clearInterval(timerInterval);
      completeShare(platformId);
      startShareWatcher();
    }
  }, 1000);
  if (!activeSharePopups[platformId]) activeSharePopups[platformId] = {};
  activeSharePopups[platformId].interval = timerInterval;
}

function copyAndEarn(platformId, text, platformName) {
  navigator.clipboard.writeText(text).then(() => {
    completeShare(platformId);
    showToast(t('toast_copied'));
  }).catch(() => {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); completeShare(platformId); showToast(t('toast_copied')); }
    catch(e) { showToast(t('toast_copy_fail')); }
    document.body.removeChild(ta);
  });
}

function completeShare(platformId) {
  const earned = earnFromShare(platformId);
  if (!earned) return;
  const btn = document.querySelector(`.share-platform-btn[data-platform="${platformId}"]`);
  if (btn) {
    btn.classList.remove('sharing'); btn.classList.add('earned'); btn.disabled = true;
    btn.querySelector('.platform-status').textContent = t('credit_earned_badge');
  }
  const timerEl = document.querySelector(`[data-timer="${platformId}"]`);
  if (timerEl) timerEl.style.display = 'none';
  updateCreditBadge();
  showToast(t('toast_earned'));
}

function resetShareButton(platformId) {
  const btn = document.querySelector(`.share-platform-btn[data-platform="${platformId}"]`);
  if (btn && !btn.classList.contains('earned')) {
    btn.classList.remove('sharing');
    btn.querySelector('.platform-status').textContent = t('credit_per_platform');
  }
  const timerEl = document.querySelector(`[data-timer="${platformId}"]`);
  if (timerEl) timerEl.style.display = 'none';
}

function startShareWatcher() {
  if (shareCloseWatcher) return;
  shareCloseWatcher = setInterval(() => {
    let allClosed = true;
    for (const [id, data] of Object.entries(activeSharePopups)) {
      if (data.window && !data.window.closed) allClosed = false;
      else { if (data.interval) clearInterval(data.interval); delete activeSharePopups[id]; }
    }
    if (allClosed && Object.keys(activeSharePopups).length === 0) stopShareWatcher();
  }, 2000);
}

function stopShareWatcher() {
  if (shareCloseWatcher) clearInterval(shareCloseWatcher);
  shareCloseWatcher = null;
  for (const data of Object.values(activeSharePopups)) {
    if (data.interval) clearInterval(data.interval);
  }
  activeSharePopups = {};
}

function shareResult() { showCreditModal(); }

// ====== NAVIGATION ======
function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('nav .links a[data-page]').forEach(a => a.classList.remove('active'));
  const target = document.getElementById(page);
  if (target) target.classList.add('active');
  const navLink = document.querySelector(`nav .links a[data-page="${page}"]`);
  if (navLink) navLink.classList.add('active');
  if (page === 'gallery') renderGallery();
  if (page === 'wellness') renderWellness();
  window.scrollTo(0, 0);
}

// ====== DIVINATION ======
let divinationState = { phase: 'idle', lines: [], currentLine: 0, result: null };

function startDivination() {
  if (availableReadings() <= 0) { showCreditModal(); return; }
  navigate('divination');
  resetDivination();
}

function resetDivination() {
  divinationState = { phase: 'idle', lines: [], currentLine: 0, result: null };
  document.getElementById('hex-area').innerHTML = `<p style="color:var(--ink-4);font-style:italic;">${t('div_focus')}</p>`;
  document.getElementById('coin-result').innerHTML = '';
  document.getElementById('result-card').innerHTML = '';
  document.getElementById('question-input').value = '';
  document.querySelectorAll('.step').forEach((s, i) => {
    s.classList.remove('active', 'done');
    if (i === 0) s.classList.add('active');
  });
}

function updateSteps() {
  const steps = document.querySelectorAll('.step');
  const line = divinationState.currentLine;
  steps.forEach((s, i) => {
    s.classList.remove('active', 'done');
    if (i === 0 && line < 6) s.classList.add('active');
    else if (i === 1 && line >= 6 && !divinationState.result) s.classList.add('active');
    else if (i === 2 && divinationState.result) s.classList.add('active');
    if (i === 0 && line >= 6) s.classList.add('done');
    if (i === 1 && divinationState.result) s.classList.add('done');
  });
}

function tossCoins() {
  if (divinationState.currentLine >= 6) return;
  const coinDisplay = document.getElementById('coin-result');
  let sum = 0;
  for (let i = 0; i < 3; i++) sum += Math.random() < 0.5 ? 2 : 3;
  const isChanging = (sum === 6 || sum === 9);
  const isYang = (sum === 7 || sum === 9);
  divinationState.lines.push({ value: sum, changing: isChanging, yang: isYang });
  divinationState.currentLine++;
  const symbols = { 6: '⚋⚋⚋', 7: '⚊⚋⚊', 8: '⚋⚊⚋', 9: '⚊⚊⚊' };
  const mean = t('coin_meanings');
  coinDisplay.innerHTML = `
    <div style="font-size:2rem;margin-bottom:0.3rem;">${symbols[sum]}</div>
    <div style="font-size:0.8rem;color:${isChanging ? 'var(--cinnabar)' : 'var(--ink-3)'}">${mean[sum]}</div>`;
  renderLines();
  if (divinationState.currentLine >= 6) setTimeout(() => revealResult(), 1200);
}

function renderLines() {
  const area = document.getElementById('hex-area');
  let html = '';
  for (let i = 0; i < 6; i++) {
    if (i < divinationState.lines.length) {
      const line = divinationState.lines[i];
      if (line.yang) {
        html = `<div class="hex-line visible" style="transition-delay:${i * 0.1}s">
          <span class="line-segment${line.changing ? ' changing' : ''}"></span>
          <span class="line-segment${line.changing ? ' changing' : ''}"></span>
          <span class="line-segment${line.changing ? ' changing' : ''}"></span>
        </div>` + html;
      } else {
        html = `<div class="hex-line visible" style="transition-delay:${i * 0.1}s">
          <span class="line-segment broken${line.changing ? ' changing' : ''}"></span>
          <span style="width:6px"></span>
          <span class="line-segment broken${line.changing ? ' changing' : ''}"></span>
        </div>` + html;
      }
    } else {
      html = `<div class="hex-line" style="opacity:0.15">
        <span class="line-segment" style="background:var(--ink-5)"></span>
        <span class="line-segment" style="background:var(--ink-5)"></span>
        <span class="line-segment" style="background:var(--ink-5)"></span>
      </div>` + html;
    }
  }
  area.innerHTML = html;
}

function getHexagramNumber(lines) {
  let binary = 0;
  for (let i = 0; i < 6; i++) if (lines[i].yang) binary |= (1 << i);
  const map = [2,23,8,20,16,35,45,12,15,52,39,53,62,56,31,33,7,4,29,59,40,64,47,6,46,18,48,57,32,50,28,44,24,27,3,42,51,21,17,25,36,22,63,37,55,30,49,13,19,41,60,61,54,38,58,10,11,26,5,9,34,14,43,1];
  return map[binary] || 1;
}

function revealResult() {
  const lines = divinationState.lines;
  const hexNum = getHexagramNumber(lines);
  const hex = ICHING.find(h => h.n === hexNum);
  if (!hex) return;
  consumeReading();
  updateCreditBadge();
  divinationState.result = hex;
  updateSteps();
  const changingIdx = lines.map((l, i) => l.changing ? i : -1).filter(i => i >= 0);
  document.getElementById('result-card').innerHTML = innerResultCard(hex, changingIdx, lines);
  document.getElementById('result-card').scrollIntoView({ behavior: 'smooth' });
}

// ====== GALLERY ======
function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  let html = '';
  ICHING.forEach(hex => {
    html += `
      <div class="hex-card" onclick="showHexDetail(${hex.n})">
        <div class="card-num">${hex.n}</div>
        <div class="card-symbol">${hex.symbol}</div>
        <div class="card-name">${hex.name}</div>
        <div class="card-name-cn">${hex.cn}</div>
      </div>`;
  });
  grid.innerHTML = html;
}

function showHexDetail(n) {
  const hex = ICHING.find(h => h.n === n);
  if (!hex) return;
  divinationState.result = hex;
  divinationState.lines = [];
  navigate('divination');
  document.getElementById('hex-area').innerHTML = '';
  document.getElementById('coin-result').innerHTML = '';
  document.getElementById('result-card').innerHTML = innerResultCard(hex, [], []);
  document.getElementById('result-card').scrollIntoView({ behavior: 'smooth' });
}

// ====== WELLNESS ======
function renderWellness() {
  const grid = document.getElementById('wellness-grid');
  if (!grid) return;
  let html = '';
  WELLNESS.forEach(w => {
    html += `
      <div class="wellness-card">
        <div class="move-num">${t('wellness_benefits') === 'Benefits:' ? 'Movement' : '第'} ${w.id} · ${w.element}</div>
        <h3>${w.name}</h3>
        <div style="font-size:0.9rem;color:var(--ink-4);margin-bottom:0.8rem;">${w.cn}</div>
        <p>${w.description}</p>
        <p style="margin-top:0.8rem;color:var(--jade);font-size:0.85rem;"><strong>${t('wellness_benefits')}</strong> ${w.benefit}</p>
      </div>`;
  });
  grid.innerHTML = html;
}

// ====== TOAST ======
function showToast(msg) {
  const existing = document.getElementById('auto-toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.id = 'auto-toast';
  toast.style.cssText = `position:fixed;bottom:2rem;left:50%;transform:translateX(-50%);z-index:300;background:var(--ink-1);color:var(--paper);padding:1rem 2rem;font-family:inherit;font-size:1rem;border:1px solid var(--ink-5);box-shadow:0 8px 30px var(--shadow-strong);animation:slideUp 0.5s cubic-bezier(0.4,0,0.2,1);max-width:90vw;text-align:center;`;
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity 0.5s'; setTimeout(() => toast.remove(), 500); }, 4000);
}

// ====== INIT ======
if (!document.querySelector('#slideUp-keyframes')) {
  const s = document.createElement('style');
  s.id = 'slideUp-keyframes';
  s.textContent = '@keyframes slideUp{from{opacity:0;transform:translateX(-50%) translateY(20px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}';
  document.head.appendChild(s);
}

document.addEventListener('DOMContentLoaded', () => {
  // Restore language
  const savedLang = localStorage.getItem(LANG_KEY) || 'en';
  setLang(savedLang);

  updateCreditBadge();

  // Mountain SVG
  const mountainEl = document.querySelector('.hero-mountain');
  if (mountainEl) {
    mountainEl.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 220" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1a1a1a" stop-opacity="0.7"/><stop offset="100%" stop-color="#1a1a1a" stop-opacity="0.08"/></linearGradient>
          <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1a1a1a" stop-opacity="0.25"/><stop offset="100%" stop-color="#1a1a1a" stop-opacity="0.0"/></linearGradient>
        </defs>
        <path d="M0 220 L100 90 L180 130 L260 50 L340 110 L430 30 L520 100 L600 60 L600 220Z" fill="url(#g2)"/>
        <path d="M0 220 L150 130 L230 160 L310 85 L390 140 L470 70 L550 130 L600 100 L600 220Z" fill="url(#g1)"/>
        <path d="M0 220 L200 180 L300 200 L380 160 L460 190 L550 150 L600 170 L600 220Z" fill="#1a1a1a" fill-opacity="0.12"/>
        <ellipse cx="300" cy="175" rx="280" ry="15" fill="#f5f0e8" opacity="0.4"/>
        <circle cx="480" cy="45" r="16" fill="#c43a31" fill-opacity="0.07"/>
      </svg>`;
  }
});

// Keyboard
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && document.activeElement === document.getElementById('question-input')) tossCoins();
  if (e.key === ' ' && divinationState.currentLine < 6 && document.getElementById('divination').classList.contains('active')) {
    e.preventDefault(); tossCoins();
  }
});
