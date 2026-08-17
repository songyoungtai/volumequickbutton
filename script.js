/* 언어 전환 · 플로팅 버튼 미리보기 · 헤더 스크롤 상태 */
const PLAY_URL = "https://play.google.com/store/apps/details?id=com.youngtai.floatingvolume_lun";

const i18n = {
  ko: {
    navSettings: "설정 열기",
    navHow: "사용법",
    navWho: "이런 분께",
    navStory: "만든 이유",
    navCta: "앱 받기",
    brandName: "화면위퀵볼륨",
    eyebrow: "Android · 화면 위 볼륨 버튼",
    title: "옆면 버튼 대신,<br><span class=\"grad\">화면 위 버튼 하나.</span>",
    lead: "엘리베이터 안, 조용한 밤, 거치대에 꽂힌 폰, 방수커버. 손이 닿지 않을 때 동그란 버튼 한 번으로 볼륨을 바로 바꿉니다.",
    ctaPlay: "Google Play에서 받기",
    ctaHow: "설정 여는 법",
    alertTitle: "배차 알림",
    alertBody: "큰 소리로 울리기 전에, 화면에서 바로 줄이세요.",
    setTitle: "설정 화면은 이렇게 여세요",
    setDesc: "다른 앱처럼 홈 화면 아이콘을 한 번 눌러도 설정이 열리지 않습니다. 아이콘을 누르면 볼륨만 바뀝니다.",
    setNotice: "플로팅 버튼을 시작하려면 런처 아이콘을 <strong>길게 누른 뒤</strong>, 바로가기 메뉴의 <strong>설정</strong>을 탭해야 합니다.",
    setStep1: "홈 화면에서 화면위퀵볼륨 아이콘을 길게 누릅니다.",
    setStep2: "바로가기 메뉴에서 분홍색으로 표시된 「설정(다른앱위에표시)」를 탭합니다.",
    setCaption: "아이콘을 길게 누르면 설정 바로가기가 나타납니다.",
    setShotAlt: "런처 아이콘을 길게 눌러 설정을 여는 화면",
    whoTitle: "이런 순간을 위해 만들었습니다",
    whoDesc: "물리 버튼이 불편한 바로 그 장면들을 기준으로 설계했습니다.",
    who1Title: "퀵·배달 기사님",
    who1Body: "폰 두 대를 거치대에 나란히 꽂으면 옆면 버튼은 사실상 손이 안 닿습니다.",
    who2Title: "엘리베이터·심야",
    who2Body: "갑자기 알림음이 크게 울릴 때, 주변 사람에게 폐를 끼치고 싶지 않은 순간.",
    who3Title: "한 손·방수커버",
    who3Body: "짐이 가득하거나 커버를 씌우면 옆 버튼이 잘 안 눌립니다. 화면 위면 충분합니다.",
    howTitle: "이렇게 사용하세요",
    howDesc: "떠 있는 동그란 버튼만 기억하면 됩니다. 낮은/높은 볼륨 값은 설정에서 바꿀 수 있어요.",
    how1Title: "한 번 클릭",
    how1Body: "낮은 볼륨(30%) ↔ 높은 볼륨(70%)으로 바로 전환됩니다.",
    how2Title: "두 번 클릭",
    how2Body: "떠 있는 버튼을 두 번 누르면 설정 화면이 열립니다. 홈 아이콘을 눌러서는 열리지 않아요.",
    how3Title: "길게 누르기",
    how3Body: "위치 고정과 음소거 바로가기 메뉴가 나타납니다.",
    how4Title: "드래그",
    how4Body: "버튼을 원하는 위치로 자유롭게 옮길 수 있습니다.",
    featTitle: "필요한 것만, 빠르게",
    featDesc: "볼륨을 바꾸는 일에만 집중한 작은 앱입니다.",
    feat1Title: "볼륨 값 저장",
    feat1Body: "낮은 볼륨과 높은 볼륨을 원하는 %로 저장해 두고 토글합니다.",
    feat2Title: "크기·투명도",
    feat2Body: "화면을 가리지 않게 버튼 크기와 투명도를 조절할 수 있습니다.",
    feat3Title: "위치 고정",
    feat3Body: "실수로 버튼이 밀리지 않도록 위치를 잠글 수 있습니다.",
    feat4Title: "홈 화면 아이콘",
    feat4Body: "런처 아이콘을 눌러도 30% ↔ 70%로 볼륨이 바뀝니다.",
    storyKicker: "만든 이유",
    storyTitle: "급할 때 알림음으로 주변에 폐를 끼치고 싶지 않은 분들을 위해.",
    storyBody: "엘리베이터 안이나 조용한 밤, 갑자기 배차 알림음이 울리면 순간 당황스럽죠. 한 손엔 폰, 한 손엔 짐을 들고 있으면 옆면 버튼으로 볼륨 조절하기도 쉽지 않고, 비 오는 날 방수커버를 씌우면 그마저 힘들어집니다. 특히 폰 두 대를 거치대에 나란히 꽂아 다니시는 퀵서비스·배달 기사님들껜 옆 버튼 조작이 사실상 불가능하고요. 화면 위 버튼 하나로 언제든 빠르게 볼륨을 조절해보세요.",
    bottomTitle: "지금 화면 위에 버튼을 올려보세요",
    bottomDesc: "권한을 켠 뒤, 동그란 버튼 한 번이면 볼륨이 바뀝니다.",
    footerCopy: "화면위퀵볼륨 · Floating Volume",
    privacy: "개인정보처리방침",
    badgeAlt: "Google Play에서 받기"
  },
  en: {
    navSettings: "Open Settings",
    navHow: "How to use",
    navWho: "For whom",
    navStory: "Why",
    navCta: "Get the app",
    brandName: "Floating Volume",
    eyebrow: "Android · On-screen volume button",
    title: "Skip the side buttons.<br><span class=\"grad\">One button on your screen.</span>",
    lead: "In an elevator, late at night, on a phone mount, or under a waterproof cover — tap the floating button and volume changes instantly.",
    ctaPlay: "Get it on Google Play",
    ctaHow: "How to open Settings",
    alertTitle: "Dispatch alert",
    alertBody: "Turn it down on screen, before it gets loud.",
    setTitle: "This is how you open Settings",
    setDesc: "Unlike most apps, tapping the home screen icon does not open Settings. A tap only switches the volume.",
    setNotice: "To start the floating button, <strong>long-press</strong> the launcher icon, then tap <strong>Settings</strong> in the shortcut menu.",
    setStep1: "On the home screen, long-press the Floating Volume icon.",
    setStep2: "In the shortcut menu, tap the highlighted “Settings (display over other apps)”.",
    setCaption: "Long-press the icon to reveal the Settings shortcut.",
    setShotAlt: "Long-press the launcher icon to open Settings",
    whoTitle: "Made for moments like these",
    whoDesc: "Designed around the times physical volume keys get in the way.",
    who1Title: "Delivery riders",
    who1Body: "With two phones on a mount, the side buttons are almost impossible to reach.",
    who2Title: "Elevators & late nights",
    who2Body: "When a sudden loud alert would disturb people around you.",
    who3Title: "One hand & covers",
    who3Body: "Hands full, or a waterproof case in the way — the on-screen button still works.",
    howTitle: "How to use",
    howDesc: "Remember the floating circle. You can change the low/high volume values in Settings.",
    how1Title: "Single tap",
    how1Body: "Toggles low volume (30%) ↔ high volume (70%).",
    how2Title: "Double tap",
    how2Body: "Double-tap the floating button to open Settings. Tapping the home icon will not open it.",
    how3Title: "Long press",
    how3Body: "Opens shortcuts for lock position and mute.",
    how4Title: "Drag",
    how4Body: "Move the button anywhere on the screen.",
    featTitle: "Just what you need",
    featDesc: "A small app that only does volume — quickly.",
    feat1Title: "Saved levels",
    feat1Body: "Save your own low and high percentages, then toggle between them.",
    feat2Title: "Size & opacity",
    feat2Body: "Make the button smaller or more transparent so it stays out of the way.",
    feat3Title: "Lock position",
    feat3Body: "Keep it from sliding when you don’t want it to move.",
    feat4Title: "Home screen icon",
    feat4Body: "Tapping the launcher icon also switches 30% ↔ 70%.",
    storyKicker: "Why it exists",
    storyTitle: "For anyone who doesn’t want a loud alert to disturb the people around them.",
    storyBody: "In an elevator or late at night, a sudden dispatch alert can be awkward. With one hand on your phone and the other full, side volume buttons are hard to use — and a waterproof cover makes it worse. If you keep two phones on a mount for delivery work, those buttons are almost impossible to reach. Use one floating button to change volume anytime.",
    bottomTitle: "Put the button on your screen",
    bottomDesc: "Allow overlay, then one tap changes the volume.",
    footerCopy: "화면위퀵볼륨 · Floating Volume",
    privacy: "Privacy Policy",
    badgeAlt: "Get it on Google Play"
  }
};

