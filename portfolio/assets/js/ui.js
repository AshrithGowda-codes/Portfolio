const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" }
];

export const renderNav = (handlers = {}) => {
  const header = document.createElement("header");
  const nav = document.createElement("nav");
  nav.className = "nav";

  const brand = document.createElement("a");
  brand.href = "#/";
  brand.className = "brand";
  brand.innerHTML = `
    <span class="brand__mark">AG</span>
    <span>G Ashrith Gowda</span>
  `;
  brand.addEventListener("click", (e) => {
    e.preventDefault();
    handlers.onNavigate?.("/");
  });

  const links = document.createElement("div");
  links.className = "nav__links";

  navItems.forEach((item) => {
    const anchor = document.createElement("a");
    anchor.className = "nav__link";
    anchor.href = `#${item.path}`;
    anchor.dataset.path = item.path;
    anchor.textContent = item.label;
    anchor.addEventListener("click", (event) => {
      event.preventDefault();
      handlers.onNavigate?.(item.path);
    });
    links.append(anchor);
  });

  const themeToggle = document.createElement("button");
  themeToggle.type = "button";
  themeToggle.className = "theme-toggle";
  themeToggle.dataset.role = "theme-toggle";
  themeToggle.textContent = "Light";
  themeToggle.addEventListener("click", () => handlers.onToggleTheme?.());

  links.append(themeToggle);

  nav.append(brand, links);
  header.append(nav);
  return header;
};

export const updateNavActive = (navEl, path) => {
  if (!navEl) return;
  const links = navEl.querySelectorAll(".nav__link");
  links.forEach((link) => {
    if (link.dataset.path === path) {
      link.classList.add("is-active");
    } else {
      link.classList.remove("is-active");
    }
  });
};

export const createHomeSection = (data, handlers = {}) => {
  const section = document.createElement("section");
  section.id = "home";
  section.className = "section reveal";

  const layout = document.createElement("div");
  layout.className = "hero";

  const content = document.createElement("div");
  content.className = "hero__content";
  content.innerHTML = `
    <span class="hero__eyebrow">Software Engineer | AI-Driven Systems</span>
    <h1 class="hero__headline">${data.name}</h1>
    <p class="hero__tagline">${data.tagline}</p>
  `;

  const actions = document.createElement("div");
  actions.className = "hero__actions";
  const viewProjects = document.createElement("button");
  viewProjects.className = "btn";
  viewProjects.textContent = "View Projects";
  viewProjects.addEventListener("click", () => handlers.onNavigate?.("/projects"));

  const contactBtn = document.createElement("button");
  contactBtn.className = "btn btn--ghost";
  contactBtn.textContent = "Contact";
  contactBtn.addEventListener("click", () => handlers.onNavigate?.("/contact"));

  actions.append(viewProjects, contactBtn);

  const meta = document.createElement("div");
  meta.className = "hero__meta";
  ["Scalable Web", "AI & CV", "End-to-End Delivery"].forEach((label) => {
    const pill = document.createElement("span");
    pill.className = "pill";
    pill.textContent = label;
    meta.append(pill);
  });

  const infoGrid = document.createElement("div");
  infoGrid.className = "info-grid";
  const infoData = [
    { label: "Role", value: data.role },
    { label: "Primary Stack", value: "Python | Flask | OpenCV | TensorFlow" },
    { label: "Focus", value: "Web Apps, AI/ML, 3D Spatial Analysis" }
  ];
  infoData.forEach((info) => {
    const card = document.createElement("div");
    card.className = "info-card reveal";
    card.innerHTML = `
      <div class="info-card__label">${info.label}</div>
      <div class="info-card__value">${info.value}</div>
    `;
    infoGrid.append(card);
  });

  content.append(actions, meta, infoGrid);

  const imageWrap = document.createElement("div");
  imageWrap.className = "hero__image reveal";
  imageWrap.innerHTML = `<img src="./assets/images/profile.jpg" alt="${data.name} portrait">`;

  layout.append(content, imageWrap);
  const dots = document.createElement("div");
  dots.className = "dot-grid";
  section.append(layout, dots);
  return section;
};

