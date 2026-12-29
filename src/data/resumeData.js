export const personalInfo = {
    name: 'Ridham Patel',
    title: 'Full Stack Developer & AI Enthusiast',
    subtitle: 'MERN Stack • Machine Learning • Backend Systems',
    bio: 'I build fast, scalable, and intelligent digital experiences powered by modern web technologies and AI. Passionate about crafting products that combine clean architecture, smooth user experiences, and real-world problem solving.',
    email: 'ridhampaems@gmail.com',
    phone: '+91 9313887585',
    location: 'Ahmedabad, Gujarat, India',
    linkedin: 'https://www.linkedin.com/in/ridham-44-patel',
    github: 'https://github.com/ridham44',
};

export const education = [
    {
        degree: 'Bachelor of Computer Science and Technology',
        institution: 'LJ Institute of Engineering and Technology, LJ University',
        period: '2022 – 2026',
        gpa: '7.98 / 10',
    },
    {
        degree: 'School Education',
        institution: 'Best High School, Ahmedabad',
        period: '2010 – 2022',
    },
];

export const experience = [
    {
        title: 'AI/ML Developer',
        company: 'Work24',
        period: 'Aug 2026 - Present',
        current: true,
        points: [
            'Hyphen OI Workforce: Contributed to My OI, a LiveKit voice and chat assistant that answers from company knowledge and automates meeting booking, reminders, approvals, and email replies. Integrated 7 TTS providers with fallbacks and developed a multi-knowledge-base RAG system with row-level security.',
            'NetraIQ: Contributed to an office camera analytics platform running AI on edge PCs and Raspberry Pi 5. Trained a YOLO11 activity classifier, raising laptop-work detection from 54% to 79% on 2,911 unseen images, and developed an offline Windows app with Electron and SQLite.',
            'RecruitIQ: Built a full-stack recruitment platform with hybrid AI screening, LiveKit voice interviews, automated interview reports, and role-based portals for agencies, recruiters, and client HR.',
            'ProBuild ERP: Developing a construction ERP with 130+ Prisma models, NestJS APIs, and Next.js screens, including append-only financial ledgers, approval workflows, and Docker-based deployment.',
        ],
    },
    {
        title: 'MERN Stack Intern',
        company: 'WebEarl Technologies',
        period: 'Mar 2026 - Aug 2026',
        current: false,
        points: [
            'BookBuzz: Built APIs for an academic book marketplace covering OTP/JWT auth, books, purchases, students, and publishers, plus a student book-resale module with an admin approval flow.',
            'PropertyHub: Built APIs for a real-estate platform covering listings, documents, amenities, reviews, shortlists, and filtered search, plus agent management, subscription plans, and visit tracking.',
            'Shoply: Built admin and customer APIs for an e-commerce platform covering products, orders, reviews, and notifications, with session-based admin auth and date-range filtering.',
            'Worked with Node.js, Express.js, MongoDB, and Joi.',
        ],
    },
    {
        title: 'Graphic Design Intern',
        company: 'Art O Print',
        period: 'Nov 2025 - Feb 2026',
        current: false,
        points: [
            'Designed medical product packaging and print-ready box layouts based on client specifications.',
            'Created layouts with accurate dimensions, typography, alignment, and visual consistency.',
        ],
    },
    {
        title: 'Node.js Intern',
        company: 'Communities Heritage Limited (CHL Group)',
        period: 'May 2025 - Oct 2025',
        current: false,
        points: [
            'CHPL Food: Built APIs for a multi-tenant food ordering platform covering menus, combos, orders, payments, coupons, tax, and vendors, with permission-based staff roles. Added a Groq LLM assistant for order questions, PDF billing, and sales reports.',
            'CHPL VI: Developed call analytics APIs for trends, missed calls, callbacks, and state-wise reports with timezone handling, plus tenant, package, and RBAC modules.',
            'Worked with Node.js, Express.js, Sequelize ORM, and MySQL.',
        ],
    },
];

