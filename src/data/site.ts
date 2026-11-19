// ============================================================
//  ข้อมูลทั้งหมดของเว็บอยู่ในไฟล์นี้ไฟล์เดียว
//  อยากเปลี่ยนชื่อ / ข้อความ / โปรเจกต์ → แก้ที่นี่ ไม่ต้องไปแก้ในหน้าเว็บ
// ============================================================

export const site = {
  name: "Elias Marlow",
  initial: "E",
  role: "Product designer",
  city: "Copenhagen",
  country: "Denmark",
  coordinates: "55.6761° N",
  coordinatesFull: "55.6761° N, 12.5683° E · CET",
  year: "2026",
  email: "hello@eliasmarlow.com",
  availability: "Booking from Q1 2027",
  description:
    "Product designer in Copenhagen, focused on interfaces, design systems, and polished details.",
  intro:
    "I design interfaces for products that survive real use — dashboards, checkouts, the screens people open every morning. Nine years in, I still start with a pencil.",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Dribbble", href: "https://dribbble.com/" },
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
};

// ---------- โปรเจกต์ (หน้า Work และ /work/[slug]) ----------

// type = "แบบฟอร์ม" ที่บอกว่าโปรเจกต์หนึ่งชิ้นต้องมีข้อมูลอะไรบ้าง
export type Project = {
  slug: string; // ส่วนท้ายของ URL เช่น /work/vessel
  title: string;
  client: string;
  year: string;
  role: string;
  tags: string; // เช่น "Product design · Design system"
  summary: string; // ประโยคใหญ่ใต้ชื่อโปรเจกต์
  lead: string; // ประโยคเปิดในส่วน Overview
  cover: string; // รูปปก (อยู่ในโฟลเดอร์ public/images)
  images: string[]; // รูปเพิ่มเติมในหน้า case study
  sections: { heading: string; paragraphs: string[] }[];
};

export const projects: Project[] = [
  {
    slug: "vessel",
    title: "Vessel",
    client: "Vessel Logistics",
    year: "2026",
    role: "Lead product designer",
    tags: "Product design · Design system",
    summary:
      "A dispatch console for 4,000 trucks, rebuilt around a single question.",
    lead: "Eleven tabs, four thousand trucks, one dispatcher at five in the morning. We replaced the tabs with an answer.",
    cover: "/images/vessel-cover.jpg",
    images: ["/images/vessel-1.jpg", "/images/vessel-2.jpg"],
    sections: [
      {
        heading: "The brief arrived as a complaint",
        paragraphs: [
          "Vessel moves four thousand trucks a week across northern Europe. Dispatch teams had eleven tabs open to do one job, and half of them were tabs we had built ourselves. The product was not broken. It was layered. Every release had added a surface without removing one.",
        ],
      },
      {
        heading: "One screen, one decision",
        paragraphs: [
          "We spent three weeks shadowing dispatchers before nine in the morning. The insight was unglamorous. Every shift begins with the same question: which truck is late, and why. We rebuilt the console around that question and let the rest of the data sit one level down.",
          "A fixed rail holds the fleet. A single live timeline carries the day. Details open in a drawer that never loses your place. Loading states are honest, and nothing moves unless it means something.",
        ],
      },
      {
        heading: "What changed",
        paragraphs: [
          "Time per route dropped from four minutes to ninety seconds in the first month. Support tickets about missing trucks stopped almost entirely. We shipped the accompanying design system as part of the same project, so the next six releases were built from the same parts.",
        ],
      },
    ],
  },
  {
    slug: "lumen",
    title: "Lumen",
    client: "Lumen Bank",
    year: "2025",
    role: "Product designer",
    tags: "Mobile · Research",
    summary: "Reducing a noisy banking app to four calm modules.",
    lead: "A cooperative bank with three hundred thousand members, fourteen notification styles, and three typefaces. We kept the members and lost most of the rest.",
    cover: "/images/lumen-cover.jpg",
    images: ["/images/lumen-1.jpg", "/images/lumen-2.jpg"],
    sections: [
      {
        heading: "Too many voices",
        paragraphs: [
          "Lumen had a carousel that nobody swiped, a loyalty programme nobody could explain, and a home screen that changed every quarter without getting clearer. The app was trying to sound like a startup while holding people’s savings.",
        ],
      },
      {
        heading: "Quiet by default",
        paragraphs: [
          "We cut the home screen from eleven modules to four, rebuilt the transaction list around merchants instead of codes, and gave every alert one job and one tone. The navigation went from five items to three.",
        ],
      },
      {
        heading: "Designing for trust",
        paragraphs: [
          "Money apps do not need delight. They need certainty. We tested copy with members over sixty, simplified transfers to two steps, and made every confirmation readable at a glance. The result is boring in the best way.",
          "Six months after launch, completed transfers were up twenty-two percent and searches for how do I questions fell by half.",
        ],
      },
    ],
  },
  {
    slug: "halden",
    title: "Halden",
    client: "Halden Studio",
    year: "2024",
    role: "Design lead",
    tags: "E-commerce · Art direction",
    summary: "Product pages that answer the only three questions shoppers have.",
    lead: "Solid oak furniture, shipped flat. The old site showed beautiful rooms and hid every number that mattered.",
    cover: "/images/halden-cover.jpg",
    images: ["/images/halden-1.jpg", "/images/halden-2.jpg"],
    sections: [
      {
        heading: "The website was a catalogue",
        paragraphs: [
          "Halden makes solid oak furniture and ships it in flat boxes. Their site showed perfect rooms and hid the difficult parts: dimensions, delivery windows, assembly time. Shoppers left to find those answers somewhere less beautiful and did not come back.",
        ],
      },
      {
        heading: "Answer the question before it is asked",
        paragraphs: [
          "We rebuilt product pages around three facts. Will it fit. When will it arrive. How long will it take to build. Dimensions became a measured diagram instead of a table. Assembly time became a range instead of a promise.",
          "Photography moved to a single consistent light so pieces could be compared honestly. The palette came from the timber itself: ash, oak, walnut.",
        ],
      },
      {
        heading: "Fewer returns",
        paragraphs: [
          "Returns caused by size mistakes fell thirty-one percent. Time on product pages went up, which was exactly the point. People were reading before they bought.",
        ],
      },
    ],
  },
  {
    slug: "formwork",
    title: "Formwork",
    client: "Formwork Health",
    year: "2023",
    role: "Systems designer",
    tags: "Design system · Accessibility",
    summary: "One design system for nine clinical products, accessible by default.",
    lead: "Nine products, nine sets of buttons, and nurses relearning the same interface at every shift change.",
    cover: "/images/formwork-cover.jpg",
    images: ["/images/formwork-1.jpg", "/images/formwork-2.jpg"],
    sections: [
      {
        heading: "Nine products, nine opinions",
        paragraphs: [
          "Formwork builds scheduling and records software for clinics. Every product had grown its own buttons, tables and modal patterns. A nurse moving between scheduling and records was effectively learning a new interface mid-shift.",
        ],
      },
      {
        heading: "Start with the table",
        paragraphs: [
          "Clinicians live in tables and forms, so that is where we started: a dense data table with sticky identifiers, full keyboard navigation, and row states that survive a twelve hour shift. Everything else was built outward from it.",
          "We documented forty-six components and twelve patterns in a site the whole company could read. Tokens were named for intent rather than colour, so a theme change could never break meaning.",
        ],
      },
      {
        heading: "Accessibility was the constraint",
        paragraphs: [
          "Contrast, focus order and touch targets were fixed at token level, which meant no team could accidentally ship an inaccessible default. The system passed a WCAG 2.2 AA audit before the first product migrated.",
        ],
      },
    ],
  },
];

