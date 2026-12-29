// Add verified public profile URLs here. Leave a value empty until you have the exact link.
const PROFILE_LINKS = {
  linkedin: "https://www.linkedin.com/in/muhammadsherjeelkahut/",
  instagram: "https://www.instagram.com/msherjeelkahut/",
  github: "https://github.com/msk0204"
};

// Optional: set the Roze Pakistan Instagram post's direct URL when available.
const FEATURE_URL = "https://www.instagram.com/p/DhfnrE4TBA9/";

document.getElementById("year").textContent = new Date().getFullYear();

// Use a real portrait at assets/profile.jpg. If absent, the designed monogram placeholder remains.
const portrait = document.getElementById("profile-image");
portrait.addEventListener("load", () => {
  document.getElementById("portrait-placeholder").style.display = "none";
});

document.querySelectorAll("[data-link]").forEach((link) => {
  const key = link.dataset.link;
  const url = PROFILE_LINKS[key];
  if (url && /^https:\/\/(www\.)?/.test(url)) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Add your verified " + key + " URL in script.js before publishing.");
    });
  }
});

document.querySelectorAll(".media-feature").forEach((feature) => {
  if (FEATURE_URL && /^https:\/\//.test(FEATURE_URL)) {
    feature.style.cursor = "pointer";
    feature.tabIndex = 0;
    feature.setAttribute("role", "link");
    feature.addEventListener("click", () => window.open(FEATURE_URL, "_blank", "noopener"));
    feature.addEventListener("keydown", (event) => {
      if (event.key === "Enter") window.open(FEATURE_URL, "_blank", "noopener");
    });
  }
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const progress = document.querySelector(".scroll-progress");
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + "%";
}, { passive: true });

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));


