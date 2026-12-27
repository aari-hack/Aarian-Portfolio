/* Portfolio content, condensed. Edit words here. */
const SITE = {
  name: "Aarian Kumar", email: "ar5619866@gmail.com",
  words: ["Web applications", "ERP solutions", "AI agents", "Business software"],
  about: [
    ["code", "Build", "Web applications and ERP systems in C#, ASP.NET Core and React."],
    ["bot", "Automate", "AI agents and n8n workflows that retire repetitive work."],
    ["printer", "Brand", "Print and identity through AR. Graphics, the studio I founded over four years ago."]
  ],
  /* the moving tech strip */
  tech: [["Photoshop","photoshop"],["AI Agents","","bot"],["n8n","","n8n"],["C# / .NET","csharp"],["React","react"],["Premiere Pro","premiere"],["Python","python"],["Machine Learning","","brain"],["Illustrator","illustrator"],["SQL","mysql"],["After Effects","aftereffects"],["Java","java"],["WordPress","wordpress"],["Shopify","","cart"]],
  education: ["BS Computer Science", "SZABIST University, Karachi", "2023", "2027", 7, 8],
  recognition: [["2026","Co-Director","ZABEFEST Illustrations Department"],["2025","Outstanding Team Member","ZABEFEST Graphic Design"]],
  skills: [
    ["Development", "Robust back ends, refined interfaces.", [["C# / .NET","csharp"],["ASP.NET Core","dotnetcore"],["Entity Framework","","database"],["PostgreSQL","postgresql"],["SQL / MySQL","mysql"],["React","react"],["JavaScript","javascript"],["Node.js","nodejs"],["Python","python"],["REST APIs","","plug"]]],
    ["AI & Automation", "Intelligence applied to routine work.", [["AI Agents","","bot"],["n8n Workflows","","workflow"],["LLM APIs","","cpu"],["Prompt Engineering","","terminal"]]],
    ["Business & Web", "Daily operations and online storefronts.", [["ERP Systems","","building"],["WordPress","wordpress"],["Shopify","","cart"]]],
    ["Design & Video", "Visual identity, from screen to print.", [["Photoshop","photoshop"],["Illustrator","illustrator"],["Premiere Pro","premiere"],["After Effects","aftereffects"],["CapCut","","capcut"],["Branding & Print","","printer"]]]
  ],
  journey: [
    ["Sep 2026 to Present","Co-Founder","Trioverse.solutions","A tech company delivering design, video editing and digital services."],
    ["Jul 2025 to Present",".NET Developer","GWS Digital Services","Building web applications and REST APIs with ASP.NET Core.","https://gwsdigitalservices.com/"],
    ["Feb 2025 to Present","Graphic Design Trainer","","Mentoring students from fundamentals to real projects."],
    ["4+ years","Founder","AR. Graphics","Print, branding and marketing material under one roof.","https://www.instagram.com/ar.graphics4/"],
    ["Sep 2024 to Oct 2026","Design & Creativity Lead","GDGoC SZABIST Karachi","Led the visual identity of a Google Developer Groups chapter.","https://gdg.community.dev/gdg-on-campus-shaheed-zulfikar-ali-bhutto-institute-of-science-and-technology-karachi-pakistan/"],
    ["Apr 2025 to Jun 2026","Co-Director, Graphic Designer","ZABEFEST","Oversaw the festival's illustrations and visuals."],
    ["Jun 2025 to May 2026","Freelance Graphic Designer","NovaSync Dynamics","Remote design work for an Islamabad-based client."]
  ],
  projects: [
    ["Icon Star","Agricultural business","https://iconstar.com.pk/","iconstar"],
    ["Global Green Stars","Corporate website","https://globalgreenstars.com/","ggs"],
    ["GWS Digital Services","Digital agency","https://gwsdigitalservices.com/","gws"],
    ["GWS The Learning Hub","Education platform","https://gwsthelearninghub.pk/","hub"],
    ["Fair Time Skincare","Shopify store","https://fairtimeskincare.com/","fairtime"],
    ["SSD Raja Rice Mills","Corporate website","https://ssdrajaricemills.com/","rice"],
    ["Online Voting System","Online polling built with ASP.NET MVC and PostgreSQL","","","Web application"],
    ["Car Rental Management System","Complete rental software with a Java Swing interface","","","Desktop application"],
    ["Employee Salary Prediction","Python model trained to predict pay from experience and more","","","AI & machine learning"],
    ["NexHire AI","AI recruitment platform","","","Coming soon"]
  ],
  more: 'A curated selection. <a href="https://github.com/aari-hack" target="_blank" rel="noopener noreferrer">More on GitHub</a>',
  services: [
    ["server","Full-Stack Web Apps","Interface, API and database, engineered as one dependable product."],
    ["building","ERP & Business Software","Stock, sales and records unified, so decisions rest on real numbers."],
    ["bot","AI Agents & Automation","Tireless agents and n8n workflows that take over the routine."],
    ["cart","Websites & E-commerce","WordPress sites and Shopify stores designed to turn visitors into customers."],
    ["printer","Branding & Print","A cohesive identity, from logo to print to on-site installation."],
    ["video","Video Production","Reels, weddings and brand films, shot and edited with intent."]
  ],
  nav: ["About","Skills","Journey","Projects","Services","Contact"],
  links: [
    ["whatsapp","WhatsApp","+92 324 7981580","https://wa.me/923247981580"],
    ["phone","Phone","+92 304 3507250","tel:+923043507250"],
    ["linkedin","LinkedIn","Aarian Kumar","https://www.linkedin.com/in/aarian-kumar-8a821a203/"],
    ["github","GitHub","@aari-hack","https://github.com/aari-hack"],
    ["behance","Behance","Design portfolio","https://www.behance.net/aariankumar"],
    ["instagram","AR. Graphics","@ar.graphics4","https://www.instagram.com/ar.graphics4/"]
  ]
};
const ICONS = {
  n8n: '<circle cx="4" cy="12" r="2.2"/><circle cx="11" cy="12" r="2.2"/><circle cx="20" cy="6" r="2.2"/><circle cx="20" cy="18" r="2.2"/><path d="M6.2 12h2.6M13 11l5-3.7M13 13l5 3.7"/>',
  brain: '<circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="12" cy="4" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="20" r="2"/><circle cx="19" cy="12" r="2"/><path d="m7 7 3.5 4M7 17l3.500-4M7 5.500 10 4.500M7 18.500l3 1M13.500 5.500l4 5M14 12h3M13.500 18.500l4-5"/>',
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
  capcut: '<path d="M21 4l-5 2H5a2 2 0 0 0-2 2v1l18 8M21 20l-5-2H5a2 2 0 0 1-2-2v-1l18-8"/>',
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
const DEV = { java:"java-plain", csharp:"csharp-plain", dotnet:"dot-net-plain", dotnetcore:"dotnetcore-plain", python:"python-plain", react:"react-original", javascript:"javascript-plain", html5:"html5-plain", css3:"css3-plain", nodejs:"nodejs-plain", express:"express-original", mysql:"mysql-original", postgresql:"postgresql-plain", wordpress:"wordpress-plain", figma:"figma-plain", photoshop:"photoshop-plain", illustrator:"illustrator-plain", premiere:"premierepro-plain", aftereffects:"aftereffects-plain" };

/* ---- helpers shared by the three designs ---- */
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ico = n => FILLED[n] ? `<svg class="ico fill" viewBox="0 0 24 24" aria-hidden="true">${FILLED[n]}</svg>` : `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ICONS.code}</svg>`;
const logo = (k, f) => DEV[k] ? `<i class="dev devicon-${DEV[k]}" aria-hidden="true"></i>` : ico(f);
let still = false;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ext = u => /^http/.test(u) ? ' target="_blank" rel="noopener noreferrer"' : "";
const put = (s, html) => { const e = $(s); if (e) e.innerHTML = html; };
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
/* Plays an entrance once when an element scrolls in. Content stays visible without it. */
const enter = (sel, frames, o = {}) => {
  if (calm) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const i = [...e.target.parentNode.children].indexOf(e.target);
    e.target.animate(typeof frames === "function" ? frames(e.target, i) : frames, { duration: 600, easing: "cubic-bezier(.2,.9,.25,1)", fill: "backwards", ...o, delay: (o.delay || 0) + (o.stagger || 0) * (i % (o.wrap || 6)) });
  }), { rootMargin: "0px 0px -6% 0px" });
  $$(sel).forEach(e => io.observe(e));
};
const rotate = (el, swap) => { let i = 0; if (!calm) setInterval(() => { if (still) return; i = (i + 1) % SITE.words.length; swap(el, SITE.words[i]); }, 2600); };
const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 2800); };
const wire = () => { // menu, copy, CV, filters
  const mb = $("#menu"), nav = $("#nav");
  mb.onclick = () => mb.setAttribute("aria-expanded", nav.classList.toggle("open"));
  nav.onclick = e => { if (e.target.closest("a")) { nav.classList.remove("open"); mb.setAttribute("aria-expanded", false); } };
  addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { mb.click(); mb.focus(); } });
  $$("[data-copy]").forEach(b => b.onclick = () => navigator.clipboard.writeText(SITE.email).then(() => toast("Email address copied"), () => toast(SITE.email)));
  /* small preview that follows the pointer over a project box */
  const pk = document.createElement("img"); pk.id = "peek"; pk.alt = ""; document.body.append(pk);
  $$("[data-peek]").forEach(b => {
    b.addEventListener("pointerenter", e => { if (e.pointerType !== "mouse") return; pk.src = `assets/images/${b.dataset.peek}.webp`; pk.classList.add("on"); });
    b.addEventListener("pointermove", e => { const w = pk.offsetWidth, x = e.clientX + 24 + w > innerWidth ? e.clientX - w - 24 : e.clientX + 24; pk.style.transform = `translate(${x}px,${Math.min(innerHeight - pk.offsetHeight - 12, e.clientY + 18)}px) rotate(-2deg)`; });
    b.addEventListener("pointerleave", () => pk.classList.remove("on"));
  });
  /* one switch that stops every looping animation */
  const ps = $("#pause"); ps.onclick = () => { still = !still; document.documentElement.classList.toggle("still", still); ps.setAttribute("aria-pressed", still); ps.textContent = still ? "Play motion" : "Pause motion"; };
  /* moving strips speed up with scroll and settle again */
  let ly = scrollY, v = 0; const strips = () => $$(".strip ul").flatMap(u => u.getAnimations()); let st;
  if (!calm) setInterval(() => { st ||= strips(); v += (Math.min(9, Math.abs(scrollY - ly) / 14) - v) * .25; ly = scrollY; st.forEach(a => a.playbackRate = 1 + v); }, 60);
};
/* money graphics, coloured per design */
const coin = (face, ink) => `<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="28" fill="${face}" stroke="${ink}" stroke-width="3.5"/><circle cx="30" cy="30" r="20.5" fill="none" stroke="${ink}" stroke-width="2"/><path d="M38 23q-2-5-8-5-8 0-8 6t8 6 8 6-8 6q-7 0-8-5M30 13v34" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/></svg>`;
const cash = (face, ink) => `<svg viewBox="0 0 124 62" aria-hidden="true"><rect x="2" y="2" width="120" height="58" rx="7" fill="${face}" stroke="${ink}" stroke-width="3.5"/><path d="M12 22q10 0 10-10h80q0 10 10 10v18q-10 0-10 10H22q0-10-10-10z" fill="none" stroke="${ink}" stroke-width="2"/><circle cx="62" cy="31" r="15" fill="none" stroke="${ink}" stroke-width="2.5"/><path d="M68 26q-1-3-6-3-6 0-6 4t6 4 6 4-6 4q-5 0-6-3M62 19v24" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/></svg>`;
const rain = (n, art) => Array.from({ length: n }, (_, i) => `<i style="left:${(i * 37 + 4) % 97}%;width:${38 + i * 17 % 34}px;animation-duration:${8 + i * 1.7 % 6}s;animation-delay:${-i * 1.9}s">${art[i % art.length]}</i>`).join("");
const tech = () => SITE.tech.map(([t, k, f]) => `<li>${logo(k, f)}${esc(t)}</li>`).join("").repeat(2);
const about = () => SITE.about.map(([i, t, d]) => `<li>${ico(i)}<div><b>${t}</b>${esc(d)}</div></li>`).join("");
const edu = () => { const [d, s, a, b, n, of] = SITE.education; return `<b>${d}</b><span>${s}</span><div class="sem" role="img" aria-label="Semester ${n} of ${of}">${Array.from({ length: of }, (_, i) => `<em class="${i + 1 < n ? "ok" : i + 1 === n ? "now" : ""}"></em>`).join("")}</div><div class="yrs"><small>${a}</small><small>Semester ${n} of ${of}</small><small>${b}</small></div>`; };
/* headings: letters move on a loop, screen readers get the plain text */
const kinetic = () => $$("h2").forEach(h => { const t = h.textContent.trim(); let k = 0; h.innerHTML = `<span class="sr">${esc(t)}</span><span aria-hidden="true">${t.split(" ").map(w => `<span class="wd">${[...w].map(l => `<i style="--k:${k++}">${esc(l)}</i>`).join("")}</span>`).join(" ")}</span>`; });
/* loops outside the screen rest, so phones stay smooth */
const rest = () => { const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("off", !e.isIntersecting)), { rootMargin: "80px" }); $$("main>*").forEach(s => io.observe(s)); };
const note = () => { const f = $("#msg"); $("#send").onclick = () => {
  const m = f.value.trim();
  if (!m) { toast("Write a note first."); return f.focus(); }
  // shortcut: the visitor sends the note from their own WhatsApp, so it is not anonymous; use a form service if that is needed
  window.open(SITE.links[0][3] + "?text=" + encodeURIComponent(m), "_blank", "noopener"); toast("WhatsApp is opening with your note."); }; };
