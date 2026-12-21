
"use strict";

const DATA_URL = "./public/links.json";

const GROUPS = {
  gov: "الجهات الحكومية",
  news: "قنوات الأخبار",
  services: "الخدمات والمرافق",
  health: "الصحة",
  education: "التعليم",
  civil: "الأحوال المدنية",
  emergency: "الأمان والطوارئ"
};

const searchInput = document.getElementById("search-input");
const clearButton = document.getElementById("clear-search");
const searchStatus = document.getElementById("search-status");
const emptyState = document.getElementById("empty-state");

const lists = document.querySelectorAll(".link-list");

let directory = {};
let allEntries = 0;

// Normalize Arabic text to make searching easier.
function normalizeArabic(value) {
  return String(value ?? "")
    .toLowerCase()
    .normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[إأآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[ـ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

// Only allow safe HTTP(S) URLs.
function safeUrl(value) {
  if (typeof value !== "string") return null;

  try {
    const url = new URL(value);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}

function createLink(url, text, className = "action-link") {
  const safe = safeUrl(url);
  if (!safe) return null;

  const link = document.createElement("a");
  link.href = safe;
  link.className = className;
  link.textContent = text;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  return link;
}

function createAction(item) {
  const container = document.createElement("div");
  container.className = "card-actions";

  if (item.type === "phone") {
    const number = String(item.number ?? "").trim();

    // Egyptian emergency numbers are numeric.
    if (/^\d{2,5}$/.test(number)) {
      const call = document.createElement("a");
      call.href = `tel:${number}`;
      call.className = "action-link call-link";
      call.textContent = `📞 اتصل الآن: ${number}`;
      call.setAttribute("aria-label", `اتصل بـ ${item.name}: ${number}`);

      container.append(call);
    }

    return container;
  }

  const website = createLink(item.url, "🌐 الموقع الرسمي");

  if (website) container.append(website);

  if (item.facebook) {
    const facebook = createLink(
      item.facebook,
      "📘 صفحة فيسبوك"
    );

    if (facebook) container.append(facebook);
  }

  return container;
}

function createCard(item) {
  const li = document.createElement("li");
  li.className = "link-card";

  const content = document.createElement("div");
  content.className = "card-content";

  const heading = document.createElement("h4");
  heading.textContent = item.name || "جهة بدون اسم";

  content.append(heading);

  if (item.type === "phone") {
    const description = document.createElement("p");
    description.className = "card-description";
    description.textContent = "رقم طوارئ حكومي";
    content.append(description);
  } else {
    if (item.verified === true) {
      const badge = document.createElement("span");
      badge.className = "verified-badge";
      badge.textContent = "✓ تم التحقق من المصدر";
      content.append(badge);
    } else {
      const badge = document.createElement("span");
      badge.className = "unverified-badge";
      badge.textContent = "لم يتم التحقق بعد";
      content.append(badge);
    }
  }

  li.append(content);

  const actions = createAction(item);

  if (actions.childElementCount > 0) {
    li.append(actions);
  }

  return li;
}

function getSearchableText(item) {
  return normalizeArabic([
    item.name,
    item.url,
    item.facebook,
    item.number,
    item.type,
    ...(Array.isArray(item.keywords) ? item.keywords : [])
  ].filter(Boolean).join(" "));
}

function render(query = "") {
  const normalizedQuery = normalizeArabic(query);
  let visibleCount = 0;

  Object.keys(GROUPS).forEach(group => {
    const list = document.querySelector(
      `.link-list[data-group="${group}"]`
    );

    const section = document.getElementById(group);

    if (!list || !section) return;

    list.replaceChildren();

    const items = Array.isArray(directory[group])
      ? directory[group]
      : [];

    const filtered = items.filter(item => {
      if (!normalizedQuery) return true;

      return getSearchableText(item).includes(normalizedQuery);
    });

    filtered.forEach(item => {
      list.append(createCard(item));
    });

    section.hidden = filtered.length === 0;
    visibleCount += filtered.length;
  });

  const isSearching = normalizedQuery.length > 0;

  emptyState.hidden = !isSearching || visibleCount > 0;

  searchStatus.textContent = isSearching
    ? `عدد النتائج: ${visibleCount}`
    : `عدد الجهات والخدمات: ${allEntries}`;
}

async function loadDirectory() {
  try {
    const response = await fetch(DATA_URL, {
      headers: { Accept: "application/json" }
    });

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      throw new Error("Invalid directory format");
    }

    directory = {};

    Object.keys(GROUPS).forEach(group => {
      directory[group] = Array.isArray(data[group])
        ? data[group].filter(item =>
            item && typeof item === "object" &&
            typeof item.name === "string"
          )
        : [];
    });

    allEntries = Object.values(directory)
      .reduce((total, items) => total + items.length, 0);

    render(searchInput.value);
  } catch (error) {
    console.error("Failed to load directory:", error);

    searchStatus.textContent =
      "حصلت مشكلة في تحميل الروابط. حاول تفتح الصفحة تاني.";

    const message = document.createElement("p");
    message.className = "error-message";
    message.textContent =
      "تعذر تحميل الدليل. تأكد من اتصال الإنترنت وحاول مرة أخرى.";

    document.querySelector(".link-groups").replaceChildren(message);
  }
}

// Live search.
searchInput.addEventListener("input", () => {
  clearButton.hidden = searchInput.value.length === 0;
  render(searchInput.value);
});

// Clear search.
clearButton.addEventListener("click", () => {
  searchInput.value = "";
  clearButton.hidden = true;
  render();

  searchInput.focus();
});

// Start application.
loadDirectory();
