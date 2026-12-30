export type LocalizedText = {
  en: string;
  ar: string;
};

export interface PhotoFrame {
  id: string;
  frameNumber: string;
  src: string;
  width: number;
  height: number;
  title: LocalizedText;
  location: LocalizedText;
  device: string;
  exif: string;
  year: string;
  instagramUrl?: string;
}

export interface PhotoSeries {
  id: string;
  index: string;
  badge: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  frames: PhotoFrame[];
  instagramPosts?: { label: LocalizedText; url: string }[];
  featured?: boolean;
}

export interface ShortFilm {
  id: string;
  number: string;
  src: string;
  aspect: "landscape" | "portrait";
  duration: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  location: LocalizedText;
  role: LocalizedText;
  year: string;
}

export interface Milestone {
  id: string;
  index: string;
  category: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  detail: LocalizedText;
  year: string;
  highlight?: boolean;
  links?: { label: LocalizedText; url: string }[];
}

export const PROFILE = {
  name: {
    en: "Zakaria Yahia",
    ar: "زكريا يحيى",
  },
  handle: "@_zakaria_yahia_ph",
  email: "ziiikoaali@gmail.com",
  whatsappNumber: "+20 10 17421158",
  whatsappUrl: "https://wa.me/201017421158",
  tiktokHandle: "@ziko744",
  tiktokUrl: "https://www.tiktok.com/@ziko744?_t=8szgc9se8gr&_r=1",
  instagramUrl: "https://www.instagram.com/_zakaria_yahia_ph?avpt=cmpvN3E3N29oMng3",
  tahyaMisrUrl: "https://www.facebook.com/share/1E3ZQL5iRu/?mibextid=wwXIfr",
  heroImage: "/media/hero-zakaria.avif",
  heroWidth: 400,
  heroHeight: 400,
  city: {
    en: "Cairo · Egypt",
    ar: "القاهرة · مصر",
  },
  roleTag: {
    en: "Mobile Street Photographer · Visual Creator · Video Journalist",
    ar: "مصور موبايل · تصوير شارع وإيفنتات · مصور فيديو صحفي",
  },
  bio: {
    en: "Egyptian mobile photographer and freelance visual creator documenting street life, events, and flagship smartphone camera tests for OPPO, vivo & realme — currently filming video reports with Tahya Misr Website.",
    ar: "زكريا يحيى — مصور موبايل وفريلانسر مصري. بصوّر الشارع المصري والإيفنتات وشغل العملاء، وشاركت في تجارب كاميرات موبايلات مع OPPO و vivo و realme، وحالياً شغال مصور فيديو مع موقع تحيا مصر.",
  },
};

export const PARTNERS_MARQUEE = [
  "OPPO RENO 15 PRO 5G",
  "VIVO THE MOMENT SILVER PRIZE",
  "35AWARDS TOP 20 CAIRO",
  "PHLOG × TRADELINE",
  "VIVO V70 FE",
  "REALME 14 PRO+ 5G",
  "TAHYA MISR WEBSITE",
  "IBDAA FESTIVAL",
  "ROUH MASREYA",
];

export const OPPO_POSTS = [
  "https://www.instagram.com/p/Dg3SeGziIKh",
  "https://www.instagram.com/p/DhDeLPgjCYt",
  "https://www.instagram.com/p/DhVxEyaADS1",
];

export const VIVO_POSTS = [
  "https://www.instagram.com/p/DXxBncJDcVw",
  "https://www.instagram.com/p/DX7UvZ_jTv1",
  "https://www.instagram.com/p/DX2W3RSDcvd",
];

