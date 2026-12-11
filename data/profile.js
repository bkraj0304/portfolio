/*
 * ============================================================
 *  PROFILE DATA: the only file you need to edit.
 * ============================================================
 *  Every word, number and link on the site comes from here.
 *  - To change text: edit the value between the quotes.
 *  - To add an item (job, project, stat, skill, review): copy an
 *    existing { ... } block in that list, paste it, and edit it.
 *  - To hide a whole section: make its list empty, e.g. reviews: []
 *  Keep the commas between items and the quotes around text.
 * ============================================================
 */
window.PROFILE = {
  /* ---------- Basics ---------- */
  name: "Bhaskar Raj",
  role: "AI Backend Engineer",
  // Short summary under your name, shown with | separators
  tagline: [
    "GenAI & LLM Systems",
    "Document Intelligence",
    "Scalable Python Backends",
    "1.5+ years shipping production AI"
  ],
  location: "Hyderabad, India",
  availability: "Open to full-time AI Backend & GenAI roles",
  email: "bkraj0304@gmail.com",

  links: {
    linkedin: "https://www.linkedin.com/in/bhaskar-raj-258131300",
    github: "https://github.com/bkraj0304",
    leetcode: "https://leetcode.com/u/raj0304",
    resume: "" // paste a public link to your resume PDF to show a "Resume" button
  },

  // Small chips in the hero
  heroTags: ["Python", "LLMs & RAG", "Agentic AI", "Django", "PostgreSQL", "NIT Manipur '25"],

  // The three steps drawn in the hero illustration
  pipeline: {
    caption: "The pipeline I lead, from drawing to validated document",
    steps: ["Station drawing", "LLM extraction", "KAVACH doc"]
  },

  /* ---------- Impact numbers ---------- */
  stats: [
    { value: "~93%", label: "field-level extraction accuracy" },
    { value: "6+", label: "railway zones served" },
    { value: "3+", label: "OEM clients handled" },
    { value: "2 days → 1 hr", label: "layout preparation per station" },
    { value: "40 s → 2 s", label: "response time on long jobs" }
  ],

  /* ---------- Experience (newest first) ---------- */
  experience: [
    {
      company: "Vassar Labs",
      title: "AI Backend Engineer",
      team: "KAVACH · Indian Railways anti-collision system",
      period: "Oct 2025 – Present",
      place: "Hyderabad",
      badge: "Module Lead",
      points: [
        "Module Lead for converting railway station engineering drawings into KAVACH anti-collision documents; owned it from requirements to deployment for 3+ OEM clients across 6+ railway zones.",
        "Built an LLM-based extraction pipeline that turns unstructured, dynamic station drawings into structured data, reaching ~93% field-level accuracy across 150+ stations.",
        "Contributed to the station layout generation engine, cutting layout preparation from ~2 days to under 1 hour per station.",
        "Designed rule-based algorithms for structure detection, optimal sensor placement and automated tagging, replacing ~80% of manual engineering effort.",
        "Built human-in-the-loop review with a rule-based validator, cutting correction effort by ~70%.",
        "Moved client rules into a database-driven rule engine so new OEMs and zones need no code changes; cut response time from ~40 s to under 2 s with background workers."
      ]
    },
    {
      company: "Vassar Labs",
      title: "GenAI Engineer Intern",
      team: "Email & Document Intelligence",
      period: "Mar 2025 – Sep 2025",
      place: "Hyderabad",
      badge: "",
      points: [
        "Owned document extraction for an agentic email-automation pipeline, improving field-level accuracy from ~78% to 92%.",
        "Built AI-driven intent classification across 8 categories with ~90% accuracy on 500+ labelled emails.",
        "Automated triage, cutting handling time from ~3 min to ~30 s per email across 300+ emails a day.",
        "Resolved 150+ bugs across extraction, classification and reply modules."
      ]
    },
    {
      company: "EDULYT India",
      title: "Data Analyst Intern",
      team: "Fraud detection proof of concept",
      period: "Jun 2023 – Jul 2023",
      place: "Remote",
      badge: "",
      points: [
        "Built an end-to-end fraud detection proof of concept on 50K+ transactions.",
        "Engineered 10+ features that improved recall by ~15%; best of 4 models reached ~0.88 F1-score."
      ]
    }
  ],

  /* ---------- Projects & case studies ---------- */
  projects: [
    {
      type: "Production · Vassar Labs",
      name: "KAVACH drawing-to-document pipeline",
      summary: "An AI pipeline that reads railway station drawings and produces validated anti-collision documents.",
      stack: ["LLMs", "Python", "Django", "PostgreSQL", "Background workers"],
      problem: "Engineers spent days turning each station's drawings into KAVACH documents by hand, and every OEM and zone had its own rules.",
      approach: "LLM-based extraction into structured data, rule-based algorithms for sensor placement and tagging, a validator plus human review, and client rules kept in the database.",
      result: "~93% extraction accuracy across 150+ stations; layout preparation down from ~2 days to under 1 hour; new clients onboarded without code changes.",
      link: "" // optional public link (demo or repo)
    },
    {
      type: "Production · Internship",
      name: "Agentic email & document intelligence",
      summary: "A pipeline that classifies incoming email, extracts data from attachments and drafts replies.",
      stack: ["LLMs", "OCR", "Intent classification", "Agents"],
      problem: "Teams triaged hundreds of emails and attachments a day by hand.",
      approach: "Document parsing and OCR for attachments, AI intent classification across 8 categories, and a sentiment-aware reply agent fed by structured data.",
      result: "Extraction accuracy up from ~78% to 92%; handling time from ~3 min to ~30 s per email.",
      link: ""
    },
    {
      type: "Personal project",
      name: "QueryMind",
      summary: "An agentic chatbot that answers knowledge-based questions with multi-step reasoning.",
      stack: ["LangGraph", "React.js", "PostgreSQL", "OpenAI API"],
      problem: "Single-shot chatbots struggle with questions that need several reasoning steps.",
      approach: "Modelled the agent as a LangGraph workflow, stored conversations in PostgreSQL and built the chat interface in React.",
      result: "A working agent that plans and answers multi-step questions through a clean chat UI.",
      link: ""
    },
    {
      type: "Personal project",
      name: "FeedFrenzy",
      summary: "A social media app with login, a personal dashboard and post sharing.",
      stack: ["React.js", "Node.js", "PostgreSQL", "Web APIs"],
      problem: "Learn full-stack development end to end on a real product shape.",
      approach: "React front end, Node.js APIs for auth and posts, PostgreSQL for users and posts.",
      result: "Three core features shipped: login, dashboard and post sharing.",
      link: ""
    }
  ],

  /* ---------- Reviews / testimonials ----------
   * Add real quotes from managers, teammates or clients.
   * The section stays hidden while this list is empty. Example:
   * { quote: "Bhaskar owned the module end to end...", name: "Full Name", role: "Engineering Manager, Company" }
   */
  reviews: [],

  /* ---------- Skills ---------- */
  skills: [
    { group: "GenAI & LLM", items: ["RAG", "LLMs", "Embeddings", "Vector databases", "Agentic AI", "LangGraph", "Prompt engineering", "Intent classification", "Gemini", "OpenAI API"] },
    { group: "Backend & data", items: ["Python", "Django", "Node.js", "REST APIs", "Celery", "Async programming", "PostgreSQL", "Redis", "SQL"] },
    { group: "AI/ML & documents", items: ["Machine learning", "Document understanding", "OCR", "Feature engineering"] },
    { group: "Tools & core CS", items: ["React.js", "Docker", "Git", "Azure (basics)", "Postman", "C++", "Data structures", "Algorithms"] }
  ],

  /* ---------- Education ---------- */
  education: [
    { school: "NIT Manipur", detail: "B.Tech, Computer Science & Engineering · 2021–2025", score: "9.01 / 10" },
    { school: "Delhi Public School, Ranchi", detail: "Class XII · 2020", score: "95%" },
    { school: "D.A.V. Public School, Hehal", detail: "Class X · 2018", score: "91.8%" }
  ],

  /* ---------- Achievements ---------- */
  achievements: [
    { title: "AIR 17, NCAT 2024", detail: "Naukri Campus Aptitude Test, all-India rank", mark: "#17" },
    { title: "Branch Topper", detail: "Semesters 1 and 4, NIT Manipur", mark: "×2" }
  ],

  /* ---------- Contact section ---------- */
  contact: {
    heading: "Let's build something reliable",
    text: "Open to full-time AI Backend and GenAI engineering roles. Happy to walk through any of the work above."
  }
};