// Certificate archive: metadata and links are generated from the uploaded files.
const CERTIFICATES = [{"title":"Diploma in python for beginners","provider":"Alison","category":"Alison","preview":"assets/certificates/previews/01-020525.jpg","file":"assets/certificates/originals/01-020525.png","format":"IMAGE"},{"title":"How to Build 11 GPT Apps with No-Code","provider":"Alison","category":"Alison","preview":"assets/certificates/previews/02-170525-photoroom.jpg","file":"assets/certificates/originals/02-170525-photoroom.png","format":"IMAGE"},{"title":"Diploma in Cyber Security","provider":"Alison","category":"Alison","preview":"assets/certificates/previews/03-170525.jpg","file":"assets/certificates/originals/03-170525.png","format":"IMAGE"},{"title":"Starting a Faceless Youtube Channel Using Chatgpt, Capcut & Voiceover AI","provider":"Alison","category":"Alison","preview":"assets/certificates/previews/04-200625.jpg","file":"assets/certificates/originals/04-200625.png","format":"IMAGE"},{"title":"Diploma in Ethical Hacking","provider":"Alison","category":"Alison","preview":"assets/certificates/previews/05-220525.jpg","file":"assets/certificates/originals/05-220525.png","format":"IMAGE"},{"title":"Intoduction to Python","provider":"Alison","category":"Alison","preview":"assets/certificates/previews/06-add-a-subheading-1-wwww-1.jpg","file":"assets/certificates/originals/06-add-a-subheading-1-wwww-1.jpg","format":"IMAGE"},{"title":"Runge-Kutta Method in Python & MATLAB","provider":"Alison","category":"Alison","preview":"assets/certificates/previews/07-hjhjhjg-1.jpg","file":"assets/certificates/originals/07-hjhjhjg-1.png","format":"IMAGE"},{"title":"SEO (Search Engine Optimization)","provider":"DigiSkills","category":"DigiSkills","preview":"assets/certificates/previews/08-dstp-certificate-avy4vz3mk.jpg","file":"assets/certificates/originals/08-dstp-certificate-avy4vz3mk.pdf","format":"PDF"},{"title":"Digital Marketing","provider":"DigiSkills","category":"DigiSkills","preview":"assets/certificates/previews/09-dstp-certificate-digital-marketing.jpg","file":"assets/certificates/originals/09-dstp-certificate-digital-marketing.pdf","format":"PDF"},{"title":"E-Commerce Management","provider":"DigiSkills","category":"DigiSkills","preview":"assets/certificates/previews/10-dstp-certificate-e-commerce-management.jpg","file":"assets/certificates/originals/10-dstp-certificate-e-commerce-management.pdf","format":"PDF"},{"title":"Freelancing","provider":"DigiSkills","category":"DigiSkills","preview":"assets/certificates/previews/11-dstp-certificate-yjrv5s9mk.jpg","file":"assets/certificates/originals/11-dstp-certificate-yjrv5s9mk.pdf","format":"PDF"},{"title":"Elements of AI","provider":"Elements of AI","category":"AI & Technology","preview":"assets/certificates/previews/12-certificate-elements-of-ai.jpg","file":"assets/certificates/originals/12-certificate-elements-of-ai.png","format":"IMAGE"},{"title":"AI for Startups","provider":"Google Cloud","category":"Cloud & Technology","preview":"assets/certificates/previews/13-nnn.jpg","file":"assets/certificates/originals/13-nnn.png","format":"IMAGE"},{"title":"0e74fb3d 43c4 4721 a42e 792c2ae98745","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/14-0e74fb3d-43c4-4721-a42e-792c2ae98745.jpg","file":"assets/certificates/originals/14-0e74fb3d-43c4-4721-a42e-792c2ae98745.png","format":"IMAGE"},{"title":"2035c88e 5c5d 449f a535 b400f9c01e4e","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/15-2035c88e-5c5d-449f-a535-b400f9c01e4e.jpg","file":"assets/certificates/originals/15-2035c88e-5c5d-449f-a535-b400f9c01e4e.png","format":"IMAGE"},{"title":"248213a6 d192 4f0c b2e9 4a08ff59b6ac","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/16-248213a6-d192-4f0c-b2e9-4a08ff59b6ac.jpg","file":"assets/certificates/originals/16-248213a6-d192-4f0c-b2e9-4a08ff59b6ac.png","format":"IMAGE"},{"title":"3095e07e 9169 4717 ae73 b2cd10f7a97b","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/17-3095e07e-9169-4717-ae73-b2cd10f7a97b.jpg","file":"assets/certificates/originals/17-3095e07e-9169-4717-ae73-b2cd10f7a97b.png","format":"IMAGE"},{"title":"69087281 e4f0 40f8 b081 a86ed896deff","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/18-69087281-e4f0-40f8-b081-a86ed896deff.jpg","file":"assets/certificates/originals/18-69087281-e4f0-40f8-b081-a86ed896deff.png","format":"IMAGE"},{"title":"856ec00f 743f 4686 b2eb ed9c5758cb54","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/19-856ec00f-743f-4686-b2eb-ed9c5758cb54.jpg","file":"assets/certificates/originals/19-856ec00f-743f-4686-b2eb-ed9c5758cb54.png","format":"IMAGE"},{"title":"deef3aca 22c3 4beb 8251 fd9d0fbad768","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/20-deef3aca-22c3-4beb-8251-fd9d0fbad768.jpg","file":"assets/certificates/originals/20-deef3aca-22c3-4beb-8251-fd9d0fbad768.png","format":"IMAGE"},{"title":"e970f595 9046 4c7c af6d 5531bb13e6fa","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/21-e970f595-9046-4c7c-af6d-5531bb13e6fa.jpg","file":"assets/certificates/originals/21-e970f595-9046-4c7c-af6d-5531bb13e6fa.png","format":"IMAGE"},{"title":"transcript","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/22-transcript.jpg","file":"assets/certificates/originals/22-transcript.pdf","format":"PDF"},{"title":"3D Printing","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/23-3d-printing.jpg","file":"assets/certificates/originals/23-3d-printing.pdf","format":"PDF"},{"title":"Agile Project Management","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/24-agile-project-management.jpg","file":"assets/certificates/originals/24-agile-project-management.pdf","format":"PDF"},{"title":"AI for Beginners","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/25-ai-for-beginners.jpg","file":"assets/certificates/originals/25-ai-for-beginners.pdf","format":"PDF"},{"title":"Basics of Finance","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/26-basics-of-finance.jpg","file":"assets/certificates/originals/26-basics-of-finance.pdf","format":"PDF"},{"title":"Business Communications","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/27-business-communications.jpg","file":"assets/certificates/originals/27-business-communications.pdf","format":"PDF"},{"title":"Business Email","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/28-business-email.jpg","file":"assets/certificates/originals/28-business-email.pdf","format":"PDF"},{"title":"Cash Flow","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/29-cash-flow.jpg","file":"assets/certificates/originals/29-cash-flow.pdf","format":"PDF"},{"title":"certificate","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/30-certificate.jpg","file":"assets/certificates/originals/30-certificate.png","format":"IMAGE"},{"title":"Circular Economy","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/31-circular-economy.jpg","file":"assets/certificates/originals/31-circular-economy.pdf","format":"PDF"},{"title":"Critical Thinking in the AI Era","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/32-critical-thinking-in-the-ai-era.jpg","file":"assets/certificates/originals/32-critical-thinking-in-the-ai-era.pdf","format":"PDF"},{"title":"Customer Experience (CX) for Business Success","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/33-customer-experience-cx-for-business-success.jpg","file":"assets/certificates/originals/33-customer-experience-cx-for-business-success.pdf","format":"PDF"},{"title":"Customer Relationship Management","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/34-customer-relationship-management.jpg","file":"assets/certificates/originals/34-customer-relationship-management.pdf","format":"PDF"},{"title":"Data Science & Analytics","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/35-data-science-analytics.jpg","file":"assets/certificates/originals/35-data-science-analytics.pdf","format":"PDF"},{"title":"Design Thinking","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/36-design-thinking.jpg","file":"assets/certificates/originals/36-design-thinking.pdf","format":"PDF"},{"title":"Effective Business Websites","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/37-effective-business-websites.jpg","file":"assets/certificates/originals/37-effective-business-websites.pdf","format":"PDF"},{"title":"Effective Leadership","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/38-effective-leadership.jpg","file":"assets/certificates/originals/38-effective-leadership.pdf","format":"PDF"},{"title":"Effective Presentations","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/39-effective-presentations.jpg","file":"assets/certificates/originals/39-effective-presentations.pdf","format":"PDF"},{"title":"Finding Funding","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/40-finding-funding.jpg","file":"assets/certificates/originals/40-finding-funding.pdf","format":"PDF"},{"title":"Growth Engine for Your Business","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/41-growth-engine-for-your-business.jpg","file":"assets/certificates/originals/41-growth-engine-for-your-business.pdf","format":"PDF"},{"title":"Introduction to Cybersecurity Awareness","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/42-introduction-to-cybersecurity-awareness.jpg","file":"assets/certificates/originals/42-introduction-to-cybersecurity-awareness.pdf","format":"PDF"},{"title":"Introduction to Digital Business Skills","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/43-introduction-to-digital-business-skills.jpg","file":"assets/certificates/originals/43-introduction-to-digital-business-skills.pdf","format":"PDF"},{"title":"Inventory Management","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/44-inventory-management.jpg","file":"assets/certificates/originals/44-inventory-management.pdf","format":"PDF"},{"title":"IT for Business Success","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/45-it-for-business-success.jpg","file":"assets/certificates/originals/45-it-for-business-success.pdf","format":"PDF"},{"title":"Marketing Benefits vs. Features","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/46-marketing-benefits-vs-features.jpg","file":"assets/certificates/originals/46-marketing-benefits-vs-features.pdf","format":"PDF"},{"title":"Presenting Data","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/47-presenting-data.jpg","file":"assets/certificates/originals/47-presenting-data.pdf","format":"PDF"},{"title":"Professional Networking for Career Growth","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/48-professional-networking-for-career-growth.jpg","file":"assets/certificates/originals/48-professional-networking-for-career-growth.pdf","format":"PDF"},{"title":"Profit and Loss","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/49-profit-and-loss.jpg","file":"assets/certificates/originals/49-profit-and-loss.pdf","format":"PDF"},{"title":"Resume Writing and Job Interviewing","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/50-resume-writing-and-job-interviewing.jpg","file":"assets/certificates/originals/50-resume-writing-and-job-interviewing.pdf","format":"PDF"},{"title":"Sales Forecasting","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/51-sales-forecasting.jpg","file":"assets/certificates/originals/51-sales-forecasting.pdf","format":"PDF"},{"title":"Selling Online","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/52-selling-online.jpg","file":"assets/certificates/originals/52-selling-online.pdf","format":"PDF"},{"title":"Setting Prices","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/53-setting-prices.jpg","file":"assets/certificates/originals/53-setting-prices.pdf","format":"PDF"},{"title":"Social Entrepreneurship","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/54-social-entrepreneurship.jpg","file":"assets/certificates/originals/54-social-entrepreneurship.pdf","format":"PDF"},{"title":"Social Media Marketing","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/55-social-media-marketing.jpg","file":"assets/certificates/originals/55-social-media-marketing.pdf","format":"PDF"},{"title":"Strategic Planning","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/56-strategic-planning.jpg","file":"assets/certificates/originals/56-strategic-planning.pdf","format":"PDF"},{"title":"Success Mindset","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/57-success-mindset.jpg","file":"assets/certificates/originals/57-success-mindset.pdf","format":"PDF"},{"title":"The Art of Sales Fundamentals of Selling","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/58-the-art-of-sales-fundamentals-of-selling.jpg","file":"assets/certificates/originals/58-the-art-of-sales-fundamentals-of-selling.pdf","format":"PDF"},{"title":"Unique Value Proposition","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/59-unique-value-proposition.jpg","file":"assets/certificates/originals/59-unique-value-proposition.pdf","format":"PDF"},{"title":"Your Target Audience","provider":"HP LIFE","category":"HP LIFE","preview":"assets/certificates/previews/60-your-target-audience.jpg","file":"assets/certificates/originals/60-your-target-audience.pdf","format":"PDF"},{"title":"image c19e70","provider":"image_c19e70.jpg","category":"Other","preview":"assets/certificates/previews/61-image-c19e70.jpg","file":"assets/certificates/originals/61-image-c19e70.jpg","format":"IMAGE"},{"title":"Screenshot 2025 10 17 113600","provider":"Microsoft","category":"Technology","preview":"assets/certificates/previews/62-screenshot-2025-10-17-113600.jpg","file":"assets/certificates/originals/62-screenshot-2025-10-17-113600.png","format":"IMAGE"},{"title":"eyJuYW1lIjoiTXVoYW1tYWQgU2hlcmplZWwgS2FodXQiLCJjb3Vyc2UiOiJmaXJzdG5pZ2h0LW1jIn0=","provider":"Minecraft Education","category":"Digital Learning","preview":"assets/certificates/previews/63-eyjuyw1lijoitxvoyw1tywqgu2hlcmplzwwgs2fodxqilcjjb3vyc2uioijmaxjzdg5pz2h0lw1jin0.jpg","file":"assets/certificates/originals/63-eyjuyw1lijoitxvoyw1tywqgu2hlcmplzwwgs2fodxqilcjjb3vyc2uioijmaxjzdg5pz2h0lw1jin0.jpg","format":"IMAGE"},{"title":"eyJuYW1lIjoiTXVoYW1tYWQgU2hlcmplZWwgS2FodXQiLCJjb3Vyc2UiOiJnZW5lcmF0aW9uLWFpIn0=","provider":"Minecraft Education","category":"Digital Learning","preview":"assets/certificates/previews/64-eyjuyw1lijoitxvoyw1tywqgu2hlcmplzwwgs2fodxqilcjjb3vyc2uioijnzw5lcmf0aw9ulwfpin0.jpg","file":"assets/certificates/originals/64-eyjuyw1lijoitxvoyw1tywqgu2hlcmplzwwgs2fodxqilcjjb3vyc2uioijnzw5lcmf0aw9ulwfpin0.jpg","format":"IMAGE"},{"title":"eyJuYW1lIjoiTXVoYW1tYWQgU2hlcmplZWwgS2FodXQiLCJjb3Vyc2UiOiJzaG93LW11c3QtZ28tb24ifQ==","provider":"Minecraft Education","category":"Digital Learning","preview":"assets/certificates/previews/65-eyjuyw1lijoitxvoyw1tywqgu2hlcmplzwwgs2fodxqilcjjb3vyc2uioijzag93lw11c3qtz28tb24i.jpg","file":"assets/certificates/originals/65-eyjuyw1lijoitxvoyw1tywqgu2hlcmplzwwgs2fodxqilcjjb3vyc2uioijzag93lw11c3qtz28tb24i.jpg","format":"IMAGE"},{"title":"mine","provider":"Minecraft Education","category":"Digital Learning","preview":"assets/certificates/previews/66-mine.jpg","file":"assets/certificates/originals/66-mine.pdf","format":"PDF"},{"title":"AI for Business Professionals page 0001","provider":"Other certificates","category":"Other","preview":"assets/certificates/previews/67-ai-for-business-professionals-page-0001.jpg","file":"assets/certificates/originals/67-ai-for-business-professionals-page-0001.jpg","format":"IMAGE"},{"title":"ccc","provider":"Other certificates","category":"Other","preview":"assets/certificates/previews/68-ccc.jpg","file":"assets/certificates/originals/68-ccc.png","format":"IMAGE"},{"title":"ggggg","provider":"Other certificates","category":"Other","preview":"assets/certificates/previews/69-ggggg.jpg","file":"assets/certificates/originals/69-ggggg.png","format":"IMAGE"},{"title":"ibm","provider":"Other certificates","category":"Other","preview":"assets/certificates/previews/70-ibm.jpg","file":"assets/certificates/originals/70-ibm.png","format":"IMAGE"},{"title":"Muhammad Sherjeel Kahut","provider":"Other certificates","category":"Other","preview":"assets/certificates/previews/71-muhammad-sherjeel-kahut.jpg","file":"assets/certificates/originals/71-muhammad-sherjeel-kahut.png","format":"IMAGE"},{"title":"Issued June 4, 2022","provider":"W3Schools","category":"Web Development","preview":"assets/certificates/previews/72-issued-june-4-2022.jpg","file":"assets/certificates/originals/72-issued-june-4-2022.png","format":"IMAGE"},{"title":"Muhammad Sherjeel Kahut (1)","provider":"W3Schools","category":"Web Development","preview":"assets/certificates/previews/73-muhammad-sherjeel-kahut-1.jpg","file":"assets/certificates/originals/73-muhammad-sherjeel-kahut-1.png","format":"IMAGE"}];