export const skillGroups = [
    {
        category: 'Programming & Development',
        skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Express.js', 'NestJS', 'FastAPI'],
    },
    {
        category: 'Data & Backend',
        skills: ['SQL', 'NoSQL', 'PostgreSQL', 'Redis', 'Qdrant', 'Prisma', 'Html', 'Css', 'Machine Learning', 'Scikit-learn', 'Generative AI', 'RAG', 'LiveKit Agents', 'Data Science'],
    },
    {
        category: 'Tools & Platforms',
        skills: ['Git', 'Docker', 'AWS', 'Power BI', 'Postman', 'Django', '.Net', 'Sequelize ORM'],
    },
];


// Order matters: the Projects page shows these in sequence, PROJECTS_PER_PAGE at a time,
// so the most important work goes first.
export const PROJECTS_PER_PAGE = 6;

export const projects = [

    // ── Page 1: Main projects ─────────────────────────────────────────────
    {
        id: 17,
        title: 'RecruitIQ — AI Recruitment Platform',
        description:
            'AI hiring platform for recruitment agencies: resume parsing, candidate scoring, and fully automated AI voice interviews.',
        details:
            'Agencies post jobs, and an AI pipeline extracts structured requirements, parses resumes, and ranks candidates against each role. Shortlisted candidates take an AI voice interview over LiveKit with Deepgram speech-to-text and text-to-speech, booked from slots or started from an instant link. Qualified candidates are then submitted to the client company’s HR for review. Includes granular recruiter permissions and a public careers portal with guest applications.',
        tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'LiveKit', 'Deepgram', 'OpenRouter'],
        tags: ['AI', 'Voice AI', 'Fullstack', 'React', 'Next.js'],
        github: 'https://github.com/ridham44/RecruitIqNext',
    },
    {
        id: 19,
        title: 'ProBuild ERP — Construction Management System',
        description:
            'ERP for construction contractors that follows money and materials from the first purchase request to the final project cost.',
        details:
            'Covers projects, budgets (BOQ), suppliers, RFQs and quotations, purchase orders, goods receipts, warehouse stock, and material issues, with budget-versus-actual tracking per project. Approval chains scale with document value, and access is role-based. Ledger tables are append-only through database triggers, so corrections are reversal entries and the audit trail stays intact. Built as a Turborepo monorepo with shared Zod schemas and a generated API client.',
        tech: ['NestJS', 'Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Turborepo'],
        tags: ['Fullstack', 'React', 'Next.js', 'Node.js'],
        live: 'https://probuild-erp-seven.vercel.app',
        github: 'https://github.com/ridham44/ProBuild-ERP',
    },
    {
        id: 20,
        title: 'RAVANTRA — Multi-Business E-Commerce Platform',
        description:
            'Fashion, beauty, salon, and lifestyle in one platform, with a single customer account, one cart, and one central admin.',
        details:
            'Combines a full storefront with a salon booking wizard that prevents double-booking at the database level. Checkout re-prices every cart on the server and verifies Razorpay payments by signature, with a webhook backup. Role-based access is enforced in Postgres row-level security, and the admin includes an AI assistant that answers questions over live, role-scoped data.',
        tech: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Razorpay', 'OpenRouter', 'Tailwind CSS'],
        tags: ['AI', 'Fullstack', 'React', 'Next.js'],
        live: 'https://ravantra.vercel.app',
        github: 'https://github.com/OrbitDevStudio-c/Ravantra',
    },
    {
        id: 8,
        title: 'OrbitFood — Multi-Tenant Restaurant Ordering',
        description:
            'Restaurant ordering platform with QR table ordering, live kitchen status, inventory, billing, and separate admin, restaurant, and customer portals.',
        details:
            'Each restaurant gets its own private dashboard for menus, tables, staff roles, inventory, coupons, expenses, billing, and reports. Customers sign in with a mobile OTP, order by table QR, takeaway, or delivery, and track the order live. Every portal includes an AI assistant that answers questions relevant to that user, such as sales for a restaurant or order status for a customer.',
        tech: ['React', 'TypeScript', 'Node.js', 'Express.js', 'Sequelize ORM', 'MySQL'],
        tags: ['AI', 'Fullstack', 'React', 'Node.js'],
        github: 'https://github.com/ridham44/Food',
    },
    {
        id: 21,
        title: 'HireNova — AI Hiring Platform for Students & Companies',
        description:
            'Three-sided hiring platform where students check their job fit with AI, companies screen applicants, and admins track hiring trends.',
        details:
            'Students upload a resume, see how well they fit each open job, and get an AI review of strengths, gaps, and skills to build. Screening blends deterministic skill, experience, and education checks with an LLM’s reading of the resume, and demographic data is never sent to the model. Shortlisted students take an automated AI voice interview, and companies manage HR and employees with per-person permissions.',
        tech: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'LiveKit', 'Deepgram'],
        tags: ['AI', 'Voice AI', 'Fullstack', 'React', 'Node.js'],
        live: 'https://hire-nova-six.vercel.app',
        github: 'https://github.com/OrbitDevStudio-c/HireNova',
    },
    {
        id: 18,
        title: 'KnowledgeVoice — AI Knowledge Base Assistant',
        description:
            'RAG-based assistant that answers questions from uploaded PDF, DOCX, and TXT files with cited sources and voice Q&A.',
        details:
            'Implemented a pipeline for text extraction, chunking, and embeddings with strict per-user data isolation in MongoDB. Answers are generated through OpenRouter with source citations. Added voice Q&A with live transcription and Deepgram text-to-speech, plus JWT authentication with email-OTP verification.',
        tech: ['React', 'Express.js', 'MongoDB', 'OpenRouter', 'Deepgram', 'RAG'],
        tags: ['AI', 'RAG', 'Voice AI', 'Fullstack', 'React', 'Node.js', 'MongoDB'],
        github: 'https://github.com/ridham44/LiveKit-Knowledge-Agent',
    },

    // ── Page 2 ────────────────────────────────────────────────────────────
    {
        id: 1,
        title: 'OrbitDevStudio — Software Agency Platform',
        description:
            'Studio website with an AI project estimator and a built-in assistant that takes text and voice input.',
        details:
            'Prerendered React site with services, case studies, a blog, and a careers section. The pricing page includes an AI project estimator, and the Orbit AI assistant is available on every page. AI features run on serverless functions using OpenRouter with automatic Groq fallback. Per-page metadata, JSON-LD, and a generated sitemap support SEO.',
        tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'OpenRouter'],
        tags: ['AI', 'React', 'Frontend Engineering'],
        live: 'https://orbit-dev-studio.vercel.app/',
        github: 'https://github.com/OrbitDevStudio-c/orbitDevStudio',
    },
    {
        id: 22,
        title: 'NetraIQ — AI Camera Analytics',
        description:
            'Turns existing office cameras into live analytics: people, visits, table use, safety alerts, and AI-written reports.',
        details:
            'An edge device in the office (a PC or Raspberry Pi 5) runs a Python engine built on YOLO and MediaPipe, with one process per camera, and sends results to a Next.js dashboard backed by PostgreSQL. The edge device only makes outgoing connections, so it works behind ordinary office routers. Alerts cover falls, fire, and unknown people. Each company’s data is isolated and camera passwords are stored encrypted.',
        tech: ['Python', 'YOLO', 'MediaPipe', 'Next.js', 'Node.js', 'PostgreSQL', 'Docker'],
        tags: ['AI', 'ML', 'Fullstack', 'React', 'Next.js', 'Node.js', 'Python'],
        github: 'https://github.com/ridham44/netraiqv3',
    },
    {
        id: 4,
        title: 'Local AI Research Engine — Hardware-Aware RAG Assistant',
        description:
            'A fully local, privacy-first AI research assistant that performs intent classification, document retrieval, and dynamic model routing without relying on cloud APIs.',
        details:
            'Built a hardware-aware local AI RAG system using Python and FastAPI with a React frontend. The backend uses an in-process NLP stack (spaCy, RapidFuzz, ONNX MiniLM) for millisecond-level query understanding and semantic intent matching. It routes each query to one suitable local LLM via Ollama based on complexity, retrieving evidence from documents using ChromaDB vector search and BM25 with cross-encoder reranking.',
        tech: ['Python', 'FastAPI', 'React', 'Ollama', 'ChromaDB', 'spaCy'],
        tags: ['AI', 'ML', 'RAG', 'NLP', 'Fullstack', 'React', 'Python', 'FastAPI'],
        github: 'https://github.com/ridham44/LLM-project-Cars',
    },
    {
        id: 23,
        title: 'ChurnGuard — Customer Churn Prediction',
        description:
            'Explainable machine-learning app that predicts whether a telecom customer will leave, and shows the factors behind each prediction.',
        details:
            'Trained and compared logistic regression and random forest models on the IBM Telco dataset of 7,043 customers. The selected random forest reaches a ROC-AUC of 0.84 on the hold-out test set. A FastAPI backend serves single and batch predictions, and a React dashboard shows churn probability, risk level, top contributing factors, and model comparison.',
        tech: ['Python', 'FastAPI', 'scikit-learn', 'pandas', 'React', 'Recharts'],
        tags: ['ML', 'Fullstack', 'React', 'Python', 'FastAPI'],
        github: 'https://github.com/ridham44/Customer-Churn-Prediction',
    },
    {
        id: 24,
        title: 'Florévia — Floral & Wedding Décor Website',
        description:
            'Editorial, animated website for an artificial flower and wedding décor brand, built to turn visitors into quote enquiries.',
        details:
            'Features a scroll-driven home page, a searchable catalogue of 20 designs across 10 categories, a filterable gallery with a keyboard- and swipe-friendly lightbox, and an enquiry shortlist that pre-fills the quote form. The form is validated on both client and server, with a pre-filled WhatsApp fallback.',
        tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Zod'],
        tags: ['React', 'Next.js', 'Frontend Engineering'],
        live: 'https://florevia-tau.vercel.app',
        github: 'https://github.com/ridham44/Florevia',
    },
    {
        id: 2,
        title: 'NovaCure Pharma — Pharmaceutical Corporate Website',
        description:
            'Premium multi-page pharmaceutical corporate website designed with modern UI/UX, interactive visualizations, and enterprise-grade frontend architecture.',
        details:
            'Developed a modern pharmaceutical company website featuring a cinematic hero section, interactive global operations map, research & development showcase, product portfolio, certification highlights, news & media section, careers, testimonials, and a premium contact experience. Implemented reusable React components, Framer Motion animations, responsive layouts, smooth page transitions, animated counters, interactive cards, and mobile-first optimization.',
        tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router'],
        tags: ['React', 'Frontend Engineering'],
        live: 'https://pharmaceutical-demo.vercel.app/',
    },

    // ── Page 3 ────────────────────────────────────────────────────────────
    {
        id: 25,
        title: 'Navira International School — Website & Admissions',
        description:
            'Concept school website with 22 public pages, a database-backed admissions enquiry flow, and a protected admin area.',
        details:
            'Includes an academics mega menu, an interactive timeline of learning stages, and GSAP animations throughout. Admissions enquiries are stored in PostgreSQL through Prisma and reviewed by the admissions office in an Auth.js-protected admin area.',
        tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'GSAP'],
        tags: ['Fullstack', 'React', 'Next.js', 'Frontend Engineering'],
        live: 'https://navira-international-school.vercel.app',
        github: 'https://github.com/ridham44/Navira-International-School',
    },
    {
        id: 26,
        title: 'Enzo — Real-Time Voice Agent',
        description:
            'Voice assistant with push-to-talk, live captions, and a swappable LLM behind a real-time LiveKit pipeline.',
        details:
            'Built on the LiveKit Agents starter for Node.js and extended with a custom LLM adapter, so any OpenAI-compatible model can sit behind the voice pipeline. Uses AssemblyAI for speech-to-text and Fish Audio for text-to-speech, with interruption handling tuned to ignore background noise. The React frontend shows a voice orb, live transcript, and architecture status panel.',
        tech: ['TypeScript', 'Node.js', 'LiveKit', 'React', 'AssemblyAI', 'OpenRouter'],
        tags: ['AI', 'Voice AI', 'React', 'Node.js'],
        github: 'https://github.com/ridham44/Live-kit-voice-',
    },
    {
        id: 27,
        title: 'Digital Wedding Invitation',
        description:
            'Mobile-first animated invitation in English and Gujarati, with 3D palace doors, a scratch-to-reveal date, and RSVP.',
        details:
            'Guests open the invitation by tapping a wax seal, then find the couple’s story, live countdown, events, and gallery. Personalised links greet each guest by name and pre-fill the RSVP. Also includes calendar export, WhatsApp sharing, and a gift registry where each gift can be reserved only once, with verified Razorpay contributions.',
        tech: ['React', 'Vite', 'CSS', 'Razorpay'],
        tags: ['React', 'Frontend Engineering'],
        github: 'https://github.com/OrbitDevStudio-c/wedding-card-',
    },
    {
        id: 11,
        title: 'NFS-Inspired Car Review & Community Platform',
        description:
            'Full-stack MERN community platform for automotive enthusiasts — JWT-authenticated reviews, ratings, user profiles, and a visually immersive UI inspired by Need for Speed.',
        details:
            'Complete MERN application with JWT authentication, review & star-rating workflows, user profile management, and a responsive, visually driven React frontend styled with Tailwind CSS. MongoDB Atlas handles persistence with aggregation pipelines powering leaderboard rankings.',
        tech: ['React', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS'],
        tags: ['Fullstack', 'React', 'Node.js', 'MongoDB'],
        github: 'https://github.com/ridham44/Nfs',
    },
    {
        id: 6,
        title: 'AI Movie Recommendation & Emotion Analysis System',
        description:
            'Personalised film recommendation engine powered by a custom NLP emotion classifier that maps user mood — happy, sad, curious, excited — to genre-specific curated suggestions via Hugging Face datasets.',
        details:
            'Built a multi-class emotion classifier using NLP tokenisation and transformer-based embeddings from Hugging Face. Detected emotional states are mapped to cinematic genres for deeply personalised recommendations. Flask REST API serves the model; a glassmorphism-style frontend delivers an immersive, mood-driven UX.',
        tech: ['Python', 'Flask', 'ML', 'NLP', 'Hugging Face'],
        tags: ['AI', 'ML', 'NLP', 'Python', 'Flask'],
        github: 'https://github.com/ridham44/Movie-Nlp',
    },
    {
        id: 7,
        title: 'AI-Powered Stock Market Prediction System',
        description:
            'Financial analytics platform using scikit-learn ML models trained on historical Yahoo Finance data to forecast stock prices with interactive Plotly charts.',
        details:
            'Trains multiple regression and classification models on historical OHLCV data pulled via the Yahoo Finance API. Django backend orchestrates model inference and exposes prediction endpoints. Plotly charts render forecast trends, confidence bands, and market signals inside a clean, responsive dashboard.',
        tech: ['Python', 'Django', 'ML', 'scikit-learn', 'Plotly'],
        tags: ['ML', 'Python', 'Django'],
        // No link: the GitHub repo is not public any more.
    },
];

export const filterTags = ['All', 'AI', 'Voice AI', 'RAG', 'Fullstack', 'React', 'Next.js', 'Node.js', 'MongoDB', 'Python', 'FastAPI', 'ML', 'NLP', 'Django', 'Flask', 'Frontend Engineering'];

export const stats = [
    { label: 'GPA', value: '7.97', unit: '/10' },
    { label: 'Projects', value: '13+', unit: '' },
    { label: 'Certificates', value: '10', unit: '' },
    { label: 'Internships', value: '3', unit: '' },
    { label: 'Full-time', value: '2', unit: '' },
];
