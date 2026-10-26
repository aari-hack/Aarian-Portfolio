/* ==========================================================================
   Aarian Kumar · Portfolio scripts (vanilla JS, no dependencies)

   EDIT YOUR CONTENT IN `CONFIG` BELOW.
   Skills, projects, "More Work" and Journey are all rendered from these
   arrays, so you never need to touch the HTML to change them.
   ========================================================================== */

const CONFIG = {
  /* Path of your CV. Put the PDF here and "Download CV" works. */
  cvPath: "assets/Aarian-Kumar-CV.pdf",

  /* Extra profile links. Paste your Behance URL here and it appears
     in the Contact section and footer automatically. */
  links: {
    behance: "https://www.behance.net/aariankumar",
  },

  /* ------------------------------------------------------------------------
     SKILLS
     Each item: [label, logoKey, fallbackIcon]
     logoKey   → a key from LOGOS (brand logo) or null
     fallback  → a key from ICONS, used when there is no logo or it fails
     ------------------------------------------------------------------------ */
  skills: [
    {
      group: "Core Development",
      note: "Back end, front end and data",
      primary: true,
      items: [
        ["C#", "csharp", "code"],
        [".NET", "dotnet", "code"],
        ["ASP.NET / ASP.NET Core", "dotnetcore", "server"],
        ["Entity Framework", null, "database"],
        ["Python", "python", "code"],
        ["React.js", "react", "code"],
        ["JavaScript", "javascript", "code"],
        ["HTML5", "html5", "code"],
        ["CSS3", "css3", "code"],
        ["Node.js", "nodejs", "server"],
        ["Express.js", "express", "server"],
        ["REST APIs", null, "plug"],
        ["MySQL", "mysql", "database"],
        ["SQL / Database Development", null, "database"],
      ],
    },
    {
      group: "AI & Automation",
      note: "Connecting software to language models",
      primary: true,
      items: [
        ["AI Agents", null, "bot"],
        ["AI Automation", null, "sparkles"],
        ["n8n", "n8n", "workflow"],
        ["LLM APIs", null, "cpu"],
        ["Prompt Engineering", null, "terminal"],
        ["NLP", null, "languages"],
        ["AI-powered Workflows", null, "workflow"],
        ["API Integrations", null, "plug"],
      ],
    },
    {
      group: "Business Technology",
      note: "Software shaped around operations",
      primary: true,
      items: [
        ["ERP Systems", null, "building"],
        ["Business Software", null, "briefcase"],
        ["Workflow Automation", null, "zap"],
        ["Database-driven Applications", null, "database"],
        ["Business Process Solutions", null, "chart"],
      ],
    },
    {
      group: "Web & CMS",
      note: "Websites and online stores",
      primary: false,
      items: [
        ["WordPress", "wordpress", "layout"],
        ["Elementor", "elementor", "layout"],
        ["Shopify", "shopify", "cart"],
      ],
    },
    {
      group: "Design & Video",
      note: "Graphic design, UI/UX, video shooting and editing: reels, wedding films, invitations and professional edits",
      primary: false,
      items: [
        ["Photoshop", "photoshop", "pen"],
        ["Illustrator", "illustrator", "pen"],
        ["Figma (UI / UX)", "figma", "figma"],
        ["Premiere Pro", "premiere", "video"],
        ["After Effects", "aftereffects", "video"],
        ["CapCut", "capcut", "video"],
        ["Branding", null, "palette"],
        ["Video Shooting", null, "camera"],
        ["Printing & Customization", null, "printer"],
      ],
    },
  ],

  /* Logos scrolling under the hero */
  marquee: [
    ["C#", "csharp"], [".NET", "dotnet"], ["Python", "python"], ["React", "react"],
    ["JavaScript", "javascript"], ["Node.js", "nodejs"], ["MySQL", "mysql"], ["n8n", "n8n"],
    ["WordPress", "wordpress"], ["Shopify", "shopify"], ["Figma", "figma"],
    ["Photoshop", "photoshop"], ["Illustrator", "illustrator"], ["Premiere Pro", "premiere"],
    ["After Effects", "aftereffects"],
  ],

  /* ------------------------------------------------------------------------
     FEATURED PROJECTS
     url          → live site ("" if not live)
     livePreview  → true shows a live screenshot of the site's header,
                    captured automatically in the visitor's browser
     image        → your own screenshot instead, e.g.
                    "assets/images/projects/iconstar.jpg" (16:10). Overrides livePreview.
     tech         → tags shown under the description
     tags         → used by the filters (a new tag creates a new filter)
     github       → only a REAL repository URL, else ""
     status       → "soon" renders the Coming Soon layout
     ------------------------------------------------------------------------ */
  projects: [
    {
      name: "Icon Star",
      category: "Agricultural / Business Website",
      url: "https://iconstar.com.pk/",
      description: "Business website for Icon Star, an agricultural business, giving the company a clear online presence for its customers and partners.",
      tech: [],
      tags: ["Web Development"],
      livePreview: true, image: "", github: "", monogram: "IS",
    },
    {
      name: "Global Green Stars",
      category: "Business / Corporate Website",
      url: "https://globalgreenstars.com/",
      description: "Corporate website for Global Green Stars, structured to present the company, what it does and how to get in touch.",
      tech: [],
      tags: ["Web Development"],
      livePreview: true, image: "", github: "", monogram: "GG",
    },
    {
      name: "GWS Digital Services",
      category: "Digital Services / Business Technology",
      url: "https://gwsdigitalservices.com/",
      description: "Website for GWS Digital Services, organised around its digital and business technology services and client enquiries.",
      tech: [],
      tags: ["Web Development"],
      livePreview: true, image: "", github: "", monogram: "GD",
    },
    {
      name: "GWS The Learning Hub",
      category: "Education / Learning Platform",
      url: "https://gwsthelearninghub.pk/",
      description: "Online home for GWS The Learning Hub, an education and learning platform, built to present its learning offering to students.",
      tech: [],
      tags: ["Web Development"],
      livePreview: true, image: "", github: "", monogram: "LH",
    },
    {
      name: "Fair Time Skincare",
      category: "E-commerce / Shopify",
      url: "https://fairtimeskincare.com/",
      description: "Shopify storefront for Fair Time Skincare with product catalogue, product pages and checkout for a skincare brand.",
      tech: ["Shopify"],
      tags: ["Web Development", "Shopify"],
      livePreview: true, image: "", github: "", monogram: "FT",
    },
    {
      name: "SSD Raja Rice Mills",
      category: "Business / Corporate Website",
      url: "https://ssdrajaricemills.com/",
      description: "Corporate website for SSD Raja Rice Mills, presenting the business and its products to buyers and partners online.",
      tech: [],
      tags: ["Web Development"],
      livePreview: true, image: "", github: "", monogram: "SR",
    },
    {
      name: "Online Voting System",
      category: "University Project · .NET / C#",
      url: "",
      description: "A complete online voting system with frontend and backend built in C# on ASP.NET MVC architecture, backed by a MySQL database.",
      tech: ["C#", ".NET", "ASP.NET MVC", "MySQL"],
      tags: [".NET / Software", "University Projects"],
      visual: "ballot", image: "", github: "", monogram: "OV",
      note: "University project · not publicly hosted",
    },
    {
      name: "NexHire AI",
      status: "soon",
      subtitle: "AI-Powered Recruitment & Hiring Platform",
      category: "Final Year Project",
      url: "",
      description: "",
      tech: [],
      tags: ["AI & Automation", "University Projects"],
      github: "", monogram: "NX",
    },
  ],

  /* ------------------------------------------------------------------------
     MORE WORK. Add items like:
     { name: "Project name", category: "WordPress", description: "One line.",
       url: "https://example.com/", github: "" }
     ------------------------------------------------------------------------ */
  moreProjects: [],

  /* ------------------------------------------------------------------------
     EDUCATION. status shows as a small highlighted label (leave "" to hide).
     ------------------------------------------------------------------------ */
  education: [
    {
      degree: "BS Computer Science",
      school: "SZABIST University Karachi",
      period: "2023-2027",
      status: "Currently in 7th semester",
    },
  ],

  /* ------------------------------------------------------------------------
     RECOGNITION (achievements box in the Journey section).
     Add more like: { year: "2024", title: "Award name", org: "Organisation · details" }
     ------------------------------------------------------------------------ */
  recognition: [
    { year: "", icon: "users", title: "Design & Creativity Lead", org: "GDGoC SZABIST Karachi · Google Developer Groups on Campus" },
    { year: "2026", title: "Co-Director", org: "ZABEFEST · Illustrations Department" },
    { year: "2025", title: "Outstanding Team Member", org: "ZABEFEST · Illustrations / Graphic Design" },
  ],

  /* ------------------------------------------------------------------------
     JOURNEY. Leave any field "" to hide it.
     icon: key from ICONS · period: e.g. "2024 to Present"
     ------------------------------------------------------------------------ */
  journey: [
    {
      icon: "rocket",
      type: "Company · Karachi",
      period: "Sep 2026 to Present",
      title: "Co-Founder",
      org: "Trioverse.solutions",
      description: "", // add a short company description
      tags: [],
      link: "", // add the TrioVerse website
      highlight: true,
    },
    {
      icon: "briefcase",
      type: "Full-time · On-site, Karachi",
      period: "Jul 2026 to Present",
      title: "Creative & Technical Lead",
      org: "GWS Digital Services",
      description: "Leading both the creative and technical side of projects: design direction, websites and the systems behind them.",
      tags: ["Design", "Web Development", "Client Projects"],
      link: "https://gwsdigitalservices.com/",
      linkLabel: "Visit GWS Digital Services",
      highlight: true,
    },
    {
      icon: "users",
      type: "Full-time · Karachi",
      period: "Sep 2024 to Oct 2026",
      title: "Graphic Designer, Design & Creativity Lead",
      org: "GDGoC SZABIST Karachi",
      description: "Graphic designer for Google Developer Groups on Campus at SZABIST University, Karachi, leading the chapter's design and creative side as Design & Creativity Lead.",
      tags: ["Google Developer Groups", "Graphic Design", "Design Lead"],
      link: "https://gdg.community.dev/gdg-on-campus-shaheed-zulfikar-ali-bhutto-institute-of-science-and-technology-karachi-pakistan/",
      linkLabel: "View GDGoC SZABIST Karachi",
      linkIcon: "users",
    },
    {
      icon: "award",
      type: "Full-time · Karachi",
      period: "Apr 2025 to Jun 2026",
      title: "Co-Director, Graphic Designer",
      org: "ZABEFEST",
      description: "Co-Director of the Illustrations Department at ZABEFEST, working as a graphic designer on the festival's illustrations and visuals.",
      tags: ["Illustration", "Graphic Design", "Team Lead"],
      link: "",
    },
    {
      icon: "pen",
      type: "Part-time · Remote, Islamabad",
      period: "Jun 2025 to May 2026",
      title: "Freelance Graphic Designer",
      org: "NovaSync Dynamics",
      description: "Remote freelance graphic design for NovaSync Dynamics.",
      tags: ["Adobe Photoshop", "Vector Illustration"],
      link: "",
    },
    {
      icon: "code",
      type: "Core focus",
      period: "",
      title: "Full-Stack & .NET Development",
      org: "",
      description: "Building web applications and database-driven systems with C#, ASP.NET Core and Entity Framework, alongside React, Node.js, Python and REST APIs.",
      tags: ["C#", ".NET", "React", "Python", "SQL"],
      link: "",
    },
    {
      icon: "building",
      type: "Core focus",
      period: "",
      title: "ERP & Business Software",
      org: "",
      description: "Working on business software and ERP solutions: the records, workflows and reporting that day to day operations rely on.",
      tags: ["ERP", "Business Systems"],
      link: "",
    },
    {
      icon: "bot",
      type: "Direction",
      period: "",
      title: "AI Agents & Automation",
      org: "",
      description: "Building practical AI agents and n8n workflows connected to LLM APIs, aimed at real business tasks such as lead handling and messaging.",
      tags: ["AI Agents", "n8n", "Automation"],
      link: "",
    },
    {
      icon: "globe",
      type: "Client work",
      period: "Ongoing",
      title: "Websites & E-commerce",
      org: "",
      description: "Business and e-commerce websites built with WordPress, Elementor and Shopify, including the live projects in this portfolio.",
      tags: ["WordPress", "Elementor", "Shopify"],
      link: "",
    },
    {
      icon: "printer",
      type: "Own brand",
      period: "4+ years",
      title: "Founder",
      org: "AR. Graphics",
      description: "My own print and customization brand. Whether a company is just starting or already established, AR. Graphics handles its customized products, print work, pasting and marketing material in one place, along with graphic design and branding for clients locally and internationally.",
      tags: ["Print", "Customization", "Branding", "Marketing material"],
      link: "https://www.instagram.com/ar.graphics4/",
      linkLabel: "See AR. Graphics on Instagram",
      linkIcon: "instagram",
    },
    {
      icon: "graduation",
      type: "Training",
      period: "Feb 2025 to Present",
      title: "Graphic Design Trainer",
      org: "",
      description: "Training students in graphic design, from design fundamentals to working confidently in Photoshop and Illustrator on real projects.",
      tags: ["Teaching", "Photoshop", "Illustrator"],
      link: "",
    },
    {
      icon: "camera",
      type: "Video",
      period: "",
      title: "Video Shooting & Editing",
      org: "",
      description: "I shoot and edit myself: reels, wedding films, video invitations and professional edits of every kind, using Adobe Premiere Pro, After Effects and CapCut.",
      tags: ["Premiere Pro", "After Effects", "CapCut"],
      link: "",
    },
  ],
};

