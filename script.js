/* =========================================================
   Thota Yashwanth Portfolio — Interactive Logic (script.js)
   ========================================================= */

const PROJECTS = [
  {
    id: 'askmyfile',
    num: '01',
    title: 'AskMyFile',
    shortDesc:
      'File-based RAG chatbot supporting PDF, Word, Excel, CSV, PowerPoint, JSON, and TXT uploads with semantic FAISS search and context-aware answers from Google Gemini.',
    bannerClass: 'chip-teal',
    tech: ['Python', 'Streamlit', 'FAISS', 'Hugging Face', 'Google Gemini API'],
    github: 'https://github.com/yash11-web/AskMyFile_ChatBot.git',
    demo: 'https://askmyfilechatbot-yash.streamlit.app',
    highlights: [
      'Ingests PDF, DOCX, CSV, XLSX, PPTX, JSON, and plain text documents.',
      'Semantic retrieval via FAISS vector store and Hugging Face embeddings.',
      'Displays grounded answers with relevant source references.'
    ]
  },
    {
    id: 'preplab',
    num: '02',
    title: 'PrepLabAI',
    shortDesc:
      'Built to help job seekers practice realistic interviews and fix resume gaps without paid tools—a full-stack AI mock interview platform and ATS scanner with Google OAuth, guest quotas, and Supabase tracking.',
    bannerClass: 'chip-sky',
    tech: ['React', 'TypeScript', 'Vite', 'Node.js', 'Google Gemini API', 'Google OAuth', 'Supabase'],
    github: 'https://github.com/yash11-web/PrepLabAI.git',
    demo: 'https://preplabai.onrender.com',
    highlights: [
      'Created to make realistic voice-enabled interview prep and instant ATS feedback accessible without a login wall.',
      'Implemented Google OAuth with backend JWT verification and tiered guest quotas (3 scans, 2 interviews).',
      'Wired multi-model Gemini routing and Supabase event logging with secure server-side API keys on Render.'
    ]
  },
  {
    id: 'resume-analyzer',
    num: '03',
    title: 'AI Resume Analyzer',
    shortDesc:
      'Full-stack web app that analyzes resumes against job descriptions using Google Gemini AI to surface missing keywords, relevance scores, and ATS improvement suggestions.',
    bannerClass: 'chip-ice',
    tech: ['Node.js', 'Express', 'Supabase', 'Google Gemini AI', 'Render'],
    github: 'https://github.com/yash11-web/AI-Resume-Analyzer.git',
    demo: 'https://ai-resume-analyzer-vpt9.onrender.com',
    highlights: [
      'Highlights matching and missing keywords against target job descriptions.',
      'Calculates relevance scores with actionable optimization tips.',
      'Built with Node.js backend, Supabase database, and Render deployment.'
    ]
  },
  {
    id: 'fintrack',
    num: '04',
    title: 'FinTrack',
    shortDesc:
      'Microservices-based expense management platform built with Spring Boot, Spring Cloud (Eureka, API Gateway, OpenFeign), JWT security, and an interactive Chart.js dashboard.',
    bannerClass: 'chip-sky',
    tech: ['Java', 'Spring Boot', 'Spring Cloud', 'JWT', 'MySQL', 'Chart.js'],
    github: 'https://github.com/yash11-web/FinTrack-Expense_Management.git',
    demo: null,
    highlights: [
      'Microservices architecture using Eureka, API Gateway, and OpenFeign.',
      'Secured with Spring Security and JWT authentication.',
      'Real-time category analytics, custom date filters, and CSV report export.'
    ]
  },
  {
    id: 'forest-fire',
    num: '05',
    title: 'Forest Fire Detection',
    shortDesc:
      'CNN-based wildfire detection model built with TensorFlow and Keras for early identification, evaluated on precision and F1-score, deployed with a real-time Gradio UI.',
    bannerClass: 'chip-mint',
    tech: ['Python', 'TensorFlow', 'Keras', 'Matplotlib', 'Seaborn', 'Gradio'],
    github: 'https://github.com/yash11-web/ForestFireDetection_DL.git',
    demo: null,
    highlights: [
      'Applied image preprocessing and augmentation for wildfire classification.',
      'Evaluated using precision and F1-score.',
      'Real-time image upload and prediction via Gradio.'
    ]
  },
  {
    id: 'meeting-rec',
    num: '06',
    title: 'Smart Meeting Participant Recommender',
    shortDesc:
      'Recommendation engine matching meeting agendas with relevant attendees based on skills, roles, departments, and seniority using NLTK and TF-IDF vectorization.',
    bannerClass: 'chip-slate',
    tech: ['Python', 'scikit-learn', 'NLTK', 'Streamlit'],
    github: 'https://github.com/yash11-web/Smart-Meeting-Participant-Recommender-System.git',
    demo: null,
    highlights: [
      'Matches profiles across skills, roles, departments, and seniority.',
      'Provides transparent reasoning for every recommendation.',
      'Deployed as an interactive Streamlit app.'
    ]
  },
  {
    id: 'viz-assistant',
    num: '07',
    title: 'Data Visualization Assistant',
    shortDesc:
      'Natural-language plotting assistant powered by a locally hosted LLaMA model that turns plain-English requests into Matplotlib and Seaborn charts.',
    bannerClass: 'chip-ice',
    tech: ['Python', 'LLaMA (Local)', 'Matplotlib', 'Seaborn', 'Streamlit'],
    github: 'https://github.com/yash11-web/Data_Visualization_Assistant.git',
    demo: null,
    highlights: [
      'Uses a locally hosted LLaMA model to translate queries into Python code.',
      'Generates interactive Matplotlib and Seaborn visualizations.',
      'Makes data exploration accessible without writing code.'
    ]
  }
];

