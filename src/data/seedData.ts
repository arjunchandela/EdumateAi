import { AppState, AssessmentQuestion, CareerGoalId, CareerGoalTrack } from '../types';

export const ASSETS = {
  heroWorkspace: '/src/assets/images/hero_edumate_workspace_1795109232005.jpg',
  avatarAastha: '/src/assets/images/avatar_aastha_1795109233007.jpg',
  bannerPathways: '/src/assets/images/banner_learning_pathways_1795109233114.jpg',
  projectPortfolio: '/src/assets/images/project_thumb_portfolio_1795109233119.jpg',
};

const CAREER_TRACKS: Record<CareerGoalId, CareerGoalTrack> = {
  'ai-ml-engineer': {
    id: 'ai-ml-engineer',
    title: 'AI / ML Engineer',
    summary:
      'Design, train, evaluate, and deploy production machine learning and LLM-powered systems.',
    targetSalaryBand: '8–16 LPA (Entry / Graduate AI Engineer)',
    keyRoles: ['Junior ML Engineer', 'Applied AI Developer', 'LLM Application Engineer'],
    requiredSkills: [
      { name: 'Python & PyTorch', target: 88 },
      { name: 'Deep Learning & Transformers', target: 82 },
      { name: 'Data Structures & Algorithms', target: 85 },
      { name: 'Prompt & RAG Architecture', target: 84 },
      { name: 'Technical Communication', target: 80 },
      { name: 'System Design & APIs', target: 78 },
    ],
    suggestedProjects: [
      {
        title: 'Academic Research Paper Summarizer & Q&A RAG',
        description:
          'Vector-indexed PDF ingestion pipeline with citation-grounded answers using Gemini embeddings and React.',
        techStack: ['Python', 'FastAPI', 'Gemini API', 'TypeScript', 'React'],
        skills: ['Prompt & RAG Architecture', 'System Design & APIs'],
      },
      {
        title: 'Student Dropout & Performance Early-Warning Model',
        description:
          'Interpretable XGBoost + SHAP dashboard predicting academic intervention points from attendance and LMS telemetry.',
        techStack: ['Python', 'Scikit-Learn', 'SHAP', 'Recharts'],
        skills: ['Python & PyTorch', 'Technical Communication'],
      },
    ],
    milestones: [
      {
        id: 'm-1',
        title: 'Master Linear Algebra, Probability & Python Vectorization',
        phase: 'Phase 1 · Foundations',
        timeline: 'Weeks 1–4',
        completed: true,
        requiredSkills: ['Python & PyTorch', 'Data Structures & Algorithms'],
        deliverable: 'NumPy matrix factorization notebook + benchmark report',
      },
      {
        id: 'm-2',
        title: 'Build Supervised & Neural Network Pipelines',
        phase: 'Phase 2 · Core ML',
        timeline: 'Weeks 5–9',
        completed: true,
        requiredSkills: ['Python & PyTorch', 'Deep Learning & Transformers'],
        deliverable: 'End-to-end model evaluation suite with precision/recall curves',
      },
      {
        id: 'm-3',
        title: 'Ship Applied LLM & Retrieval-Augmented Generation App',
        phase: 'Phase 3 · Applied GenAI',
        timeline: 'Weeks 10–14',
        completed: false,
        requiredSkills: ['Prompt & RAG Architecture', 'System Design & APIs'],
        deliverable: 'Deployed full-stack EduMate module with live Gemini inference',
      },
      {
        id: 'm-4',
        title: 'Complete 40 LeetCode Mediums & Mock System Design Panels',
        phase: 'Phase 4 · Placement Readiness',
        timeline: 'Weeks 15–18',
        completed: false,
        requiredSkills: ['Data Structures & Algorithms', 'Technical Communication'],
        deliverable: 'Annotated problem-solving log + 3 recorded mock interviews',
      },
    ],
    interviewTopics: [
      {
        id: 'int-1',
        topic: 'Bias-Variance Tradeoff & Regularization',
        type: 'Technical',
        practiced: true,
        sampleQuestion:
          'How do L1 and L2 regularization affect weight sparsity and overfitting in high-dimensional datasets?',
      },
      {
        id: 'int-2',
        topic: 'Transformer Self-Attention & Token Context',
        type: 'Technical',
        practiced: true,
        sampleQuestion:
          'Why do we scale the dot-product attention scores by 1/sqrt(d_k) before applying softmax?',
      },
      {
        id: 'int-3',
        topic: 'Designing a Low-Latency RAG Pipeline',
        type: 'System Design',
        practiced: false,
        sampleQuestion:
          'Walk through chunking, embedding refresh, hybrid search, and hallucination guardrails for 50k university documents.',
      },
      {
        id: 'int-4',
        topic: 'Cross-Functional Team Conflict & Delivery',
        type: 'Behavioral',
        practiced: false,
        sampleQuestion:
          'Tell me about a time your MCA project team disagreed on architecture. How did you align everyone?',
      },
    ],
  },
  'fullstack-ai-dev': {
    id: 'fullstack-ai-dev',
    title: 'Full-Stack AI Developer',
    summary:
      'Build responsive web products, scalable TypeScript APIs, and production AI workflows.',
    targetSalaryBand: '7–15 LPA (Full-Stack Product Engineer)',
    keyRoles: ['Full-Stack Developer', 'Product AI Engineer', 'Frontend Systems Engineer'],
    requiredSkills: [
      { name: 'TypeScript & React', target: 88 },
      { name: 'System Design & APIs', target: 85 },
      { name: 'Prompt & RAG Architecture', target: 80 },
      { name: 'Data Structures & Algorithms', target: 82 },
      { name: 'Technical Communication', target: 82 },
    ],
    suggestedProjects: [
      {
        title: 'Real-Time Collaborative Study Board with AI Flashcards',
        description:
          'WebSocket-synced notes workspace that converts lecture outlines into spaced-repetition flashcards.',
        techStack: ['React', 'TypeScript', 'Node.js', 'Gemini API'],
        skills: ['TypeScript & React', 'System Design & APIs'],
      },
    ],
    milestones: [
      {
        id: 'fs-1',
        title: 'Modern React Architecture & Accessible Component Systems',
        phase: 'Phase 1 · Frontend Craft',
        timeline: 'Weeks 1–4',
        completed: true,
        requiredSkills: ['TypeScript & React'],
        deliverable: 'Multi-page SaaS UI with responsive navigation & state persistence',
      },
      {
        id: 'fs-2',
        title: 'REST API Security, Auth Flows & Server-Side AI Proxies',
        phase: 'Phase 2 · Backend Engineering',
        timeline: 'Weeks 5–9',
        completed: false,
        requiredSkills: ['System Design & APIs', 'Prompt & RAG Architecture'],
        deliverable: 'Express API server with rate limiting & structured JSON responses',
      },
      {
        id: 'fs-3',
        title: 'Technical Interview & Live Coding Readiness',
        phase: 'Phase 3 · Placement Sprint',
        timeline: 'Weeks 10–14',
        completed: false,
        requiredSkills: ['Data Structures & Algorithms', 'Technical Communication'],
        deliverable: 'Portfolio walkthrough deck + 5 system design whiteboards',
      },
    ],
    interviewTopics: [
      {
        id: 'fs-int-1',
        topic: 'React Rendering, Reconciliation & State Hygiene',
        type: 'Technical',
        practiced: true,
        sampleQuestion:
          'When do you lift state vs. derive values during render, and how do you avoid stale closures in hooks?',
      },
      {
        id: 'fs-int-2',
        topic: 'API Rate Limiting & Streaming Responses',
        type: 'System Design',
        practiced: false,
        sampleQuestion:
          'How would you architect a streaming AI chat endpoint that stays responsive under burst traffic?',
      },
    ],
  },
  'data-scientist': {
    id: 'data-scientist',
    title: 'Data Scientist',
    summary:
      'Turn raw institutional and product datasets into statistical insights, forecasts, and decisions.',
    targetSalaryBand: '7–14 LPA (Associate Data Scientist)',
    keyRoles: ['Data Scientist', 'Decision Analytics Engineer', 'Quantitative Analyst'],
    requiredSkills: [
      { name: 'Python & PyTorch', target: 85 },
      { name: 'SQL & Statistical Modeling', target: 88 },
      { name: 'Deep Learning & Transformers', target: 76 },
      { name: 'Technical Communication', target: 85 },
    ],
    suggestedProjects: [
      {
        title: 'Campus Placement Readiness Cohort Analyzer',
        description:
          'Exploratory data analysis and logistic regression benchmark linking coding hours to interview conversion.',
        techStack: ['Python', 'Pandas', 'Scikit-Learn', 'SQL'],
        skills: ['SQL & Statistical Modeling', 'Technical Communication'],
      },
    ],
    milestones: [
      {
        id: 'ds-1',
        title: 'SQL Window Functions & Hypothesis Testing Mastery',
        phase: 'Phase 1 · Statistical Core',
        timeline: 'Weeks 1–5',
        completed: true,
        requiredSkills: ['SQL & Statistical Modeling'],
        deliverable: 'A/B testing simulation report with p-value & power analysis',
      },
      {
        id: 'ds-2',
        title: 'Predictive Feature Engineering & Storytelling Dashboards',
        phase: 'Phase 2 · Applied Modeling',
        timeline: 'Weeks 6–10',
        completed: false,
        requiredSkills: ['Python & PyTorch', 'Technical Communication'],
        deliverable: 'Executive insight deck + reproducible Jupyter pipeline',
      },
    ],
    interviewTopics: [
      {
        id: 'ds-int-1',
        topic: 'Precision vs. Recall in Imbalanced Classification',
        type: 'Technical',
        practiced: true,
        sampleQuestion:
          'Why is accuracy misleading on a 98:2 imbalanced dataset, and how do PR-AUC and F-beta help?',
      },
    ],
  },
  'mlops-cloud': {
    id: 'mlops-cloud',
    title: 'Cloud & MLOps Engineer',
    summary:
      'Automate model training pipelines, container orchestration, observability, and reliable cloud inference.',
    targetSalaryBand: '8–16 LPA (Cloud / MLOps Associate)',
    keyRoles: ['MLOps Engineer', 'Cloud Platform Engineer', 'AI Infrastructure Developer'],
    requiredSkills: [
      { name: 'System Design & APIs', target: 88 },
      { name: 'Python & PyTorch', target: 80 },
      { name: 'Docker & CI/CD Pipelines', target: 86 },
      { name: 'Technical Communication', target: 78 },
    ],
    suggestedProjects: [
      {
        title: 'Automated Model Evaluation & Drift Monitoring Gateway',
        description:
          'Containerized inference service tracking latency percentiles and embedding drift alerts.',
        techStack: ['Docker', 'TypeScript', 'Python', 'GitHub Actions'],
        skills: ['Docker & CI/CD Pipelines', 'System Design & APIs'],
      },
    ],
    milestones: [
      {
        id: 'mlops-1',
        title: 'Containerize Python & Node Services with Multi-Stage Builds',
        phase: 'Phase 1 · Packaging',
        timeline: 'Weeks 1–4',
        completed: true,
        requiredSkills: ['Docker & CI/CD Pipelines'],
        deliverable: 'Production Dockerfile + automated lint/build CI workflow',
      },
      {
        id: 'mlops-2',
        title: 'Implement Model Telemetry, Canary Rollouts & Cost Guardrails',
        phase: 'Phase 2 · Reliability',
        timeline: 'Weeks 5–9',
        completed: false,
        requiredSkills: ['System Design & APIs', 'Python & PyTorch'],
        deliverable: 'Latency & token-budget monitoring spec',
      },
    ],
    interviewTopics: [
      {
        id: 'mlops-int-1',
        topic: 'Zero-Downtime Model Serving & Rollbacks',
        type: 'System Design',
        practiced: false,
        sampleQuestion:
          'How do you detect silent prediction degradation after deploying a new model version?',
      },
    ],
  },
};

