/**
 * projects.js - Project data, rendering, and detail modal interaction
 * - Stores project data as a single source of truth.
 * - Renders project cards into #projects-grid.
 * - Opens Bootstrap modal (or fallback) with project details.
 * - Guards missing elements and avoids duplicate document listener.
 */
const PROJECTS = [
  {
    id: 'diskominfo-internship',
    number: '01',
    title: 'Portal PKL & Magang Diskominfo Provinsi Banten',
    category: 'Web Development',
    status: 'Completed / Internship Project',
    statusType: 'completed',
    featured: true,
    summary: 'A web-based information portal developed during an internship at Diskominfo KP3B Serang to support student internship and practical work information services.',
    description: 'A web-based information portal developed during an internship at Diskominfo KP3B Serang to support information and services related to student internships and practical work programs. The project was developed collaboratively. I was entrusted with coordinating and guiding approximately seven PKL students while contributing to the website development within approximately one week.',
    technologies: ['PHP 8 (Native PHP)', 'MySQL / MariaDB', 'Bootstrap 5', 'Bootstrap Icons', 'HTML', 'CSS', 'JavaScript', 'Apache'],
    techNote: 'Technology list reflects the current GitHub repository. This is a native PHP application, not a Laravel project. No credentials or sensitive configuration are included.',
    contributions: [
      'Contributed to website development during the internship at Diskominfo KP3B Serang.',
      'Coordinated and guided approximately seven PKL students.',
      'Participated in the development process within approximately one week.',
      'The website was handed over to Diskominfo and was subsequently continued and modified by another intern.'
    ],
    contributionNote: 'The project was developed collaboratively. The current repository may include work added after handover, so ownership of all current features is not claimed.',
    features: [
      'News and information publication',
      'Internship and PKL information services',
      'Gallery',
      'Documents and downloadable resources',
      'Agenda and announcements',
      'Participant work gallery',
      'Educational video content',
      'FAQ',
      'Admin content management panel'
    ],
    imageLabel: 'Diskominfo PKL Hub homepage screenshot',
    imageText: 'Diskominfo PKL Hub homepage screenshot',
    hasImage: true,
    image: 'assets/images/diskominfo/Screenshot 2026-12-06 205834.png',
    imageAlt: 'Diskominfo PKL Hub homepage with a hero section and links to PKL news and information',
    screenshotLayout: 'wide',
    repoUrl: 'https://github.com/nailagnovitasari-dotcom/webpklmagang',
    repoLabel: 'View GitHub Repository',
    screenshots: [
      { src: 'assets/images/diskominfo/Screenshot 2026-12-06 205834.png', alt: 'Diskominfo PKL Hub homepage with a hero section and links to PKL news and information' },
      { src: 'assets/images/diskominfo/Screenshot 2026-12-06 205901.png', alt: 'Diskominfo PKL Hub news and activities page with publication cards and category filters' },
      { src: 'assets/images/diskominfo/Screenshot 2026-12-06 205918.png', alt: 'Diskominfo PKL Hub alumni directory with search and alumni profile cards' },
      { src: 'assets/images/diskominfo/Screenshot 2026-12-06 205949.png', alt: 'Diskominfo PKL Hub contact page with office information, internship registration steps, and an inquiry form' }
    ]
  },
  {
    id: 'campify',
    number: '02',
    title: 'Campify',
    category: 'Web Development',
    status: 'Academic Project',
    statusType: 'completed',
    featured: false,
    summary: 'A web-based camping equipment rental management system built as a Semester 3 academic project.',
    description: 'Campify is a web-based camping equipment rental management system developed to digitize rental operations and organize equipment inventory, customer records, and rental transactions. The application includes tenant management, equipment management, rental transaction recording with automatic cost calculation, and a dashboard that summarizes tenant data, equipment availability, and rental transactions. It was built as a local Java web application for an academic project and is not claimed to be currently online or operational.',
    technologies: ['JavaServer Pages (JSP)', 'Java', 'MySQL', 'JDBC', 'Apache Tomcat', 'HTML', 'CSS', 'JavaScript'],
    techNote: 'Developed as a Java web application using JSP, JDBC, MySQL, and Apache Tomcat, with HTML, CSS, and JavaScript for the interface.',
    contributions: [
      'Built Campify as a Semester 3 academic web development project.',
      'Implemented tenant, equipment, and rental transaction management features.',
      'Developed the statistics dashboard and the JSP-based interface for the application.'
    ],
    contributionNote: 'Presented as an academic web development project. No additional roles, deployments, or contributions are claimed.',
    features: [
      'Tenant management: add, view, and delete customer records',
      'Equipment management: inventory, stock quantities, rental prices, and availability status',
      'Rental transactions: record transactions and automatically calculate rental costs',
      'Statistics dashboard: summaries of tenant data, equipment availability, and rental transactions'
    ],
    imageLabel: 'Campify dashboard screenshot',
    imageText: 'Campify dashboard screenshot',
    hasImage: true,
    image: 'assets/images/campify/dashboard.png',
    imageAlt: 'Campify dashboard showing totals for tenants, equipment, and rental transactions',
    screenshotLayout: 'wide',
    screenshots: [
      { src: 'assets/images/campify/login.png', alt: 'Campify login screen for the equipment rental management system' },
      { src: 'assets/images/campify/dashboard.png', alt: 'Campify dashboard showing totals for tenants, equipment, and rental transactions' },
      { src: 'assets/images/campify/add-penyewa.png', alt: 'Campify add tenant form with name, phone number, address, and status fields' },
      { src: 'assets/images/campify/add-alat.png', alt: 'Campify equipment page with the add equipment form, stock, availability status, and rental prices' },
      { src: 'assets/images/campify/add-transaction.png', alt: 'Campify rental transaction page with tenant, equipment, date, total cost, and status fields' },
      { src: 'assets/images/campify/statistics.png', alt: 'Campify tenant records page showing the active tenant total and tenant list' }
    ]
  },
  {
    id: 'moneynote',
    number: '03',
    title: 'MoneyNote',
    category: 'Mobile App Development',
    status: 'Completed / Academic Project',
    statusType: 'completed',
    featured: false,
    summary: 'A personal finance tracking application built with Flutter and SQLite for recording income, expenses, and financial statistics.',
    description: 'MoneyNote is a personal finance tracking application developed with Flutter and SQLite as an academic project. It helps users log income and expenses, organize transactions by category, open transaction details, and monitor their financial condition through a dashboard and charts. Data is stored locally with sqflite, while intl and fl_chart support formatting and financial visualization.',
    technologies: ['Flutter', 'Dart', 'SQLite', 'sqflite', 'intl', 'fl_chart'],
    techNote: 'sqflite is used for local database storage, while intl and fl_chart support number formatting and financial charts.',
    contributions: [
      'Developed the application as an academic project using Flutter and Dart.',
      'Implemented local data storage with SQLite and sqflite for transactions, categories, and user data.',
      'Built the login, dashboard, transaction recording, transaction detail, and financial statistics screens.'
    ],
    contributionNote: 'The feature list reflects the application built for the academic project.',
    features: ['User login', 'Financial dashboard', 'Income and expense recording', 'Transaction categories', 'Transaction details', 'Financial statistics and charts'],
    imageLabel: 'MoneyNote financial dashboard screenshot',
    imageText: 'MoneyNote dashboard screenshot',
    hasImage: true,
    image: 'assets/images/moneynote/moneyNote(2).jpeg',
    imageAlt: 'MoneyNote financial dashboard showing total balance, income, expenses, and recent transactions',
    screenshotLayout: 'gallery',
    repoUrl: 'https://github.com/nailagnovitasari-dotcom/MoneyNote',
    repoLabel: 'View GitHub Repository',
    screenshots: [
      { src: 'assets/images/moneynote/moneyNote(1).jpeg', alt: 'MoneyNote login screen with email and password fields' },
      { src: 'assets/images/moneynote/moneyNote(2).jpeg', alt: 'MoneyNote financial dashboard showing total balance, income, expenses, and recent transactions' },
      { src: 'assets/images/moneynote/moneyNote(3).jpeg', alt: 'MoneyNote add transaction form with title, amount, transaction type, category, date, and notes' },
      { src: 'assets/images/moneynote/moneyNote(4).jpeg', alt: 'MoneyNote transaction detail view showing category, type, amount, date, and notes' },
      { src: 'assets/images/moneynote/moneyNote(5).jpeg', alt: 'MoneyNote financial statistics screen showing income, expense, and balance charts' }
    ]
  },
  {
    id: 'bantenly',
    number: '04',
    title: 'BANTENLY — Explore Banten',
    category: 'UI/UX Design',
    status: 'Completed — Academic Project',
    statusType: 'completed',
    featured: false,
    summary: 'A travel exploration website prototype designed to help users discover tourist destinations across Banten through location discovery, category filters, budget filters, and destination details.',
    description: 'A travel exploration website prototype designed to help users discover tourist destinations across Banten through location discovery, category filters, budget filters, and destination details.',
    technologies: ['Figma', 'AI-assisted design workflow'],
    techNote: 'Designed in Figma with an AI-assisted design workflow. No backend, database, or functional web implementation is claimed.',
    contributions: [
      'Independently designed the user interface and user experience, including the homepage, destination exploration page, and destination detail page, with AI assistance during the design process.'
    ],
    contributionNote: 'This project was completed individually with AI assistance during the design process.',
    features: ['Homepage', 'Explore Places', 'Place Detail'],
    imageLabel: 'BANTENLY place detail screenshot',
    imageText: 'BANTENLY place detail screenshot',
    hasImage: true,
    image: 'assets/images/bantenly/detailtempat.png',
    imageAlt: 'BANTENLY place detail page for Salawasna Coffee with destination information and related places',
    screenshotLayout: 'showcase',
    prototypeUrl: 'https://www.figma.com/proto/TRlCctRPpp1aWCzndX2OKW/Explore-Banten-%E2%80%94-Website-Prototype?node-id=23-273&p=f&t=LHqML05qsqaw0yX1-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=7%3A456',
    prototypeLabel: 'View Figma Prototype',
    screenshots: [
      { src: 'assets/images/bantenly/beranda1.png', alt: 'BANTENLY homepage with the headline Banten, Banyak Tempat Buat Cerita, navigation, and destination categories' },
      { src: 'assets/images/bantenly/jelajah.png', alt: 'BANTENLY explore places page with search, category filters, budget filters, and destination cards' },
      { src: 'assets/images/bantenly/detailtempat.png', alt: 'BANTENLY place detail page for Salawasna Coffee with a description, location link, and related destinations' }
    ]
  },
  {
    id: 'peternakan-sejahtera',
    number: '05',
    title: 'Peternakan Sejahtera',
    category: 'Web Development',
    projectLabel: 'Academic Project',
    year: '2026',
    status: 'Completed — Academic Project',
    statusType: 'completed',
    featured: false,
    summary: 'An informational livestock website built with HTML and CSS for the Web Programming midterm examination (UTS), presenting services, an expert profile, activity schedules, documentation, and a frontend ordering form.',
    description: 'Peternakan Sejahtera is an informational website designed to introduce a livestock business and provide visitors with information about its personnel, scheduled activities, livestock documentation, and ordering requests. It was developed individually as a Web Programming midterm examination (UTS) project in 2026, focusing on frontend development with HTML and CSS. The ordering form is frontend-only and is not connected to a database or backend, so orders are not actually processed or stored online.',
    technologies: ['HTML', 'CSS'],
    techNote: 'Built with plain HTML and CSS in Visual Studio Code. The ordering form is frontend-only and is not connected to a database or backend.',
    contributions: [
      'Individual project — frontend development for the Web Programming midterm examination (UTS), 2026.',
      'Built the Home, Expert Profile, Activity Schedule, Documentation, and Livestock Ordering pages with HTML and CSS in Visual Studio Code.'
    ],
    contributionNote: 'The livestock expert profile is presented as an academic project simulation. The ordering form is not connected to a database or backend, so orders are not actually processed or stored online.',
    features: [
      'Home: introduction to Peternakan Sejahtera and its livestock services',
      'Expert Profile: livestock expert profile, presented as an academic project simulation',
      'Activity Schedule: livestock health examinations, vitamin-making training, barn cleaning education, feed consultations, and livestock monitoring',
      'Documentation: livestock photo documentation',
      'Livestock Ordering: frontend order request form with customer name, phone number, address, livestock type, quantity, order date, and additional notes'
    ],
    imageLabel: 'Peternakan Sejahtera homepage screenshot',
    imageText: 'Peternakan Sejahtera homepage screenshot',
    hasImage: true,
    image: 'assets/images/peternakan/Screenshot 2026-12-06 221949.png',
    imageAlt: 'Peternakan Sejahtera homepage welcoming visitors with an introduction, farm image, and livestock services',
    screenshotLayout: 'wide',
    repoUrl: 'https://github.com/nailagnovitasari-dotcom/peternakan-sejahtera',
    repoLabel: 'View GitHub Repository',
    screenshots: [
      { src: 'assets/images/peternakan/Screenshot 2026-12-06 221949.png', alt: 'Peternakan Sejahtera homepage welcoming visitors with an introduction, farm image, and livestock services' },
      { src: 'assets/images/peternakan/Screenshot 2026-12-06 222030.png', alt: 'Peternakan Sejahtera livestock expert profile page with expertise, institution, services, and responsibilities' },
      { src: 'assets/images/peternakan/Screenshot 2026-12-06 221718.png', alt: 'Peternakan Sejahtera activity schedule table listing livestock health examinations, vitamin-making training, barn cleaning education, feed consultations, and livestock monitoring' },
      { src: 'assets/images/peternakan/Screenshot 2026-12-06 221810.png', alt: 'Peternakan Sejahtera documentation page with buffalo and cattle photo documentation and farm activity video' },
      { src: 'assets/images/peternakan/Screenshot 2026-12-06 221848.png', alt: 'Peternakan Sejahtera livestock ordering form with customer details, livestock type, quantity, order date, collection method, and notes' }
    ]
  }
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderTechBadges(technologies, label) {
  const items = technologies.map((tech) => `<li><span class="tech-badge">${escapeHtml(tech)}</span></li>`).join('');
  return `<ul class="project-tech-list" aria-label="${escapeHtml(label)}">${items}</ul>`;
}

function renderStatus(status, statusType) {
  return `<p class="project-status"><span class="status-badge status-${escapeHtml(statusType)}">${escapeHtml(status)}</span></p>`;
}

function renderProjectImage(project) {
  if (project.hasImage && project.image) {
    const alt = project.imageAlt || `Project image for ${project.title}`;
    return `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(alt)}" class="project-image" width="800" height="500" loading="lazy" decoding="async">`;
  }
  return `<div class="project-image-placeholder" role="img" aria-label="${escapeHtml(project.imageLabel)}" data-asset-slot="project-image" data-project-id="${escapeHtml(project.id)}"><span>${escapeHtml(project.imageText)}</span></div>`;
}

function renderMedia(project) {
  return renderProjectImage(project);
}

function renderExternalLink(url, label, projectTitle, extraClass) {
  if (!url) return '';
  const cls = extraClass ? ` ${extraClass}` : '';
  return `<a class="project-link-btn${cls}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(label)} for ${escapeHtml(projectTitle)} (opens in new tab)">
      <span>${escapeHtml(label)}</span>
      <svg class="project-detail-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 17 17 7"></path><path d="M7 7h10v10"></path></svg>
    </a>`;
}

function renderProjectLinks(project, extraClass) {
  const links = [];
  if (project.repoUrl) {
    links.push(renderExternalLink(project.repoUrl, project.repoLabel || 'View Repository', project.title, extraClass));
  }
  if (project.prototypeUrl) {
    links.push(renderExternalLink(project.prototypeUrl, project.prototypeLabel || 'View Prototype', project.title, extraClass));
  }
  return links.join('');
}

function renderProjectCard(project) {
  const techLabel = project.statusType === 'planned' ? `Planned technologies for ${project.title}` : (project.category === 'UI/UX Design' ? `Tools and labels for ${project.title}` : `Technologies used in ${project.title}`);
  const buttonLabel = 'View Details';
  const buttonAriaLabel = `View Details for ${project.title}`;
  const media = `<div class="project-media">${renderMedia(project)}</div>`;
  const projectLinks = renderProjectLinks(project);
  const yearMarkup = project.year ? `<span class="project-year">${escapeHtml(project.year)}</span>` : '';
  const labelMarkup = project.projectLabel ? `<p class="project-type-label"><span>${escapeHtml(project.projectLabel)}</span></p>` : '';
  const content = `
    <div class="project-content">
      <p class="project-meta">
        <span class="project-number">${escapeHtml(project.number)}</span>
        <span class="project-category">${escapeHtml(project.category)}</span>
        ${yearMarkup}
      </p>
      ${labelMarkup}
      <h3 class="project-title">${escapeHtml(project.title)}</h3>
      <p class="project-description">${escapeHtml(project.summary)}</p>
      ${renderTechBadges(project.technologies, techLabel)}
      ${renderStatus(project.status, project.statusType)}
      <div class="project-actions">
        <button type="button" class="project-detail-btn" data-project-id="${escapeHtml(project.id)}" aria-label="${escapeHtml(buttonAriaLabel)}" aria-haspopup="dialog" aria-controls="project-detail-modal">
          <span>${buttonLabel}</span>
          <svg class="project-detail-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
        </button>
        ${projectLinks}
      </div>
    </div>`;

  if (project.featured) {
    return `
      <article class="project-card project-card-featured">
        <div class="row g-0">
          <div class="col-lg-7">${media}</div>
          <div class="col-lg-5">${content}</div>
        </div>
      </article>`;
  }

  return `
    <div class="col-md-6">
      <article class="project-card h-100">${media}${content}</article>
    </div>`;
}

function renderProjects() {
  const container = document.getElementById('projects-grid');
  if (!container) return;
  const featured = PROJECTS.find((p) => p.featured);
  const others = PROJECTS.filter((p) => !p.featured);
  const featuredHtml = featured ? renderProjectCard(featured) : '';
  const othersHtml = `<div class="row g-4 project-list">${others.map(renderProjectCard).join('')}</div>`;
  container.innerHTML = featuredHtml + othersHtml;
  document.dispatchEvent(new CustomEvent('projects:rendered'));
}

function renderDetailList(items, emptyText) {
  if (!items || !items.length) {
    return `<p class="project-detail-empty">${escapeHtml(emptyText)}</p>`;
  }
  return `<ul class="project-detail-list">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
}

function renderScreenshots(project) {
  if (!project.screenshots || !project.screenshots.length) {
    return renderProjectImage(project);
  }
  let gridClass = 'project-screenshot-grid';
  if (project.screenshotLayout === 'gallery') {
    gridClass += ' project-screenshot-grid-gallery';
  } else if (project.screenshotLayout === 'wide') {
    gridClass += ' project-screenshot-grid-wide';
  } else if (project.screenshotLayout === 'showcase') {
    gridClass += ' project-screenshot-grid-showcase';
  }
  const items = project.screenshots.map((shot, index) => {
    if (shot && shot.src) {
      const alt = shot.alt || `${project.title} screenshot ${index + 1}`;
      return `<figure class="project-screenshot-item"><img src="${escapeHtml(shot.src)}" alt="${escapeHtml(alt)}" class="project-image" width="800" height="500" loading="lazy" decoding="async"></figure>`;
    }
    const label = (shot && shot.label) || `Screenshot placeholder ${index + 1} for ${project.title}`;
    const text = (shot && shot.text) || 'Project screenshot will be added';
    return `<figure class="project-screenshot-item"><div class="project-image-placeholder" role="img" aria-label="${escapeHtml(label)}" data-asset-slot="project-screenshot" data-project-id="${escapeHtml(project.id)}" data-screenshot-index="${index + 1}"><span>${escapeHtml(text)}</span></div></figure>`;
  }).join('');
  return `<div class="${gridClass}" aria-label="Screenshots for ${escapeHtml(project.title)}">${items}</div>`;
}

function openProjectDetail(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  const modal = document.getElementById('project-detail-modal');
  if (!project || !modal) return;

  modal.querySelector('#project-detail-title').textContent = project.title;
  modal.querySelector('#project-detail-category').textContent = project.year ? `${project.category} · ${project.year}` : project.category;
  modal.querySelector('#project-detail-number').textContent = project.number;
  modal.querySelector('#project-detail-status').innerHTML = `<span class="status-badge status-${escapeHtml(project.statusType)}">${escapeHtml(project.status)}</span>`;
  modal.querySelector('#project-detail-description').textContent = project.description;
  const techLabel = project.statusType === 'planned' ? `Planned technologies for ${project.title}` : (project.category === 'UI/UX Design' ? `Tools and labels for ${project.title}` : `Technologies used in ${project.title}`);
  modal.querySelector('#project-detail-tech').innerHTML = renderTechBadges(project.technologies, techLabel);
  modal.querySelector('#project-detail-tech-note').textContent = project.techNote || '';
  modal.querySelector('#project-detail-tech-note').hidden = !project.techNote;
  modal.querySelector('#project-detail-features').innerHTML = renderDetailList(project.features, 'Feature details will be added after verification.');
  modal.querySelector('#project-detail-contributions').innerHTML = renderDetailList(project.contributions, 'Contribution details will be added after verification.');
  modal.querySelector('#project-detail-contribution-note').textContent = project.contributionNote || '';
  modal.querySelector('#project-detail-contribution-note').hidden = !project.contributionNote;

  const media = modal.querySelector('#project-detail-media');
  media.innerHTML = renderScreenshots(project);

  const detailGrid = modal.querySelector('.project-detail-grid');
  if (detailGrid) {
    const usesWideMedia = ['gallery', 'wide', 'showcase'].includes(project.screenshotLayout);
    detailGrid.classList.toggle('project-detail-grid-gallery', usesWideMedia);
  }

  const actions = modal.querySelector('#project-detail-actions');
  if (actions) {
    const links = renderProjectLinks(project, 'project-link-btn-modal');
    actions.innerHTML = links;
    actions.hidden = !links;
  }

  if (typeof bootstrap !== 'undefined' && bootstrap.Modal) {
    bootstrap.Modal.getOrCreateInstance(modal).show();
  } else {
    modal.setAttribute('open', '');
  }
}

function initProjectInteractions() {
  if (document.documentElement.dataset.projectsBound) return;
  document.documentElement.dataset.projectsBound = 'true';
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-project-id]');
    if (button) {
      openProjectDetail(button.getAttribute('data-project-id'));
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  initProjectInteractions();
});