export const createAboutSection = (data) => {
  const section = document.createElement("section");
  section.id = "about";
  section.className = "section reveal";

  const header = document.createElement("div");
  header.className = "section__header";
  header.innerHTML = `<div class="section__title">About</div>`;

  const body = document.createElement("div");
  body.className = "info-grid";

  const aboutCard = document.createElement("div");
  aboutCard.className = "info-card";
  aboutCard.innerHTML = `
    <div class="info-card__label">Who I am</div>
    <div class="info-card__value" style="line-height:1.5;">${data.about}</div>
  `;

  // Achievements as highlights
  const highlights = document.createElement("div");
  highlights.className = "info-card";
  let achvHtml = data.achievements ? data.achievements.map(a => `- ${a}`).join('<br>') : '';
  highlights.innerHTML = `
    <div class="info-card__label">Achievements & Participation</div>
    <div class="info-card__value" style="line-height:1.5;">
      ${achvHtml}
    </div>
  `;

  body.append(aboutCard, highlights);

  const skills = document.createElement("div");
  skills.className = "skills";

  Object.entries(data.skills).forEach(([group, list]) => {
    const groupEl = document.createElement("div");
    groupEl.className = "skills__group reveal";
    groupEl.innerHTML = `<div class="skills__title">${group}</div>`;
    const tags = document.createElement("div");
    tags.className = "skills__tags";
    list.forEach((item) => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = item;
      tags.append(tag);
    });
    groupEl.append(tags);
    skills.append(groupEl);
  });
  
  // Education Section
  const eduHeader = document.createElement("div");
  eduHeader.className = "section__header";
  eduHeader.style.marginTop = "3rem";
  eduHeader.innerHTML = `<div class="section__title">Education</div>`;
  
  const eduGrid = document.createElement("div");
  eduGrid.className = "info-grid";
  if (data.education) {
    data.education.forEach(edu => {
      const card = document.createElement("div");
      card.className = "info-card";
      card.innerHTML = `
        <div class="info-card__label">${edu.degree}</div>
        <div class="info-card__value" style="line-height:1.5;">
          <strong>${edu.institution}</strong><br>
          ${edu.score}<br>
          ${edu.period}
        </div>
      `;
      eduGrid.append(card);
    });
  }

  // Research Section
  const resHeader = document.createElement("div");
  resHeader.className = "section__header";
  resHeader.style.marginTop = "3rem";
  resHeader.innerHTML = `<div class="section__title">Research</div>`;
  
  const resGrid = document.createElement("div");
  resGrid.className = "info-grid";
  if (data.research) {
    data.research.forEach(res => {
      const card = document.createElement("div");
      card.className = "info-card";
      card.innerHTML = `
        <div class="info-card__label">${res.title}</div>
        <div class="info-card__value" style="line-height:1.5;">
          ${res.description}
        </div>
      `;
      resGrid.append(card);
    });
  }

  section.append(header, body, skills, eduHeader, eduGrid, resHeader, resGrid);
  return section;
};

