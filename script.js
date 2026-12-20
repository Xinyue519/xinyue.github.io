/* =========================================================
   Data
   ========================================================= */
const CARDS = [
  {
    id: 'mercury', cat: 'Engineering', areas: ['Full-stack', 'Agent'], title: 'AI knowledge gaps & support Copilot', org: 'Mercury · 2026',
    kind: 'stat', bg: '#E9EAF0', fg: '#141414', kicker: 'LLM pipeline · Copilot', big: '59K', sub: 'chatbot conversations clustered a month',
    summary: 'An LLM-powered pipeline that finds where Mercury’s support chatbot escalates to humans, ranks those knowledge gaps and drafts help articles to close them, plus an AI support Copilot for agents serving 450K+ customers.',
    points: [
      'Built an LLM-powered pipeline in TypeScript that clusters ~59K monthly chatbot conversations into ranked knowledge gaps where the bot escalates to humans, then drafts help articles to close them',
      'Orchestrated 2 daily Temporal workflows chaining LLM steps (embedding, pgvector clustering, retrieval, resolution extraction, drafting) with versioned prompts and kill switches',
      'Developed a human-in-the-loop React dashboard for CX to review AI-detected gaps and drafts, using their feedback to tune prompts and similarity thresholds',
      'Extended an AI support Copilot for agents serving 450K+ customers with a case rule engine feeding guidance to the model via tool calls, and a RAG pipeline recommending next-step actions'
    ],
    stack: ['TypeScript', 'React', 'Temporal', 'pgvector', 'LLMs', 'RAG', 'Tool calling'],
    url: 'https://mercury.com/command', linkLabel: 'About Command'
  },
  {
    id: 'datadog', cat: 'Engineering', areas: ['Full-stack'], title: 'ROI analytics for AI agents', org: 'Datadog · 2026',
    kind: 'stat', bg: '#141414', fg: '#FAFAF8', kicker: 'Agent Console', big: '8K+', sub: 'metrics a day, event-driven',
    summary: 'A full-stack ROI feature in Datadog’s Agent Console that turns Jira and GitHub activity into productivity analytics for engineering AI agents.',
    points: [
      'Built and deployed a full-stack platform measuring the ROI of engineering AI agents from Jira and GitHub activity',
      'Event-driven Go microservice consuming Jira webhooks through Kafka, generating 8,000+ daily AI agent productivity metrics, with a PostgreSQL schema migration and historical backfill',
      '2 Kubernetes-hosted gRPC services aggregating user and organization data, cutting data retrieval latency by 18%',
      'Modular React dashboards comparing AI agent productivity and adoption across users and organizations',
      'Helped ship the Agent Console demo for the DASH keynote'
    ],
    stack: ['Go', 'React', 'Kafka', 'Kubernetes', 'gRPC', 'PostgreSQL'],
    url: 'https://docs.datadoghq.com/ai_agents_console/', linkLabel: 'About Agent Console'
  },
  {
    id: 'seated', cat: 'Projects', areas: ['Full-stack', 'Agent'], title: 'Seated', org: 'AI reservation agent', kind: 'cover',
    summary: 'A restaurant discovery and booking app built around a conversational agent: describe what you want and it searches, checks availability, books, modifies or cancels reservations for you, showing every step it takes.',
    points: [
      'Go tool-calling agent that completes multi-step reservation workflows (search, check availability, book, modify, cancel) from natural language, with a step-by-step trace of every action',
      'Postgres schema with PostGIS radius search and pgvector (HNSW) similar-restaurant recommendations, plus Redis sessions and unit tests',
      'React and TypeScript interface with Google Maps and Places APIs for restaurant search and chat'
    ],
    stack: ['Go', 'PostgreSQL', 'PostGIS', 'pgvector', 'Redis', 'React', 'TypeScript', 'OpenAI API', 'Google Maps API'],
    url: 'https://github.com/Xinyue519/seated', linkLabel: 'View on GitHub'
  },
  {
    id: 'wishly', cat: 'Projects', areas: ['Full-stack'], title: 'Wishly', org: 'Wishlist app', kind: 'cover',
    summary: 'A wishlist app where you paste any product link and it pulls in the photo, title and price, with lists you can keep private or share with friends.',
    points: [
      'Link scraper that reads JSON-LD, Open Graph and microdata, with a Shopify product-data fallback for stores that block automated lookups',
      '“Add to Wishly” bookmarklet that captures product details from the page you’re already viewing',
      'Supabase Postgres with Row Level Security so each user only sees their own lists, plus Google sign-in',
      'Public or private share links served through a security-definer function, and PDF export',
      'Deployed on Vercel with a serverless lookup function'
    ],
    stack: ['JavaScript', 'Node.js', 'Supabase', 'PostgreSQL', 'Vercel', 'Google OAuth'],
    url: 'https://wishly-lac.vercel.app/', linkLabel: 'Try Wishly'
  },
  {
    id: 'kdd', cat: 'Research', areas: ['AI/ML'], title: 'Time-series transformers for battery life', org: 'KDD MILETS ’26',
    kind: 'stat', bg: '#ECECE7', fg: '#141414', kicker: 'Published paper', big: '99%', sub: 'improvement over the ridge baseline',
    summary: 'Forecasting the remaining useful life of lithium-ion batteries with transformer-based time-series models and meta-learning, at the Stony Brook AI Innovation Institute.',
    points: [
      'Transformer-based model for forecasting and anomaly detection',
      'Meta-learning applied to foundation time-series models',
      '99% better than ridge regression, 88% better than the foundation-model baseline'
    ],
    stack: ['Transformers', 'Python', 'Meta-learning', 'Time series'],
    url: 'https://kdd-milets.github.io/milets2026/accepted%20papers/23Time-Series%20Transformers%20for%20Battery%20Life%20Estimation%20(4).pdf',
    linkLabel: 'Read the paper'
  },
  {
    id: 'split', cat: 'Projects', areas: ['Full-stack', 'Mobile'], title: 'SplitABill', org: 'Mobile app', kind: 'cover',
    summary: 'A full-stack mobile app that makes splitting party bills painless, with the Google Gemini API providing intelligent assistance and automation.',
    points: [],
    stack: ['React Native', 'Express.js', 'Node.js', 'MongoDB', 'Gemini API', 'JWT'],
    url: 'https://github.com/Xinyue519/SplitABill', linkLabel: 'View on GitHub'
  },
  {
    id: 'jpmc', cat: 'Engineering', areas: ['AI/ML', 'Frontend'], title: 'AI investment chatbot', org: 'JPMorgan Chase · 2024',
    kind: 'stat', bg: '#F3F0EA', fg: '#141414', kicker: 'AI Fellowship · team lead', big: '93%', sub: 'prediction accuracy on 14K+ deals',
    summary: 'Led a team of 4 building a chatbot that helps investors find high-potential startups, backed by a neural network trained on historical investment data.',
    points: [
      'Built Node.js REST APIs and backend services serving ML model predictions to downstream applications',
      'Data processing pipelines that clean and transform 14,000+ records for training and running prediction models',
      'React + Node.js chatbot front end',
      'Helped investors surface fitting opportunities from historical data'
    ],
    stack: ['Node.js', 'REST APIs', 'React', 'Neural networks'],
    url: 'https://www.jpmorganchase.com/', linkLabel: 'JPMorgan Chase'
  },
  {
    id: 'adhd', cat: 'Research', areas: ['AI/ML'], title: 'ADHD prediction from neuroimaging', org: 'Top 0.03% Kaggle', kind: 'cover', kicker: 'Top 0.03% on Kaggle',
    summary: 'A neural network predicting ADHD and sex classification from neuroimaging data for the WiDS Datathon 2025.',
    points: ['Ranked top 0.03% on Kaggle', '#1 across Break Through Tech’s Cornell, MIT and UCLA cohorts'],
    stack: ['TensorFlow', 'Python', 'NumPy', 'Pandas'],
    url: 'https://github.com/wids-teamConscious/WIDS-Datathon-2025', linkLabel: 'View on GitHub'
  },
  {
    id: 'nutri', cat: 'Projects', areas: ['Full-stack', 'Agent'], title: 'NutriBot', org: 'AI meal planner', kind: 'cover',
    summary: 'An AI-native meal-planning assistant that gives personalized recipe recommendations through natural, multi-turn conversations, with voice support.',
    points: [
      'End-to-end full-stack app with FastAPI, React, OpenAI API and SerpAPI, recommending recipes through multi-turn conversations',
      'RAG architecture with Qdrant and embeddings, plus backend logic for dietary filters, calorie tracking and context-aware responses',
      'Google TTS integration for voice support',
      'Containerized with Docker, with Redis caching to improve response latency and scalability'
    ],
    stack: ['React', 'FastAPI', 'Python', 'OpenAI API', 'SerpAPI', 'Qdrant', 'Redis', 'Docker', 'Google TTS'],
    url: 'https://github.com/Xinyue519/nutribot', linkLabel: 'View on GitHub'
  },
  {
    id: 'hopper', cat: 'Projects', areas: ['Game dev'], title: 'Captain Hopper', org: 'Unity · Hackathon', kind: 'cover', kicker: 'Hackathon winner',
    summary: 'A desktop study-buddy pomodoro with an engaging reward system.',
    points: ['Winner of the “Most Hopper” mini track at HopperHacks X', 'Built in Unity (C#) with a team of three, all new to Unity'],
    stack: ['C#', 'Unity'],
    url: 'https://devpost.com/software/captain-hopper', linkLabel: 'View on Devpost'
  },
  {
    id: 'airbnb', cat: 'Research', areas: ['AI/ML'], title: 'Airbnb price predictor', org: 'ML model', kind: 'cover',
    summary: 'A machine-learning model predicting New York Airbnb prices from historical listing data.',
    points: [],
    stack: ['Python', 'scikit-learn', 'Pandas', 'NumPy', 'Seaborn'],
    url: 'https://github.com/Xinyue519/Airbnb-Price-Predictor', linkLabel: 'View on GitHub'
  }
];