export const INITIAL_APP_STATE: AppState = {
  isAuthenticated: false,
  isDemoAuth: true,
  profile: {
    id: 'stu-aastha-01',
    name: 'Aastha Dhaiya',
    email: 'aastha.dhaiya@kiet.edu',
    avatarUrl: ASSETS.avatarAastha,
    university: 'KIET Deemed to be University',
    programme: 'MCA (AI Fundamentals)',
    semester: 'Semester 3 · Batch 2025–2027',
    guides: ['Mr. Aravind Reddy', 'Dr. Neelam Rawat'],
    teamMembers: [
      'Aastha Dhaiya',
      'Ankur Kumar',
      'Aakshat Kumar',
      'Arnav Singh',
      'Arjun Chandela',
    ],
    careerGoalId: 'ai-ml-engineer',
    careerInterests: ['Applied Generative AI', 'Full-Stack ML Products', 'NLP & RAG Systems'],
    learningPreferences: [
      'Hands-on Project Modules',
      'Structured Weekly Sprints',
      'Visual Concept Breakdowns',
    ],
    personalGoals: [
      'Maintain 8.8+ CGPA in MCA AI Fundamentals',
      'Ship 3 verified full-stack AI portfolio projects before campus placements',
      'Reach 85% Career Readiness Score by end of semester',
    ],
    bio: 'MCA (AI Fundamentals) scholar at KIET Deemed to be University exploring applied generative AI, interactive educational systems, and production TypeScript + Python engineering.',
  },
  skills: [
    {
      id: 'sk-1',
      name: 'Python & PyTorch',
      category: 'Technical Skills',
      currentLevel: 78,
      targetLevel: 88,
      lastAssessed: '4 days ago',
    },
    {
      id: 'sk-2',
      name: 'Deep Learning & Transformers',
      category: 'Technical Skills',
      currentLevel: 66,
      targetLevel: 82,
      lastAssessed: '1 week ago',
    },
    {
      id: 'sk-3',
      name: 'TypeScript & React',
      category: 'Technical Skills',
      currentLevel: 81,
      targetLevel: 85,
      lastAssessed: '2 days ago',
    },
    {
      id: 'sk-4',
      name: 'Data Structures & Algorithms',
      category: 'Problem Solving',
      currentLevel: 68,
      targetLevel: 85,
      lastAssessed: '5 days ago',
    },
    {
      id: 'sk-5',
      name: 'System Design & APIs',
      category: 'Problem Solving',
      currentLevel: 62,
      targetLevel: 78,
      lastAssessed: '1 week ago',
    },
    {
      id: 'sk-6',
      name: 'Technical Communication',
      category: 'Communication',
      currentLevel: 82,
      targetLevel: 85,
      lastAssessed: '3 days ago',
    },
    {
      id: 'sk-7',
      name: 'Research Presentation & Storytelling',
      category: 'Communication',
      currentLevel: 79,
      targetLevel: 85,
      lastAssessed: '6 days ago',
    },
    {
      id: 'sk-8',
      name: 'Agile Team Collaboration',
      category: 'Professional Skills',
      currentLevel: 84,
      targetLevel: 85,
      lastAssessed: 'Yesterday',
    },
    {
      id: 'sk-9',
      name: 'Prompt & RAG Architecture',
      category: 'Technical Skills',
      currentLevel: 71,
      targetLevel: 84,
      lastAssessed: '2 days ago',
    },
  ],
  courses: [
    {
      id: 'crs-1',
      title: 'Neural Networks & Transformer Architectures',
      provider: 'KIET AI Lab · Core Track',
      category: 'Technical Skills',
      level: 'Intermediate',
      durationHours: 14,
      progress: 75,
      recommended: true,
      description:
        'From backpropagation mechanics to multi-head self-attention, positional encoding, and fine-tuning workflows.',
      skillsCovered: ['Deep Learning & Transformers', 'Python & PyTorch'],
      modules: [
        { id: 'cm-1', title: 'Autograd & Optimization Landscapes', completed: true, durationMins: 45 },
        { id: 'cm-2', title: 'CNNs & Residual Connections', completed: true, durationMins: 55 },
        { id: 'cm-3', title: 'Attention Is All You Need Dissected', completed: true, durationMins: 65 },
        { id: 'cm-4', title: 'Fine-Tuning & Evaluation Metrics', completed: false, durationMins: 50 },
      ],
    },
    {
      id: 'crs-2',
      title: 'Algorithms & Competitive Problem Solving',
      provider: 'EduMate Practice Studio',
      category: 'Problem Solving',
      level: 'Intermediate',
      durationHours: 18,
      progress: 50,
      recommended: true,
      description:
        'Master trees, graphs, dynamic programming, and time-space trade-offs for technical placement rounds.',
      skillsCovered: ['Data Structures & Algorithms'],
      modules: [
        { id: 'cm-5', title: 'Sliding Window & Two Pointers', completed: true, durationMins: 40 },
        { id: 'cm-6', title: 'Trees, BFS & Shortest Paths', completed: true, durationMins: 60 },
        { id: 'cm-7', title: 'Dynamic Programming Patterns', completed: false, durationMins: 75 },
        { id: 'cm-8', title: 'Trie & Union-Find Applications', completed: false, durationMins: 50 },
      ],
    },
    {
      id: 'crs-3',
      title: 'Technical Storytelling & Viva Defense',
      provider: 'Career Readiness Lab',
      category: 'Communication',
      level: 'Beginner',
      durationHours: 6,
      progress: 100,
      description:
        'Structure executive project pitches, answer faculty viva questions concisely, and write clear engineering RFCs.',
      skillsCovered: ['Technical Communication', 'Research Presentation & Storytelling'],
      modules: [
        { id: 'cm-9', title: 'Structuring Architecture Walkthroughs', completed: true, durationMins: 35 },
        { id: 'cm-10', title: 'Handling Deep-Dive Viva Questions', completed: true, durationMins: 40 },
      ],
    },
    {
      id: 'crs-4',
      title: 'Production APIs & Applied RAG Systems',
      provider: 'EduMate AI Systems',
      category: 'Technical Skills',
      level: 'Advanced',
      durationHours: 12,
      progress: 67,
      recommended: true,
      description:
        'Design resilient Express/FastAPI endpoints, structured JSON schemas, and evaluation harnesses for AI assistants.',
      skillsCovered: ['Prompt & RAG Architecture', 'System Design & APIs'],
      modules: [
        { id: 'cm-11', title: 'Server-Side Proxy & Error Resilience', completed: true, durationMins: 50 },
        { id: 'cm-12', title: 'Context Injection & Grounding', completed: true, durationMins: 55 },
        { id: 'cm-13', title: 'Latency Budgets & Rate-Limit Backoff', completed: false, durationMins: 45 },
      ],
    },
    {
      id: 'crs-5',
      title: 'Engineering Ethics, Sprint Ownership & Git Workflows',
      provider: 'Software Craft Guild',
      category: 'Professional Skills',
      level: 'Intermediate',
      durationHours: 8,
      progress: 67,
      description:
        'Code review etiquette, branch hygiene, sprint estimation, and collaborative documentation for 5-person teams.',
      skillsCovered: ['Agile Team Collaboration'],
      modules: [
        { id: 'cm-14', title: 'PR Reviews & Architecture Decision Records', completed: true, durationMins: 35 },
        { id: 'cm-15', title: 'Sprint Retrospectives & Risk Triage', completed: true, durationMins: 40 },
        { id: 'cm-16', title: 'Responsible AI Deployment Checklists', completed: false, durationMins: 45 },
      ],
    },
  ],
  projects: [
    {
      id: 'prj-1',
      title: 'EduMate AI — Student Success & Career Platform',
      description:
        'Flagship MCA project uniting personalized learning pathways, skill-gap diagnostics, interactive portfolio evidence, and Gemini-powered academic mentoring.',
      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Gemini API'],
      skillsDemonstrated: ['TypeScript & React', 'Prompt & RAG Architecture', 'Agile Team Collaboration'],
      status: 'In Progress',
      evidenceSummary:
        'Presented Phase 1 & Phase 3 architecture review to guides Mr. Aravind Reddy and Dr. Neelam Rawat; 5-member KIET MCA cohort collaboration.',
      liveUrl: 'https://edumate-ai.kiet-demo.app',
      repoUrl: 'https://github.com/kiet-mca-ai/edumate-ai-platform',
      thumbnailUrl: ASSETS.projectPortfolio,
      updatedAt: 'Today',
    },
    {
      id: 'prj-2',
      title: 'Smart Syllabus & Concept Gap Mapper',
      description:
        'NLP utility that parses university course outcomes against live industry job descriptions to highlight prerequisite blind spots.',
      techStack: ['Python', 'Scikit-Learn', 'FastAPI', 'Pandas'],
      skillsDemonstrated: ['Python & PyTorch', 'Data Structures & Algorithms'],
      status: 'Completed',
      evidenceSummary:
        'Benchmarked across 120 MCA syllabus topics with 89% keyword alignment precision; published internal technical report.',
      liveUrl: 'https://syllabus-mapper.demo.dev',
      repoUrl: 'https://github.com/aastha-dhaiya/syllabus-gap-mapper',
      thumbnailUrl: ASSETS.bannerPathways,
      updatedAt: 'Last week',
    },
    {
      id: 'prj-3',
      title: 'Interactive Viva & DSA Mock Evaluator',
      description:
        'Timed problem-solving workspace tracking time complexity explanations and STAR-method clarity for placement preparation.',
      techStack: ['TypeScript', 'Node.js', 'Recharts'],
      skillsDemonstrated: ['System Design & APIs', 'Technical Communication'],
      status: 'Completed',
      evidenceSummary:
        'Used by 14 peer MCA students during mid-semester mock placement drills with rubric feedback exports.',
      liveUrl: 'https://viva-prep.demo.dev',
      repoUrl: 'https://github.com/aastha-dhaiya/viva-dsa-evaluator',
      updatedAt: '2 weeks ago',
    },
  ],
  tasks: [
    {
      id: 'tsk-1',
      title: 'Complete "Dynamic Programming Patterns" module & 4 practice problems',
      dueDate: 'Tomorrow · 6:00 PM',
      category: 'Problem Solving',
      completed: false,
      priority: 'High',
    },
    {
      id: 'tsk-2',
      title: 'Finalize MCA Phase 3 Gemini Evaluation Slides with Ankur & Arnav',
      dueDate: 'Nov 22 · 11:00 AM',
      category: 'Professional Skills',
      completed: false,
      priority: 'High',
    },
    {
      id: 'tsk-3',
      title: 'Run Transformer Attention Quiz to update Skill-Gap Benchmark',
      dueDate: 'Nov 23 · 4:00 PM',
      category: 'Technical Skills',
      completed: false,
      priority: 'Medium',
    },
    {
      id: 'tsk-4',
      title: 'Review API latency notes with Dr. Neelam Rawat',
      dueDate: 'Completed Nov 18',
      category: 'Communication',
      completed: true,
      priority: 'Low',
    },
  ],
  activities: [
    {
      id: 'act-1',
      title: 'Updated EduMate AI Portfolio Evidence',
      detail: 'Logged Phase 3 AI assistant architecture milestones',
      timestamp: '2 hours ago',
      type: 'project',
    },
    {
      id: 'act-2',
      title: 'Completed Context Injection Module',
      detail: 'Production APIs & Applied RAG Systems · 67% complete',
      timestamp: 'Yesterday',
      type: 'course',
    },
    {
      id: 'act-3',
      title: 'Skill Assessment Recorded',
      detail: 'TypeScript & React scored 81% (+5% improvement)',
      timestamp: '2 days ago',
      type: 'skill',
    },
    {
      id: 'act-4',
      title: 'Milestone Completed',
      detail: 'Phase 2 · Build Supervised & Neural Network Pipelines',
      timestamp: '5 days ago',
      type: 'milestone',
    },
  ],
  careerTracks: CAREER_TRACKS,
  weeklyMetrics: [
    { day: 'Mon', studyHours: 2.5, tasksCompleted: 3, skillPoints: 18 },
    { day: 'Tue', studyHours: 3.2, tasksCompleted: 4, skillPoints: 24 },
    { day: 'Wed', studyHours: 1.8, tasksCompleted: 2, skillPoints: 12 },
    { day: 'Thu', studyHours: 3.8, tasksCompleted: 5, skillPoints: 30 },
    { day: 'Fri', studyHours: 2.9, tasksCompleted: 3, skillPoints: 22 },
    { day: 'Sat', studyHours: 4.4, tasksCompleted: 6, skillPoints: 36 },
    { day: 'Sun', studyHours: 2.2, tasksCompleted: 2, skillPoints: 16 },
  ],
  monthlyMetrics: [
    { month: 'Jul', learningProgress: 34, readinessScore: 46, projectsShipped: 1 },
    { month: 'Aug', learningProgress: 48, readinessScore: 54, projectsShipped: 1 },
    { month: 'Sep', learningProgress: 59, readinessScore: 63, projectsShipped: 2 },
    { month: 'Oct', learningProgress: 66, readinessScore: 70, projectsShipped: 2 },
    { month: 'Nov', learningProgress: 74, readinessScore: 77, projectsShipped: 3 },
  ],
  chatHistory: [],
};

