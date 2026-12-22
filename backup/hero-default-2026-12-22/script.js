const offers = [
  { id: 0, name: "Megamove390-id", category: "🦴 XƯƠNG KHỚP", rank: "TOP 1", country: "Indonesia", flag: "./flag-id.svg", ar: "30–35%", payout: "$24–28", epc: "$1.85", cr: "7.2%", traffic: "🔥 Facebook Ads • TikTok Ads • Native", image: "./offer-01.png?v=real-1" },
  { id: 1, name: "Protolite-th", category: "🍌 TUYẾN TIỀN LIỆT", rank: "TOP 2", country: "Thái Lan", flag: "./flag-th.svg", ar: "30–35%", payout: "$26–30", epc: "$2.10", cr: "6.8%", traffic: "⚡ TikTok Ads • Google Search • Zalo", image: "./offer-02.png?v=real-1" },
  { id: 2, name: "Detarin-th", category: "🪱 KÝ SINH TRÙNG", rank: "TOP 3", country: "Thái Lan", flag: "./flag-th.svg", ar: "35–40%", payout: "$26–30", epc: "$2.35", cr: "8.1%", traffic: "🚀 Native Ads • Facebook Reels • Display", image: "./offer-03.png?v=real-1" },
  { id: 3, name: "Bonivita-my", category: "🦴 XƯƠNG KHỚP", rank: "TOP 4", country: "Malaysia", flag: "./flag-my.svg", ar: "35–40%", payout: "$24–28", epc: "$1.95", cr: "7.5%", traffic: "🔥 Facebook Feed • TikTok Spark • GDN", image: "./offer-04.png?v=real-1" },
  { id: 4, name: "Urafirin-my", category: "🍌 TUYẾN TIỀN LIỆT", rank: "TOP 5", country: "Malaysia", flag: "./flag-my.svg", ar: "30–35%", payout: "$24–28", epc: "$2.05", cr: "6.9%", traffic: "⚡ Google Search • Native Discovery", image: "./offer-05.png?v=real-3" }
];

offers.forEach((offer) => {
  const asset = new Image();
  asset.src = offer.image;
});

let activeOffer = 0;
let currentGeo = "all";
let metricMode = "standard"; // 'standard' | 'advanced'

const carouselTabsContainer = document.querySelector(".carousel-tabs");
const geoBtns = [...document.querySelectorAll(".geo-btn")];
const image = document.querySelector("#offer-image");
const name = document.querySelector("#offer-name");
const category = document.querySelector("#offer-category");
const rank = document.querySelector("#offer-rank");
const geo = document.querySelector("#offer-geo");
const ar = document.querySelector("#offer-ar");
const payout = document.querySelector("#offer-payout");
const watermark = document.querySelector(".rank-watermark");
const progress = document.querySelector(".progress i");
const offerStage = document.querySelector(".offer-stage");
const toast = document.querySelector(".toast");
let toastTimer;

function showToast(text, duration = 2600) {
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), duration);
}

function getFilteredOffers() {
  if (currentGeo === "all") return offers;
  return offers.filter(o => o.country === currentGeo);
}

function renderTabs() {
  if (!carouselTabsContainer) return;
  const currentList = getFilteredOffers();
  carouselTabsContainer.innerHTML = "";
  currentList.forEach((offer, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.offerId = String(offer.id);
    btn.dataset.filterIndex = String(idx);
    btn.textContent = String(idx + 1).padStart(2, "0");
    if (offer.id === activeOffer) {
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
    } else {
      btn.setAttribute("aria-pressed", "false");
    }
    btn.addEventListener("click", () => {
      selectOffer(offer.id);
    });
    carouselTabsContainer.appendChild(btn);
  });
}

function updateMetricDisplay(offer) {
  payout.parentElement.querySelector("small").textContent = "PAYOUT";
  payout.textContent = offer.payout;
  ar.parentElement.querySelector("small").textContent = "AR%";
  ar.textContent = offer.ar;
  const metricCell3 = document.querySelector("#metric-cell-3");
  if (metricCell3) {
    metricCell3.innerHTML = `<small>GEO</small><img id="offer-geo" class="geo-flag" src="${offer.flag}" alt="${offer.country}" width="42" height="28" />`;
  }
}