const EXPS = [
  { id: 'mercury', areas: ['Full-stack', 'Agent'], domain: 'mercury.com', org: 'Mercury', title: 'Software Engineering Intern', dates: 'Sep 2026 – Now', url: 'https://mercury.com/',
    intro: 'Building AI tools that help Mercury’s support team serve 450K+ customers.',
    groups: [
      { heading: 'Knowledge-gap pipeline', items: [
        'Built an LLM-powered pipeline in TypeScript that clusters ~59K monthly chatbot conversations into ranked knowledge gaps where the bot escalates to humans, then drafts help articles to close them',
        'Orchestrated 2 daily Temporal workflows chaining LLM steps (embedding, pgvector clustering, retrieval, resolution extraction, drafting) with versioned prompts and kill switches',
        'Developed a human-in-the-loop React dashboard for CX to review AI-detected gaps and drafts, using their feedback to tune prompts and similarity thresholds'
      ] },
      { heading: 'Support Copilot', items: [
        'Designed and built a new Copilot interface from scratch in React and TypeScript, collaborating with engineers on AI-powered support workflows and modernizing legacy Zendesk functionality',
        'Extended the Copilot with a case rule engine that feeds guidance to the model via tool calls, and a RAG pipeline recommending next-step actions',
        'Developed AI-powered shortcut recommendations in Command, so agents reach the right support action faster',
        'Engineered and optimized customer-facing UI components, debugging frontend issues to improve reliability and consistency across Mercury’s platform'
      ] }
    ],
    stack: ['TypeScript', 'React', 'Temporal', 'pgvector', 'LLMs', 'RAG', 'Tool calling', 'Zendesk'] },
  { id: 'datadog', areas: ['Full-stack'], domain: 'datadoghq.com', org: 'Datadog', title: 'Software Engineering Intern', dates: 'May 2026 – Aug 2026', url: 'https://www.datadoghq.com/',
    bullets: [
      'Built and deployed a full-stack platform measuring the ROI of engineering AI agents, turning Jira and GitHub activity into productivity insights (Go, React, Kubernetes, PostgreSQL)',
      'Engineered an event-driven Go microservice consuming Jira webhooks through Kafka to generate 8,000+ daily AI agent productivity metrics, with a PostgreSQL schema migration and historical backfill',
      'Designed and deployed 2 Kubernetes-hosted gRPC services aggregating user and organization data for agent analytics, reducing data retrieval latency by 18%',
      'Developed modular React dashboards that let teams compare AI agent productivity and adoption across users and organizations'
    ] },
  { id: 'sbuai', areas: ['AI/ML'], domain: 'stonybrook.edu', org: 'Stony Brook AI Innovation Institute', title: 'Deep Learning Researcher', dates: 'Aug 2025 – Jun 2026', url: 'https://ai.stonybrook.edu/',
    bullets: [{ text: 'Paper accepted to ', link: 'KDD MILETS ’26', url: 'https://kdd-milets.github.io/milets2026/' }, 'Transformer + meta-learning models for battery remaining useful life'] },
  { id: 'eyecando', areas: ['Frontend'], domain: 'eyecando.org', logo: 'img/logos/eyecando.png', org: 'EyeCanDo', title: 'Front-end Developer', dates: 'Feb 2025 – May 2025', url: 'https://eyecando.org/',
    bullets: ['Redesigned the lab website', 'Improved page load by 30%, achieved better accessibility and mobile support'] },
  { id: 'jpmc', areas: ['Full-stack', 'AI/ML'], domain: 'jpmorganchase.com', org: 'JPMorgan Chase', title: 'AI Fellow', dates: 'Aug 2024 – Dec 2024', url: 'https://www.jpmorganchase.com/',
    bullets: [
      'Built Node.js REST APIs and backend services to serve ML model predictions to downstream applications',
      'Engineered data processing pipelines to clean and transform 14,000+ records for training and running prediction models',
      'Led a team of 4 on an AI investment chatbot recommending startups'
    ] },
  { id: 'btai', areas: ['AI/ML'], domain: 'tech.cornell.edu', org: 'Cornell Tech', title: 'AI Fellow', dates: 'May 2024 – May 2025', url: 'https://tech.cornell.edu/',
    bullets: ['Selected from 3,000+ applicants', 'Scalable ML pipelines with testing and validation for reproducibility'] },
  { id: 'elitelink', areas: ['AI/ML'], domain: 'elitelinkadmission.com', org: 'EliteLink', title: 'Research Assistant', dates: 'Jul 2023 – Jul 2024', url: 'https://www.elitelinkadmission.com/',
    bullets: ['Trends and applications of Al in education', 'Guest speaker at Rider University and Beijing Normal University'] }
];

