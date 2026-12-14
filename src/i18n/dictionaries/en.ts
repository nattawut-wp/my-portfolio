// ข้อความภาษาอังกฤษทั้งหมด — ไฟล์ th.ts ต้องมี key ครบเหมือนไฟล์นี้ (TypeScript + เทสต์จะเตือนถ้าขาด)

type Testimonial = { quote: string; name: string; title: string };

const en = {
  meta: {
    title: "Nattawut Wanphen — Software Developer",
    description:
      "Software developer in Thailand building web applications with React, Next.js and Node.js, plus Airtable and n8n automation.",
  },
  profile: {
    role: "Software developer",
    city: "Bangkok",
    country: "Thailand",
    availability: "Open to new roles",
    intro:
      "I build web applications that solve real business and user needs — from gathering requirements and writing the features to testing and handing the product over.",
  },
  nav: ["Home", "Work", "About", "Contact"],
  ui: {
    menu: "Menu",
    index: "Index",
    elsewhere: "Elsewhere",
    nextProject: "Next project",
    footerCta: "Let’s build something useful together.",
    rights: "All rights reserved.",
    allWork: "All work",
    caseStudy: "Case study",
    overview: { title: "Overview", client: "Context", year: "Year", role: "Role", disciplines: "Stack" },
    visitSite: "Visit live site ↗",
    demo: { title: "Demo account", email: "Email", password: "Password", note: "Sample data only. Feel free to try anything." },
    projectImagery: "Project imagery",
    sayHello: "Say hello",
    builtWith: "Built with Next.js",
    coverAlt: "project cover",
    detailAlt: "detail",
    portraitAlt: "Portrait of Nattawut Wanphen",
    language: "Language",
    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
  },
  home: {
    portfolio: "Portfolio",
    seeWork: "See selected work",
    moreAbout: "More about me",
    workLabel: "Selected work",
    workTitle: "A few things I’ve built lately.",
    workIntro: "A personal project and a team project — each one taught me something about shipping software people rely on.",
    allWorkLink: "All work ↗",
    stackLabel: "Tech stack",
    stackTitle: "The tools I reach for every day.",
    kindWords: "Kind words",
    contactLabel: "Contact",
    contactTitle: "Tell me what you’re building.",
    contactText:
      "I’m looking for my next role as a software developer, and I’m happy to talk about freelance web or automation work too.",
    email: "Email",
    availability: "Availability",
    startConversation: "Start a conversation ↗",
  },
  work: {
    label: "Three projects",
    title: "Selected work, in full.",
    intro:
      "A store back-office dashboard, a photo store and a team-built pharmacy store. Each one started with a requirement and ended with something tested and shipped.",
    open: "Open to new roles ↗",
    archive: "More code",
    archiveText: "Smaller experiments and the source of my personal projects — ask me for a link, or",
    archiveLink: "email me",
  },
  stack: [
    { name: "TypeScript", group: "Frontend" },
    { name: "React", group: "Frontend" },
    { name: "Next.js", group: "Frontend" },
    { name: "Tailwind CSS", group: "Frontend" },
    { name: "Node.js", group: "Backend" },
    { name: "Express.js", group: "Backend" },
    { name: "MongoDB", group: "Database" },
    { name: "Airtable", group: "No-code" },
    { name: "n8n", group: "Automation" },
  ],
  // ยังไม่มีคำรับรองจริง → เว้นว่างไว้ หน้าแรกจะซ่อน section "Kind words" ให้อัตโนมัติ
  testimonials: [] as Testimonial[],
  about: {
    headline: "From requirements to handover.",
    intro:
      "I’m Nattawut — a software developer who builds web applications and automated workflows, and stays with them through testing and client handover.",
    facts: [
      { label: "Based in", value: "Thailand" },
      { label: "Coding since", value: "2024" },
      { label: "Focus", value: "Full-stack & automation" },
    ],
    shortVersion: "The short version",
    story: [
      "I studied Fisheries at Mahasarakham University before I found my way into software. In 2024 I joined Generation Thailand’s Junior Software Developer bootcamp, where I learned the MERN stack and built a pharmacy e-commerce app with an Agile team.",
      "In 2026 I worked as a software developer at Whale Services. I met clients to gather requirements, built client-facing apps with Softr and Airtable, automated internal processes with n8n, and added features and fixes to Next.js e-commerce sites.",
      "What I enjoy most is the whole loop: understanding the problem, writing clean code, testing it properly and making sure the people who use it are comfortable on day one.",
    ],
    quote: "Software isn’t finished when it works on my machine. It’s finished when the client can use it without me.",
    quoteSource: "Working note, 2026",
    howLabel: "How I work",
    howTitle: "Three habits I keep coming back to.",
    principles: [
      {
        title: "Requirements first",
        text: "I sit with the client before I write code, and turn what they need into a spec we can both point at.",
      },
      {
        title: "Test before handover",
        text: "Every release gets a full pass of testing before deployment, so the first bug report doesn’t come from a user.",
      },
      {
        title: "Keep learning",
        text: "Clean code, readable commits and a new tool every few months — currently SQL, Docker, NestJS and Go.",
      },
    ],
    experienceLabel: "Experience",
    experienceTitle: "Roles & education, 2012 — 2026",
    experience: [
      { period: "Mar — Sep 2026", company: "Whale Services Co., Ltd.", role: "Software developer", city: "Thailand" },
      { period: "Sep — Dec 2024", company: "Generation Thailand", role: "Junior software developer (bootcamp)", city: "Thailand" },
      { period: "2012 — 2016", company: "Mahasarakham University", role: "B.Sc. Fisheries", city: "Maha Sarakham" },
    ],
    capabilitiesLabel: "Capabilities",
    capabilitiesTitle: "What I can take off your plate",
    capabilities: [
      {
        title: "Frontend",
        text: "JavaScript, TypeScript, React, Next.js, HTML, CSS, Tailwind CSS and shadcn/ui — responsive interfaces that feel smooth to use.",
      },
      {
        title: "Backend",
        text: "Node.js, Express.js, REST APIs and MongoDB, with Stripe payments and Cloudinary media where a product needs them.",
      },
      {
        title: "Automation & no-code",
        text: "Airtable databases, Softr front ends and n8n pipelines that remove manual work from internal processes.",
      },
      {
        title: "Delivery",
        text: "Git and GitHub, Postman, Vercel and Render, plus testing, client training and support after launch.",
      },
    ],
  },
  contact: {
    title: "Let’s build something worth using.",
    intro:
      "Hiring, or have a project in mind? A sentence is enough to start — tell me what you need and what is currently getting in the way.",
    replies: "Replies within two working days",
    form: {
      label: "Get in touch",
      title: "Tell me about the role or project.",
      name: "Name",
      namePlaceholder: "Jane Smith",
      email: "Email",
      emailPlaceholder: "jane@company.com",
      type: "Enquiry type",
      typePlaceholder: "Choose one",
      types: ["Full-time role", "Freelance web app", "Automation (Airtable / n8n)", "Something else"],
      budget: "Timeline",
      budgetPlaceholder: "Select timeline",
      budgets: ["As soon as possible", "Within a month", "1 – 3 months", "Not sure yet"],
      message: "Details",
      messagePlaceholder: "What are you building, and how can I help?",
      privacy: "I’ll only use these details to reply. No lists, no newsletters.",
      submit: "Send message ↗",
      sent: "Your email app should open now. If it doesn’t, write to",
      subject: "Enquiry from",
    },
    emailNote: "Direct, no form required.",
    studio: "Location",
    availabilityNote: "Full-time roles, freelance and remote work.",
    noteTitle: "If the brief is still one sentence, that’s fine.",
    noteText: "We can start there and work out the requirements together.",
  },
  projects: {
    "store-dashboard": {
      title: "Store Dashboard",
      client: "Personal project",
      role: "Full-stack developer",
      tags: "Next.js · Prisma · PostgreSQL · Better Auth",
      summary: "A back-office dashboard for a small online shop: sales, orders, stock and shipping in one place.",
      lead: "A Thai-language admin app that replaces spreadsheets and chat threads: shop staff record orders, stock is deducted automatically, and every parcel is tracked from packing to delivery.",
      sections: [
        {
          heading: "The stack",
          paragraphs: [
            "Built with Next.js, TypeScript and Prisma on a Supabase PostgreSQL database. Better Auth handles admin login, Zod validates every form, and the UI uses Tailwind CSS, shadcn/ui and Recharts.",
          ],
        },
        {
          heading: "Orders and stock",
          paragraphs: [
            "Admins add, edit, search and filter orders. Each order holds its products, and saving it deducts stock automatically, so the inventory page always shows what is low, out of stock or discontinued.",
          ],
        },
        {
          heading: "Shipping and cash on delivery",
          paragraphs: [
            "The shipping page has a month calendar that shows customer names on each day, with tabs for parcels to send, parcels sent and COD payments still to collect.",
            "Staff copy the address, record the carrier and tracking number, mark COD money as received, or log a returned parcel, using large colour-coded buttons that are easy to tap on a phone.",
          ],
        },
        {
          heading: "Sales at a glance",
          paragraphs: [
            "The overview shows today’s and this month’s sales, the average order value, COD money pending, a 30-day sales chart, units sold by month with the top five products, and returned parcels. Sales are counted in Thai time.",
          ],
        },
      ],
    },
    "photo-ecommerce": {
      title: "Photo E-commerce",
      client: "Personal project",
      role: "Full-stack developer",
      tags: "Next.js · Express · MongoDB · Stripe",
      summary: "PhotoShop — a full-stack store for fine-art photo prints, with Stripe checkout and Cloudinary media.",
      lead: "A complete e-commerce project built end to end: a 30-photo collection, size and finish options, payments, orders and an admin area.",
      sections: [
        {
          heading: "The stack",
          paragraphs: [
            "The frontend is built with Next.js and the API with Node.js and Express, with MongoDB as the database.",
          ],
        },
        {
          heading: "Payments and images",
          paragraphs: [
            "Stripe handles checkout and payments. Cloudinary handles image upload, storage and delivery.",
          ],
        },
        {
          heading: "What shoppers and admins can do",
          paragraphs: [
            "Shoppers browse the collection, filter by category (landscape, urban, nature, portrait, wildlife, abstract), see bestsellers and new arrivals, and choose a size and finish such as print, canvas or framed before checking out.",
            "After paying they can follow their order status from the Orders page. Admins get a dashboard to add products and manage orders.",
          ],
        },
        {
          heading: "Built for mobile",
          paragraphs: [
            "The interface is mobile-responsive and built with Tailwind CSS and shadcn/ui, so browsing and buying work as well on a phone as on a desktop.",
          ],
        },
      ],
    },
    "pharmacy-ecommerce": {
      title: "Pharmacy E-commerce",
      client: "Generation Thailand",
      role: "Junior software developer",
      tags: "MERN · Tailwind CSS · Agile",
      summary: "GenAID Pharmacy — an online pharmacy built by a team on the MERN stack.",
      lead: "The core project of the Generation Thailand bootcamp: GenAID, a working pharmacy store with health advice and delivery to your door.",
      sections: [
        {
          heading: "Working as a team",
          paragraphs: [
            "We applied Agile methodologies and worked together closely to plan, build and deliver the core project of the bootcamp.",
          ],
        },
        {
          heading: "Full-stack MERN",
          paragraphs: [
            "The app uses MongoDB, Express.js, React and Node.js. I worked on integrating the frontend with the backend so data flows efficiently and the app performs well.",
          ],
        },
        {
          heading: "What shoppers can do",
          paragraphs: [
            "Shoppers can search by product, category or symptom, browse medicines by category, see bestsellers and discounted items, add products to a cart and manage their account.",
          ],
        },
        {
          heading: "A user-centric interface",
          paragraphs: [
            "I designed and styled the user interface with Tailwind CSS to give shoppers a smooth, easy experience.",
          ],
        },
      ],
    },
  },
};

export default en;

// "แบบฟอร์ม" ของ dictionary — ภาษาอื่นต้องมีหน้าตาเหมือน en ทุกประการ
export type Dictionary = typeof en;