export const PHOTO_SERIES: PhotoSeries[] = [
  {
    id: "oppo-rashid",
    index: "01",
    featured: true,
    badge: {
      en: "OPPO Reno 15 Pro 5G · Field Test",
      ar: "تجربة OPPO Reno 15 Pro 5G",
    },
    title: {
      en: "Rashid City Photo Walk with OPPO",
      ar: "جولة تصوير مدينة رشيد مع شركة أوبو",
    },
    subtitle: {
      en: "5 Frames · 24mm to 170mm · Rashid Port & Nile",
      ar: "5 صور من الجولة · من 24mm لحد 170mm · ميناء ونيل رشيد",
    },
    summary: {
      en: "Invited by OPPO to test the new Reno 15 Pro 5G camera in Rashid — from overhead harbor catch shots at 24mm to 170mm river boats.",
      ar: "مشاركة مع أوبو لتجربة موبايل Oppo Reno 15 Pro 5G الجديد في تصوير شوارع وميناء مدينة رشيد ومراكب الصيد.",
    },
    frames: [
      {
        id: "oppo-rashid-overhead",
        frameNumber: "01",
        src: "/media/oppo/rashid-fishermen-overhead.jpg",
        width: 1080,
        height: 1080,
        title: { en: "Harbor Catch — Rashid", ar: "مناولة السمك — ميناء رشيد" },
        location: { en: "Rashid Port", ar: "ميناء رشيد" },
        device: "OPPO Reno 15 Pro 5G",
        exif: "24mm · f/1.8 · 1/120s · ISO 64",
        year: "2026",
        instagramUrl: OPPO_POSTS[0],
      },
      {
        id: "oppo-rashid-silhouette",
        frameNumber: "02",
        src: "/media/oppo/rashid-boat-silhouette.jpg",
        width: 1080,
        height: 1080,
        title: { en: "Boat Silhouette (B&W)", ar: "سيلويت المركب على النيل" },
        location: { en: "Rashid Nile Bank", ar: "نيل رشيد" },
        device: "OPPO Reno 15 Pro 5G",
        exif: "48mm · f/1.8 · 1/1002s · ISO 64",
        year: "2026",
        instagramUrl: OPPO_POSTS[1],
      },
      {
        id: "oppo-rashid-seawall",
        frameNumber: "03",
        src: "/media/oppo/rashid-seawall-duo.jpg",
        width: 1080,
        height: 1039,
        title: { en: "Along the Seawall", ar: "على سور الكورنيش في رشيد" },
        location: { en: "Rashid Corniche", ar: "كورنيش رشيد" },
        device: "OPPO Reno 15 Pro 5G",
        exif: "48mm · f/1.8 · 1/1074s · ISO 50",
        year: "2026",
        instagramUrl: OPPO_POSTS[1],
      },
      {
        id: "oppo-rashid-palms",
        frameNumber: "04",
        src: "/media/oppo/rashid-golden-palms.jpg",
        width: 1080,
        height: 1040,
        title: { en: "Boats Between Palms", ar: "المراكب بين النخل وقت الغروب" },
        location: { en: "Rashid Waterfront", ar: "شط رشيد" },
        device: "OPPO Reno 15 Pro 5G",
        exif: "85mm · f/2.8 · 1/392s · ISO 50",
        year: "2026",
        instagramUrl: OPPO_POSTS[2],
      },
      {
        id: "oppo-rashid-telephoto",
        frameNumber: "05",
        src: "/media/oppo/rashid-telephoto-boat.jpg",
        width: 1080,
        height: 1040,
        title: { en: "Lone Boat at 170mm", ar: "مركب في النيل بعدسة 170mm" },
        location: { en: "Rashid Estuary", ar: "مصب النيل برشيد" },
        device: "OPPO Reno 15 Pro 5G",
        exif: "170mm · f/2.8 · 1/400s · ISO 160",
        year: "2026",
        instagramUrl: OPPO_POSTS[2],
      },
    ],
    instagramPosts: OPPO_POSTS.map((url, idx) => ({
      label: { en: `IG Post ${idx + 1}`, ar: `بوست إنستجرام ${idx + 1}` },
      url,
    })),
  },
  {
    id: "vivo-oldcairo",
    index: "02",
    featured: true,
    badge: {
      en: "vivo V70 FE × Phlog",
      ar: "تجربة vivo V70 FE مع Phlog",
    },
    title: {
      en: "Old Cairo Street Walk with vivo & Phlog",
      ar: "جولة مصر القديمة — تجربة vivo V70 FE",
    },
    subtitle: {
      en: "3 Frames · Aura Light Portraits & Street Color",
      ar: "3 صور من الجولة · بورتريه وشارع · مصر القديمة",
    },
    summary: {
      en: "Tested the vivo V70 FE in Old Cairo in collaboration with Phlog and vivo — capturing street portraits, vintage markets, and close-up textures.",
      ar: "تجربة موبايل vivo V70 FE بالتعاون مع Phlog وفيفو في شوارع مصر القديمة بين البورتريه والأسواق القديمة.",
    },
    frames: [
      {
        id: "vivo-oldcairo-portrait",
        frameNumber: "01",
        src: "/media/vivo/oldcairo-portrait.jpg",
        width: 1080,
        height: 1440,
        title: { en: "Street Portrait — Old Cairo", ar: "بورتريه من مصر القديمة" },
        location: { en: "Old Cairo", ar: "مصر القديمة" },
        device: "vivo V70 FE · Aura Light",
        exif: "Phlog × vivo · Portrait",
        year: "2026",
        instagramUrl: VIVO_POSTS[0],
      },
      {
        id: "vivo-oldcairo-antiques",
        frameNumber: "02",
        src: "/media/vivo/oldcairo-antiques.jpg",
        width: 960,
        height: 1280,
        title: { en: "Vintage Antiques Corner", ar: "فرشة الأنتيكات في مصر القديمة" },
        location: { en: "Old Cairo Market", ar: "سوق مصر القديمة" },
        device: "vivo V70 FE",
        exif: "Phlog × vivo · Street",
        year: "2026",
        instagramUrl: VIVO_POSTS[1],
      },
      {
        id: "vivo-oldcairo-coins",
        frameNumber: "03",
        src: "/media/vivo/oldcairo-coins-macro.jpg",
        width: 1080,
        height: 1440,
        title: { en: "Vintage Egyptian Coins", ar: "عملات قديمة في الإضاءة الطبيعية" },
        location: { en: "Old Cairo", ar: "مصر القديمة" },
        device: "vivo V70 FE × Phlog",
        exif: "Close-up · Sunlight",
        year: "2026",
        instagramUrl: VIVO_POSTS[2],
      },
    ],
    instagramPosts: VIVO_POSTS.map((url, idx) => ({
      label: { en: `IG Post ${idx + 1}`, ar: `بوست إنستجرام ${idx + 1}` },
      url,
    })),
  },
  {
    id: "vivo-silver-award",
    index: "03",
    badge: {
      en: "2nd Place · Silver Prize",
      ar: "المركز التاني · Silver Prize",
    },
    title: {
      en: "vivo The Moment Photography Award 2026",
      ar: "مسابقة vivo The Moment 2026 (الجائزة الفضية)",
    },
    subtitle: {
      en: "3 Exhibition & Ceremony Photos",
      ar: "3 صور من المعرض وحفل التكريم",
    },
    summary: {
      en: "Won 2nd Place (Silver Prize) at vivo The Moment Mobile Photography Awards 2026 with exhibited prints in Cairo.",
      ar: "كسب المركز التاني (Silver Prize) في مسابقة vivo The Moment Photography Award 2026 واتعرضت صوره في المعرض.",
    },
    frames: [
      {
        id: "vivo-silver-gallery",
        frameNumber: "01",
        src: "/media/awards/vivo-silver-gallery.jpg",
        width: 1080,
        height: 1080,
        title: { en: "Silver Prize Trophy & Winning Print", ar: "درع المركز التاني قدام الصورة الفايزة" },
        location: { en: "Cairo Exhibition", ar: "معرض الجائزة بالقاهرة" },
        device: "vivo The Moment 2026",
        exif: "2nd Place · Silver Prize",
        year: "2026",
      },
      {
        id: "vivo-silver-portrait-wall",
        frameNumber: "02",
        src: "/media/awards/vivo-silver-portrait-wall.jpg",
        width: 1080,
        height: 1440,
        title: { en: "Exhibited B&W Portrait & Trophy", ar: "البورتريه المعروض في المعرض" },
        location: { en: "vivo Exhibition Wall", ar: "معرض vivo The Moment" },
        device: "vivo The Moment 2026",
        exif: "Exhibition Print",
        year: "2026",
      },
      {
        id: "vivo-silver-booth",
        frameNumber: "03",
        src: "/media/awards/vivo-silver-booth.jpg",
        width: 1080,
        height: 1080,
        title: { en: "vivo_egypt Award Night", ar: "من حفل التكريم في جناح vivo Egypt" },
        location: { en: "Award Ceremony", ar: "حفل التكريم" },
        device: "vivo Egypt",
        exif: "2026 Ceremony",
        year: "2026",
      },
    ],
  },
  {
    id: "35awards-series",
    index: "04",
    badge: {
      en: "International · 10+ Wins",
      ar: "مسابقة عالمية · +10 مرات فوز",
    },
    title: {
      en: "35AWARDS International Photography Award",
      ar: "مسابقة 35AWARDS العالمية للتصوير",
    },
    subtitle: {
      en: "Top 4% Mobile · Top 20 Cairo · Top 35 Egypt",
      ar: "أفضل 4% موبايل · أفضل 20 في القاهرة · أفضل 35 في مصر",
    },
    summary: {
      en: "Zakaria has won 10+ times across different categories on 35AWARDS — including 11th Edition Top 20 Cairo & Top 4% Mobile (the images here are just sample highlights).",
      ar: "زكريا كسب أكتر من 10 مرات في فئات مختلفة على موقع 35AWARDS، والصور دي مجرد أمثلة بسيطة من مشاركاته وجوائزه (منها شهادة Top 20 القاهرة وTop 4% موبايل).",
    },
    frames: [
      {
        id: "35awards-cert",
        frameNumber: "01",
        src: "/media/awards/35awards-certificate.jpg",
        width: 1080,
        height: 1440,
        title: { en: "11th 35AWARDS Official Certificate", ar: "شهادة الدورة الـ 11 لمسابقة 35AWARDS" },
        location: { en: "175 Countries · 461.4k Photos", ar: "175 دولة · 112,600 مصور" },
        device: "35AWARDS International",
        exif: "Top 4% Mobile · Top 20 Cairo",
        year: "2026",
      },
      {
        id: "35awards-rankings",
        frameNumber: "02",
        src: "/media/awards/35awards-rankings.jpg",
        width: 720,
        height: 1280,
        title: { en: "Category Rankings (Top 16% / 20% / 32%)", ar: "نتايج وتصنيفات المسابقات الفرعية" },
        location: { en: "35AWARDS Platform", ar: "موقع 35AWARDS" },
        device: "35AWARDS",
        exif: "10+ Category Placements",
        year: "2025–2026",
      },
    ],
  },
  {
    id: "ibdaa-series",
    index: "05",
    badge: {
      en: "2× Editions · Award Winner",
      ar: "مشاركتين · وفوز بالمسابقة",
    },
    title: {
      en: "Ibdaa University Festival Exhibition",
      ar: "مهرجان إبداع لطلاب الجامعات",
    },
    subtitle: {
      en: "2× Selected · Won an Award in One Edition",
      ar: "مشاركتين بالمعرض · وكسب في مرة منهم",
    },
    summary: {
      en: "Participated twice at Egypt's Ibdaa University Festival and won an award in one of the editions with monochrome architectural and artisan photography.",
      ar: "شارك مرتين في مهرجان إبداع لطلاب الجامعات، وكسب في مرة منهم في المسابقة بصور أبيض وأسود للعمارة والحرف اليدوية.",
    },
    frames: [
      {
        id: "ibdaa-exhibition",
        frameNumber: "01",
        src: "/media/awards/ibdaa-exhibition.jpg",
        width: 720,
        height: 1280,
        title: { en: "Ibdaa Festival Print Wall", ar: "في معرض مهرجان إبداع جنب الصور المشاركة" },
        location: { en: "Ibdaa Festival, Cairo", ar: "مهرجان إبداع، القاهرة" },
        device: "Exhibition Print",
        exif: "2× Editions · B&W",
        year: "2025",
      },
    ],
  },
];