const FILTERS = [['all', 'All projects'], ['Full-stack', 'Full-stack'], ['Frontend', 'Frontend'], ['Backend', 'Backend'], ['Agent', 'Agent'], ['AI/ML', 'AI / ML']];

/* Full-stack work counts toward both Frontend and Backend. */
const FILTER_MATCH = { 'Frontend': ['Frontend', 'Full-stack'], 'Backend': ['Backend', 'Full-stack'] };

const areasHTML =(areas, cls) => `<span class="${cls}">${areas.map((a) => `<span>${esc(a)}</span>`).join('')}</span>`;
const EMAIL = 'xysu05@gmail.com';
const RESUME_URL = 'https://docs.google.com/document/d/1PmCVxzoghWh1V563ctxFxDb6pZa7Kwh59XTPrKoH6PU/edit?usp=sharing';
document.querySelectorAll('[data-resume]').forEach((a) => { a.href = RESUME_URL; });

/* =========================================================
   Helpers
   ========================================================= */
const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Designed covers — swap any of these for a real <img> once you have screenshots. */
function coverHTML(id) {
  switch (id) {
    case 'split': {
      const people = [['Ana', '#1F4A50'], ['Ben', '#C8664A'], ['Kai', '#4B4FC4'], ['Mo', '#3F5A34']];
      return `<div class="cv cv-split" role="img" aria-label="SplitABill mockup: a dinner bill split between four friends">
        <div class="ghost" aria-hidden="true"></div>
        <div class="cv-card bill">
          <div class="row"><b style="font-size:calc(17 * var(--u))">Friday dinner</b><span class="mono" style="font-size:calc(12 * var(--u));color:#4F5B5D">$186.40</span></div>
          <div class="toggle"><span class="on">Even</span><span>By item</span></div>
          ${people.map(([n, c]) => `<div class="person"><span class="av" style="background:${c}">${n[0]}</span><span class="name">${n}</span><span class="mono" style="font-size:calc(13 * var(--u))">$46.60</span></div>`).join('')}
          <div class="ai"><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>Ask Gemini: who had the wine?</div>
        </div>
      </div>`;
    }
    case 'nutri':
      return `<div class="cv cv-nutri" role="img" aria-label="NutriBot mockup: a chat asking for recipes from ingredients">
        <div class="chat">
          <div class="me">I have chicken, spinach and rice. Dinner ideas?</div>
          <div class="bot-row"><span class="bot-av">NB</span>
            <div class="cv-card bot">Here are two that use everything:
              <div class="recipe"><span class="thumb" style="background:#8FA97C"></span><span><b>Garlic spinach chicken bowl</b><small>25 MIN · 1 PAN</small></span></div>
              <div class="recipe"><span class="thumb" style="background:#E2A65B"></span><span><b>Chicken fried rice</b><small>20 MIN · LEFTOVER RICE</small></span></div>
            </div>
          </div>
        </div>
      </div>`;
    case 'adhd': {
      let cells = '';
      for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) {
        const t = i === j ? 1 : Math.abs(Math.sin((i + 1) * (j + 1) * 0.37) * Math.cos((i - j) * 0.6));
        const c = t > 0.86 ? '#C8664A' : t > 0.62 ? '#3F5A34' : t > 0.38 ? '#8FA97C' : t > 0.18 ? '#C9D8B6' : '#EEF2E6';
        cells += `<span style="background:${c}"></span>`;
      }
      return `<div class="cv cv-adhd" role="img" aria-label="ADHD prediction cover: a brain connectivity matrix feeding two predictions">
        <div class="flow">
          <div class="left"><span class="label">Connectome</span><div class="matrix">${cells}</div></div>
          <svg class="arrow-svg" viewBox="0 0 34 20" fill="none" stroke="#141414" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 10h28M23 3l7 7-7 7"/></svg>
          <div class="tasks">
            <div class="task"><small>TASK 1</small><b>ADHD</b></div>
            <div class="task"><small>TASK 2</small><b>Sex</b></div>
          </div>
        </div>
      </div>`;
    }
    case 'hopper':
      return `<div class="cv cv-hopper" role="img" aria-label="Captain Hopper cover: a pomodoro focus timer with reward progress">
        <div class="ring">
          <svg viewBox="0 0 190 190" aria-hidden="true">
            <circle cx="95" cy="95" r="80" fill="#FFFFFF" stroke="#E4E5F8" stroke-width="14"/>
            <circle cx="95" cy="95" r="80" fill="none" stroke="#4B4FC4" stroke-width="14" stroke-linecap="round" stroke-dasharray="503" stroke-dashoffset="141" transform="rotate(-90 95 95)"/>
          </svg>
          <div class="time"><b>18:00</b><small>Focus</small></div>
        </div>
        <div class="pips"><i class="pip"></i><i class="pip"></i><i class="pip"></i><i class="pip off"></i><span>Session 3 of 4 · reward next</span></div>
      </div>`;
    case 'airbnb': {
      const actual = [92, 80, 86, 64, 70, 52, 58, 44, 50, 36, 42, 30];
      const pred = [88, 84, 80, 68, 66, 56, 54, 48, 46, 40, 38, 33];
      const path = (a) => a.map((y, i) => (i ? 'L' : 'M') + (8 + i * 27.6).toFixed(1) + ' ' + (y + 10)).join(' ');
      return `<div class="cv cv-airbnb" role="img" aria-label="Airbnb price predictor cover: predicted versus actual nightly price chart">
        <div class="cv-card chart">
          <div class="head"><b>NYC nightly price</b><span class="legend"><span><i style="background:#BDBDB5"></i>Actual</span><span><i style="background:#D9534F"></i>Predicted</span></span></div>
          <svg viewBox="0 0 320 150" width="100%" aria-hidden="true" style="display:block">
            <line x1="0" y1="140" x2="320" y2="140" stroke="#E6E6E0"/><line x1="0" y1="95" x2="320" y2="95" stroke="#F0F0EA"/><line x1="0" y1="50" x2="320" y2="50" stroke="#F0F0EA"/>
            <path d="${path(actual)}" fill="none" stroke="#BDBDB5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="${path(pred)}" fill="none" stroke="#D9534F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <div class="tags"><span class="on">Manhattan</span><span>Brooklyn</span><span>Queens</span><span>Bronx</span></div>
        </div>
      </div>`;
    }
    case 'wishly':
      return `<div class="cv cv-wishly" role="img" aria-label="Wishly cover: a pasted product link turned into a wishlist item with photo and price">
        <div class="stackw">
          <div class="cv-card paste"><span class="mono url">store.moma.org/products/flos-ic…</span><span class="btn">Add</span></div>
          <div class="cv-card item">
            <div class="photo" aria-hidden="true">
              <svg viewBox="0 0 60 80"><circle cx="30" cy="18" r="13" fill="#FFF6E0" stroke="#C9A24A" stroke-width="2.5"/><line x1="30" y1="31" x2="30" y2="70" stroke="#C9A24A" stroke-width="3"/><ellipse cx="30" cy="72" rx="13" ry="3.5" fill="#C9A24A"/></svg>
            </div>
            <div class="info"><b>Flos IC floor lamp</b><small class="mono">STORE.MOMA.ORG</small><span class="hearts">♥♥♡</span></div>
            <span class="price">$1,115</span>
          </div>
        </div>
      </div>`;
    case 'seated':
      return `<div class="cv cv-seated" role="img" aria-label="Seated cover: a chat booking a table, with the agent's step-by-step trace">
        <div class="chat">
          <div class="me">Table for 4, Italian, West Village, Friday 7pm</div>
          <div class="cv-card trace">
            <div class="step"><i class="ok"></i><b class="mono">search_restaurants</b><small>6 found</small></div>
            <div class="step"><i class="ok"></i><b class="mono">check_availability</b><small>7:00 · 7:30</small></div>
            <div class="step"><i class="ok"></i><b class="mono">book_table</b><small>confirmed</small></div>
            <div class="done">Booked: Trattoria Luce, Fri 7:00 PM, party of 4</div>
          </div>
        </div>
      </div>`;
    default: return '';
  }
}

