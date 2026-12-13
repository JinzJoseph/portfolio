export type ProjectCategory = 'AI & Agents' | 'Full-Stack Web';
export type ProjectStatus = 'Completed' | 'In Progress';

export type ProjectVisualTheme =
  | 'interview'
  | 'agentic'
  | 'medical'
  | 'research'
  | 'ecommerce'
  | 'social'
  | 'microblog'
  | 'courses'
  | 'food';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  description: string;
  highlights: string[];
  technologies: string[];
  status: ProjectStatus;
  /** Set to a repo URL when available, or leave null to display a clearly marked placeholder. */
  githubUrl: string | null;
  /** Set to a live deployment URL when available, or leave null to display a clearly marked placeholder. */
  liveUrl: string | null;
  visualTheme: ProjectVisualTheme;
  featured?: boolean;
}

export interface SkillItem {
  name: string;
  /** True when the skill is directly confirmed from your resume/projects; false marks editable example skills. */
  confirmed?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface EducationItem {
  id: string;
  degree: string;
  specialization: string;
  institution: string;
  location?: string;
  academicYear: string;
  isYearPlaceholder?: boolean;
  coursework: string[];
  isCourseworkPlaceholder?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer?: string;
  year?: string;
  credentialUrl?: string | null;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'Internship' | 'Experience';
  description: string;
  technologies?: string[];
}

export interface WorkshopOrAchievementItem {
  id: string;
  title: string;
  organizerOrContext?: string;
  date?: string;
  description?: string;
}

export const portfolioData = {
  profile: {
    name: 'Jins Joseph',
    initials: 'JJ',
    greeting: "Hello, I'm Jins Joseph.",
    headline: 'Aspiring Software Developer | AI & Machine Learning Enthusiast',
    subHeadline:
      'MSc Computer Science (AI) Student • Building Generative AI, RAG & Full-Stack Applications',
    intro:
      'I am a Computer Science postgraduate student passionate about building practical software and intelligent applications. Currently exploring Generative AI, Retrieval-Augmented Generation (RAG), AI agents, and full-stack web development to solve real-world problems.',
    location: 'Ernakulam, Kerala, India',
    email: 'jinsjosephkunnummel000@gmail.com',
    githubUrl: 'https://github.com/JinzJoseph',
    githubHandle: 'github.com/JinzJoseph',
    linkedinUrl: 'https://www.linkedin.com/in/jins-joseph-79291b22b',
    linkedinHandle: 'linkedin.com/in/jins-joseph-79291b22b',
    /**
     * Drop your headshot into `public/profile.jpg` and set this to `'/profile.jpg'`.
     * Leave empty (`''`) to render the clean geometric developer frame placeholder.
     */
    profileImageUrl:'https://avatars.githubusercontent.com/u/106639889?v=4',
    /**
     * Drop your PDF resume into `public/resume.pdf` and set this to `'/resume.pdf'`.
     * Leave empty (`''`) to open the interactive printable Resume Preview modal.
     */
    resumePdfUrl: '',
  },

  about: {
    paragraphs: [
      "I'm a Computer Science postgraduate student with a strong interest in Artificial Intelligence, Machine Learning, and Software Development. I enjoy understanding how systems work under the hood and turning what I learn into practical, working applications.",
      "Currently pursuing my MSc in Computer Science (Artificial Intelligence) after completing a Bachelor's in Computer Applications (Software Development), I spend my time exploring Generative AI, Retrieval-Augmented Generation (RAG), AI agents, and modern full-stack web engineering.",
      'I believe the best way to grow as an engineer is by building, experimenting, learning from mistakes, and iterating continuously. I am always eager to learn new technologies, connect with the developer community, and build software that solves real-world problems.',
    ],
    pillars: [
      {
        title: 'Computer Science Foundation',
        detail: 'MSc CS (AI) & BCA in Software Development with hands-on project execution.',
      },
      {
        title: 'Generative AI & RAG',
        detail: 'Building multi-agent workflows, semantic search pipelines, and LLM applications.',
      },
      {
        title: 'Full-Stack Engineering',
        detail: 'Developing end-to-end web apps with React, Node.js, FastAPI, Django, and databases.',
      },
      {
        title: 'Learn by Building',
        detail: 'Focused on practical experimentation, clean architecture, and real-world problem solving.',
      },
    ],
  },

  /**
   * Editable skills list.
   * Items marked `confirmed: true` appear in your uploaded resume/projects.
   * Other items are editable example skills — add, remove, or edit freely.
   */
  skillCategories: [
    {
      id: 'ai-genai',
      title: 'AI, RAG & Agents',
      description: 'Confirmed focus areas from your Generative AI & Agentic projects',
      skills: [
        { name: 'Generative AI', confirmed: true },
        { name: 'Retrieval-Augmented Generation (RAG)', confirmed: true },
        { name: 'AI Agents', confirmed: true },
        { name: 'LangChain', confirmed: true },
        { name: 'LangGraph', confirmed: true },
        { name: 'Groq API', confirmed: true },
        { name: 'Sentence Transformers', confirmed: true },
        { name: 'Pinecone', confirmed: true },
      ],
    },
    {
      id: 'programming',
      title: 'Programming',
      description: 'Core languages ',
      skills: [
        { name: 'Python', confirmed: true },
        { name: 'JavaScript', confirmed: true },
        { name: 'Java', confirmed: false },
        { name: 'C', confirmed: false },
         { name: 'C++', confirmed: false },
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      description: 'UI engineering & modern web interfaces',
      skills: [
        { name: 'HTML', confirmed: true },
        { name: 'CSS', confirmed: true },
        { name: 'React', confirmed: true },
        { name: 'Vite', confirmed: false },
        { name: 'Tailwind CSS', confirmed: true },
        { name: 'Redux', confirmed: true },
      ],
    },
    {
      id: 'backend',
      title: 'Backend',
      description: 'Server-side runtimes & API frameworks',
      skills: [
        { name: 'Node.js', confirmed: true },
        { name: 'Express.js', confirmed: false },
        { name: 'REST APIs', confirmed: true },
        { name: 'FastAPI', confirmed: true },
        { name: 'Django', confirmed: true },
        { name: 'Socket.io', confirmed: true },
      ],
    },
    {
      id: 'database',
      title: 'Database',
      description: 'Relational, document, and vector/cache data stores',
      skills: [
        { name: 'MySQL', confirmed: false },
        { name: 'MongoDB', confirmed: true },
        { name: 'Redis', confirmed: false },
      ],
    },
    {
      id: 'ml',
      title: 'Machine Learning',
      description: ' ML & data science ecosystem libraries',
      skills: [
        { name: 'NumPy', confirmed: false },
        { name: 'Pandas', confirmed: false },
        { name: 'Scikit-learn', confirmed: false },
        { name: 'TensorFlow', confirmed: false },
      ],
    },
    {
      id: 'tools',
      title: 'Tools',
      description: 'Development, version control, and workflow tools',
      skills: [
        { name: 'Git', confirmed: false },
        { name: 'GitHub', confirmed: true },
        { name: 'Docker', confirmed: false },
        { name: 'Google Colab', confirmed: false },
        { name: 'VS Code', confirmed: true },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'techmock-ai',
      title: 'TechMock AI Interviewer',
      subtitle: 'AI-Powered Technical Interview Platform',
      category: 'AI & Agents',
      description:
        'A full-stack MERN and AI-powered technical interview platform that lets users configure custom mock interviews by job role, experience level, question count, and interview type while tracking past sessions.',
      highlights: [
        'Customizable interview creation (role, experience level, question count, coding mix)',
        'Interview history dashboard to review past mock sessions',
        'Full-stack MERN architecture integrated with AI question workflows',
      ],
      technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'AI Integration'],
      status: 'Completed',
      githubUrl:"https://github.com/JinzJoseph/TechMock-AI-Interviewer" ,
      liveUrl: null,
      visualTheme: 'interview',
      featured: true,
    },
    {
      id: 'scenemilla',
      title: 'SceneMilla',
      subtitle: 'Agentic AI Enterprise IT Support System',
      category: 'AI & Agents',
      description:
        'An intelligent enterprise IT support assistant powered by Agentic RAG that resolves VPN, password reset, Wi-Fi, software access, and IT policy queries with multi-step document evaluation and web fallback.',
      highlights: [
        'Intelligent query routing using LangGraph state workflows',
        'Pinecone vector retrieval + document relevance evaluation',
        'Tavily web search fallback, query rewriting, and execution trace output',
      ],
      technologies: [
        'Python',
        'FastAPI',
        'LangGraph',
        'LangChain',
        'Groq API',
        'Pinecone',
        'Sentence Transformers',
      ],
      status: 'Completed',
      githubUrl: "https://github.com/JinzJoseph/SceneMilla",
      liveUrl: null,
      visualTheme: 'agentic',
      featured: true,
    },
    {
      id: 'medical-chatbot',
      title: 'AI-Powered Medical Chatbot',
      subtitle: 'Multimodal RAG Health Information Assistant',
      category: 'AI & Agents',
      description:
        'Conversational AI assistant built to make general health information easier to access using Retrieval-Augmented Generation over medical documents, voice input/output, and image-assisted queries.',
      highlights: [
        'RAG pipeline over medical documents using Pinecone & Sentence Transformers',
        'Speech-to-Text voice input and Text-to-Speech audio responses',
        'Image upload with AI-assisted image description and protected API endpoints',
      ],
      technologies: [
        'Python',
        'FastAPI',
        'LangChain',
        'LangGraph',
        'Groq API',
        'Pinecone',
        'HTML/CSS/JS',
      ],
      status: 'Completed',
      githubUrl: 'https://github.com/JinzJoseph/Medical-chat-bot-application',
      liveUrl: null,
      visualTheme: 'medical',
      featured: true,
    },
    {
      id: 'internet-research-ai',
      title: 'Internet Research AI',
      subtitle: 'Multi-Agent Web Research & Report Generator',
      category: 'AI & Agents',
      description:
        'A multi-agent AI system that takes a research topic, searches the web, analyzes information across multiple sources, verifies findings, and compiles a structured research report.',
      highlights: [
        'Multi-agent orchestration for search, analysis, verification, and synthesis',
        'Automated structured report generation from multi-source web findings',
      ],
      technologies: ['Python', 'AI Agents', 'Multi-Agent Systems', 'Web Research'],
      status: 'Completed',
      githubUrl: 'https://github.com/JinzJoseph/Internet-Research-AI-',
      liveUrl: null,
      visualTheme: 'research',
      featured: true,
    },
    {
      id: 'eshop-ecommerce',
      title: 'E-Shop Platform',
      subtitle: 'Full-Stack E-Commerce Store & Admin Panel',
      category: 'Full-Stack Web',
      description:
        'Full-stack e-commerce web application with customer authentication, product search, cart and checkout workflows, plus an admin dashboard for inventory, Cloudinary media, orders, and user management.',
      highlights: [
        'User signup, login, forgot-password flow, product search, cart, and checkout',
        'Admin CRUD for products with Cloudinary image uploads',
        'Order management and user management dashboard',
      ],
      technologies: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Cloudinary'],
      status: 'Completed',
      githubUrl: 'https://github.com/JinzJoseph/mern-ecommerce',
      liveUrl: null,
      visualTheme: 'ecommerce',
      featured: true,
    },
    {
      id: 'instagram-clone',
      title: 'Instagram Clone',
      subtitle: 'Real-Time Social Media Web Application',
      category: 'Full-Stack Web',
      description:
        'Full-stack social media web application featuring user authentication, responsive feeds, centralized state management with Redux, and real-time updates using Socket.io.',
      highlights: [
        'Full-stack MERN architecture with Redux state management',
        'Real-time interactions powered by Socket.io',
      ],
      technologies: ['React', 'Redux', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Socket.io'],
      status: 'Completed',
      githubUrl: "https://github.com/JinzJoseph/instagram-clone",
      liveUrl: null,
      visualTheme: 'social',
    },
    {
      id: 'twitter-clone',
      title: 'Twitter (X) Clone',
      subtitle: 'Full-Stack Microblogging Application',
      category: 'Full-Stack Web',
      description:
        'Microblogging web platform built with React, Tailwind CSS, Node.js, and MongoDB featuring signup, login, post creation, and user profile timelines.',
      highlights: [
        'User authentication (signup & login) and feed interactions',
        'Responsive UI built with React and Tailwind CSS',
      ],
      technologies: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
      status: 'Completed',
      githubUrl: "https://github.com/JinzJoseph/twitter-clone",
      liveUrl: null,
      visualTheme: 'microblog',
    },
    {
      id: 'yoga-master',
      title: 'Yoga Master',
      subtitle: 'Online Yoga Course Marketplace',
      category: 'Full-Stack Web',
      description:
        'Web platform enabling users to explore and purchase online yoga courses from instructors, built with React.js and Node.js.',
      highlights: [
        'Course discovery and instructor-led course purchasing flow',
        'React frontend paired with a Node.js backend',
      ],
      technologies: ['React', 'Node.js'],
      status: 'Completed',
      githubUrl: "https://github.com/JinzJoseph/mern-yogamaster",
      liveUrl: null,
      visualTheme: 'courses',
    },
    {
      id: 'foodsquare',
      title: 'FoodSquare',
      subtitle: 'Academic Restaurant Food Delivery App',
      category: 'Full-Stack Web',
      description:
        'Academic web application designed to help users browse restaurants and order food items online, built with Python Django and classic web technologies.',
      highlights: [
        'Restaurant browsing and food ordering workflow',
        'Built with Python Django server-side rendering',
      ],
      technologies: ['Python', 'Django', 'HTML', 'CSS', 'jQuery'],
      status: 'Completed',
      githubUrl: "https://github.com/JinzJoseph/food-delivery",
      liveUrl: null,
      visualTheme: 'food',
    },
  ] as ProjectItem[],

  education: [
    {
      id: 'msc-cs-ai',
      degree: 'MSc Computer Science',
      specialization: 'Artificial Intelligence',
      institution: 'Central University of Kerala',
      location: 'Kerala, India',
      academicYear: 'Academic Year: [2024 – 2026]',
      isYearPlaceholder: true,
      coursework: [
        'Placeholder: Artificial Intelligence',
        'Placeholder: Machine Learning',
        'Placeholder: Algorithms & Data Structures',
        'Placeholder: Deep Learning',
      ],
      isCourseworkPlaceholder: true,
    },
    {
      id: 'bca-software-dev',
      degree: 'Bachelor of Computer Applications (BCA)',
      specialization: 'Software Development',
      institution: "St. Joseph's Academy of Higher Education and Research, Moolamattom",
      location: 'Moolamattom, Kerala, India',
      academicYear: 'Academic Year: [ 2021 – 2024]',
      isYearPlaceholder: true,
      coursework: [
        'Placeholder: Software Engineering',
        'Placeholder: Database Management Systems',
        'Placeholder: Web Technologies',
        'Placeholder: Operating Systems',
      ],
      isCourseworkPlaceholder: true,
    },
  ] as EducationItem[],

  /**
   * Confirmed certifications from your resume.
   * Empty sections (internships, experience, workshops, achievements) are automatically hidden in the UI.
   */
  certifications: [
    {
      id: 'cert-genai',
      title: 'Complete Generative AI Course: RAG, AI Agents & Deployment',
      credentialUrl: null,
    },
    {
      id: 'cert-fullstack',
      title: 'The Complete Full-Stack Web Development',
      credentialUrl: null,
    },
    {
      id: 'cert-ai-engineer',
      title: 'AI Engineer Core Track: LLM Engineering, RAG, QLORA, Agents',
      credentialUrl: null,
    },
  ] as CertificationItem[],

  /**
   * Add entries here when you have internships or work experience to share.
   * Leaving this empty hides the Internships / Experience subsection automatically.
   */
  experience: [] as ExperienceItem[],

  /**
   * Add workshops attended or conducted here. Empty arrays remain hidden in the UI.
   */
  workshops: [] as WorkshopOrAchievementItem[],

  /**
   * Add academic or technical achievements here. Empty arrays remain hidden in the UI.
   */
  achievements: [] as WorkshopOrAchievementItem[],
};