// Flat list of all 14 frames for Lightbox navigation & Contact Sheet mode
export const ALL_FRAMES: PhotoFrame[] = PHOTO_SERIES.flatMap((s) => s.frames);

export const SHORT_FILMS: ShortFilm[] = [
  {
    id: "film-rashid",
    number: "REEL 01",
    src: "/media/films/rashid-city-film.mp4",
    aspect: "landscape",
    duration: "3:24",
    title: {
      en: "Rashid, The Valiant City — Short Film",
      ar: "فيلم قصير: رشيد المدينة الباسلة",
    },
    subtitle: {
      en: "Short Documentary (16:9)",
      ar: "فيلم قصير تسجيلي (16:9)",
    },
    description: {
      en: "A 3.5-minute documentary through the voices of Rashid's people: fishermen on the Nile and at the fish auction, boat-repair workshops, a 60-year palm-crate craftsman, and neighbors at the Nile café sharing stories of livelihood and home.",
      ar: "3 دقائق ونصف من قلب مدينة رشيد على لسان أهلها: الصيادين وحلقة ومزاد السمك على النيل، ورش صيانة المراكب، صانع أقفاص الجريد من 60 سنة، وصحبة القهوة وهم بيحكوا عن تعب البحر وبركة الرزق وأطيب بلد.",
    },
    location: {
      en: "Rashid City, Egypt",
      ar: "مدينة رشيد",
    },
    role: {
      en: "Shot & Edited by Zakaria Yahia",
      ar: "تصوير ومونتاج زكريا يحيى",
    },
    year: "2026",
  },
  {
    id: "film-egypt-fans",
    number: "REEL 02",
    src: "/media/films/egypt-worldcup-reel.mp4",
    aspect: "portrait",
    duration: "0:23",
    title: {
      en: "Thank You Egypt — Street Fans Reel",
      ar: "شكراً منتخب مصر — ريل من الشارع",
    },
    subtitle: {
      en: "Live Street Coverage (9:16)",
      ar: "تغطية حدث جماهيري (9:16)",
    },
    description: {
      en: "Capturing the live street wave of Egyptian football fans — flags, cheers, and flares at dusk.",
      ar: "توثيق لأجواء الشارع المصري وتشجيع الجمهور لمنتخب مصر في كأس العالم.",
    },
    location: {
      en: "Cairo Streets",
      ar: "شوارع القاهرة",
    },
    role: {
      en: "Street Video & Edit",
      ar: "تصوير ومونتاج",
    },
    year: "2026",
  },
];