function mediaHTML(c) {
  if (c.kind === 'stat') {
    return `<div class="stat" style="background:${c.bg};color:${c.fg}">
      <div class="stat-top"><span class="stat-kicker">${esc(c.kicker)}</span>${areasHTML(c.areas, 'areas')}</div>
      <div><span class="stat-big">${esc(c.big)}</span><span class="stat-sub">${esc(c.sub)}</span></div>
    </div>`;
  }
  const inner = c.kind === 'img'
    ? `<img src="${esc(c.img)}" alt="" style="width:100%;height:100%;object-fit:cover;display:block">`
    : coverHTML(c.id);
  return inner + (c.kicker ? `<span class="media-kicker">${esc(c.kicker)}</span>` : '') + areasHTML(c.areas, 'areas media-areas');
}

/* =========================================================
   Tabs (hash-routed so each tab has its own link)
   ========================================================= */
const TABS = ['projects', 'experience', 'about'];

function showTab(name, { scroll = true } = {}) {
  if (name === 'work') name = 'projects'; // old links
  if (!TABS.includes(name)) name = 'projects';
  document.querySelectorAll('[data-panel]').forEach((p) => {
    const on = p.dataset.panel === name;
    p.hidden = !on;
    if (on) { p.classList.remove('panel-in'); void p.offsetWidth; p.classList.add('panel-in'); }
  });
  document.querySelectorAll('.tab').forEach((t) => {
    if (t.dataset.tab === name) t.setAttribute('aria-current', 'page');
    else t.removeAttribute('aria-current');
  });
  if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
  // Panels measure 0 while hidden; let widgets like the carousel re-measure.
  requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
}