/* ==========================================================================
   Nothing below needs editing for content changes.
   ========================================================================== */

/* Brand logos (loaded from jsDelivr; if one fails, a matching icon is shown) */
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";
const SIMPLE = "https://cdn.jsdelivr.net/npm/simple-icons@11.15.0/icons/";
const LOGOS = {
  csharp: DEVICON + "csharp/csharp-plain.svg",
  dotnet: DEVICON + "dot-net/dot-net-plain.svg",
  dotnetcore: DEVICON + "dotnetcore/dotnetcore-plain.svg",
  python: DEVICON + "python/python-plain.svg",
  react: DEVICON + "react/react-original.svg",
  javascript: DEVICON + "javascript/javascript-plain.svg",
  html5: DEVICON + "html5/html5-plain.svg",
  css3: DEVICON + "css3/css3-plain.svg",
  nodejs: DEVICON + "nodejs/nodejs-plain.svg",
  express: DEVICON + "express/express-original.svg",
  mysql: DEVICON + "mysql/mysql-original.svg",
  wordpress: DEVICON + "wordpress/wordpress-plain.svg",
  figma: DEVICON + "figma/figma-plain.svg",
  photoshop: DEVICON + "photoshop/photoshop-plain.svg",
  illustrator: DEVICON + "illustrator/illustrator-plain.svg",
  premiere: DEVICON + "premierepro/premierepro-plain.svg",
  aftereffects: DEVICON + "aftereffects/aftereffects-plain.svg",
  n8n: SIMPLE + "n8n.svg",
  elementor: SIMPLE + "elementor.svg",
  shopify: SIMPLE + "shopify.svg",
  capcut: SIMPLE + "capcut.svg",
};