// Clean non-redundant list of career milestones & collaborations (no duplicated photo walls)
export const MILESTONES: Milestone[] = [
  {
    id: "vivo-silver",
    index: "01",
    highlight: true,
    year: "2026",
    category: { en: "Major Award", ar: "جائزة كبرى" },
    title: {
      en: "vivo The Moment Award 2026 — Silver Prize",
      ar: "المركز التاني (Silver Prize) — مسابقة vivo The Moment 2026",
    },
    subtitle: {
      en: "2nd Place Winner · Exhibited in Cairo",
      ar: "الفوز بالمركز التاني وعرض صوره في المعرض",
    },
    detail: {
      en: "Won 2nd Place (Silver Prize) at the vivo The Moment Photography Award 2026 with framed mobile prints showcased at the official Cairo exhibition.",
      ar: "كسب المركز التاني (Silver Prize) في مسابقة vivo The Moment Photography Award 2026 واتعرضت صوره المطبوعة في المعرض الرسمي.",
    },
  },
  {
    id: "35awards-ibdaa",
    index: "02",
    highlight: true,
    year: "2025–2026",
    category: { en: "International & Festivals", ar: "دولي ومهرجانات" },
    title: {
      en: "35AWARDS (10+ Wins) & Ibdaa Winner",
      ar: "فوز +10 مرات في 35AWARDS ومهرجان إبداع",
    },
    subtitle: {
      en: "10+ Personal Wins on 35AWARDS · Ibdaa Winner",
      ar: "كسب +10 مرات على 35AWARDS · وكسب في إبداع",
    },
    detail: {
      en: "Zakaria has won 10+ times across multiple categories on 35AWARDS (samples shown above), plus participated twice in Ibdaa University Festival and won an award in one edition.",
      ar: "زكريا كسب أكتر من 10 مرات في فئات مختلفة على موقع 35AWARDS (المعروض فوق أمثلة منها فقط)، وشارك مرتين في مهرجان إبداع لطلاب الجامعات وكسب في مرة منهم.",
    },
  },
  {
    id: "tahya-misr",
    index: "03",
    highlight: true,
    year: "حالياً · Current",
    category: { en: "Press Video", ar: "تصوير صحفي" },
    title: {
      en: "Tahya Misr Website — Video Cameraman",
      ar: "مصور فيديو مع موقع تحيا مصر",
    },
    subtitle: {
      en: "Field Reports & Live Event Video",
      ar: "تصوير فيديوهات وتقارير ميدانية",
    },
    detail: {
      en: "Filming press video coverage and street reports on location for Tahya Misr Website.",
      ar: "نزل شغل كمصور فيديوهات مع موقع تحيا مصر لتغطية الأحداث والتقارير الميدانية.",
    },
    links: [
      {
        label: { en: "Tahya Misr Website Page", ar: "صفحة موقع تحيا مصر" },
        url: "https://www.facebook.com/share/1E3ZQL5iRu/?mibextid=wwXIfr",
      },
    ],
  },
  {
    id: "oppo-reno15",
    index: "04",
    year: "2026",
    category: { en: "Brand Lab", ar: "تجربة موبايل" },
    title: {
      en: "OPPO Reno 15 Pro 5G — Rashid City Walk",
      ar: "مشاركة أوبو — تجربة OPPO Reno 15 Pro 5G في رشيد",
    },
    subtitle: {
      en: "Invited Creator · 24mm to 170mm Test",
      ar: "تصوير مدينة رشيد والميناء بالموبايل الجديد",
    },
    detail: {
      en: "Joined OPPO's field event in Rashid to test the Reno 15 Pro 5G camera across street, harbor, and telephoto photography.",
      ar: "شارك مع شركة أوبو في تجربة موبايل Oppo Reno 15 Pro 5G الجديد في جولة تصوير مدينة رشيد ومراكب الصيد.",
    },
    links: OPPO_POSTS.map((url, idx) => ({
      label: { en: `IG Post ${idx + 1}`, ar: `بوست ${idx + 1}` },
      url,
    })),
  },
  {
    id: "vivo-v70fe",
    index: "05",
    year: "2026",
    category: { en: "Brand Lab", ar: "تجربة موبايل" },
    title: {
      en: "vivo V70 FE × Phlog — Old Cairo",
      ar: "مشاركة فيفو × Phlog — تجربة vivo V70 FE",
    },
    subtitle: {
      en: "Old Cairo Street & Portrait Test",
      ar: "جولة تصوير مصر القديمة بالموبايل الجديد",
    },
    detail: {
      en: "Collaborated with vivo and Phlog to field-test the vivo V70 FE camera in Old Cairo's historic markets and portraits.",
      ar: "شارك مع شركة فيفو وPhlog في تجربة موبايل vivo V70 FE في تصوير شوارع وبورتريه مصر القديمة.",
    },
    links: VIVO_POSTS.map((url, idx) => ({
      label: { en: `IG Post ${idx + 1}`, ar: `بوست ${idx + 1}` },
      url,
    })),
  },
  {
    id: "phlog-tradeline",
    index: "06",
    year: "Exhibition",
    category: { en: "Exhibition", ar: "معرض مشترك" },
    title: {
      en: "Phlog × Tradeline — #iphonestreetphotography",
      ar: "معرض Phlog × Tradeline — إيفينت تصوير الشارع",
    },
    subtitle: {
      en: "Exhibited Street Photography Frame",
      ar: "عرض صوره ضمن #iphonestreetphotography",
    },
    detail: {
      en: "Selected exhibitor in the joint Phlog × Tradeline #iphonestreetphotography showcase.",
      ar: "شارك في الإيفينت المشترك بين Phlog وTradeline وصوره اتعرضت في المعرض.",
    },
  },
  {
    id: "realme-14",
    index: "07",
    year: "Brand Lab",
    category: { en: "Smartphone Test", ar: "تجربة موبايل" },
    title: {
      en: "realme 14 Pro+ 5G — Camera Field Test",
      ar: "تجربة موبايل realme 14 Pro+ 5G",
    },
    subtitle: {
      en: "Mobile Street Photography & Visual Content",
      ar: "تعاون مع شركة ريلمي لتجربة الكاميرا",
    },
    detail: {
      en: "Partnered with realme to test the realme 14 Pro+ 5G camera in real street conditions.",
      ar: "شارك مع شركة ريلمي في تجربة الكاميرا الجديدة لموبايل Realme 14 Pro+ 5G وتصوير محتوى بالشارع.",
    },
  },
  {
    id: "rouh-masreya",
    index: "08",
    year: "Ongoing",
    category: { en: "Photo Walks", ar: "جولات تصوير" },
    title: {
      en: "Rouh Masreya — Heritage Photo Walks",
      ar: "جولات تيم روح مصرية في شوارع مصر",
    },
    subtitle: {
      en: "Multiple Field Expeditions",
      ar: "مشاركات كتيرة في جولات التصوير",
    },
    detail: {
      en: "Joined multiple Rouh Masreya photography walks documenting Cairo's heritage, streets, and daily life.",
      ar: "نزل جولات كتيرة مع تيم روح مصرية لتصوير الأماكن التاريخية وحياة الناس في الشارع.",
    },
  },
  {
    id: "freelance-trends",
    index: "09",
    year: "Freelance",
    category: { en: "Commercial & Events", ar: "فريلانسر وأحداث" },
    title: {
      en: "Freelance Client Shoots & Cultural Waves",
      ar: "شغل فريلانسر وتغطية الأحداث الترند في مصر",
    },
    subtitle: {
      en: "Products · Venues · Creators · Live Events",
      ar: "تصوير منتجات · أماكن · صناع محتوى · إيفنتات",
    },
    detail: {
      en: "Shooting commercial visuals for clients and brands, plus fast-turnaround photo & video content around major events in Egypt.",
      ar: "شغل فريلانسر مع عملاء سواء تصوير منتجات أو أماكن أو محتوى، ومواكبة الأحداث المميزة اللي بتحصل في مصر بمحتوى بصري سريع.",
    },
  },
];