window.addEventListener('hashchange', () => showTab(location.hash.slice(1)));

/* =========================================================
   Work grid
   ========================================================= */
let filter = 'all';

function renderFilters() {
  $('#filters').innerHTML = FILTERS.map(([id, label]) =>
    `<button type="button" class="chip" data-filter="${id}" aria-pressed="${filter === id}">${label}</button>`).join('');
}

/* Small greyscale company logo for cards that match a role in EXPS (Mercury, Datadog, JPMorgan). */
const PERSONAL_ICON = '<svg class="org-logo org-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>';
const RESEARCH_ICON = '<svg class="org-logo org-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2v7.5a2 2 0 0 1-.2.9L4.7 20.5a1 1 0 0 0 .9 1.5h12.8a1 1 0 0 0 .9-1.5l-5.1-10.1a2 2 0 0 1-.2-.9V2M8.5 2h7M7 16h10"/></svg>';
const RESEARCH_SRC = { kdd: 'KDD MILETS', adhd: 'Kaggle', };
const YEARS = { seated: 2026, wishly: 2026, split: 2026, nutri: 2025, hopper: 2025, kdd: 2026, adhd: 2025, airbnb: 2024 };
const orgLabel = (c) => {
  const yr = YEARS[c.id] ? ` · ${YEARS[c.id]}` : '';
  if (c.cat === 'Projects') return `Personal project${yr}`;
  if (c.cat === 'Research') return `${RESEARCH_SRC[c.id] ? RESEARCH_SRC[c.id] + ', ' : ''}Research${yr}`;
  return c.org;
};

