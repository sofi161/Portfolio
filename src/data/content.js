export const profile = {
  name: "Sofi Pal",
  role: "Software Developer / Full-Stack Engineer",
  email: "sofipal72@gmail.com",
  emailSubject: "Let's talk about a project",
  location: "Haryana, India",
  education: "B.Tech Computer Science & Engineering, DCRUST · Expected June 2027",
  resume: `${process.env.PUBLIC_URL}/resume.pdf`,
  linkedin: "https://www.linkedin.com/in/sofi-pal-b8768b293/",
  github: "https://github.com/sofi161",
};

export const hero = {
  eyebrow: "The internet is a creative place. Let's keep it that way.",
  name: ["S", "O", "F", "I"],
  surname: ["P", "A", "L"],
  tagline: "the interface and the machinery behind it.",
  intro:
    "Hi, I'm Sofi — a Computer Science student at DCRUST who builds full-stack products with a designer's eye. Editorial platforms, AI content pipelines, and systems that move real work forward.",
  ticker: ["Full-stack", "Product engineering", "Interfaces", "Systems", "Web applications"],
};

export const projects = [
  {
    slug: "the-eminent-class",
    number: "01",
    title: "The Eminent Class",
    type: "Editorial platform · Full-stack",
    summary:
      "A publishing platform for long-form editorial work — with the content tools to run it.",
    description:
      "Architected, developed and deployed a full-stack editorial platform for real clients: digital magazine publishing, content discovery, and an administrative dashboard with end-to-end content management workflows.",
    problem:
      "An editorial team needed to publish and structure magazine-rich content without the site slowing down as the archive grew.",
    contribution:
      "Owned the full-stack implementation: publishing flows, discovery, and the admin dashboard. Introduced lazy loading, paginated data fetching and image optimization so media-heavy publications stay manageable.",
    stack: ["React", "TypeScript", "Node.js", "Express", "Supabase (PostgreSQL)"],
    highlights: [
      {
        label: "Publishing",
        text: "Admin workflows that take a magazine publication from draft to live content.",
      },
      {
        label: "Performance",
        text: "Lazy loading, paginated fetches and optimized images for large media archives.",
      },
      {
        label: "Data",
        text: "PostgreSQL through Supabase as the backing store for structured editorial content.",
      },
    ],
    visual: "photo",
    image: `${process.env.PUBLIC_URL}/images/eminent-hero.webp`,
    imageAlt: "Homepage of The Eminent Class editorial platform",
    gallery: [
      `${process.env.PUBLIC_URL}/images/eminent-magazines.webp`,
      `${process.env.PUBLIC_URL}/images/eminent-uncensored.webp`,
      `${process.env.PUBLIC_URL}/images/eminent-elite.webp`,
    ],
    links: [{ label: "Visit live site", href: "https://theeminentclass.com/" }],
  },
  {
    slug: "trendflow-ai",
    number: "02",
    title: "Trendflow AI",
    type: "AI content pipeline · Full-stack",
    summary:
      "From a trending topic to a finished vertical video, without the manual handoffs.",
    description:
      "An automated content pipeline that identifies trends, generates scripts, and produces ready-to-publish short-form videos through an end-to-end workflow.",
    problem:
      "Short-form video production repeats the same steps every time: find a topic, write a script, source footage, add narration and captions, then assemble the result.",
    contribution:
      "Built the full-stack platform and a Node.js/FFmpeg media-processing backend that combines automated stock footage, text-to-speech audio and subtitle overlays into 9:16 output.",
    stack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Firebase",
      "Gemini API",
      "YouTube API",
      "FFmpeg",
    ],
    highlights: [
      {
        label: "Discovery",
        text: "Trend detection with YouTube API data and Gemini-generated scripts.",
      },
      {
        label: "Media pipeline",
        text: "Stock footage, synthesized voiceover and subtitle overlays composed automatically.",
      },
      {
        label: "Output",
        text: "FFmpeg-based rendering tuned for vertical, ready-to-publish video.",
      },
    ],
    visual: "flow",
    flow: [
      "Trend discovery",
      "Script generation",
      "Footage + voiceover",
      "Subtitles + FFmpeg",
      "9:16 video",
    ],
    links: [],
  },
  {
    slug: "e-office",
    number: "03",
    title: "E-Office Workflow System",
    type: "Workflow design · University systems",
    summary:
      "Paper-based administrative processes, translated into digital flows.",
    description:
      "Designed end-to-end workflows for the e-Office platform during the NFSU web development internship, covering file creation, document movement, departmental routing and approval.",
    problem:
      "Administrative files moved physically between departments, with no consistent digital path or predictable approval state.",
    contribution:
      "Mapped manual processes into structured digital workflows for file creation, movement, routing and approval, with the goal of reducing reliance on physical paperwork.",
    stack: ["Web application", "Workflow design", "Information architecture"],
    highlights: [
      {
        label: "Routing",
        text: "Department-to-department movement expressed as a clear sequence of states.",
      },
      {
        label: "Approval",
        text: "A defined path from file creation to document approval.",
      },
      {
        label: "Context",
        text: "Built for university stakeholders as part of the official NFSU website work.",
     },
    ],
    visual: "route",
    flow: ["File creation", "Document movement", "Departmental routing", "Approval"],
    links: [],
  },
  {
    slug: "bitepay",
    number: "04",
    title: "BitePay",
    type: "Restaurant ordering · Full-stack",
    summary:
      "A live ordering platform where checkout and order tracking had to just work.",
    description:
      "Full-stack development on a restaurant-ordering platform serving more than 25 partner restaurants and 14,000+ customer transactions.",
    problem:
      "A live ordering product needed a smoother customer path through checkout and order tracking, plus reliable data exchange with its backend.",
    contribution:
      "Improved frontend flows for checkout and tracking, developed and integrated REST endpoints, validated responses in Postman, and worked with senior developers to debug issues and improve responsiveness.",
    stack: ["React", "CSS", "REST APIs", "Postman"],
    highlights: [
      {
        label: "25+",
        text: "Partner restaurants served by the live platform.",
      },
      {
        label: "14,000+",
        text: "Customer transactions across the workflows I worked on.",
      },
      {
        label: "Integration",
        text: "API development and response validation alongside frontend improvements.",
      },
    ],
    visual: "metrics",
    links: [],
  },
];

