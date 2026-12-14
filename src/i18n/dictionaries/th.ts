import type { Dictionary } from "./en";

// ข้อความภาษาไทย — ใส่ type Dictionary ไว้ ถ้าลืม key ไหน TypeScript จะขึ้นตัวแดงทันที

const th: Dictionary = {
  meta: {
    title: "Nattawut Wanphen — Software Developer",
    description:
      "Software developer ในประเทศไทย พัฒนาเว็บแอปพลิเคชันด้วย React, Next.js และ Node.js รวมถึงงาน automation ด้วย Airtable และ n8n",
  },
  profile: {
    role: "Software developer",
    city: "กรุงเทพฯ",
    country: "ประเทศไทย",
    availability: "พร้อมรับตำแหน่งงานใหม่",
    intro:
      "ผมสร้างเว็บแอปพลิเคชันที่แก้ปัญหาจริงของธุรกิจและผู้ใช้ ตั้งแต่เก็บ requirement เขียนฟีเจอร์ ทดสอบ ไปจนถึงส่งมอบงานให้ลูกค้า",
  },
  nav: ["หน้าแรก", "ผลงาน", "เกี่ยวกับผม", "ติดต่อ"],
  ui: {
    menu: "เมนู",
    index: "สารบัญ",
    elsewhere: "ช่องทางอื่น",
    nextProject: "โปรเจกต์ถัดไป",
    footerCta: "มาสร้างสิ่งที่ใช้งานได้จริงด้วยกัน",
    rights: "สงวนลิขสิทธิ์",
    allWork: "ผลงานทั้งหมด",
    caseStudy: "Case study",
    overview: { title: "ภาพรวม", client: "ที่มา", year: "ปี", role: "บทบาท", disciplines: "เทคโนโลยี" },
    visitSite: "ดูเว็บจริง ↗",
    demo: { title: "บัญชีทดสอบ", email: "อีเมล", password: "รหัสผ่าน", note: "ข้อมูลในระบบเป็นข้อมูลตัวอย่าง ลองกดได้ทุกอย่าง" },
    projectImagery: "ภาพประกอบโปรเจกต์",
    sayHello: "ทักทายกันได้",
    builtWith: "สร้างด้วย Next.js",
    coverAlt: "ภาพปกโปรเจกต์",
    detailAlt: "ภาพรายละเอียด",
    portraitAlt: "ภาพถ่ายของ Nattawut Wanphen",
    language: "ภาษา",
    themeToLight: "เปลี่ยนเป็นโหมดสว่าง",
    themeToDark: "เปลี่ยนเป็นโหมดมืด",
  },
  home: {
    portfolio: "Portfolio",
    seeWork: "ดูผลงาน",
    moreAbout: "รู้จักผมเพิ่มเติม",
    workLabel: "ผลงานเด่น",
    workTitle: "งานที่ผมได้สร้างไม่นานมานี้",
    workIntro: "โปรเจกต์ส่วนตัวและงานทีม แต่ละงานสอนผมว่าการส่งมอบซอฟต์แวร์ที่คนพึ่งพาได้ต้องทำอย่างไร",
    allWorkLink: "ผลงานทั้งหมด ↗",
    stackLabel: "Tech stack",
    stackTitle: "เครื่องมือที่ผมใช้อยู่ทุกวัน",
    kindWords: "เสียงจากคนที่เคยร่วมงาน",
    contactLabel: "ติดต่อ",
    contactTitle: "เล่าให้ฟังหน่อยว่ากำลังสร้างอะไรอยู่",
    contactText:
      "ตอนนี้ผมกำลังมองหาตำแหน่ง software developer และยินดีคุยเรื่องงาน freelance ด้านเว็บหรือ automation ด้วยครับ",
    email: "อีเมล",
    availability: "สถานะ",
    startConversation: "เริ่มคุยกันเลย ↗",
  },
  work: {
    label: "สามโปรเจกต์",
    title: "ผลงานคัดสรร แบบเต็ม ๆ",
    intro:
      "แดชบอร์ดหลังบ้านของร้านค้า ร้านขายรูปภาพออนไลน์ และร้านขายยาออนไลน์ที่ทำเป็นทีม ทุกงานเริ่มจาก requirement และจบที่งานที่ผ่านการทดสอบและใช้งานได้จริง",
    open: "พร้อมรับตำแหน่งงานใหม่ ↗",
    archive: "โค้ดเพิ่มเติม",
    archiveText: "งานทดลองเล็ก ๆ และซอร์สโค้ดของโปรเจกต์ส่วนตัว ขอลิงก์ได้เลย หรือ",
    archiveLink: "ส่งอีเมลหาผม",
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
  testimonials: [],
  about: {
    headline: "ตั้งแต่ requirement จนถึงวันส่งมอบ",
    intro:
      "ผมชื่อณัฐวุฒิ เป็น software developer ที่สร้างเว็บแอปพลิเคชันและระบบ automation และดูแลงานต่อจนผ่านการทดสอบและส่งมอบให้ลูกค้า",
    facts: [
      { label: "อยู่ที่", value: "ประเทศไทย" },
      { label: "เริ่มเขียนโค้ด", value: "2024" },
      { label: "ถนัด", value: "Full-stack & automation" },
    ],
    shortVersion: "สรุปสั้น ๆ",
    story: [
      "ผมเรียนจบสาขาประมงจากมหาวิทยาลัยมหาสารคาม ก่อนจะหันมาสายซอฟต์แวร์ ในปี 2024 ผมเข้าร่วม Junior Software Developer bootcamp ของ Generation Thailand ได้เรียน MERN stack และสร้างเว็บ e-commerce ร้านขายยาร่วมกับทีมแบบ Agile",
      "ปี 2026 ผมทำงานเป็น software developer ที่ Whale Services ได้คุยกับลูกค้าเพื่อเก็บ requirement สร้างแอปให้ลูกค้าด้วย Softr และ Airtable ทำ automation ให้กระบวนการภายในด้วย n8n และพัฒนาฟีเจอร์และแก้บั๊กในเว็บ e-commerce ที่ใช้ Next.js",
      "สิ่งที่ผมชอบที่สุดคือการได้ทำครบทั้งวงจร ตั้งแต่เข้าใจปัญหา เขียนโค้ดที่สะอาด ทดสอบให้ดี จนถึงทำให้คนที่ใช้งานรู้สึกมั่นใจตั้งแต่วันแรก",
    ],
    quote: "ซอฟต์แวร์ยังไม่เสร็จแค่เพราะมันรันได้บนเครื่องผม มันเสร็จเมื่อลูกค้าใช้งานได้เองโดยไม่ต้องมีผม",
    quoteSource: "บันทึกการทำงาน, 2026",
    howLabel: "วิธีทำงานของผม",
    howTitle: "สามนิสัยที่ผมกลับมาใช้เสมอ",
    principles: [
      {
        title: "เริ่มจาก requirement",
        text: "ผมคุยกับลูกค้าก่อนเขียนโค้ด แล้วแปลงสิ่งที่เขาต้องการให้เป็น spec ที่ทั้งสองฝ่ายชี้ไปที่เดียวกันได้",
      },
      {
        title: "ทดสอบก่อนส่งมอบ",
        text: "ทุกการ release ผ่านการทดสอบครบก่อน deploy เพื่อไม่ให้รายงานบั๊กแรกมาจากผู้ใช้",
      },
      {
        title: "เรียนรู้ไม่หยุด",
        text: "โค้ดที่สะอาด commit ที่อ่านรู้เรื่อง และเครื่องมือใหม่อยู่เสมอ ตอนนี้กำลังเรียน SQL, Docker, NestJS และ Go",
      },
    ],
    experienceLabel: "ประสบการณ์",
    experienceTitle: "การทำงานและการศึกษา 2012 — 2026",
    experience: [
      { period: "มี.ค. — ก.ย. 2026", company: "Whale Services Co., Ltd.", role: "Software developer", city: "ประเทศไทย" },
      { period: "ก.ย. — ธ.ค. 2024", company: "Generation Thailand", role: "Junior software developer (bootcamp)", city: "ประเทศไทย" },
      { period: "2012 — 2016", company: "มหาวิทยาลัยมหาสารคาม", role: "วท.บ. ประมง", city: "มหาสารคาม" },
    ],
    capabilitiesLabel: "ความสามารถ",
    capabilitiesTitle: "งานที่ผมช่วยแบ่งเบาให้ได้",
    capabilities: [
      {
        title: "Frontend",
        text: "JavaScript, TypeScript, React, Next.js, HTML, CSS, Tailwind CSS และ shadcn/ui สร้างหน้าจอ responsive ที่ใช้งานลื่นไหล",
      },
      {
        title: "Backend",
        text: "Node.js, Express.js, REST APIs และ MongoDB พร้อมเชื่อม Stripe สำหรับชำระเงินและ Cloudinary สำหรับจัดการรูปภาพ",
      },
      {
        title: "Automation & no-code",
        text: "ฐานข้อมูล Airtable หน้าบ้านด้วย Softr และ pipeline ใน n8n ที่ช่วยลดงาน manual ในกระบวนการภายใน",
      },
      {
        title: "การส่งมอบงาน",
        text: "Git และ GitHub, Postman, Vercel และ Render รวมถึงการทดสอบ อบรมลูกค้า และดูแลหลังเปิดใช้งาน",
      },
    ],
  },
  contact: {
    title: "มาสร้างสิ่งที่คุ้มค่าแก่การใช้งานกัน",
    intro:
      "กำลังหาคนร่วมทีม หรือมีโปรเจกต์ในใจ? แค่ประโยคเดียวก็เริ่มได้ เล่าให้ฟังว่าต้องการอะไร และตอนนี้ติดปัญหาอะไรอยู่",
    replies: "ตอบกลับภายในสองวันทำการ",
    form: {
      label: "ติดต่อผม",
      title: "เล่ารายละเอียดตำแหน่งงานหรือโปรเจกต์ให้ฟังหน่อย",
      name: "ชื่อ",
      namePlaceholder: "สมชาย ใจดี",
      email: "อีเมล",
      emailPlaceholder: "somchai@company.com",
      type: "เรื่องที่ติดต่อ",
      typePlaceholder: "เลือกหนึ่งข้อ",
      types: ["งานประจำ", "Freelance เว็บแอป", "Automation (Airtable / n8n)", "อย่างอื่น"],
      budget: "ช่วงเวลา",
      budgetPlaceholder: "เลือกช่วงเวลา",
      budgets: ["เร็วที่สุด", "ภายในหนึ่งเดือน", "1 – 3 เดือน", "ยังไม่แน่ใจ"],
      message: "รายละเอียด",
      messagePlaceholder: "กำลังสร้างอะไร และอยากให้ผมช่วยเรื่องไหน?",
      privacy: "ข้อมูลนี้ใช้เพื่อตอบกลับเท่านั้น ไม่มีการส่งจดหมายข่าว",
      submit: "ส่งข้อความ ↗",
      sent: "โปรแกรมอีเมลของคุณน่าจะเปิดขึ้นมาแล้ว ถ้าไม่เปิด ส่งอีเมลมาที่",
      subject: "ติดต่อจาก",
    },
    emailNote: "ส่งตรงได้เลย ไม่ต้องกรอกฟอร์ม",
    studio: "ที่อยู่",
    availabilityNote: "งานประจำ freelance และงานแบบ remote",
    noteTitle: "ถ้าโจทย์ยังมีแค่ประโยคเดียว ก็ไม่เป็นไร",
    noteText: "เริ่มจากตรงนั้น แล้วค่อยหา requirement ไปด้วยกัน",
  },
  projects: {
    "store-dashboard": {
      title: "Store Dashboard",
      client: "โปรเจกต์ส่วนตัว",
      role: "Full-stack developer",
      tags: "Next.js · Prisma · PostgreSQL · Better Auth",
      summary: "แดชบอร์ดหลังบ้านสำหรับร้านค้าออนไลน์ขนาดเล็ก รวมยอดขาย ออร์เดอร์ สต็อก และการจัดส่งไว้ในที่เดียว",
      lead: "ระบบหลังบ้านภาษาไทยที่มาแทนการจดใน spreadsheet และแชต ผู้ดูแลร้านบันทึกออร์เดอร์ ระบบตัดสต็อกให้อัตโนมัติ และติดตามพัสดุได้ตั้งแต่แพ็กของจนถึงมือลูกค้า",
      sections: [
        {
          heading: "Stack ที่ใช้",
          paragraphs: [
            "สร้างด้วย Next.js, TypeScript และ Prisma บนฐานข้อมูล PostgreSQL ของ Supabase ใช้ Better Auth ดูแลการ login ของผู้ดูแล Zod ตรวจข้อมูลทุกฟอร์ม ส่วนหน้าจอใช้ Tailwind CSS, shadcn/ui และ Recharts",
          ],
        },
        {
          heading: "ออร์เดอร์และสต็อก",
          paragraphs: [
            "ผู้ดูแลเพิ่ม แก้ไข ค้นหา และกรองออร์เดอร์ได้ ออร์เดอร์แต่ละรายการเก็บรายการสินค้าไว้ และตัดสต็อกให้อัตโนมัติเมื่อบันทึก หน้าคลังสินค้าจึงบอกได้ตลอดว่าชิ้นไหนใกล้หมด หมด หรือเลิกขายแล้ว",
          ],
        },
        {
          heading: "การจัดส่งและเก็บเงินปลายทาง",
          paragraphs: [
            "หน้าจัดส่งมีปฏิทินรายเดือนที่แสดงชื่อลูกค้าในแต่ละวัน พร้อมแท็บรอส่ง ส่งแล้ว และรอเงิน COD",
            "ผู้ดูแลคัดลอกที่อยู่ บันทึกขนส่งและเลขพัสดุ กดรับเงิน COD หรือบันทึกพัสดุตีกลับได้ ด้วยปุ่มขนาดใหญ่แยกสีชัดเจน กดง่ายบนมือถือ",
          ],
        },
        {
          heading: "ดูยอดขายได้ในหน้าเดียว",
          paragraphs: [
            "หน้าภาพรวมแสดงยอดขายวันนี้และเดือนนี้ ยอดเฉลี่ยต่อออร์เดอร์ เงิน COD ที่ยังไม่ได้รับ กราฟยอดขาย 30 วัน จำนวนสินค้าที่ขายได้รายเดือนพร้อมสินค้าขายดี 5 อันดับ และพัสดุตีกลับ โดยนับยอดตามเวลาไทย",
          ],
        },
      ],
    },
    "photo-ecommerce": {
      title: "Photo E-commerce",
      client: "โปรเจกต์ส่วนตัว",
      role: "Full-stack developer",
      tags: "Next.js · Express · MongoDB · Stripe",
      summary: "PhotoShop ร้านขายภาพพิมพ์แบบ full-stack พร้อมระบบชำระเงิน Stripe และจัดการรูปด้วย Cloudinary",
      lead: "โปรเจกต์ e-commerce ที่ทำเองครบทุกส่วน ทั้งคอลเลกชันภาพ 30 ภาพ ตัวเลือกขนาดและรูปแบบงานพิมพ์ การชำระเงิน คำสั่งซื้อ และหลังบ้านสำหรับแอดมิน",
      sections: [
        {
          heading: "Stack ที่ใช้",
          paragraphs: [
            "หน้าบ้านสร้างด้วย Next.js ส่วน API ใช้ Node.js และ Express โดยมี MongoDB เป็นฐานข้อมูล",
          ],
        },
        {
          heading: "การชำระเงินและรูปภาพ",
          paragraphs: [
            "Stripe ดูแลขั้นตอน checkout และการชำระเงิน ส่วน Cloudinary ดูแลการอัปโหลด จัดเก็บ และส่งรูปภาพ",
          ],
        },
        {
          heading: "ผู้ซื้อและแอดมินทำอะไรได้บ้าง",
          paragraphs: [
            "ผู้ซื้อเลือกดูภาพทั้งหมด กรองตามหมวด (วิว เมือง ธรรมชาติ บุคคล สัตว์ป่า ภาพแนว abstract) ดูภาพขายดีและภาพมาใหม่ แล้วเลือกขนาดและรูปแบบ เช่น ภาพพิมพ์ canvas หรือใส่กรอบ ก่อน checkout",
            "หลังชำระเงินแล้วติดตามสถานะคำสั่งซื้อได้ที่หน้า Orders ส่วนแอดมินมี dashboard สำหรับเพิ่มสินค้าและจัดการคำสั่งซื้อ",
          ],
        },
        {
          heading: "ออกแบบเพื่อมือถือ",
          paragraphs: [
            "หน้าจอทั้งหมดเป็น responsive สร้างด้วย Tailwind CSS และ shadcn/ui จึงเลือกดูและซื้อได้สะดวกทั้งบนมือถือและเดสก์ท็อป",
          ],
        },
      ],
    },
    "pharmacy-ecommerce": {
      title: "Pharmacy E-commerce",
      client: "Generation Thailand",
      role: "Junior software developer",
      tags: "MERN · Tailwind CSS · Agile",
      summary: "GenAID Pharmacy ร้านขายยาออนไลน์ที่สร้างเป็นทีมด้วย MERN stack",
      lead: "โปรเจกต์หลักของ bootcamp Generation Thailand: GenAID ร้านขายยาออนไลน์ที่ให้คำปรึกษาด้านสุขภาพและส่งยาถึงที่",
      sections: [
        {
          heading: "ทำงานเป็นทีม",
          paragraphs: [
            "เราใช้แนวทาง Agile และทำงานร่วมกันอย่างใกล้ชิด เพื่อวางแผน พัฒนา และส่งมอบโปรเจกต์หลักของ bootcamp",
          ],
        },
        {
          heading: "Full-stack ด้วย MERN",
          paragraphs: [
            "แอปใช้ MongoDB, Express.js, React และ Node.js ผมรับผิดชอบการเชื่อมหน้าบ้านกับหลังบ้าน ให้ข้อมูลไหลได้อย่างมีประสิทธิภาพและระบบทำงานได้ดี",
          ],
        },
        {
          heading: "ผู้ซื้อทำอะไรได้บ้าง",
          paragraphs: [
            "ผู้ซื้อค้นหาได้ทั้งจากชื่อสินค้า ประเภทสินค้า และอาการ เลือกดูยาตามหมวดหมู่ ดูสินค้าขายดีและสินค้าลดราคา หยิบสินค้าใส่รถเข็น และจัดการบัญชีของตัวเองได้",
          ],
        },
        {
          heading: "หน้าจอที่ยึดผู้ใช้เป็นหลัก",
          paragraphs: [
            "ผมออกแบบและตกแต่ง UI ด้วย Tailwind CSS ให้ผู้ซื้อใช้งานได้ลื่นไหลและง่าย",
          ],
        },
      ],
    },
  },
};

export default th;