const RESUME_URL = 'resume/ThotaYashwanth_Resume_AI.pdf';

/* ---------- Toast ---------- */
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

/* ---------- Theme Toggle ---------- */
const themeToggle = document.getElementById('themeToggle');
function toggleTheme() {
  const root = document.documentElement;
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try { localStorage.setItem('yash_theme', next); } catch (e) {}
  showToast(next === 'dark' ? 'Switched to Dark mode' : 'Switched to Light mode');
}
themeToggle?.addEventListener('click', toggleTheme);

/* ---------- Mobile Nav ---------- */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

/* ---------- Scroll Progress & Active Nav ---------- */
const scrollProgress = document.getElementById('scrollProgress');
function updateScrollProgress() {
  if (!scrollProgress) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

const sectionEls = document.querySelectorAll('main section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
if ('IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );
  sectionEls.forEach((sec) => navObserver.observe(sec));
}

/* ---------- Reveal Animations ---------- */
const revealObserver =
  'IntersectionObserver' in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      )
    : null;

document.querySelectorAll('.reveal').forEach((el) => {
  if (revealObserver) revealObserver.observe(el);
  else el.classList.add('visible');
});

/* ---------- Helpers ---------- */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ---------- Render Projects (Simple, Uncategorized) ---------- */
const projectsGrid = document.getElementById('projectsGrid');
if (projectsGrid) {
  projectsGrid.innerHTML = PROJECTS.map(
    (p) => `
    <article class="card project-card">
      <div class="project-banner ${p.bannerClass}">
        <h3 class="banner-title">${escapeHtml(p.title)}</h3>
        <span class="proj-num">#${p.num}</span>
      </div>
      <div class="project-body">
        <p class="project-desc">${escapeHtml(p.shortDesc)}</p>
        <div class="stack-tags">
          ${p.tech.map((t) => `<span class="stack-tag">${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="project-actions">
          <button type="button" class="proj-btn proj-btn-primary" data-open-project="${p.id}">Details ↗</button>
          <a href="${p.github}" target="_blank" rel="noopener" class="proj-btn">GitHub</a>
          ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener" class="proj-btn">Live Demo ↗</a>` : ''}
        </div>
      </div>
    </article>
  `
  ).join('');
}

/* ---------- Project Details Modal ---------- */
const projectModal = document.getElementById('projectModal');
const modalContent = document.getElementById('modalContent');
const modalWindowLabel = document.getElementById('modalWindowLabel');
const closeModalBtn = document.getElementById('closeModal');

function openProjectModal(projectId) {
  const p = PROJECTS.find((item) => item.id === projectId);
  if (!p || !projectModal || !modalContent) return;

  modalWindowLabel.textContent = `${p.id} · details`;
  modalContent.innerHTML = `
    <div>
      <span class="eyebrow-tag ${p.bannerClass}">Project #${p.num}</span>
      <h3 id="modalTitle" style="margin-top:0.7rem">${escapeHtml(p.title)}</h3>
    </div>
    <div>
      <div class="modal-section-label">Overview</div>
      <p>${escapeHtml(p.shortDesc)}</p>
    </div>
    <div>
      <div class="modal-section-label">Highlights</div>
      <ul>${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>
    </div>
    <div>
      <div class="modal-section-label">Tech Stack</div>
      <div class="stack-tags">${p.tech.map((t) => `<span class="stack-tag">${escapeHtml(t)}</span>`).join('')}</div>
    </div>
    <div class="project-actions" style="padding-top:0.5rem">
      <a href="${p.github}" target="_blank" rel="noopener" class="btn btn-secondary">GitHub ↗</a>
      ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener" class="btn btn-primary">Live Demo ↗</a>` : ''}
    </div>
  `;

  projectModal.hidden = false;
  document.body.style.overflow = 'hidden';
  closeModalBtn?.focus();
}

function closeProjectModal() {
  if (!projectModal) return;
  projectModal.hidden = true;
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-open-project]').forEach((el) => {
  el.addEventListener('click', () => openProjectModal(el.dataset.openProject));
});
closeModalBtn?.addEventListener('click', closeProjectModal);
projectModal?.addEventListener('click', (e) => {
  if (e.target === projectModal) closeProjectModal();
});

/* ---------- Copy Email ---------- */
const copyBtn = document.querySelector('.copy-email-btn');
const copyLabel = document.getElementById('copyLabel');
function copyEmail() {
  const email = 'yashwanth.thota1@gmail.com';
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(email).then(() => {
      if (copyLabel) copyLabel.textContent = 'COPIED!';
      showToast(`Copied ${email}`);
      setTimeout(() => { if (copyLabel) copyLabel.textContent = 'COPY'; }, 1800);
    });
  } else {
    showToast(email);
  }
}
copyBtn?.addEventListener('click', copyEmail);

/* ---------- Contact Form ---------- */
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const msg = document.getElementById('senderMsg').value.trim();
  const subject = encodeURIComponent(`Message from ${name}`);
  const body = encodeURIComponent(`Hi Yashwanth,\n\n${msg}\n\n— ${name}\n(${email})`);
  window.location.href = `mailto:yashwanth.thota1@gmail.com?subject=${subject}&body=${body}`;
  showToast('Opening your email draft...');
});

/* ---------- Ctrl+K Command Palette ---------- */
const cmdModal = document.getElementById('cmdModal');
const cmdInput = document.getElementById('cmdInput');
const cmdList = document.getElementById('cmdList');

const COMMANDS = [
  { label: 'Go to About Me', type: 'Section', action: () => (location.hash = '#about') },
  { label: 'Go to Skills', type: 'Section', action: () => (location.hash = '#skills') },
  { label: 'Go to Projects', type: 'Section', action: () => (location.hash = '#projects') },
  { label: 'Go to Experience', type: 'Section', action: () => (location.hash = '#experience') },
  { label: 'Go to Certifications', type: 'Section', action: () => (location.hash = '#certifications') },
  { label: 'Go to Contact', type: 'Section', action: () => (location.hash = '#contact') },
  { label: 'View Resume (PDF)', type: 'Resume', action: () => window.open(RESUME_URL, '_blank', 'noopener') },
  ...PROJECTS.map((p) => ({ label: `Inspect ${p.title}`, type: 'Project', action: () => openProjectModal(p.id) })),
  { label: 'Toggle Light / Dark Mode', type: 'Theme', action: toggleTheme },
  { label: 'Copy Email Address', type: 'Action', action: copyEmail },
  { label: 'Open GitHub (@yash11-web)', type: 'Link', action: () => window.open('https://github.com/yash11-web', '_blank', 'noopener') }
];

let cmdSelected = 0;
let filteredCmds = COMMANDS;

function renderCmdList(query = '') {
  const q = query.trim().toLowerCase();
  filteredCmds = COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.type.toLowerCase().includes(q));
  cmdSelected = 0;
  if (!cmdList) return;
  if (!filteredCmds.length) {
    cmdList.innerHTML = `<div style="padding:1rem;font-family:var(--font-mono);font-size:0.8rem;color:var(--muted)">No matching commands.</div>`;
    return;
  }
  cmdList.innerHTML = filteredCmds
    .map(
      (c, i) => `
      <button type="button" class="cmd-item ${i === 0 ? 'selected' : ''}" data-cmd-idx="${i}">
        <span>${escapeHtml(c.label)}</span>
        <span class="cmd-item-type">${escapeHtml(c.type)}</span>
      </button>
    `
    )
    .join('');
  cmdList.querySelectorAll('.cmd-item').forEach((btn) => {
    btn.addEventListener('click', () => runCommand(Number(btn.dataset.cmdIdx)));
  });
}

function runCommand(idx) {
  const item = filteredCmds[idx];
  closeCmd();
  if (item) item.action();
}

function openCmd() {
  if (!cmdModal) return;
  cmdModal.hidden = false;
  document.body.style.overflow = 'hidden';
  if (cmdInput) {
    cmdInput.value = '';
    renderCmdList('');
    setTimeout(() => cmdInput.focus(), 20);
  }
}

function closeCmd() {
  if (!cmdModal) return;
  cmdModal.hidden = true;
  if (projectModal?.hidden) document.body.style.overflow = '';
}

document.getElementById('cmdTrigger')?.addEventListener('click', openCmd);
document.getElementById('footerCmd')?.addEventListener('click', openCmd);
document.getElementById('closeCmd')?.addEventListener('click', closeCmd);
cmdModal?.addEventListener('click', (e) => { if (e.target === cmdModal) closeCmd(); });

cmdInput?.addEventListener('input', () => renderCmdList(cmdInput.value));
cmdInput?.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    cmdSelected = (cmdSelected + 1) % Math.max(1, filteredCmds.length);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    cmdSelected = (cmdSelected - 1 + Math.max(1, filteredCmds.length)) % Math.max(1, filteredCmds.length);
  } else if (e.key === 'Enter' && filteredCmds.length) {
    e.preventDefault();
    runCommand(cmdSelected);
    return;
  } else {
    return;
  }
  cmdList?.querySelectorAll('.cmd-item').forEach((el, i) => {
    el.classList.toggle('selected', i === cmdSelected);
    if (i === cmdSelected) el.scrollIntoView({ block: 'nearest' });
  });
});

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (cmdModal?.hidden) openCmd();
    else closeCmd();
  } else if (e.key === 'Escape') {
    if (!cmdModal?.hidden) closeCmd();
    if (!projectModal?.hidden) closeProjectModal();
  }
});