/* Line icons (24×24, stroke) */
const ICONS = {
  arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
  arrowUp: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  download: '<path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14"/>',
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  terminal: '<path d="m4 17 6-6-6-6M12 19h8"/>',
  server: '<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6.5h.01M6 17.5h.01"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/><path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
  bot: '<rect x="3" y="8" width="18" height="12" rx="3"/><path d="M12 8V4M9 4h6M2 14h1M21 14h1M9 13v2M15 13v2"/>',
  workflow: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M6.5 10v3.5a2 2 0 0 0 2 2H14"/>',
  plug: '<path d="M12 22v-5M9 7V2M15 7V2M6 7h12v4a6 6 0 0 1-12 0z"/>',
  sparkles: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 3v4M21 5h-4"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h3l2.7 12.4a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L22 6H6"/>',
  pen: '<path d="M12 19l7-7 3 3-7 7z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z"/><path d="M2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 0 0 0 20c1 0 1.7-.8 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.8-1.7 1.7-1.7H17a5 5 0 0 0 5-5c0-4.8-4.5-8.4-10-8.4z"/>',
  figma: '<path d="M8.5 2h7a3.5 3.5 0 0 1 0 7h-7a3.5 3.5 0 0 1 0-7zM8.5 9H12v7H8.5a3.5 3.5 0 0 1 0-7zM12 9h3.5a3.5 3.5 0 1 1 0 7H12zM8.5 16H12v3.5A3.5 3.5 0 1 1 8.5 16z"/>',
  video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3.5"/>',
  printer: '<path d="M6 9V2h12v7"/><rect x="6" y="14" width="12" height="8" rx="1"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>',
  megaphone: '<path d="m3 11 15-6v14L3 13z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  message: '<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  check: '<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>',
  languages: '<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  ballot: '<path d="m9 12 2 2 4-4"/><path d="M5 7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v12H5z"/><path d="M22 19H2"/>',
  graduation: '<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  instagram: '<rect x="2" y="2" width="20" height="20" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><path d="M17.5 6.5h.01"/>',
  behance: '<path d="M2 7h5.5a2.75 2.75 0 0 1 0 5.5H2zM2 12.5h6a3 3 0 0 1 0 6H2zM14.5 14.5h7a3.5 3.5 0 1 0-1 2.5M15.5 7.5h5"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
};
const FILLED = {
  whatsapp: '<path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35zm-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.41z"/>',
  linkedin: '<path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>',
  github: '<path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.29-1.69-1.29-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/>',
};

