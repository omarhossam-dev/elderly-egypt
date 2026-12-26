const DATA = {
  gov: [
    {
      name: 'وزارة التربية والتعليم',
      url: 'https://moe.gov.eg',
      facebook: 'https://www.facebook.com/egypt.moe',
      verified: true,
      keywords: ['التعليم', 'المدارس', 'الطلاب', 'الامتحانات'],
    },
    {
      name: 'وزارة الداخلية',
      url: 'https://moi.gov.eg/',
      facebook: 'https://www.facebook.com/MoiEgy/',
      verified: true,
      keywords: ["حكومة", "شرطة", "داخلية", 'امن']
    },
    {
      name: 'وزارة الصحة و الإسكان',
      url: 'https://www.mohp.gov.eg/',
      facebook: 'https://www.facebook.com/egypt.mohp/',
      verified: true,
      keywords: ["حكومة", "صحة", "اسكان", "رعاية"]
    },
    {
      name: 'وزارة الإتصالات و تكنولوجيا المعلومات',
      url: 'https://mcit.gov.eg/ar',
      facebook: 'https://www.facebook.com/MCITEgypt/',
      verified: true,
      keywords: ["حكومة", "معلومات", 'تكنولوجيا']
    },
    {
      name: 'وزارة الخارجية والتعاون الدولي وشؤون المصريين بالخارج',
      url: 'https://www.mfa.gov.eg/',
      facebook: 'https://www.facebook.com/MFAEgypt/',
      verified: true,
      keywords: ["حكومة", "خارجية", 'مصريين', 'خارج']
    },
    {
      name: 'وزارة التموين و التجارة الداخلية',
      url: 'https://www.msit.gov.eg/',
      facebook: 'https://www.facebook.com/msitgovegypt/',
      verified: true,
      keywords: ["حكومة", "تجارة", "داخلية", 'تموين']
    },
    {
      name: 'وزارة المالية',
      url: 'https://mof.gov.eg/',
      facebook: 'https://www.facebook.com/MOF.Egypt/',
      verified: true,
      keywords: ["حكومة", "اقتصاد", 'مال']
    },
  ],
  news: [
    {
      name: 'صدي البلد',
      url: 'https://www.elbalad.news/',
      facebook: 'https://www.facebook.com/ElBaladOfficial',
      verified: true,
      keywords: ['الأخبار', 'الصحافة', 'تلفاز', 'احمد موسي', 'على مسئوليتي'],
    },
    {
      name: 'وكالة أنباء الشرق الأوسط',
      url: 'https://mena.org.eg',
      facebook: 'https://www.facebook.com/MENAArabic',
      verified: true,
      keywords: ['الأخبار', 'الصحافة', 'الأحداث'],
    },
    {
      name: 'القاهرة و الناس',
      facebook: 'https://www.facebook.com/alkaherawalnas',
      verified: true,
      keywords: ['الأخبار', 'الصحافة', 'تلفاز', 'مسلسلات'],
    },
    {
      name: 'ON دراما',
      facebook: 'https://www.facebook.com/ONdramaEg',
      verified: true,
      keywords: ['الأخبار', 'الصحافة', 'تلفاز', 'مسلسلات', 'برامج', 'افلام'],
    },
    {
      name: 'ON E',
      facebook: 'https://www.facebook.com/ONtv',
      verified: true,
      keywords: ['الأخبار', 'الصحافة', 'تلفاز', 'مسلسلات', 'برامج', 'افلام'],
    },
    {
      name: 'ON Sport',
      facebook: 'https://www.facebook.com/OnTimeSports',
      verified: true,
      keywords: [
        'الأخبار',
        'الصحافة',
        'تلفاز',
        'مسلسلات',
        'برامج',
        'رياضة',
        'كرة قدم',
      ],
    },
    {
      name: 'الحدث اليوم',
      url: 'https://helyoum.com/',
      facebook: 'https://www.facebook.com/Helyoum',
      verified: true,
      keywords: ['الأخبار', 'الصحافة', 'تلفاز', 'حضرة المواطن'],
    },
    {
      name: 'قناة الشمس',
      facebook: 'https://www.facebook.com/alshamseg',
      verified: true,
      keywords: ['الأخبار', 'الصحافة', 'تلفاز', 'المصري أفندي'],
    },
    {
      name: 'MBC مصر 1',
      url: 'https://www.mbc.net/ar',
      facebook: 'https://www.facebook.com/MBCMasr',
      verified: true,
      keywords: [
        'الأخبار',
        'الصحافة',
        'تلفاز',
        'عمرو اديب',
        'مسلسلات',
        'رامز جلال',
      ],
    },
    {
      name: 'MBC مصر 2',
      url: 'https://www.mbc.net/ar',
      facebook: 'https://www.facebook.com/MBCMASR2',
      verified: true,
      keywords: [
        'الأخبار',
        'الصحافة',
        'تلفاز',
        'الكورة مع فايق',
        'مسلسلات',
        'رامز جلال',
        'عمرو اديب',
      ],
    },
    {
      name: 'DMC (و DMC Drama)',
      facebook: 'https://www.facebook.com/dmctv',
      verified: true,
      keywords: [
        'الأخبار',
        'الصحافة',
        'تلفاز',
        'مسلسلات',
        'برامج',
        'افلام',
        'رمضان',
      ],
    },
    {
      name: 'CBC Drama',
      facebook: 'https://www.facebook.com/CBCEgypt',
      verified: true,
      keywords: [
        'الأخبار',
        'الصحافة',
        'تلفاز',
        'مسلسلات',
        'برامج',
        'افلام',
        'رمضان',
      ],
    },
    {
      name: 'CBC',
      facebook: 'https://www.facebook.com/CBCDrama',
      verified: true,
      keywords: [
        'الأخبار',
        'الصحافة',
        'تلفاز',
        'مسلسلات',
        'برامج',
        'افلام',
        'رمضان',
      ],
    },
    {
      name: 'النهار',
      facebook: 'https://www.facebook.com/alnahareg',
      verified: true,
      keywords: [
        'الأخبار',
        'الصحافة',
        'تلفاز',
        'مسلسلات',
        'برامج',
        'افلام',
        'رمضان',
        'لميس الحديدي',
      ],
    },
    {
      name: 'الحياة',
      facebook: 'https://www.facebook.com/AlHayah1TV',
      verified: true,
      keywords: [
        'الأخبار',
        'الصحافة',
        'تلفاز',
        'مسلسلات',
        'برامج',
        'افلام',
        'رمضان',
        'الحياة اليوم',
        'دولة التلاوة',
        'مطبخ الحياة',
      ],
    },
    {
      name: 'الوثائقية',
      url: 'https://alwathaeqya.com/',
      facebook: 'https://www.facebook.com/AlWathaeqya',
      verified: true,
      keywords: [
        'الأخبار',
        'الصحافة',
        'تلفاز',
        'مسلسلات',
        'برامج',
        'افلام',
        'رمضان',
        'ثقافة',
        'إثارة',
        'أفلام وثائقية',
      ],
    },
    {
      name: 'Extra News',
      facebook: 'https://www.facebook.com/extranewstv',
      verified: true,
      keywords: [
        'الأخبار',
        'الصحافة',
        'تلفاز',
        'مسلسلات',
        'برامج',
        'اكتسرا نيوز',
        'إكسترا نيوز',
      ],
    },
    {
      name: 'القاهرة الإخبارية',
      url: 'https://alqaheranews.net/',
      facebook: 'https://www.facebook.com/alqaheranewstv',
      verified: true,
      keywords: ['الأخبار', 'الصحافة', 'تلفاز', 'مسلسلات', 'برامج'],
    },
    {
      name: 'القنوات الإقليمية',
      facebook: 'https://www.facebook.com/ElMahrosaTVC/',
      verified: true,
      keywords: [
        'الأخبار',
        'الصحافة',
        'تلفاز',
        'ماسبيرو',
        'باقة المحروسة',
        'قناة الإسكندرية',
        'قناة القاهرة',
        'قناة القنال',
        'قناة الدلتا',
        'قناة الصعيد',
        'قناة طيبة',
        'أخبار المحافظات',
        'برامج إقليمية',
        'البث المحلي',
      ],
    },
    {
      name: 'بوابة ماسبيرو',
      url: 'https://www.maspero.eg/',
      facebook: 'https://www.facebook.com/Maspero.eg/',
      verified: true,
      keywords: [
        'ماسبيرو',
        'التليفزيون المصري',
        'الأخبار',
        'الإذاعة المصرية',
        'بث مباشر',
        'تلفاز',
        'راديو مصر',
        'إذاعة القرآن الكريم',
        'دراما ماسبيرو',
        'أرشيف التلفزيون',
        'إعلام مصري',
        'الهيئة الوطنية للإعلام',
      ],
    },
  ],
  civil: [
    {
      name: 'بوابة مصر الرقمية',
      url: 'https://digital.gov.eg/',
      facebook: 'https://www.facebook.com/DigitalEgyptGov/',
      verified: true,
      keywords: ['رقمي', 'احوال مدنية', 'بطاقة رقم قومي'],
    },
  ],
  services: [
    {
      name: 'وزارة الكهرباء والطاقة المتجددة',
      url: 'https://www.moee.gov.eg',
      facebook: 'https://www.facebook.com/moere.gov.eg',
      verified: true,
      keywords: ['الكهرباء', 'الفواتير', 'العداد', 'انقطاع الكهرباء'],
    },
    {
      name: 'وزارة الإسكان و المرافق و المجتمعات العمرانية',
      url: 'https://mhuc.gov.eg/',
      facebook: 'https://www.facebook.com/EgyptianMinistryOfHousing/',
      verified: true,
      keywords: ['عمران', 'منزل', 'اسكان'],
    },
    {
      name: 'الشركة القابضة لمياة الشرب و الصرف الصحي',
      url: 'https://www.hcww.com.eg/',
      facebook: 'https://www.facebook.com/HCWWeg/',
      verified: true,
      keywords: ['ماء', 'صرف صحي'],
    },
    {
      name: 'البوابة الإلكترونية لمنظومة الشكاوى الحكومية الموحدة',
      url: 'https://shakwa.eg/',
      verified: true,
      keywords: ['شكوي'],
    },
  ],
  emergency: [
    {
      type: 'phone',
      name: 'الشرطة',
      number: '122',
      keywords: ['الشرطة', 'النجدة', 'بلاغ'],
    },
    {
      type: 'phone',
      name: 'الإسعاف',
      number: '123',
      keywords: ['الإسعاف', 'طوارئ', 'حالة مرضية'],
    },
    {
      type: 'phone',
      name: 'المطافي',
      number: '180',
      keywords: ['طوارئ', 'حريق'],
    }
  ],
};

const GROUPS = {
  gov: "الجهات الحكومية",
  news: "قنوات الإعلام",
  services: "الخدمات والمرافق",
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


function loadData() {
  directory = {};

  Object.keys(GROUPS).forEach(group => {
    directory[group] = Array.isArray(DATA[group])
      ? DATA[group].filter(item =>
          item && typeof item === "object" &&
          typeof item.name === "string"
        )
      : [];
  });

  allEntries = Object.values(directory)
    .reduce((total, items) => total + items.length, 0);

  render(searchInput.value);
}

loadData()