let offerTransition;
function showOffer(offerId) {
  window.clearTimeout(offerTransition);
  const currentList = getFilteredOffers();
  let targetOffer = currentList.find(o => o.id === offerId);
  if (!targetOffer) {
    targetOffer = currentList[0] || offers[0];
  }
  activeOffer = targetOffer.id;
  const activeFilteredIdx = currentList.findIndex(o => o.id === activeOffer);

  offerStage.classList.add("is-switching");
  offerTransition = window.setTimeout(() => {
    image.src = targetOffer.image;
    image.alt = `Mockup minh họa ${targetOffer.name}`;
    name.textContent = targetOffer.name;
    const isEn = (localStorage.getItem(typeof LANG_STORAGE_KEY !== 'undefined' ? LANG_STORAGE_KEY : 'upgo_lang_preference') === 'en');
    const categoryMapEn = { 0: "🦴 JOINT CARE", 1: "🍌 PROSTATE HEALTH", 2: "🪱 ANTI-PARASITE", 3: "🦴 JOINT CARE", 4: "🍌 PROSTATE HEALTH" };
    category.textContent = isEn ? (categoryMapEn[targetOffer.id] || targetOffer.category) : targetOffer.category;
    rank.textContent = targetOffer.rank;
    updateMetricDisplay(targetOffer);
    watermark.textContent = String(targetOffer.id + 1).padStart(2, "0");

    // Update active tab states
    const tabButtons = carouselTabsContainer.querySelectorAll("button");
    tabButtons.forEach((btn, i) => {
      const isActive = i === activeFilteredIdx;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    // Update progress percentage according to current filter size
    if (progress) {
      const totalInFilter = Math.max(currentList.length, 1);
      const pct = ((activeFilteredIdx + 1) / totalInFilter) * 100;
      progress.style.width = `${pct}%`;
    }

    geoBtns.forEach((b) => {
      const g = b.dataset.geo;
      if (currentGeo !== "all") {
        b.classList.toggle("is-active", g === targetOffer.country);
      }
    });

    window.requestAnimationFrame(() => offerStage.classList.remove("is-switching"));
  }, 260);
}

let offerAutoplay;
function startOfferAutoplay() {
  window.clearTimeout(offerAutoplay);
  if (document.hidden) return;
  offerAutoplay = window.setTimeout(() => {
    const currentList = getFilteredOffers();
    const currIdx = currentList.findIndex(o => o.id === activeOffer);
    const nextIdx = (currIdx + 1) % currentList.length;
    showOffer(currentList[nextIdx].id);
    startOfferAutoplay();
  }, 5200);
}

function selectOffer(offerId) {
  showOffer(offerId);
  startOfferAutoplay();
}

document.querySelector("#prev-offer").addEventListener("click", () => {
  const currentList = getFilteredOffers();
  const currIdx = currentList.findIndex(o => o.id === activeOffer);
  const prevIdx = (currIdx - 1 + currentList.length) % currentList.length;
  selectOffer(currentList[prevIdx].id);
});

document.querySelector("#next-offer").addEventListener("click", () => {
  const currentList = getFilteredOffers();
  const currIdx = currentList.findIndex(o => o.id === activeOffer);
  const nextIdx = (currIdx + 1) % currentList.length;
  selectOffer(currentList[nextIdx].id);
});

geoBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetGeo = btn.dataset.geo;
    currentGeo = targetGeo;
    geoBtns.forEach(b => b.classList.toggle("is-active", b === btn));
    
    // Re-render tabs to match exact count of filtered items
    renderTabs();
    const currentList = getFilteredOffers();
    selectOffer(currentList[0].id);

    if (targetGeo === "all") {
      showToast("Hiển thị tất cả 5 Top Offers tại SEA");
    } else {
      showToast(`Đã lọc Offers thị trường: ${targetGeo} (${currentList.length} offer)`);
    }
  });
});

// Initialize tabs on first load
renderTabs();

const copyOfferBtn = document.querySelector("#copy-offer");
if (copyOfferBtn) {
  copyOfferBtn.addEventListener("click", async () => {
    const offer = offers[activeOffer];
    const textToCopy = `${offer.name} (${offer.country}) - Payout: ${offer.payout}`;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const ta = document.createElement("textarea");
        ta.value = textToCopy;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      copyOfferBtn.classList.add("copied");
      const span = copyOfferBtn.querySelector("span");
      const origText = span ? span.textContent : "";
      if (span) span.textContent = "Đã chép! ✓";
      showToast(`Đã sao chép: ${offer.name} 📋`);
      setTimeout(() => {
        copyOfferBtn.classList.remove("copied");
        if (span) span.textContent = origText;
      }, 2000);
    } catch {
      showToast(`Đã chọn: ${offer.name}`);
    }
  });
}

const amBackdrop = document.querySelector("#am-modal-backdrop");
const amCloseBtn = document.querySelector("#am-modal-close");
const openAmButtons = document.querySelectorAll(".open-am-modal");
const copyTgHandleBtn = document.querySelector("#copy-tg-handle");
const topicPills = document.querySelectorAll(".topic-pill");

function openAmModal() {
  if (!amBackdrop) return;
  amBackdrop.classList.add("is-open");
  amBackdrop.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-locked");
}

function closeAmModal() {
  if (!amBackdrop) return;
  amBackdrop.classList.remove("is-open");
  amBackdrop.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-locked");
}

openAmButtons.forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    openAmModal();
  });
});

if (amCloseBtn) amCloseBtn.addEventListener("click", closeAmModal);
if (amBackdrop) {
  amBackdrop.addEventListener("click", (e) => {
    if (e.target === amBackdrop) closeAmModal();
  });
}

if (copyTgHandleBtn) {
  copyTgHandleBtn.addEventListener("click", () => {
    showToast("Kênh Telegram chính thức sẽ được công bố khi UPGO mở cổng.");
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && amBackdrop && amBackdrop.classList.contains("is-open")) {
    closeAmModal();
    return;
  }
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  const target = event.target;
  if (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
  const rect = offerStage.getBoundingClientRect();
  const offerIsVisible = rect.bottom > 0 && rect.top < window.innerHeight;
  if (!offerIsVisible) return;
  const currentList = getFilteredOffers();
  const currIdx = currentList.findIndex(o => o.id === activeOffer);
  const nextIdx = event.key === "ArrowRight" 
    ? (currIdx + 1) % currentList.length 
    : (currIdx - 1 + currentList.length) % currentList.length;
  selectOffer(currentList[nextIdx].id);
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) window.clearTimeout(offerAutoplay);
  else startOfferAutoplay();
});
startOfferAutoplay();

const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector("#mobile-nav");
if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  mobileNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
}

/* ==========================================================
   Feature 1: Earnings & Scale Volume Calculator
   ========================================================== */
const calcSlider = document.querySelector("#calc-orders-slider");
const calcOrdersDisplay = document.querySelector("#calc-orders-display");
const calcResultMonthly = document.querySelector("#calc-result-monthly");
const calcResultDaily = document.querySelector("#calc-result-daily");
const calcTierBadge = document.querySelector("#calc-tier-badge");
const calcPills = document.querySelectorAll(".calc-pill");

let currentCalcPayout = 26;
let currentCalcOrders = 50;

function updateCalculator() {
  if (!calcSlider || !calcResultMonthly) return;
  const orders = Number(calcSlider.value);
  currentCalcOrders = orders;
  if (calcOrdersDisplay) calcOrdersDisplay.textContent = orders;

  const dailyRevenue = orders * currentCalcPayout;
  const monthlyRevenue = dailyRevenue * 30;

  calcResultMonthly.textContent = `$${monthlyRevenue.toLocaleString()}`;
  if (calcResultDaily) calcResultDaily.textContent = `$${dailyRevenue.toLocaleString()}`;

  // Update tier badge
  if (calcTierBadge) {
    if (orders >= 150) {
      calcTierBadge.textContent = "🔥 Diamond Scale Tier (Daily Payout)";
      calcTierBadge.className = "tier-badge tier-diamond";
    } else if (orders >= 50) {
      calcTierBadge.textContent = "⚡ VIP Publisher Tier (Net-7)";
      calcTierBadge.className = "tier-badge tier-vip";
    } else {
      calcTierBadge.textContent = "🌱 Starter Publisher Tier";
      calcTierBadge.className = "tier-badge tier-starter";
    }
  }
}