export const SERVICES = [
  {
    num: "01",
    title: {
      en: "Brand Camera Campaigns",
      ar: "تجارب كاميرات الموبايلات للبراندات",
    },
    desc: {
      en: "Real-world smartphone camera testing, photo walks, and launch reels for tech brands.",
      ar: "تجارب تصوير ميدانية حقيقية لكاميرات الموبايلات الجديدة، جولات تصوير، وريلز للسوشيال ميديا.",
    },
  },
  {
    num: "02",
    title: {
      en: "Street & Event Coverage",
      ar: "تصوير الإيفنتات والشارع المصري",
    },
    desc: {
      en: "Live event coverage and fast cultural content built around moments happening right now.",
      ar: "تغطية الإيفنتات والفعاليات والمشاركة في الأحداث اللي بتحصل في مصر بصورة تلفت العين فوراً.",
    },
  },
  {
    num: "03",
    title: {
      en: "Client Products & Spaces",
      ar: "تصوير منتجات وأماكن للعملاء",
    },
    desc: {
      en: "Freelance shoots for products, venues, and creator content tailored for social growth.",
      ar: "تصوير فريلانسر لمنتجات، أماكن، أو محتوى خاص بعملاء وصفحات السوشيال ميديا.",
    },
  },
  {
    num: "04",
    title: {
      en: "Short Films & Press Video",
      ar: "أفلام قصيرة وتصوير فيديو صحفي",
    },
    desc: {
      en: "Short documentary reels and field video journalism for media channels and social platforms.",
      ar: "إخراج وتصوير أفلام قصيرة وتقارير فيديو ميدانية للصحافة والمنصات الرقمية.",
    },
  },
];