const certificateGrid = document.getElementById("certificate-grid");
const certificateFilter = document.getElementById("certificate-filter");
const certificateSearch = document.getElementById("certificate-search");

if (certificateGrid && certificateFilter && certificateSearch) {
  [...new Set(CERTIFICATES.map(item => item.provider))].sort().forEach(provider => {
    const option = document.createElement("option");
    option.value = provider;
    option.textContent = provider;
    certificateFilter.appendChild(option);
  });

  const renderCertificates = () => {
    const query = certificateSearch.value.trim().toLowerCase();
    const provider = certificateFilter.value;
    const filtered = CERTIFICATES.filter(item => {
      const matchesProvider = provider === "all" || item.provider === provider;
      const haystack = (item.title + " " + item.provider + " " + item.category).toLowerCase();
      return matchesProvider && haystack.includes(query);
    });
    certificateGrid.replaceChildren();
    if (!filtered.length) {
      const empty = document.createElement("p");
      empty.className = "certificate-empty";
      empty.textContent = "No matching records. Try another search or provider.";
      certificateGrid.appendChild(empty);
      return;
    }
    filtered.forEach(item => {
      const card = document.createElement("a");
      card.className = "certificate-card";
      card.href = item.file;
      card.target = "_blank";
      card.rel = "noopener";
      card.setAttribute("aria-label", "Open original " + item.title + " from " + item.provider);
      const image = document.createElement("img");
      image.src = item.preview;
      image.alt = "Preview of " + item.title;
      image.loading = "lazy";
      const details = document.createElement("span");
      details.className = "certificate-details";
      const providerLabel = document.createElement("span");
      providerLabel.className = "certificate-provider";
      providerLabel.textContent = item.provider + " · " + item.format;
      const title = document.createElement("strong");
      title.textContent = item.title;
      const openLabel = document.createElement("span");
      openLabel.className = "certificate-open";
      openLabel.textContent = "OPEN ORIGINAL ↗";
      details.append(providerLabel, title, openLabel);
      card.append(image, details);
      certificateGrid.appendChild(card);
    });
  };
  certificateFilter.addEventListener("change", renderCertificates);
  certificateSearch.addEventListener("input", renderCertificates);
  renderCertificates();
}