function orgLogo(c) {
  const e = EXPS.find((x) => x.id === c.id);
  if (!e) return c.cat === 'Projects' ? PERSONAL_ICON : c.cat === 'Research' ? RESEARCH_ICON : '';
  const src = e.logo || `https://www.google.com/s2/favicons?domain=${encodeURIComponent(e.domain)}&sz=64`;
  return `<img class="org-logo" src="${src}" alt="" width="16" height="16" loading="lazy" onerror="this.remove()">`;
}

function cardHTML(c) {
  return `<button type="button" class="card reveal" data-open="${c.id}" aria-label="Open ${esc(c.title)}">
    <div class="media">${mediaHTML(c)}</div>
    <div class="card-meta">
      <span class="card-title">${esc(c.title)} <span class="go" aria-hidden="true">→</span></span>
      <span class="card-org">${orgLogo(c)}${esc(orgLabel(c))}</span>
    </div>
  </button>`;
}

function renderCards() {
  const list = CARDS.filter((c) => filter === 'all' || (FILTER_MATCH[filter] || [filter]).some((a) => c.areas.includes(a)));
  const left = list.filter((_, i) => i % 2 === 0);
  const right = list.filter((_, i) => i % 2 === 1);
  $('#cards').innerHTML =
    `<div class="col">${left.map(cardHTML).join('')}</div>` +
    `<div class="col offset">${right.map(cardHTML).join('')}</div>`;
}