// ---------- หน้าแรก ----------

export const clients = [
  { name: "Vessel", sector: "Logistics", year: "2026" },
  { name: "Lumen", sector: "Banking", year: "2025" },
  { name: "Halden", sector: "Furniture", year: "2024" },
  { name: "Formwork", sector: "Healthcare", year: "2023" },
  { name: "Northwind", sector: "Climate", year: "2023" },
  { name: "Orbital", sector: "Mapping", year: "2022" },
];

export const testimonials = [
  {
    quote:
      "Elias joined a project everyone else had given up on and quietly rebuilt the whole thing. Six months later our support tickets had halved.",
    name: "Ingrid Halvorsen",
    title: "VP Product, Vessel Logistics",
  },
  {
    quote:
      "He argues with you, then sends a file that proves him right. Best kind of designer to have in the room.",
    name: "Tomas Reuter",
    title: "Founder, Halden Studio",
  },
];

// ---------- หน้า About ----------

export const about = {
  headline: "Design is mostly listening.",
  intro:
    "I’m Elias — a product designer who has spent nine years turning messy requirements into software people can use without thinking about it.",
  facts: [
    { label: "Based in", value: "Copenhagen, DK" },
    { label: "Experience", value: "9 years" },
    { label: "Focus", value: "Product & systems" },
  ],
  story: [
    "I started in editorial design, laying out long articles and learning that hierarchy is a form of kindness. Then I moved into software and found the same problems: too much on the page, no clear order, no respect for the person reading.",
    "Since then I’ve worked inside logistics, banking, furniture and healthcare — usually on the unglamorous screens that hold a product together. Dispatch consoles. Transfer flows. Clinical tables. Places where a confusing label costs someone time.",
    "I like small teams, honest briefs and the point in a project where the problem finally becomes simple.",
  ],
  quote: {
    text: "The best interfaces are the ones you stop noticing. My job is to get out of the way.",
    source: "Studio note, 2024",
  },
  principles: [
    {
      title: "Clarity over cleverness",
      text: "If a screen needs a tutorial, it isn’t finished. I delete more than I add, and I test the copy before the colour.",
    },
    {
      title: "Build the boring parts",
      text: "Empty states, errors, loading, permissions. The parts nobody demos are the parts people live in every day.",
    },
    {
      title: "Leave it legible",
      text: "A design system is a form of care. Names, tokens and documentation are a letter to the next person on the team.",
    },
  ],
  experience: [
    { period: "2024 — Now", company: "Independent", role: "Product designer", city: "Copenhagen" },
    { period: "2020 — 2024", company: "Northwind", role: "Senior product designer", city: "Berlin" },
    { period: "2017 — 2020", company: "Orbital", role: "Product designer", city: "Copenhagen" },
    { period: "2014 — 2017", company: "Studio Halden", role: "Editorial designer", city: "Aarhus" },
  ],
  capabilities: [
    {
      title: "Product strategy",
      text: "Framing the problem before the pixels. Workshops, audits, and a plan you can argue with.",
    },
    {
      title: "Interface design",
      text: "Web and mobile flows from first sketch to handoff, with the states nobody asked for.",
    },
    {
      title: "Design systems",
      text: "Tokens, components and documentation that teams actually keep using after launch.",
    },
    {
      title: "Prototyping",
      text: "Motion and interaction tested with real copy and real data, not placeholder text.",
    },
  ],
};