if (calcSlider) {
  calcSlider.addEventListener("input", updateCalculator);
}

calcPills.forEach(pill => {
  pill.addEventListener("click", () => {
    calcPills.forEach(p => p.classList.remove("is-active"));
    pill.classList.add("is-active");
    currentCalcPayout = Number(pill.dataset.payout) || 26;
    updateCalculator();
    showToast(`Đã chọn mức payout thị trường: $${currentCalcPayout}/lead`);
  });
});
updateCalculator();

/* ==========================================================
   Feature 5: Live Activity Social Proof Feed
   ========================================================== */
const liveCard = document.querySelector("#live-activity-card");
const activityTitle = document.querySelector("#activity-title");
const activityDesc = document.querySelector("#activity-desc");
const activityTime = document.querySelector("#activity-time");
const activityClose = document.querySelector("#activity-close");

const liveEvents = [
  { title: "Publisher vừa kích hoạt Offer", desc: "Megamove390-id • Payout $28 • <strong>+1,200 leads</strong>", time: "1 phút trước" },
  { title: "Đã hoàn tất Payout tuần", desc: "Thanh toán thành công <strong>$14,850</strong> qua USDT cho Top Media Buyer", time: "3 phút trước" },
  { title: "Publisher mới gia nhập", desc: "Team Media Buyer từ TP.HCM vừa mở tài khoản Scale SEA", time: "5 phút trước" },
  { title: "Tăng Payout Cap Offer", desc: "Detarin-th • Nâng cap lên <strong>500 leads/ngày</strong> cho Publisher VIP", time: "8 phút trước" },
  { title: "CR bứt phá thị trường Thái Lan", desc: "Protolite-th ghi nhận <strong>AR đạt 38.5%</strong> trên nguồn TikTok Ads", time: "12 phút trước" }
];

let liveIndex = 0;
let liveTimer;

function showNextLiveEvent() {
  if (!liveCard) return;
  const ev = liveEvents[liveIndex % liveEvents.length];
  liveIndex++;

  if (activityTitle) activityTitle.textContent = ev.title;
  if (activityDesc) activityDesc.innerHTML = ev.desc;
  if (activityTime) activityTime.textContent = ev.time;

  liveCard.classList.add("is-visible");

  // Auto dismiss after 5.5s
  setTimeout(() => {
    liveCard.classList.remove("is-visible");
  }, 5500);
}

if (activityClose) {
  activityClose.addEventListener("click", () => {
    if (liveCard) liveCard.classList.remove("is-visible");
    clearInterval(liveTimer);
  });
}

// Initial delay then trigger every 14 seconds
setTimeout(() => {
  showNextLiveEvent();
  liveTimer = setInterval(showNextLiveEvent, 14000);
}, 3500);

document.querySelectorAll(".pending-link").forEach((link) => link.addEventListener("click", (event) => {
  if (link.getAttribute("href") === "#") {
    event.preventDefault();
    showToast("Liên kết sẽ được cập nhật trước khi phát hành.");
  }
}));

// ============================================================
// DARK / LIGHT THEME TOGGLE (DEFAULT: LIGHT)
// ============================================================
const THEME_STORAGE_KEY = "upgo_theme_preference";
const themeToggleBtn = document.querySelector("#theme-toggle");
const themeToggleMobileBtn = document.querySelector("#theme-toggle-mobile");

function getCurrentTheme() {
  // Always default to 'light' unless user explicitly switched to 'dark'
  return localStorage.getItem(THEME_STORAGE_KEY) || "light";
}

function applyTheme(theme) {
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  
  const isDark = theme === "dark";
  const ariaLabel = isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối";
  
  if (themeToggleBtn) {
    themeToggleBtn.setAttribute("aria-label", ariaLabel);
    themeToggleBtn.setAttribute("title", ariaLabel);
  }
  if (themeToggleMobileBtn) {
    themeToggleMobileBtn.setAttribute("aria-label", ariaLabel);
    const modeText = themeToggleMobileBtn.querySelector(".theme-mode-text");
    if (modeText) {
      modeText.textContent = isDark ? "Chế độ: Tối" : "Chế độ: Sáng";
    }
  }
}

function toggleTheme() {
  const current = getCurrentTheme();
  const nextTheme = current === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch (e) {
    // localStorage might be unavailable in private mode
  }
  applyTheme(nextTheme);
  showToast(nextTheme === "dark" ? "🌙 Đã chuyển sang chế độ Tối" : "☀️ Đã chuyển sang chế độ Sáng", 1800);
}

// Initialize theme on page load (Default: Light)
applyTheme(getCurrentTheme());

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", toggleTheme);
}
if (themeToggleMobileBtn) {
  themeToggleMobileBtn.addEventListener("click", toggleTheme);
}


// ============================================================
// COMPLETE BILINGUAL LANGUAGE SWITCHER (VI / EN)
// ============================================================
const LANG_STORAGE_KEY = "upgo_lang_preference";