$('#filters').addEventListener('click', (e) => {
  const b = e.target.closest('[data-filter]');
  if (!b) return;
  filter = b.dataset.filter;
  renderFilters();
  renderCards();
});

/* =========================================================
   Project dialog
   ========================================================= */
const backdrop = $('#backdrop');
let lastFocus = null;

function openProject(id) {
  const c = CARDS.find((x) => x.id === id);
  if (!c) return;
  lastFocus = document.activeElement;
  $('#sheet-media').innerHTML = mediaHTML(c);
  $('#sheet-media').style.background = c.bg || '';
  $('#sheet-meta').textContent = `${c.org} · ${c.cat}`;
  $('#sheet-title').textContent = c.title;
  $('#sheet-summary').textContent = c.summary;
  $('#sheet-points').innerHTML = c.points.map((p) => `<li>${esc(p)}</li>`).join('');
  $('#sheet-stack').innerHTML = c.stack.map((s) => `<span>${esc(s)}</span>`).join('');
  const link = $('#sheet-link');
  link.href = c.url;
  link.textContent = `${c.linkLabel} ↗`;
  backdrop.hidden = false;
  document.body.classList.add('no-scroll');
  $('#sheet-close').focus();
}

function closeProject() {
  backdrop.hidden = true;
  document.body.classList.remove('no-scroll');
  if (lastFocus) lastFocus.focus();
}

$('#cards').addEventListener('click', (e) => {
  const card = e.target.closest('[data-open]');
  if (card) openProject(card.dataset.open);
});
$('#sheet-close').addEventListener('click', closeProject);
backdrop.addEventListener('click', (e) => { if (e.target === backdrop) closeProject(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !backdrop.hidden) closeProject(); });

/* =========================================================
   Experience accordion
   ========================================================= */
let openExp = 'mercury';

/* Company logos: uses e.logo if set (e.g. 'img/logos/mercury.svg'),
   otherwise the company's favicon via Google's favicon service.
   Falls back to the company's initial if the image can't load. */
function logoHTML(e) {
  const src = e.logo || `https://www.google.com/s2/favicons?domain=${encodeURIComponent(e.domain)}&sz=128`;
  return `<span class="exp-logo" data-initial="${esc(e.org[0])}"><img src="${src}" alt="" width="28" height="28" loading="lazy" onerror="this.remove()"></span>`;
}

/* A bullet is plain text, or { text, link, url, after } to link part of it. */
const bulletHTML = (b) => typeof b === 'string' ? esc(b)
  : `${esc(b.text || '')}<a href="${esc(b.url)}" target="_blank" rel="noopener" class="experience-link">${esc(b.link)}</a>${esc(b.after || '')}`;