const fab = document.getElementById("fab");
const volHud = document.getElementById("volHud");
const volFill = document.getElementById("volFill");
const volPct = document.getElementById("volPct");
const header = document.querySelector(".site-header");
let isHigh = false;
let autoTimer;

function setVolumeState(high) {
  isHigh = high;
  const pct = high ? 70 : 30;
  if (fab) {
    fab.textContent = pct + "%";
    fab.classList.toggle("is-high", high);
    fab.classList.toggle("is-low", !high);
  }
  if (volHud) {
    volHud.classList.toggle("is-high", high);
    volHud.classList.toggle("is-low", !high);
  }
  // 데스크톱 브라우저는 height % 전환이 종종 무시되어 transform으로 직접 지정
  if (volFill) {
    volFill.style.transform = "scaleY(" + (pct / 100) + ")";
    volFill.style.background = high ? "#ef5350" : "#42a5f5";
  }
  if (volPct) volPct.textContent = String(pct);
}

function applyLang(lang) {
  const dict = i18n[lang] || i18n.ko;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerHTML = dict[key];
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (dict[key]) el.setAttribute("alt", dict[key]);
  });
  document.querySelectorAll(".lang-toggle button").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === lang);
  });
  const badge = document.querySelector(".play-badge img");
  if (badge) {
    badge.src = lang === "en"
      ? "https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
      : "https://play.google.com/intl/ko_kr/badges/static/images/badges/ko_badge_web_generic.png";
  }
  localStorage.setItem("fv-lang", lang);
}

function startAutoToggle() {
  clearInterval(autoTimer);
  autoTimer = setInterval(() => setVolumeState(!isHigh), 2400);
}

document.querySelectorAll(".lang-toggle button").forEach((btn) => {
  btn.addEventListener("click", () => applyLang(btn.dataset.lang));
});

if (fab) {
  fab.addEventListener("click", () => {
    setVolumeState(!isHigh);
    startAutoToggle();
  });
}

window.addEventListener("scroll", () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 8);
}, { passive: true });

document.querySelectorAll('a[href="' + PLAY_URL + '"], a[data-play]').forEach((a) => {
  a.href = PLAY_URL;
});

setVolumeState(false);
startAutoToggle();
applyLang(localStorage.getItem("fv-lang") || "ko");