const translations = {
  vi: {
    title: "UPGO — Mạng lưới cho mọi cú bứt phá",
    metaDesc: "UPGO là Mạng Lưới Affiliate toàn cầu — nơi kết nối Publisher, Media Buyer và Affiliate Agency với hệ thống sản phẩm đa dạng, minh bạch tại nhiều thị trường.",
    mobileThemeLabel: "Chế độ giao diện:",
    mobileLangLabel: "Ngôn ngữ:",
    themeModeText: { light: "Chế độ: Sáng", dark: "Chế độ: Tối" },
    nav: {
      about: "Về UPGO",
      offers: "Sản phẩm",
      advantages: "Vì sao chọn UPGO",
      howItWorks: "Cách hoạt động",
      blog: "Blog",
      contact: "Liên hệ",
      login: "Đăng nhập",
      signup: "Đăng ký Publisher ↗"
    },
    ticker: [
      { tag: "MỚI", text: "UpGo chính thức mở đăng ký Publisher tại Việt Nam" },
      { tag: "SỰ KIỆN", text: "Webinar “Scale traffic ngách TPCN cùng UpGo” — 28/08" },
      { tag: "SẢN PHẨM", text: "Vừa thêm 5 sản phẩm mới, AR trung bình cao" },
      { tag: "THÔNG BÁO", text: "Lịch thanh toán tuần — Thứ 6 hàng tuần" }
    ],
    event: {
      label: "EVENT",
      h2: "UPGO Launch Week — Ưu Đãi Đăng Ký Publisher Đầu Tiên",
      desc: "Tham gia ngay trong tuần ra mắt để nhận hỗ trợ ưu tiên từ Affiliate Manager và cơ hội tăng payout cho campaign đầu tiên.",
      cta: "Xem Chi Tiết <span>↗</span>"
    },
    audience: {
      brandTag: "DÀNH CHO ADVERTISER / BRAND",
      brandTitle: "Hợp tác cùng UPGO",
      brandCta: "Nhận tư vấn <span>↗</span>",
      pubTag: "DÀNH CHO PUBLISHER",
      pubTitle: "Tìm sản phẩm. Chạy Traffic. Scale.",
      pubCta: "Tham gia ngay <span>↗</span>"
    },
    hero: {
      eyebrow: "GLOBAL AFFILIATE NETWORK",
      h1: "Mạng lưới cho mọi cú <em>bứt phá.</em>",
      position: "The Network for Scale.",
      desc: "UPGO là Mạng Lưới Affiliate toàn cầu — nơi kết nối Publisher, Media Buyer và Affiliate Agency với hệ thống sản phẩm đa dạng, minh bạch tại nhiều thị trường.",
      ctaPrimary: "Bắt đầu Scale <span>↗</span>",
      ctaSecondary: "Liên hệ qua Telegram",
      microcopy: "Đăng ký miễn phí · Affiliate Manager hỗ trợ trực tiếp",
      step1: "TÌM SẢN PHẨM",
      step2: "CHẠY TRAFFIC",
      step3: "SCALE"
    },
    advantages: {
      eyebrow: "LỢI THẾ UPGO",
      h2: '<span class="heading-line">Bắt đầu không rào cản.</span><br /><em>Scale không giới hạn.</em>',
      desc: "Từ Offer, tracking đến hỗ trợ vận hành, UPGO tập trung vào những yếu tố giúp Publisher ra quyết định nhanh và phát triển campaign bền vững.",
      cards: [
        {
          tag: "Reliable",
          h3: "Thanh toán linh hoạt, minh bạch",
          p: "Nhiều phương thức thanh toán, quy trình đối soát rõ ràng và lịch payout nhất quán."
        },
        {
          tag: "Performance",
          h3: "Offer chọn lọc & độc quyền",
          p: "Ưu tiên Offer có dữ liệu rõ ràng, phù hợp từng nguồn Traffic và mục tiêu campaign."
        },
        {
          tag: "Partnership",
          h3: "Affiliate Manager đồng hành",
          p: "Phản hồi nhanh, tư vấn theo dữ liệu và phối hợp tối ưu trong suốt quá trình chạy."
        },
        {
          tag: "Global",
          h3: "Am hiểu Việt Nam và khu vực",
          p: "Bắt đầu từ Việt Nam, phát triển năng lực bản địa hóa để tiến ra Đông Nam Á."
        },
        {
          tag: "Scale",
          h3: "Giải pháp cho volume lớn",
          p: "Linh hoạt xây dựng Offer, funnel và phương án hợp tác phù hợp khả năng scale."
        },
        {
          tag: "Speed",
          h3: "Creative & bản địa hoá",
          p: "Cung cấp định hướng content, landing page và tài nguyên theo từng thị trường."
        }
      ]
    },
    offers: {
      eyebrow: "TOP 5 SẢN PHẨM CHUYỂN ĐỔI CAO",
      h2: 'Các Top Sản Phẩm<br /><span class="nowrap">Độc Quyền Từ <em>UPGO.</em></span>',
      desc: "Những sản phẩm đang có hiệu suất tốt nhất trong hệ thống UPGO — cập nhật theo dữ liệu thực tế từ Affiliate Manager.",
      filterLabel: "KHU VỰC:",
      geoAll: "Tất cả (5)",
      geoTh: "Thái Lan (2)",
      geoId: "Indonesia (1)",
      geoMy: "Malaysia (2)",
      demoLabel: "TOP SẢN PHẨM CHUYỂN ĐỔI CAO",
      copyBtn: "Copy Offer",
      startEarn: "Start Earn <span>↗</span>",
      chatAm: "Chat với AM về Offer 💬",
      categories: {
        0: "🦴 XƯƠNG KHỚP",
        1: "🍌 TUYẾN TIỀN LIỆT",
        2: "🪱 KÝ SINH TRÙNG",
        3: "🦴 XƯƠNG KHỚP",
        4: "🍌 TUYẾN TIỀN LIỆT"
      }
    },
    insights: {
      eyebrow: "UPGO INSIGHTS",
      h2: "Insight thực chiến.<br /><em>Scale đúng hướng.</em>",
      desc: "Cập nhật về sản phẩm, traffic, tài nguyên, chính sách và cách scale campaign theo từng thị trường.",
      cards: [
        {
          tag: "OFFER STRATEGY",
          status: "SẮP RA MẮT",
          title: "Cách chọn Offer phù hợp với nguồn Traffic",
          btn: "Đang cập nhật"
        },
        {
          tag: "CREATIVE",
          status: "SẮP RA MẮT",
          title: "Những tín hiệu cần theo dõi khi test creative",
          btn: "Đang cập nhật"
        },
        {
          tag: "MARKET INSIGHT",
          status: "SẮP RA MẮT",
          title: "Từ Việt Nam đến SEA: chuẩn bị gì trước khi Scale?",
          btn: "Đang cập nhật"
        }
      ]
    },
    cta: {
      eyebrow: "READY TO MOVE FORWARD?",
      h2: 'Bứt Phá Hiệu Quả<br /><span class="nowrap">Quảng Cáo Cùng UPGO.</span>',
      desc: "Tiếp cận sản phẩm phù hợp, nhận hỗ trợ trực tiếp từ Affiliate Manager và xây nền tảng để scale volume bền vững.",
      primary: "Bắt đầu ngay <span>↗</span>",
      secondary: "Nói chuyện với Affiliate Manager"
    },
    footer: {
      desc: "Global Affiliate Network",
      tagline: "The Network for Scale.",
      explore: "KHÁM PHÁ",
      legal: "PHÁP LÝ",
      privacy: "Chính sách bảo mật",
      cookie: "Chính sách Cookie",
      terms: "Điều khoản và Điều kiện",
      connect: "KẾT NỐI",
      copyright: "© 2026 UPGO. Bảo lưu mọi quyền."
    },
    amModal: {
      pillText: "Hỗ trợ Offer & Scale",
      subTitle: "Phản hồi trong 3–5 phút • 1-on-1 AM",
      intro: "Bạn đang cần tư vấn duyệt Offer, test traffic hay tăng payout limit?",
      tgTitle: "Chat trực tiếp Telegram AM",
      tgSub: "Kênh hỗ trợ chính thức (Đang cập nhật)",
      copyLabel: "Telegram Support:",
      btnWait: "Chờ công bố",
      topicsLabel: "Chủ đề hỗ trợ sẽ mở:",
      pill1: "📑 Top Offer SEA",
      pill2: "🎯 Nguồn Traffic",
      pill3: "💳 Chính sách Payout",
      footer: "UPGO Network • Đảm bảo bảo mật thông tin"
    },
    liveActivity: {
      title: "Publisher vừa kích hoạt Offer",
      time: "Vừa xong"
    },
    toastLink: "Liên kết sẽ được cập nhật trước khi phát hành."
  },
  en: {
    title: "UPGO — The Network for Scale",
    metaDesc: "UPGO is a Global Affiliate Network connecting Publishers, Media Buyers, and Affiliate Agencies with high-converting, transparent products across multiple markets.",
    mobileThemeLabel: "Theme mode:",
    mobileLangLabel: "Language:",
    themeModeText: { light: "Mode: Light", dark: "Mode: Dark" },
    nav: {
      about: "About UPGO",
      offers: "Products",
      advantages: "Why UPGO",
      howItWorks: "How It Works",
      blog: "Blog",
      contact: "Contact",
      login: "Log in",
      signup: "Register Publisher ↗"
    },
    ticker: [
      { tag: "NEW", text: "UPGO now open for Publisher sign-up in Vietnam" },
      { tag: "EVENT", text: "Webinar “Scale Nutra Traffic with UPGO” — Aug 28" },
      { tag: "PRODUCTS", text: "5 new high-converting Nutra products added" },
      { tag: "PAYOUT", text: "Weekly payment schedule — Every Friday" }
    ],
    event: {
      label: "EVENT",
      h2: "UPGO Launch Week — First Publisher Sign-up Rewards",
      desc: "Join during launch week to receive priority Affiliate Manager support and boosted payout for your first campaign.",
      cta: "View Details <span>↗</span>"
    },
    audience: {
      brandTag: "FOR ADVERTISERS / BRANDS",
      brandTitle: "Partner with UPGO",
      brandCta: "Get Consultation <span>↗</span>",
      pubTag: "FOR PUBLISHERS",
      pubTitle: "Find Products. Run Traffic. Scale.",
      pubCta: "Join Now <span>↗</span>"
    },
    hero: {
      eyebrow: "GLOBAL AFFILIATE NETWORK",
      h1: "The Network for <em>Scale.</em>",
      position: "Performance That Scales.",
      desc: "UPGO is a Global Affiliate Network connecting Publishers, Media Buyers, and Affiliate Agencies with high-converting, transparent products across multiple markets.",
      ctaPrimary: "Start Scaling <span>↗</span>",
      ctaSecondary: "Contact via Telegram",
      microcopy: "Free registration · Dedicated Affiliate Manager support",
      step1: "FIND PRODUCTS",
      step2: "RUN TRAFFIC",
      step3: "SCALE"
    },
    advantages: {
      eyebrow: "UPGO ADVANTAGES",
      h2: '<span class="heading-line">Zero barriers to start.</span><br /><em>Unlimited scale.</em>',
      desc: "From offers and tracking to operations, UPGO focuses on enabling publishers to make fast decisions and scale campaigns sustainably.",
      cards: [
        {
          tag: "Reliable",
          h3: "Flexible & Transparent Payouts",
          p: "Multiple payment methods, clear reconciliation processes, and consistent payout schedules."
        },
        {
          tag: "Performance",
          h3: "Curated & Exclusive Products",
          p: "Prioritizing verified-data products tailored to each traffic source and campaign goal."
        },
        {
          tag: "Partnership",
          h3: "Dedicated Affiliate Managers",
          p: "Rapid response, data-driven consultation, and continuous optimization throughout your campaigns."
        },
        {
          tag: "Global",
          h3: "Deep Local & Regional Reach",
          p: "Rooted in Vietnam, developing localization expertise to expand seamlessly across Southeast Asia."
        },
        {
          tag: "Scale",
          h3: "High-Volume Publisher Solutions",
          p: "Custom offers, dedicated landing funnels, and flexible cooperation models built for scale."
        },
        {
          tag: "Speed",
          h3: "Creative & Localization Support",
          p: "Providing proven content angles, landing pages, and localized creative assets for each market."
        }
      ]
    },
    offers: {
      eyebrow: "TOP 5 HIGH-CONVERTING PRODUCTS",
      h2: 'Exclusive Top Products<br /><span class="nowrap">From <em>UPGO.</em></span>',
      desc: "The highest-performing products across the UPGO network — continuously updated from real-time Affiliate Manager data.",
      filterLabel: "REGION:",
      geoAll: "All (5)",
      geoTh: "Thailand (2)",
      geoId: "Indonesia (1)",
      geoMy: "Malaysia (2)",
      demoLabel: "TOP CONVERTING PRODUCT",
      copyBtn: "Copy Offer",
      startEarn: "Start Earn <span>↗</span>",
      chatAm: "Chat with AM about Offer 💬",
      categories: {
        0: "🦴 JOINT CARE",
        1: "🍌 PROSTATE HEALTH",
        2: "🪱 ANTI-PARASITE",
        3: "🦴 JOINT CARE",
        4: "🍌 PROSTATE HEALTH"
      }
    },
    insights: {
      eyebrow: "UPGO INSIGHTS",
      h2: "Actionable Insights.<br /><em>Scale with Direction.</em>",
      desc: "Stay updated on products, traffic sources, creative assets, compliance, and market scaling strategies.",
      cards: [
        {
          tag: "OFFER STRATEGY",
          status: "COMING SOON",
          title: "How to Choose Products Matching Your Traffic Sources",
          btn: "Coming Soon"
        },
        {
          tag: "CREATIVE",
          status: "COMING SOON",
          title: "Key Signals to Monitor When Testing Ad Creatives",
          btn: "Coming Soon"
        },
        {
          tag: "MARKET INSIGHT",
          status: "COMING SOON",
          title: "From Vietnam to SEA: How to Prepare Before Scaling",
          btn: "Coming Soon"
        }
      ]
    },
    cta: {
      eyebrow: "READY TO MOVE FORWARD?",
      h2: 'Scale Your Performance<br /><span class="nowrap">With UPGO.</span>',
      desc: "Access winning products, get direct Affiliate Manager guidance, and build a solid foundation for sustainable scale.",
      primary: "Get Started Now <span>↗</span>",
      secondary: "Talk to an Affiliate Manager"
    },
    footer: {
      desc: "Global Affiliate Network",
      tagline: "The Network for Scale.",
      explore: "EXPLORE",
      legal: "LEGAL",
      privacy: "Privacy Policy",
      cookie: "Cookie Policy",
      terms: "Terms and Conditions",
      connect: "CONNECT",
      copyright: "© 2026 UPGO. All rights reserved."
    },
    amModal: {
      pillText: "Offer & Scale Support",
      subTitle: "Replies in 3–5 mins • 1-on-1 AM",
      intro: "Need consultation on offer approval, traffic testing, or higher payout tiers?",
      tgTitle: "Direct Chat with Telegram AM",
      tgSub: "Official Support Channel (Coming soon)",
      copyLabel: "Telegram Support:",
      btnWait: "Coming Soon",
      topicsLabel: "Topics Covered:",
      pill1: "📑 Top SEA Offers",
      pill2: "🎯 Traffic Sources",
      pill3: "💳 Payout Policies",
      footer: "UPGO Network • Confidential & Secure"
    },
    liveActivity: {
      title: "Publisher just activated an Offer",
      time: "Just now"
    },
    toastLink: "Links will be activated prior to launch."
  }
};