function renderExp() {
  $('#exp-list').innerHTML = EXPS.map((e) => {
    const open = e.id === openExp;
    return `<div class="exp">
      <button type="button" class="exp-row" data-exp="${e.id}" aria-expanded="${open}">
        <span class="exp-org">${logoHTML(e)}<span>${esc(e.org)}</span></span>
        <span class="exp-title">${esc(e.title)}</span>
        ${areasHTML(e.areas, 'areas exp-areas')}
        <span class="exp-dates">${esc(e.dates)}</span>
        <span class="exp-sign" aria-hidden="true">${open ? '−' : '+'}</span>
      </button>
      ${open ? `<div class="exp-body">
        ${e.intro ? `<p class="exp-intro">${esc(e.intro)}</p>` : ''}
        ${e.groups
          ? e.groups.map((g) => `<div class="exp-group"><h3 class="exp-group-title">${esc(g.heading)}</h3><ul>${g.items.map((b) => `<li>${esc(b)}</li>`).join('')}</ul></div>`).join('')
          : `<ul>${e.bullets.map((b) => `<li>${bulletHTML(b)}</li>`).join('')}</ul>`}
        ${e.stack ? `<div class="stack">${e.stack.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
        <a class="u mono-link" href="${e.url}" target="_blank" rel="noopener">Visit ${esc(e.org)} ↗</a>
      </div>` : ''}
    </div>`;
  }).join('');
}

$('#exp-list').addEventListener('click', (e) => {
  const b = e.target.closest('[data-exp]');
  if (!b) return;
  openExp = openExp === b.dataset.exp ? null : b.dataset.exp;
  renderExp();
});

/* =========================================================
   Footer: email (opens mail + copies), back to top
   ========================================================= */
let copyTimer;
$('#email-link').addEventListener('click', () => {
  // Let the mailto: open, and copy the address too.
  const note = $('#copied');
  const done = () => {
    note.textContent = 'Copied to clipboard ✓';
    note.classList.remove('show'); void note.offsetWidth; note.classList.add('show');
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { note.textContent = ''; }, 2200);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(EMAIL).then(done).catch(() => {});
  }
});

$('#to-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* =========================================================
   About: photo carousel
   Add photos to img/ and list them here, e.g.
   { src: 'img/hike.jpg', alt: 'Hiking in the Catskills', caption: 'Catskills, 2026' }
   Entries with an empty src show a placeholder tile.
   ========================================================= */
const PHOTOS = [
  { src: 'img/carousel/1.JPG'},
  { src: 'img/carousel/2.JPG'},    
  { src: 'img/carousel/3.JPG'},    
  { src: 'img/carousel/4.JPG'},    
  { src: 'img/carousel/5.JPG'},    
  { src: 'img/carousel/6.JPG'},    
  { src: 'img/carousel/7.jpg'},
  { src: 'img/carousel/8.JPG'},
  { src: 'img/carousel/9.jpg'},
  { src: 'img/carousel/10.PNG'},
  { src: 'img/carousel/11.JPG'},
  { src: 'img/carousel/12.jpg'},
];

function initCarousel() {
  const track = $('#car-track');
  if (!track || !PHOTOS.length) return;

  const slide = (p, dup) => `
    <figure class="slide"${dup ? ' aria-hidden="true"' : ''}>
      <div class="slide-media">
        ${p.src
          ? `<img src="${esc(p.src)}" alt="${dup ? '' : esc(p.alt || p.caption || '')}" loading="lazy">`
          : `<div class="slide-empty"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/></svg>Photo coming soon</div>`}
      </div>
      ${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ''}
    </figure>`;

  // Two copies back to back so the loop is seamless; the second is hidden from screen readers.
  track.innerHTML = PHOTOS.map((p) => slide(p, false)).join('') + PHOTOS.map((p) => slide(p, true)).join('');
  // Keep the speed steady (~6s per photo) no matter how many photos there are.
  track.style.setProperty('--duration', `${PHOTOS.length * 6}s`);
}

/* =========================================================
   Init
   ========================================================= */
renderFilters();
renderCards();
renderExp();
initCarousel();
showTab(location.hash.slice(1) || 'projects', { scroll: false });