export const ASSESSMENT_BANK: AssessmentQuestion[] = [
  {
    id: 'q-tech-1',
    category: 'Technical Skills',
    question:
      'In a Transformer decoder or encoder block, why is residual (skip) connection paired with LayerNorm?',
    options: [
      'To stabilize gradient flow and preserve feature representations across deep layers',
      'To replace positional embeddings entirely',
      'To reduce vocabulary token count during tokenization',
      'To convert floating-point weights into binary masks',
    ],
    correctIndex: 0,
    explanation:
      'Residual connections prevent vanishing gradients in deep networks while LayerNorm stabilizes activation distributions across features.',
  },
  {
    id: 'q-tech-2',
    category: 'Technical Skills',
    question:
      'When building a server-side Gemini API integration in a full-stack web app, where should process.env.GEMINI_API_KEY be accessed?',
    options: [
      'Inside React client components for lower latency',
      'Exclusively inside server-side API route handlers (e.g., Express /api/*)',
      'Stored in browser localStorage after first login',
      'Passed as a URL query parameter from the browser',
    ],
    correctIndex: 1,
    explanation:
      'Keeping API keys on the server prevents credential exposure in browser bundles and lets you enforce rate limits and validation centrally.',
  },
  {
    id: 'q-ps-1',
    category: 'Problem Solving',
    question:
      'What is the time complexity of finding the shortest path in an unweighted graph with V vertices and E edges using Breadth-First Search?',
    options: ['O(V log V)', 'O(V + E)', 'O(V * E)', 'O(E^2)'],
    correctIndex: 1,
    explanation:
      'BFS visits each reachable vertex and inspects each edge at most once (or twice in an undirected graph), yielding O(V + E).',
  },
  {
    id: 'q-ps-2',
    category: 'Problem Solving',
    question:
      'Which approach best prevents cascading failures when an external AI endpoint briefly returns HTTP 429 or 503?',
    options: [
      'Infinite tight while-loop retries without delay',
      'Exponential backoff with bounded retries and clear user-facing fallback messaging',
      'Silently returning hardcoded fake answers without informing the user',
      'Disabling all client inputs permanently',
    ],
    correctIndex: 1,
    explanation:
      'Bounded exponential backoff respects upstream rate limits while transparent UI error/demo states maintain user trust.',
  },
  {
    id: 'q-comm-1',
    category: 'Communication',
    question:
      'During an MCA faculty viva or engineering interview, what is the clearest structure to explain a technical trade-off?',
    options: [
      'Context & constraint → Options considered → Chosen trade-off & measurable outcome',
      'Reciting library documentation word-for-word',
      'Listing every npm dependency installed in package.json',
      'Skipping constraints and jumping straight to UI colors',
    ],
    correctIndex: 0,
    explanation:
      'Framing decisions around constraints, alternatives, and measurable outcomes shows architectural maturity.',
  },
  {
    id: 'q-prof-1',
    category: 'Professional Skills',
    question:
      'In a 5-student team sprint, what keeps integration friction lowest before a milestone review?',
    options: [
      'Working on one shared branch with zero pull requests',
      'Agreed TypeScript interfaces upfront, small scoped PRs, and documented acceptance checks',
      'Waiting until the night before viva to merge all branches',
      'Keeping API contracts undocumented in private chats',
    ],
    correctIndex: 1,
    explanation:
      'Shared interface contracts and small, reviewed pull requests prevent last-minute merge conflicts.',
  },
];