function getCurrentLang() {
  return localStorage.getItem(LANG_STORAGE_KEY) || "vi";
}

function applyLanguage(lang) {
  const t = translations[lang] || translations.vi;
  document.documentElement.lang = lang === "vi" ? "vi" : "en";
  document.title = t.title;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", t.metaDesc);

  // Update button active state
  document.querySelectorAll(".lang-switcher .lang-btn").forEach(btn => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  // Mobile nav labels
  const mobThemeLbl = document.querySelector(".mobile-nav-theme-label");
  if (mobThemeLbl) mobThemeLbl.textContent = t.mobileThemeLabel;
  const mobLangLbl = document.querySelector(".mobile-nav-lang-label");
  if (mobLangLbl) mobLangLbl.textContent = t.mobileLangLabel;

  // Nav links
  document.querySelectorAll(".desktop-nav a, .mobile-nav a:not(.button)").forEach(a => {
    const href = a.getAttribute("href");
    if (href === "#about") a.textContent = t.nav.about;
    if (href === "#offers") a.textContent = t.nav.offers;
    if (href === "#advantages") a.textContent = t.nav.advantages;
    if (href === "#insights") a.textContent = t.nav.blog;
    if (href === "#contact") a.textContent = t.nav.contact;
  });

  const loginBtn = document.querySelector(".header-actions .login");
  if (loginBtn) loginBtn.textContent = t.nav.login;
  const headerCta = document.querySelector(".header-actions .button-small");
  if (headerCta) headerCta.innerHTML = `${t.nav.signup}`;
  const mobileCta = document.querySelector(".mobile-nav > .button");
  if (mobileCta) mobileCta.textContent = t.nav.signup;

  // Ticker
  const tickerTrack = document.querySelector(".ticker-track");
  if (tickerTrack) {
    tickerTrack.innerHTML = "";
    t.ticker.forEach(item => {
      const span = document.createElement("span");
      span.innerHTML = `<b>${item.tag}</b> ${item.text}`;
      tickerTrack.appendChild(span);
    });
    // Duplicate for smooth marquee loop
    t.ticker.forEach(item => {
      const span = document.createElement("span");
      span.setAttribute("aria-hidden", "true");
      span.innerHTML = `<b>${item.tag}</b> ${item.text}`;
      tickerTrack.appendChild(span);
    });
  }

  // Event Banner
  const eventBanner = document.querySelector(".event-banner");
  if (eventBanner) {
    const lbl = eventBanner.querySelector(".event-label span");
    if (lbl) lbl.textContent = t.event.label;
    const h2 = eventBanner.querySelector("h2");
    if (h2) h2.textContent = t.event.h2;
    const p = eventBanner.querySelector("p");
    if (p) p.textContent = t.event.desc;
    const cta = eventBanner.querySelector(".text-link");
    if (cta) cta.innerHTML = t.event.cta;
  }

  // Audience cards
  const brandCard = document.querySelector(".audience-brand");
  if (brandCard) {
    const p = brandCard.querySelector("p");
    if (p) p.textContent = t.audience.brandTag;
    const h2 = brandCard.querySelector("h2");
    if (h2) h2.textContent = t.audience.brandTitle;
    const btn = brandCard.querySelector(".audience-button");
    if (btn) btn.innerHTML = t.audience.brandCta;
  }
  const pubCard = document.querySelector(".audience-publisher");
  if (pubCard) {
    const p = pubCard.querySelector("p");
    if (p) p.textContent = t.audience.pubTag;
    const h2 = pubCard.querySelector("h2");
    if (h2) h2.textContent = t.audience.pubTitle;
    const btn = pubCard.querySelector(".audience-button");
    if (btn) btn.innerHTML = t.audience.pubCta;
  }

  // Hero section
  const heroCopy = document.querySelector(".hero-copy");
  if (heroCopy) {
    const eyebrow = heroCopy.querySelector(".eyebrow");
    if (eyebrow) eyebrow.innerHTML = `<span></span> ${t.hero.eyebrow}`;
    const h1 = heroCopy.querySelector("h1");
    if (h1) h1.innerHTML = t.hero.h1;
    const pos = heroCopy.querySelector(".hero-position");
    if (pos) pos.textContent = t.hero.position;
    const desc = heroCopy.querySelector(".hero-description");
    if (desc) desc.textContent = t.hero.desc;
    const act = heroCopy.querySelectorAll(".hero-actions .button");
    if (act[0]) act[0].innerHTML = t.hero.ctaPrimary;
    if (act[1]) act[1].textContent = t.hero.ctaSecondary;
    const micro = heroCopy.querySelector(".microcopy");
    if (micro) micro.textContent = t.hero.microcopy;
  }

  const proc = document.querySelector(".process-line");
  if (proc) {
    proc.innerHTML = `<span>01 <b>${t.hero.step1}</b></span><i>→</i><span>02 <b>${t.hero.step2}</b></span><i>→</i><span>03 <b>${t.hero.step3}</b></span>`;
  }

  // Advantages section
  const adv = document.querySelector(".advantages .section-heading");
  if (adv) {
    const eb = adv.querySelector(".eyebrow");
    if (eb) eb.innerHTML = `<span></span> ${t.advantages.eyebrow}`;
    const h2 = adv.querySelector("h2");
    if (h2) h2.innerHTML = t.advantages.h2;
    const p = adv.querySelector("p:not(.eyebrow)");
    if (p) p.textContent = t.advantages.desc;
  }
  const advCards = document.querySelectorAll(".advantage-grid article");
  if (advCards && t.advantages.cards) {
    advCards.forEach((card, idx) => {
      const data = t.advantages.cards[idx];
      if (!data) return;
      const topB = card.querySelector(".card-top b");
      if (topB) topB.textContent = data.tag;
      const h3 = card.querySelector("h3");
      if (h3) h3.textContent = data.h3;
      const p = card.querySelector("p");
      if (p) p.textContent = data.p;
    });
  }

  // Offers section
  const offH = document.querySelector(".offer-heading");
  if (offH) {
    const eb = offH.querySelector(".eyebrow");
    if (eb) eb.innerHTML = `<span></span> ${t.offers.eyebrow}`;
    const h2 = offH.querySelector("h2");
    if (h2) h2.innerHTML = t.offers.h2;
    const p = offH.querySelector("p:not(.eyebrow)");
    if (p) p.textContent = t.offers.desc;
  }
  const filterLbl = document.querySelector(".filter-label");
  if (filterLbl) filterLbl.textContent = t.offers.filterLabel;

  const geoAllBtn = document.querySelector('.geo-btn[data-geo="all"]');
  if (geoAllBtn) geoAllBtn.textContent = t.offers.geoAll;
  const geoThBtn = document.querySelector('.geo-btn[data-geo="Thái Lan"]');
  if (geoThBtn) {
    geoThBtn.innerHTML = `<img class="geo-mini-flag" src="./flag-th.svg" alt="" width="18" height="12" /> ${t.offers.geoTh}`;
  }
  const geoIdBtn = document.querySelector('.geo-btn[data-geo="Indonesia"]');
  if (geoIdBtn) {
    geoIdBtn.innerHTML = `<img class="geo-mini-flag" src="./flag-id.svg" alt="" width="18" height="12" /> ${t.offers.geoId}`;
  }
  const geoMyBtn = document.querySelector('.geo-btn[data-geo="Malaysia"]');
  if (geoMyBtn) {
    geoMyBtn.innerHTML = `<img class="geo-mini-flag" src="./flag-my.svg" alt="" width="18" height="12" /> ${t.offers.geoMy}`;
  }

  const demoLbl = document.querySelector(".demo-label");
  if (demoLbl) demoLbl.textContent = t.offers.demoLabel;
  const copyBtnSpan = document.querySelector("#copy-offer span");
  if (copyBtnSpan) copyBtnSpan.textContent = t.offers.copyBtn;
  const startEarnBtn = document.querySelector(".offer-action-group .button");
  if (startEarnBtn) startEarnBtn.innerHTML = t.offers.startEarn;
  const amChatBtn = document.querySelector(".open-am-modal[data-am-context='Offer']");
  if (amChatBtn) amChatBtn.textContent = t.offers.chatAm;

  // Update current category in active offer
  const activeOfferObj = offers.find(o => o.id === activeOffer);
  if (activeOfferObj && category) {
    category.textContent = (lang === 'en' ? (t.offers.categories[activeOfferObj.id] || activeOfferObj.category) : activeOfferObj.category);
  }

  // Insights section
  const insH = document.querySelector(".insights .section-heading");
  if (insH) {
    const eb = insH.querySelector(".eyebrow");
    if (eb) eb.innerHTML = `<span></span> ${t.insights.eyebrow}`;
    const h2 = insH.querySelector("h2");
    if (h2) h2.innerHTML = t.insights.h2;
    const p = insH.querySelector("p:not(.eyebrow)");
    if (p) p.textContent = t.insights.desc;
  }
  const insCards = document.querySelectorAll(".insight-grid .insight-card");
  if (insCards && t.insights.cards) {
    insCards.forEach((card, idx) => {
      const data = t.insights.cards[idx];
      if (!data) return;
      const tagSpan = card.querySelector("span");
      if (tagSpan) tagSpan.textContent = data.tag;
      const statusSmall = card.querySelector("small");
      if (statusSmall) statusSmall.textContent = data.status;
      const titleH3 = card.querySelector("h3");
      if (titleH3) titleH3.textContent = data.title;
      const btn = card.querySelector("button");
      if (btn) btn.textContent = data.btn;
    });
  }

  // Final CTA section
  const ctaSec = document.querySelector(".final-cta");
  if (ctaSec) {
    const eb = ctaSec.querySelector(".eyebrow");
    if (eb) eb.innerHTML = `<span></span> ${t.cta.eyebrow}`;
    const h2 = ctaSec.querySelector("h2");
    if (h2) h2.innerHTML = t.cta.h2;
    const p = ctaSec.querySelector("p:not(.eyebrow)");
    if (p) p.textContent = t.cta.desc;
    const btns = ctaSec.querySelectorAll(".hero-actions .button");
    if (btns[0]) btns[0].innerHTML = t.cta.primary;
    if (btns[1]) btns[1].textContent = t.cta.secondary;
  }

  // Footer
  const footerBrandP = document.querySelector(".footer-brand p");
  if (footerBrandP) footerBrandP.textContent = t.footer.desc;
  const footerBrandStrong = document.querySelector(".footer-brand strong");
  if (footerBrandStrong) footerBrandStrong.textContent = t.footer.tagline;

  const footerCols = document.querySelectorAll(".footer-main > div:not(.footer-brand)");
  if (footerCols[0]) {
    const h3 = footerCols[0].querySelector("h3");
    if (h3) h3.textContent = t.footer.explore;
    const links = footerCols[0].querySelectorAll("a");
    if (links[0]) links[0].textContent = t.nav.about;
    if (links[1]) links[1].textContent = t.nav.offers;
    if (links[2]) links[2].textContent = t.nav.advantages;
    if (links[3]) links[3].textContent = t.nav.howItWorks;
    if (links[4]) links[4].textContent = t.nav.blog;
  }
  if (footerCols[1]) {
    const h3 = footerCols[1].querySelector("h3");
    if (h3) h3.textContent = t.footer.legal;
    const links = footerCols[1].querySelectorAll("a");
    if (links[0]) links[0].textContent = t.footer.privacy;
    if (links[1]) links[1].textContent = t.footer.cookie;
    if (links[2]) links[2].textContent = t.footer.terms;
  }
  if (footerCols[2]) {
    const h3 = footerCols[2].querySelector("h3");
    if (h3) h3.textContent = t.footer.connect;
  }

  const footBottom = document.querySelector(".footer-bottom span:first-child");
  if (footBottom) footBottom.textContent = t.footer.copyright;

  // Trigger event banner re-render if motion.js is loaded
  if (typeof window.__renderEventBanner === 'function') {
    try { window.__renderEventBanner(); } catch (e) {}
  }
  try {
    window.dispatchEvent(new CustomEvent('upgo:langchange', { detail: { lang } }));
  } catch (e) {}

  // AM Assistant widget & modal
  const amFloatTextSmall = document.querySelector(".am-float-text small");
  if (amFloatTextSmall) amFloatTextSmall.textContent = t.amModal.pillText;
  const amSubTitle = document.querySelector(".am-header-profile p");
  if (amSubTitle) amSubTitle.textContent = t.amModal.subTitle;
  const amIntro = document.querySelector(".am-modal-intro");
  if (amIntro) amIntro.textContent = t.amModal.intro;
  const amTgTitle = document.querySelector(".am-option-info strong");
  if (amTgTitle) amTgTitle.textContent = t.amModal.tgTitle;
  const amTgSub = document.querySelector(".am-option-info span");
  if (amTgSub) amTgSub.textContent = t.amModal.tgSub;
  const amCopyLbl = document.querySelector(".am-copy-label");
  if (amCopyLbl) amCopyLbl.textContent = t.amModal.copyLabel;
  const amBtnWait = document.querySelector("#copy-tg-handle");
  if (amBtnWait && amBtnWait.textContent.includes("Chờ") || (amBtnWait && amBtnWait.textContent.includes("Coming"))) {
    amBtnWait.textContent = t.amModal.btnWait;
  }
  const amTopicsLbl = document.querySelector(".am-topics-label");
  if (amTopicsLbl) amTopicsLbl.textContent = t.amModal.topicsLabel;
  const amPills = document.querySelectorAll(".am-topic-pills .topic-pill");
  if (amPills[0]) amPills[0].textContent = t.amModal.pill1;
  if (amPills[1]) amPills[1].textContent = t.amModal.pill2;
  if (amPills[2]) amPills[2].textContent = t.amModal.pill3;
  const amFooter = document.querySelector(".am-modal-footer span");
  if (amFooter) amFooter.textContent = t.amModal.footer;

  // Live activity card
  const actTitle = document.querySelector("#activity-title");
  if (actTitle) actTitle.textContent = t.liveActivity.title;
  const actTime = document.querySelector("#activity-time");
  if (actTime) actTime.textContent = t.liveActivity.time;
}

function setLanguage(lang) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch (e) {}
  applyLanguage(lang);
  showToast(lang === "vi" ? "🇻🇳 Đã chuyển sang Tiếng Việt" : "🇬🇧 Switched to English", 1800);
}

// showOffer natively handles i18n category

// Rebind pending links to use current language toast
document.querySelectorAll(".pending-link").forEach((link) => link.addEventListener("click", (event) => {
  if (link.getAttribute("href") === "#") {
    event.preventDefault();
    const lang = getCurrentLang();
    const t = translations[lang] || translations.vi;
    showToast(t.toastLink);
  }
}));

// Attach click events to all lang buttons
document.querySelectorAll(".lang-switcher .lang-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const targetLang = btn.dataset.lang;
    if (targetLang) setLanguage(targetLang);
  });
});

// Initialize language on load (Default: VN)
applyLanguage(getCurrentLang());