const icon = (name) => {
  if (FILLED[name]) return `<svg class="ico ico--fill" viewBox="0 0 24 24" aria-hidden="true">${FILLED[name]}</svg>`;
  return `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.code}</svg>`;
};

(() => {
  "use strict";

  const root = document.documentElement;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const domainOf = (url) => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return ""; } };

  /* A brand logo, or an icon when there is no logo / the logo fails to load */
  const logo = (key, fallback = "code") =>
    key && LOGOS[key]
      ? `<span class="logo-wrap"><img class="logo" src="${LOGOS[key]}" alt="" width="20" height="20" loading="lazy" decoding="async" data-fallback="${fallback}"></span>`
      : `<span class="logo-wrap">${icon(fallback)}</span>`;

  function hydrateIcons(scope = document) {
    $$("i[data-icon]", scope).forEach((el) => { el.outerHTML = icon(el.dataset.icon); });
  }

  function watchLogoErrors(scope = document) {
    $$("img.logo", scope).forEach((img) => {
      const swap = () => { img.outerHTML = icon(img.dataset.fallback || "code"); };
      if (img.complete && img.naturalWidth === 0 && img.src) swap();
      else img.addEventListener("error", swap, { once: true });
    });
  }

  /* ---------------------------------------------------------------- Render: skills */
  function renderSkills() {
    const wrap = $("#stack");
    if (!wrap) return;
    const row = (g, n) => `
      <article class="stack__row ${g.primary ? "stack__row--primary" : "stack__row--secondary"} reveal">
        <div class="stack__meta">
          <span class="stack__num mono">${String(n + 1).padStart(2, "0")}</span>
          <div>
            <h3 class="stack__title">${esc(g.group)}</h3>
            <p class="stack__note">${esc(g.note)}</p>
          </div>
        </div>
        <ul class="badges stagger">
          ${g.items.map(([label, key, fb]) => `<li class="badge">${logo(key, fb)}<span>${esc(label)}</span></li>`).join("")}
        </ul>
      </article>`;
    const primary = CONFIG.skills.filter((g) => g.primary);
    const secondary = CONFIG.skills.filter((g) => !g.primary);
    wrap.innerHTML =
      primary.map((g, i) => row(g, i)).join("") +
      (secondary.length ? `<div class="stack__secondary">${secondary.map((g, i) => row(g, primary.length + i)).join("")}</div>` : "");
  }

  /* ---------------------------------------------------------------- Render: marquee */
  function renderMarquee() {
    const track = $("#marquee");
    if (!track) return;
    const items = CONFIG.marquee.map(([label, key]) => `<li>${logo(key)}<span>${esc(label)}</span></li>`).join("");
    track.innerHTML = `<ul>${items}</ul><ul aria-hidden="true">${items}</ul>`;
  }

  /* ---------------------------------------------------------------- Render: projects */
  function placeholder(p, i) {
    if (p.visual === "ballot") {
      return `
        <span class="ph ph--ballot" aria-hidden="true">
          <span class="ballot">
            <span class="ballot__head">${icon("ballot")}<b>Cast your vote</b><em class="mono">Election · 2 of 3</em></span>
            ${["Candidate A", "Candidate B", "Candidate C"].map((c, n) => `<span class="ballot__row${n === 1 ? " is-picked" : ""}"><span class="ballot__check"></span>${c}</span>`).join("")}
            <span class="ballot__btn">Submit vote</span>
          </span>
        </span>`;
    }
    return `
      <span class="ph ph--v${i % 4}" aria-hidden="true">
        <span class="ph__shape"></span>
        <span class="ph__meta">${esc(p.category.split("/")[0].trim())}</span>
        <span class="ph__mono">${esc(p.monogram || p.name.slice(0, 2))}</span>
        ${p.url ? `<span class="ph__loading mono">Loading preview</span>` : ""}
      </span>`;
  }

  /* Screenshot services, tried in order. If one cannot capture a site
     (some stores block one of them), the next is used automatically. */
  const SHOT_PROVIDERS = [
    (u) => `https://s.wordpress.com/mshots/v1/${encodeURIComponent(u)}?w=1280&h=800`,
    (u) => `https://image.thum.io/get/width/1280/crop/800/noanimate/${u}`,
    (u) => `https://api.microlink.io/?url=${encodeURIComponent(u)}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=800`,
  ];
  function shotURL(url) { return SHOT_PROVIDERS[0](url); }

  function previewMarkup(p, i) {
    let img = "";
    if (p.image) {
      img = `<img class="preview__img" src="${esc(p.image)}" alt="Screenshot of the ${esc(p.name)} website" loading="lazy" decoding="async">`;
    } else if (p.livePreview && p.url) {
      img = `<img class="preview__img" data-site="${esc(p.url)}" alt="Homepage of the ${esc(p.name)} website" decoding="async">`;
    }
    const domain = domainOf(p.url);
    const inner = `
      <span class="preview__bar" aria-hidden="true">
        <span class="preview__dots"><i></i><i></i><i></i></span>
        <span class="preview__url">${domain ? `${icon("globe")}${esc(domain)}` : esc(p.note ? "local build" : "in development")}</span>
      </span>
      <span class="preview__body">${placeholder(p, i)}${img}</span>`;
    if (p.url) {
      return `<a class="preview" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open the ${esc(p.name)} website (new tab)">
        ${inner}<span class="preview__go" aria-hidden="true">${icon("arrow")}</span></a>`;
    }
    return `<div class="preview">${inner}</div>`;
  }

  function projectMarkup(p, i) {
    const index = String(i + 1).padStart(2, "0");
    const tags = (p.tags || []).join("|");
    const tech = p.tech && p.tech.length
      ? `<ul class="project__tech" aria-label="Technologies">${p.tech.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "";
    const github = p.github
      ? `<a class="btn btn--ghost" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">${icon("github")}<span>GitHub</span><span class="sr-only"> repository for ${esc(p.name)} (opens in a new tab)</span></a>` : "";

    if (p.status === "soon") {
      return `
        <article class="project project--soon reveal" data-tags="${esc(tags)}" aria-labelledby="proj-${i}">
          <div class="soon">
            <span class="soon__glow" aria-hidden="true"></span>
            <div class="project__top"><span class="project__index">${index}</span><span class="project__cat">${esc(p.category)}</span></div>
            <h3 class="project__name" id="proj-${i}">${esc(p.name)}</h3>
            <p class="project__subtitle">${esc(p.subtitle || "")}</p>
            ${p.description ? `<p class="project__desc">${esc(p.description)}</p>` : ""}
            <p class="badge-soon">${icon("clock")}Coming soon</p>
          </div>
        </article>`;
    }

    const live = p.url
      ? `<a class="btn btn--primary" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer"><span>View Live Project</span>${icon("arrow")}<span class="sr-only"> ${esc(p.name)} (opens in a new tab)</span></a>` : "";

    return `
      <article class="project reveal" data-tags="${esc(tags)}" aria-labelledby="proj-${i}">
        <div class="project__info">
          <div class="project__top"><span class="project__index">${index}</span><span class="project__cat">${esc(p.category)}</span></div>
          <h3 class="project__name" id="proj-${i}">${esc(p.name)}</h3>
          <p class="project__desc">${esc(p.description)}</p>
          ${tech}
          ${live || github ? `<div class="project__actions">${live}${github}</div>` : ""}
          ${p.note ? `<p class="project__note">${icon("graduation")}${esc(p.note)}</p>` : ""}
        </div>
        ${previewMarkup(p, i)}
      </article>`;
  }

  function renderProjects() {
    const list = $("#projectList");
    if (!list) return;
    list.innerHTML = CONFIG.projects.map(projectMarkup).join("");
  }

  /* Live website screenshots (WordPress mShots). The first request for a site
     can return a "generating" image; we retry a few times until the real one arrives. */
  function initShots() {
    const imgs = $$("img[data-site]");
    if (!imgs.length) return;
    const done = (img) => img.closest(".preview")?.classList.add("has-shot");
    const giveUp = (img) => { done(img); img.remove(); };
    const load = (img, provider = 0, attempt = 0) => {
      if (provider >= SHOT_PROVIDERS.length) { giveUp(img); return; }
      const next = () => load(img, provider + 1, 0);
      const timer = setTimeout(next, 15000); // provider too slow: move on
      img.onload = () => {
        clearTimeout(timer);
        if (img.naturalWidth >= 800) { img.classList.add("is-ready"); done(img); }
        else if (provider === 0 && attempt < 3) setTimeout(() => load(img, 0, attempt + 1), 3500); // mShots "generating" image
        else next();
      };
      img.onerror = () => { clearTimeout(timer); next(); };
      img.src = SHOT_PROVIDERS[provider](img.dataset.site) + (attempt ? `&r=${attempt}` : "");
    };
    if (!("IntersectionObserver" in window)) { imgs.forEach((i) => load(i)); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { load(e.target); io.unobserve(e.target); } });
    }, { rootMargin: "600px 0px" });
    imgs.forEach((i) => io.observe(i));
  }

  /* ---------------------------------------------------------------- Filters */
  function renderFilters() {
    const wrap = $("#filters");
    if (!wrap) return;
    const counts = new Map();
    CONFIG.projects.forEach((p) => (p.tags || []).forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));
    if (counts.size < 2) { wrap.remove(); return; }
    const btn = (label, value, count, pressed) =>
      `<button type="button" class="filter-btn" data-filter="${esc(value)}" aria-pressed="${pressed}">${esc(label)}<sup>${count}</sup></button>`;
    wrap.innerHTML = `<span class="filters__pill" aria-hidden="true"></span>` +
      btn("All", "*", CONFIG.projects.length, true) +
      Array.from(counts.entries()).map(([t, c]) => btn(t, t, c, false)).join("");

    const pill = $(".filters__pill", wrap);
    const movePill = () => {
      const active = $('.filter-btn[aria-pressed="true"]', wrap);
      if (!active) return;
      pill.style.width = active.offsetWidth + "px";
      pill.style.height = active.offsetHeight + "px";
      pill.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
    };
    requestAnimationFrame(movePill);
    window.addEventListener("resize", movePill);
    document.fonts?.ready.then(movePill);

    wrap.addEventListener("click", (e) => {
      const b = e.target.closest(".filter-btn");
      if (!b || b.getAttribute("aria-pressed") === "true") return;
      $$(".filter-btn", wrap).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      movePill();
      applyFilter(b.dataset.filter);
    });
  }

  let filterTimer;
  function applyFilter(value) {
    const items = $$("#projectList .project");
    const match = (el) => value === "*" || el.dataset.tags.split("|").includes(value);
    clearTimeout(filterTimer);
    items.forEach((el) => { if (!match(el)) el.classList.add("is-filtering-out"); });
    filterTimer = setTimeout(() => {
      let visible = 0;
      items.forEach((el) => {
        if (match(el)) {
          visible++;
          el.hidden = false;
          el.classList.add("is-filtering-out", "is-in");
          void el.offsetWidth;
          el.classList.remove("is-filtering-out");
        } else el.hidden = true;
      });
      const empty = $("#filtersEmpty");
      if (empty) empty.hidden = visible > 0;
    }, reducedMotion ? 0 : 320);
  }

  /* ---------------------------------------------------------------- Render: more work */
  function renderMoreWork() {
    const list = $("#moreWork");
    if (!list) return;
    const items = CONFIG.moreProjects || [];
    if (!items.length) {
      list.innerHTML = `
        <li class="more-work__empty">
          ${icon("layers")}
          <span>More client websites, WordPress builds, university and software projects will be added here soon.
          Meanwhile, see my code on <a href="https://github.com/aari-hack" target="_blank" rel="noopener noreferrer">GitHub</a>
          or <a href="#contact">ask me about specific work</a>.</span>
        </li>`;
      return;
    }
    list.innerHTML = items.map((p) => {
      const body = `
        <span>
          <span class="more-item__name">${esc(p.name)}</span>
          ${p.description ? `<span class="more-item__desc">${esc(p.description)}</span>` : ""}
        </span>
        <span class="more-item__cat">${esc(p.category || "")}</span>`;
      const gh = p.github ? `<a class="more-item__status" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">${icon("github")} GitHub</a>` : "";
      if (p.url) {
        return `<li class="more-item"><a class="more-item__inner" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${body}<span class="more-item__arrow">${icon("arrow")}</span><span class="sr-only">(opens in a new tab)</span></a>${gh ? `<div class="more-item__extra">${gh}</div>` : ""}</li>`;
      }
      return `<li class="more-item"><div class="more-item__inner">${body}${gh || '<span class="more-item__status">Link coming soon</span>'}</div></li>`;
    }).join("");
  }

  /* ---------------------------------------------------------------- Render: journey */
  function renderJourney() {
    const list = $("#timeline");
    if (!list) return;
    list.innerHTML = CONFIG.journey.map((j, n) => `
      <li class="timeline__item reveal${j.highlight ? " is-highlight" : ""}" style="--d:${(n % 3) * 0.05}s">
        <span class="timeline__icon">${icon(j.icon || "code")}</span>
        <div class="timeline__content">
          <p class="timeline__type">${esc(j.type)}${j.period ? ` <span>· ${esc(j.period)}</span>` : ""}</p>
          <h3 class="timeline__title">${esc(j.title)}${j.org ? ` <span class="timeline__org">at ${esc(j.org)}</span>` : ""}</h3>
          ${j.description ? `<p class="timeline__desc">${esc(j.description)}</p>` : ""}
          ${j.tags && j.tags.length ? `<ul class="timeline__tags">${j.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
          ${j.link ? `<a class="timeline__link" href="${esc(j.link)}" target="_blank" rel="noopener noreferrer">${icon(j.linkIcon || "globe")}${esc(j.linkLabel || "Visit website")}${icon("arrow")}<span class="sr-only"> (opens in a new tab)</span></a>` : ""}
        </div>
      </li>`).join("");
  }

  function renderEducation() {
    const list = $("#education");
    if (!list) return;
    list.innerHTML = (CONFIG.education || []).map((e) => `
      <li>
        <h3>${esc(e.degree)}</h3>
        <p class="education__school">${esc(e.school)}</p>
        <p class="education__meta"><span>${esc(e.period)}</span>${e.status ? `<span class="education__status"><span class="status-dot" aria-hidden="true"></span>${esc(e.status)}</span>` : ""}</p>
      </li>`).join("");
  }

  function renderRecognition() {
    const list = $("#recognition");
    if (!list) return;
    list.innerHTML = (CONFIG.recognition || []).map((r) => `
      <li>
        ${r.year ? `<span class="recognition__year">${esc(r.year)}</span>` : `<span class="recognition__badge">${icon(r.icon || "award")}</span>`}
        <div><h3>${esc(r.title)}</h3>${r.org ? `<p>${esc(r.org)}</p>` : ""}</div>
      </li>`).join("");
  }

  function renderExtraLinks() {
    const url = CONFIG.links && CONFIG.links.behance;
    if (!url) return;
    const slot = $("[data-behance-slot]");
    if (slot) {
      slot.hidden = false;
      slot.innerHTML = `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer"><span class="contact__icon">${icon("behance")}</span><span><small class="label">Behance</small>Design portfolio</span><span class="sr-only">(opens in a new tab)</span></a>`;
    }
    const foot = $("[data-behance-footer]");
    if (foot) {
      foot.hidden = false;
      foot.innerHTML = `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="Behance design portfolio (opens in a new tab)">${icon("behance")}</a>`;
    }
  }

  /* ---------------------------------------------------------------- Loader */
  function initLoader() {
    const typed = $("#loaderTyped"), pct = $("#loaderPct");
    if (!typed || !pct) return;
    const lines = ["booting portfolio", "loading modules", "compiling ui", "ready"];
    let li = 0;
    const lineTimer = setInterval(() => {
      li++;
      if (li >= lines.length) { clearInterval(lineTimer); return; }
      typed.textContent = lines[li];
    }, 330);
    const start = performance.now(), dur = 1200;
    const tick = (t) => {
      const k = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - k, 3);
      pct.textContent = String(Math.round(eased * 100)).padStart(2, "0") + "%";
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------------------------------------------------------------- Theme (dark / light) */
  function initTheme() {
    const btn = $("#themeToggle");
    if (!btn) return;
    const meta = $('meta[name="theme-color"]');
    const current = () => root.dataset.theme || "dark";
    const sync = () => {
      const light = current() === "light";
      btn.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
      btn.setAttribute("aria-pressed", String(light));
      if (meta) meta.setAttribute("content", light ? "#f6f7f9" : "#0a0c10");
    };
    sync();
    btn.addEventListener("click", () => {
      const next = current() === "light" ? "dark" : "light";
      root.classList.add("theme-switching");
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch { /* storage unavailable */ }
      sync();
      setTimeout(() => root.classList.remove("theme-switching"), 500);
    });
  }

  /* ---------------------------------------------------------------- Split headings into words */
  function initSplit() {
    $$(".split").forEach((el) => {
      const words = el.textContent.trim().split(/\s+/);
      el.setAttribute("aria-label", el.textContent.trim());
      el.innerHTML = words
        .map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${esc(w)}</span></span>`)
        .join(" ");
      el.classList.add("reveal");
    });
  }

  function initStagger() {
    $$(".stagger").forEach((list) => {
      Array.from(list.children).forEach((c, i) => c.style.setProperty("--i", i));
      if (!list.classList.contains("reveal") && !list.closest(".reveal")) list.classList.add("reveal");
    });
  }

  /* ---------------------------------------------------------------- Header + active nav + progress */
  function initHeader() {
    const header = $("#siteHeader");
    const bar = $("#progressBar");
    let ticking = false;
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
      if (bar) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      }
      ticking = false;
    };
    onScroll();
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

    const links = $$(".nav__link, .mobile-menu__list a");
    const navIds = new Set(links.map((a) => a.getAttribute("href").slice(1)));
    const setActive = (id) => links.forEach((a) => {
      const on = a.getAttribute("href") === `#${id}`;
      a.classList.toggle("is-active", on);
      on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
    });
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        let el = e.target;
        while (el && !navIds.has(el.id)) el = el.previousElementSibling;
        if (el) setActive(el.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach((s) => io.observe(s));
  }

  /* ---------------------------------------------------------------- Mobile menu */
  function initMenu() {
    const toggle = $("#menuToggle");
    const menu = $("#mobileMenu");
    const main = $("#main");
    if (!toggle || !menu) return;
    const setOpen = (open) => {
      root.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.setAttribute("aria-hidden", String(!open));
      if (main) main.inert = open;
      if (open) setTimeout(() => $("a", menu)?.focus({ preventScroll: true }), 250);
    };
    toggle.addEventListener("click", () => setOpen(!root.classList.contains("menu-open")));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (!root.classList.contains("menu-open")) return;
      if (e.key === "Escape") { setOpen(false); toggle.focus(); }
      if (e.key === "Tab") {
        const f = [toggle, ...$$("a", menu)];
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.matchMedia("(min-width: 1025px)").addEventListener("change", (m) => { if (m.matches) setOpen(false); });
  }

  /* ---------------------------------------------------------------- Reveal on scroll */
  function initReveal() {
    const els = $$(".reveal, .timeline");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    els.forEach((el) => io.observe(el));
  }

  /* ---------------------------------------------------------------- Hero */
  function initHero() {
    const hero = $(".hero");
    const frame = $(".portrait__frame");
    const img = $(".portrait__frame img");
    if (frame) {
      const setScan = () => frame.style.setProperty("--scan-w", frame.offsetWidth + "px");
      setScan(); window.addEventListener("resize", setScan);
    }

    // Rotating words
    const rot = $("#rotator");
    if (rot) {
      const words = rot.dataset.words.split("|");
      let i = 0;
      setInterval(() => {
        rot.classList.add("is-out");
        setTimeout(() => {
          i = (i + 1) % words.length;
          rot.textContent = words[i];
          rot.classList.remove("is-out");
          rot.classList.add("is-in-from");
          void rot.offsetWidth;
          rot.classList.remove("is-in-from");
        }, 380);
      }, 2600);
    }

    if (!hero || !img || !finePointer || reducedMotion) return;
    const ghost = $(".hero__ghost");
    let raf = null, mx = 0, my = 0;
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        hero.style.setProperty("--mx", mx + "px");
        hero.style.setProperty("--my", my + "px");
        img.style.setProperty("--px", (-(mx / r.width - 0.5) * 10).toFixed(2) + "px");
        img.style.setProperty("--py", (-(my / r.height - 0.5) * 8).toFixed(2) + "px");
        if (ghost) ghost.style.setProperty("--gx", ((mx / r.width - 0.5) * 30).toFixed(2) + "px");
        raf = null;
      });
    });
    hero.addEventListener("pointerleave", () => { img.style.setProperty("--px", "0px"); img.style.setProperty("--py", "0px"); });
  }

  /* ---------------------------------------------------------------- Cursor */
  function initCursor() {
    if (!finePointer || reducedMotion) return;
    const cursor = $(".cursor"), dot = $(".cursor__dot"), ring = $(".cursor__ring");
    if (!cursor) return;
    root.classList.add("has-cursor");
    let x = -100, y = -100, rx = -100, ry = -100, running = false;
    const loop = () => {
      rx += (x - rx) * 0.2; ry += (y - ry) * 0.2;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      if (Math.abs(x - rx) > 0.1 || Math.abs(y - ry) > 0.1) requestAnimationFrame(loop); else running = false;
    };
    document.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX; y = e.clientY;
      cursor.classList.remove("is-hidden");
      if (!running) { running = true; requestAnimationFrame(loop); }
    }, { passive: true });
    document.addEventListener("pointerleave", () => cursor.classList.add("is-hidden"));
    document.addEventListener("pointerover", (e) => cursor.classList.toggle("is-hover", !!e.target.closest("a, button")));
  }

  /* ---------------------------------------------------------------- Magnetic buttons */
  function initMagnetic() {
    if (!finePointer || reducedMotion) return;
    $$(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });
  }

  /* ---------------------------------------------------------------- Toast, copy, CV */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-visible"), 2600);
  }

  function initCopy() {
    $$("[data-copy]").forEach((btn) => {
      const label = $("span", btn);
      btn.addEventListener("click", async () => {
        const text = btn.dataset.copy;
        try { await navigator.clipboard.writeText(text); }
        catch {
          const ta = document.createElement("textarea");
          ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.appendChild(ta); ta.select();
          try { document.execCommand("copy"); } catch { /* ignore */ }
          ta.remove();
        }
        if (label) { label.textContent = "Copied"; setTimeout(() => (label.textContent = "Copy email"), 1800); }
        toast("Email address copied");
      });
    });
  }

  function initCV() {
    $$("[data-cv]").forEach((a) => {
      a.setAttribute("href", CONFIG.cvPath);
      a.addEventListener("click", async (e) => {
        if (!/^https?:$/.test(location.protocol)) return;
        e.preventDefault();
        try {
          const res = await fetch(CONFIG.cvPath, { method: "HEAD", cache: "no-store" });
          if (res.ok) {
            const tmp = document.createElement("a");
            tmp.href = CONFIG.cvPath; tmp.download = CONFIG.cvPath.split("/").pop();
            document.body.appendChild(tmp); tmp.click(); tmp.remove();
          } else toast("CV will be available here shortly. Please reach out by email.");
        } catch { window.location.href = CONFIG.cvPath; }
      });
    });
  }

  /* ---------------------------------------------------------------- Init */
  renderSkills();
  renderMarquee();
  renderJourney();
  renderProjects();
  renderFilters();
  renderMoreWork();
  renderEducation();
  renderRecognition();
  renderExtraLinks();
  hydrateIcons();
  watchLogoErrors();
  initSplit();
  initStagger();
  initLoader();
  initTheme();
  initHeader();
  initMenu();
  initReveal();
  initHero();
  initShots();
  initCursor();
  initMagnetic();
  initCopy();
  initCV();

  let done = false;
  const markLoaded = () => { if (done) return; done = true; requestAnimationFrame(() => root.classList.add("is-loaded")); };
  const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([Promise.all([fontsReady, new Promise((r) => setTimeout(r, reducedMotion ? 300 : 1350))]), new Promise((r) => setTimeout(r, 2400))]).then(markLoaded);
})();