export const otherWork = [
  {
    title: "InfraSketch",
    description: "AI architecture diagrams with Terraform, CloudFormation and Kubernetes output.",
    href: "https://github.com/sofi161/InfraSketch",
    demo: "https://infra-sketch.vercel.app",
  },
  {
    title: "Moodl",
    description: "A daily mood record built with Next.js and Firebase.",
    href: "https://github.com/sofi161/moodl",
    demo: "https://moodl-tau.vercel.app/",
  },
  {
    title: "Weather App",
    description: "Real-time weather lookup with the OpenWeatherMap API.",
    href: "https://github.com/sofi161/Weather-app",
  },
  {
    title: "gsapmocktail",
    description: "A React, Vite and GSAP motion study.",
    href: "https://github.com/sofi161/gsapmocktail",
  },
];

export const experience = [
  {
    period: "Jun — Jul 2026",
    role: "Web Developer Intern",
    company: "National Forensic Sciences University",
    location: "Delhi, India",
    points: [
      "Developed responsive, production-ready interfaces for the official NFSU website, organizing content into structured layouts that improve navigation, accessibility and information discovery.",
      "Designed end-to-end e-Office workflows digitizing file creation, document movement, departmental routing and approval.",
    ],
    tags: ["Frontend", "Accessibility", "Workflow design"],
  },
  {
    period: "Jun — Aug 2025",
    role: "Full-Stack Developer Intern",
    company: "BitePay",
    location: "Remote",
    points: [
      "Improved checkout, order tracking and user interactions for a live platform serving 25+ partner restaurants.",
      "Developed and integrated REST endpoints, validated responses with Postman, and debugged issues with senior developers across workflows supporting 14,000+ customer transactions.",
    ],
    tags: ["React", "REST APIs", "Postman"],
  },
  {
    period: "Creative & frontend",
    role: "Creative Designer & Frontend Developer",
    company: "KissClub LLC",
    points: [
      "Worked across visual design and frontend implementation, translating creative direction into responsive web interfaces.",
    ],
    tags: ["Visual design", "Frontend"],
  },
];

export const skills = [
  {
    label: "Programming Languages",
    items: ["JavaScript", "TypeScript", "C++", "C", "Java"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "GSAP", "Framer Motion"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "JWT", "EJS"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "Supabase", "Firebase / Firestore", "MongoDB", "MySQL"],
  },
  {
    label: "Tools & Technologies",
    items: ["Git", "GitHub", "Postman", "Vite", "Netlify", "Vercel"],
  },
  {
    label: "APIs & Integrations",
    items: ["Gemini API", "OpenAI", "YouTube API", "OpenWeatherMap API", "FFmpeg", "Mermaid.js", "Monaco Editor"],
  },
];

export const achievements = [
  {
    number: "01",
    title: "Web Development Lead, GDG DCRUST",
    detail: "Two consecutive years leading and mentoring web projects.",
    note: "Community",
  },
  {
    number: "02",
    title: "1st Runner-Up, SSIH Hackathon",
    detail: "PIET · 100+ teams.",
    note: "Hackathon",
  },
  {
    number: "03",
    title: "3rd Runner-Up, InnovAItion",
    detail: "DA-IICT & Intuitive.ai · 1,500+ participants.",
    note: "Hackathon",
  },
  {
    number: "04",
    title: "Top 5 Finalist, Visual Vortex 2.0",
    detail: "GDG Rishihood & RIFT · PW-IOI.",
    note: "Design",
  },
  {
    number: "05",
    title: "Student Coordinator, HackRust",
    detail: "National-level hackathon logistics, participant coordination and cross-team collaboration.",
    note: "Leadership",
  },
];