export const createProjectsSection = (projects, currentFilter = "All", handlers = {}) => {
  const section = document.createElement("section");
  section.id = "projects";
  section.className = "section reveal";

  const header = document.createElement("div");
  header.className = "section__header";
  header.innerHTML = `<div class="section__title">Projects</div>`;

  const filter = document.createElement("div");
  filter.className = "filter";

  const uniqueTech = Array.from(
    new Set(projects.flatMap((project) => project.tech))
  ).sort();
  const filters = ["All", ...uniqueTech];

  const grid = document.createElement("div");
  grid.className = "projects__grid";

  const setActiveButton = (filterValue) => {
    filter.querySelectorAll(".filter__btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.filter === filterValue);
    });
  };

  const renderCards = (filterValue = "All") => {
    grid.innerHTML = "";
    const filtered = filterValue === "All"
      ? projects
      : projects.filter((project) => project.tech.includes(filterValue));

    filtered.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card reveal";
      card.innerHTML = `
        <h3 class="project-card__title">${project.title}</h3>
        <p class="project-card__desc">${project.description}</p>
        <div class="project-card__tech">
          ${project.tech.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      `;
      grid.append(card);
    });

    // Defer to ensure outer scopes are initialized before handlers run
    setTimeout(() => {
      handlers.onProjectsRendered?.(grid.querySelectorAll(".project-card"));
    }, 0);
  };

  filters.forEach((tech) => {
    const btn = document.createElement("button");
    btn.className = "filter__btn";
    btn.dataset.filter = tech;
    btn.textContent = tech;
    if (tech === currentFilter) btn.classList.add("is-active");
    btn.addEventListener("click", () => {
      handlers.onFilterChange?.(tech);
      setActiveButton(tech);
      renderCards(tech);
    });
    filter.append(btn);
  });

  renderCards(currentFilter);

  section.append(header, filter, grid);
  return { section, setFilter: renderCards, setActiveButton };
};

export const createContactSection = (data, handlers = {}) => {
  const section = document.createElement("section");
  section.id = "contact";
  section.className = "section reveal";

  const header = document.createElement("div");
  header.className = "section__header";
  header.innerHTML = `<div class="section__title">Contact</div>`;

  const grid = document.createElement("div");
  grid.className = "contact-grid";

  const contactItems = [
    { label: "Email", value: data.email, href: `mailto:${data.email}` },
    { label: "Phone", value: data.phone, href: `tel:${data.phone}` },
    { label: "Location", value: data.location, href: `#` },
    { label: "Portfolio", value: data.portfolio, href: `https://${data.portfolio}` },
    { label: "GitHub", value: data.github, href: data.github },
    { label: "LinkedIn", value: data.linkedin, href: data.linkedin }
  ];

  contactItems.forEach((item) => {
    const card = document.createElement("div");
    card.className = "contact-card reveal";
    const anchor = document.createElement("a");
    anchor.href = item.href;
    anchor.target = "_blank";
    anchor.rel = "noreferrer noopener";
    anchor.textContent = item.value;
    card.innerHTML = `<div class="info-card__label">${item.label}</div>`;
    card.append(anchor);
    grid.append(card);
  });

  const form = document.createElement("form");
  form.className = "contact-form reveal";
  form.innerHTML = `
    <div>
      <label for="name">Name</label>
      <input id="name" name="name" type="text" placeholder="Your name" required>
    </div>
    <div>
      <label for="email">Email</label>
      <input id="email" name="email" type="email" placeholder="you@example.com" required>
    </div>
    <div>
      <label for="message">Message</label>
      <textarea id="message" name="message" placeholder="Tell me about your project" required></textarea>
    </div>
    <button type="submit" class="btn">Send Message</button>
    <div class="status" id="form-status"></div>
  `;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = form.querySelector("#form-status");
    const name = form.name.value.trim();
    const senderEmail = form.email.value.trim();
    const message = form.message.value.trim();

    const subject = encodeURIComponent("Portfolio Inquiry");
    const body = encodeURIComponent(
      `Name: ${name || "N/A"}\nEmail: ${senderEmail || "N/A"}\n\n${message}`
    );

    const mailto = `mailto:${data.email}?subject=${subject}&body=${body}`;
    const opened = window.open(mailto, "_blank", "noopener,noreferrer");

    status.innerHTML = `Draft ready. <a href="${mailto}">Open email</a> to review and send.`;
    status.classList.add("status--success");
    if (!opened) {
      status.innerHTML += " If a window didn't open, click the link above.";
    }
    handlers.onFormSubmit?.();
  });

  section.append(header, grid, form);
  return section;
};

export const createFooter = () => {
  const footer = document.createElement("footer");
  footer.className = "footer";
  footer.innerHTML = `
    <span>Built as a JavaScript-driven SPA.</span>
    <span>(c) ${new Date().getFullYear()} G Ashrith Gowda</span>
  `;
  return footer;
};
