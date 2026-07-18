export const projects = [
  {
    id: 'learning-agent',
    title: 'Autonomous Learning Operations Agent',
    subtitle:
      'An autonomous AI agent that continuously researches, learns, and personalizes knowledge while you focus on other work.',
    year: '2025',
    description:
      'A cloud-native LangGraph agent that proactively researches emerging topics, maintains learner memory, and delivers personalized roadmaps and daily learning digests.',
    theme: 'ai',
    tags: ['Python', 'LangGraph', 'AWS', 'Docker'],
    quickStack: [
      'Next.js',
      'FastAPI',
      'Python',
      'LangGraph',
      'AWS',
      'Gemini',
      'Docker',
    ],
    coverImage: '/IMAGES/autonomous1.png',
    github: 'https://github.com/tarunireddy-v/autonomous-learning-agent',
    screenshots: [
      { src: '/IMAGES/autonomous1.png', alt: 'Dashboard overview' },
      { src: '/IMAGES/autonomousbriefing.png', alt: 'Daily briefing' },
      { src: '/IMAGES/autonomousroadmap.png', alt: 'Learning roadmap' },
    ],
    overview: [
      'A cloud-native AI agent that helps learners continuously develop knowledge in fast-moving fields. Unlike reactive chatbots, it proactively monitors trends, identifies skill gaps, and generates personalized roadmaps and daily briefings.',
      'Built with LangGraph, FastAPI, Next.js, and AWS serverless services—combining live web research, persistent memory, and Human-in-the-Loop validation in both interactive and fully autonomous modes.',
    ],
    problem:
      'Most AI assistants only respond to prompts. Users must repeatedly search, organize resources, and manually update learning plans—no system works in the background to discover knowledge, adapt priorities, and deliver proactive recommendations with long-term memory.',
    solution:
      'Built an autonomous agent that researches live information, analyzes goals and skills, and generates personalized roadmaps. Supports Autonomous Mode via EventBridge-triggered Lambda workflows and Interactive Mode through the dashboard. HITL validation lets users confirm or reject skill recommendations before they influence future plans.',
    architectureFlow: [
      { nodes: [{ label: 'User', icon: 'entry' }] },
      {
        nodes: [
          { label: 'Interactive Dashboard', icon: 'service' },
          { label: 'EventBridge Scheduler', icon: 'service' },
        ],
      },
      { nodes: [{ label: 'AWS Lambda', icon: 'service' }] },
      { nodes: [{ label: 'LangGraph Workflow', icon: 'ai' }] },
      {
        nodes: [
          { label: 'Memory', icon: 'ai' },
          { label: 'Research', icon: 'ai' },
          { label: 'Planning', icon: 'ai' },
        ],
      },
      {
        nodes: [
          { label: 'DynamoDB', icon: 'storage' },
          { label: 'Tavily', icon: 'storage' },
          { label: 'Gemini', icon: 'ai' },
        ],
      },
      { nodes: [{ label: 'Human-in-the-Loop', icon: 'service' }] },
      { nodes: [{ label: 'Roadmap + Digest', icon: 'output' }] },
    ],
    highlights: [
      'Autonomous LangGraph workflows',
      'EventBridge + Lambda automation',
      'Persistent learner memory in DynamoDB',
      'Human-in-the-Loop skill validation',
      'Live research via Tavily API',
      'Dockerized serverless deployment',
    ],
    stack: {
      Frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
      Backend: ['FastAPI', 'Python'],
      'Agent Framework': ['LangGraph'],
      'AI & Research': ['OpenAI', 'Gemini', 'Tavily API'],
      Cloud: ['AWS Lambda', 'EventBridge', 'DynamoDB', 'SES', 'ECR', 'Docker'],
    },
    learnings: [
      'Learned how to design stateful multi-step workflows by orchestrating independent LangGraph nodes.',
      'Gained practical experience integrating AWS serverless services into an autonomous AI pipeline.',
      'Understood the value of Human-in-the-Loop validation for balancing automation with reliable decision-making.',
    ],
  },
  {
    id: 'course-recommendation',
    title: 'Unified Course Recommendation System',
    subtitle:
      'A hybrid recommendation engine that matches students to courses using collaborative filtering, content-based signals, and academic constraints.',
    year: '2025',
    description:
      'An intelligent course-matching platform that blends collaborative filtering with content-based NLP to recommend optimal electives based on skills, prerequisites, and career goals.',
    theme: 'systems',
    tags: ['Python', 'FastAPI', 'Vector DB', 'LLMs'],
    quickStack: ['React', 'Vite', 'FastAPI', 'Python', 'Weaviate', 'AWS Amplify'],
    coverImage: '/IMAGES/unified1.png',
    githubRepos: [
      {
        label: 'Frontend',
        url: 'https://github.com/tarunireddy-v/unified-learning-frontend',
      },
      {
        label: 'Backend',
        url: 'https://github.com/singhtaru/unified-learning-backend',
      },
    ],
    screenshots: [
      { src: '/IMAGES/unified1.png', alt: 'Recommendation dashboard' },
      { src: '/IMAGES/unified2.png', alt: 'Similarity matrix' },
      { src: '/IMAGES/unified3.jpeg', alt: 'Student profile' },
    ],
    overview: [
      'Helps students navigate complex elective catalogs by surfacing courses aligned with academic history, skills, and career goals through a unified hybrid scoring pipeline.',
      'Built with Python, FastAPI, React, and PostgreSQL—balancing collaborative filtering, content similarity, and hard academic constraints in one modular recommendation engine.',
    ],
    problem:
      'Students face overwhelming catalogs with only static prerequisite lists for guidance. Existing systems ignore learning paths, peer enrollment patterns, and semantic overlap between course content and career goals.',
    solution:
      'Engineered a hybrid pipeline merging user-based collaborative filtering, TF-IDF content similarity, and constraint filtering for prerequisites and credit limits. FastAPI serves ranked recommendations with explainability scores; React presents results in a scannable editorial layout.',
    architectureFlow: [
      { nodes: [{ label: 'Student', icon: 'entry' }] },
      { nodes: [{ label: 'React Frontend', icon: 'service' }] },
      { nodes: [{ label: 'FastAPI Gateway', icon: 'service' }] },
      {
        nodes: [
          { label: 'User-CF Filter', icon: 'ai' },
          { label: 'Content Similarity', icon: 'ai' },
          { label: 'Rules Engine', icon: 'service' },
        ],
      },
      { nodes: [{ label: 'Hybrid Ranker', icon: 'ai' }] },
      { nodes: [{ label: 'PostgreSQL', icon: 'storage' }] },
      { nodes: [{ label: 'Ranked Recommendations', icon: 'output' }] },
    ],
    highlights: [
      'Semantic retrieval using Sentence Transformers',
      'LLM-based course ranking',
      'Persistent recommendation memory with Weaviate',
      'Multi-platform course aggregation',
      'Feedback-driven recommendation refinement',
      'AWS cloud deployment',
    ],
    stack: {
      Frontend: ['React', 'Vite', 'Tailwind CSS'],
      Backend: ['FastAPI', 'Python'],
      'AI & Research': [
        'Sentence Transformers (all-MiniLM-L6-v2)',
        'RapidAPI Course Search API',
        'YouTube Data API',
        'JWT Authentication',
      ],
      Database: ['SQLite', 'Weaviate Vector Database'],
      Cloud: ['AWS Amplify', 'Amazon CloudFront', 'Amazon EC2', 'Amazon S3'],
    },
    learnings: [
      'Learned how semantic retrieval and vector databases improve recommendation quality beyond traditional keyword search.',
      'Gained experience designing recommendation pipelines that combine retrieval, ranking, and persistent memory.',
      'Understood how user feedback can continuously improve recommendation accuracy over time.',
    ],
  },
  {
    id: 'medical-ai',
    title: 'Medical AI Insight Assistant',
    subtitle:
      'An AI-assisted platform that helps clinicians explore patient data and generate structured medical insights with safety guardrails.',
    year: '2024',
    description:
      'A healthcare AI assistant that structures clinical queries, retrieves relevant patient context, and generates insight summaries with built-in safety validation layers.',
    theme: 'data',
    tags: ['NLP', 'RAG', 'LLMs', 'Python'],
    quickStack: ['React', 'FastAPI', 'LLaMA-3-8B-Instruct', 'RAG', 'Hugging Face'],
    coverImage: '/IMAGES/medical1.png',
    github: 'https://github.com/Srilekha-2005/medical_chatbot',
    screenshots: [
      { src: '/IMAGES/medical1.png', alt: 'Clinical query UI' },
      { src: '/IMAGES/medical2.png', alt: 'Insight summary' },
    ],
    overview: [
      'Helps clinicians explore patient data through natural language queries while maintaining strict safety guardrails. Retrieves clinical context and surfaces structured insights that support—not replace—professional judgment.',
      'Built with FastAPI, React, PostgreSQL, and RAG-powered LLM pipelines—designed for responsible AI augmentation in regulated healthcare environments.',
    ],
    problem:
      'Clinicians spend hours manually searching patient records across disparate sources. Generic AI tools lack medical context, safety guardrails, and structured output formats required for clinical decision support.',
    solution:
      'Developed a RAG-powered assistant that ingests structured patient data, retrieves relevant records, and generates validated insight summaries. Safety layers include input sanitization, output schema validation, and confidence scoring before responses reach clinicians.',
    architectureFlow: [
      { nodes: [{ label: 'Clinician', icon: 'entry' }] },
      { nodes: [{ label: 'React Interface', icon: 'service' }] },
      { nodes: [{ label: 'FastAPI Gateway', icon: 'service' }] },
      { nodes: [{ label: 'Query Processor', icon: 'ai' }] },
      {
        nodes: [
          { label: 'Patient Records (RAG)', icon: 'storage' },
          { label: 'Medical Knowledge', icon: 'storage' },
          { label: 'Safety Validator', icon: 'service' },
        ],
      },
      { nodes: [{ label: 'LLM Engine', icon: 'ai' }] },
      { nodes: [{ label: 'Output Structurer', icon: 'service' }] },
      { nodes: [{ label: 'Structured Insight', icon: 'output' }] },
    ],
    highlights: [
      'Medical report interpretation',
      'Health metric analysis',
      'Hybrid rule-based + LLM reasoning',
      'Retrieval-Augmented Generation',
      'Context-aware medical conversations',
      'Plain-language health explanations',
    ],
    stack: {
      Frontend: ['React'],
      Backend: ['FastAPI', 'Python'],
      AI: [
        'Meta Llama 3 8B Instruct (LLaMA-3-8B-Instruct)',
        'Retrieval-Augmented Generation (RAG)',
        'Hugging Face Transformers',
      ],
      Database: ['Vector Database'],
    },
    learnings: [
      'Learned how Retrieval-Augmented Generation improves response reliability by grounding LLM outputs in relevant medical information.',
      'Gained experience combining rule-based reasoning with large language models to produce more dependable results.',
      'Understood the importance of designing AI systems that prioritize clarity, safety, and explainability.',
    ],
  },
  {
    id: 'civicsync',
    title: 'Smart Public Complaint Management (CivicSync)',
    subtitle:
      'A smart civic complaint platform that routes public issues to the right departments with NLP classification and real-time tracking.',
    year: '2024',
    description:
      'A civic tech platform that classifies public complaints with NLP, routes them to the correct departments, and provides real-time status tracking for citizens and administrators.',
    theme: 'cloud',
    tags: ['React', 'Node.js', 'JWT', 'AI Routing'],
    quickStack: ['React', 'Vite', 'Node.js', 'MongoDB', 'Google Gemini'],
    coverImage: '/IMAGES/civicsync1.png',
    github: 'https://github.com/tarunireddy-v/public-cms',
    screenshots: [
      { src: '/IMAGES/civicsync1.png', alt: 'Complaint form' },
      { src: '/IMAGES/civicsync2.png', alt: 'Admin dashboard' },
      { src: '/IMAGES/civicsync3.png', alt: 'Status tracking' },
    ],
    overview: [
      'Bridges citizens and municipal departments through NLP-based complaint classification, intelligent routing, and real-time status tracking across a unified platform.',
      'Built with React, Node.js, Python, MongoDB, and AWS—demonstrating how full-stack engineering and NLP improve civic engagement and operational transparency.',
    ],
    problem:
      'Public complaint systems are fragmented across channels with no unified tracking. Departments manually sort submissions with significant delays and poor visibility into resolution progress.',
    solution:
      'Built an end-to-end platform where citizens submit via React, NLP models classify and prioritize submissions, and a routing engine assigns issues to departments. MongoDB stores lifecycle data; role-based dashboards provide real-time updates for citizens and admins.',
    architectureFlow: [
      {
        nodes: [
          { label: 'Citizen Portal', icon: 'entry' },
          { label: 'Admin Dashboard', icon: 'service' },
        ],
      },
      { nodes: [{ label: 'Node.js API', icon: 'service' }] },
      {
        nodes: [
          { label: 'NLP Classifier', icon: 'ai' },
          { label: 'Routing Engine', icon: 'service' },
          { label: 'Auth Layer', icon: 'service' },
        ],
      },
      { nodes: [{ label: 'MongoDB', icon: 'storage' }] },
      { nodes: [{ label: 'Status Notifications', icon: 'output' }] },
    ],
    highlights: [
      'AI-assisted complaint routing',
      'Role-based dashboards',
      'Real-time complaint tracking',
      'Department prediction',
      'Administrative analytics',
      'Secure authentication',
    ],
    stack: {
      Frontend: ['React', 'Vite'],
      Backend: ['Node.js', 'Express.js'],
      AI: ['Google Gemini API'],
      Database: ['MongoDB'],
      Deployment: ['JWT Authentication', 'REST API'],
    },
    learnings: [
      'Learned how role-based application design supports different user experiences within a single platform.',
      'Gained practical experience building secure full-stack applications with REST APIs and JWT authentication.',
      'Understood how AI-assisted automation can improve operational efficiency while maintaining transparency for end users.',
    ],
  },
  {
    id: 'cyber-attack-detection',
    title: 'AI-Based Cyber Attack Detection System',
    subtitle: 'Machine Learning • Cybersecurity • Intrusion Detection',
    year: '2025',
    description:
      'An AI-powered intrusion detection system that evaluates multiple machine learning models to detect cyber attacks across benchmark network security datasets.',
    theme: 'systems',
    tags: ['Python', 'Flask', 'XGBoost', 'Scikit-learn'],
    quickStack: ['React', 'Vite', 'Python', 'Flask', 'XGBoost', 'Scikit-learn'],
    coverImage: '/IMAGES/ids1.png',
    liveDemo: 'https://idshealthh.netlify.app/',
    screenshots: [
      { src: '/IMAGES/ids1.png', alt: 'Security analytics dashboard' },
      { src: '/IMAGES/ids2.png', alt: 'Model comparison' },
      { src: '/IMAGES/ids3.png', alt: 'Dataset benchmarks' },
    ],
    overview: [
      'Built an AI-powered intrusion detection system to identify malicious network traffic using multiple machine learning approaches across benchmark cybersecurity datasets.',
      'The project evaluates supervised, ensemble, and anomaly detection techniques to compare their effectiveness for real-world network intrusion detection and presents results through an interactive analytics dashboard.',
    ],
    problem:
      'Traditional rule-based intrusion detection systems struggle to identify evolving attack patterns, resulting in high false positives and poor detection of modern cyber threats. Security analysts require intelligent systems capable of accurately classifying network attacks across diverse environments and datasets.',
    solution:
      'Developed a machine learning-based intrusion detection platform that evaluates multiple detection pipelines on NSL-KDD, UNSW-NB15, and CIC-IoMT-2024 datasets. The system performs feature engineering, dimensionality reduction, supervised classification, anomaly detection, and comparative model evaluation, with results visualized through an interactive dashboard.',
    highlights: [
      'Feature reduction using PCA for high-dimensional network traffic',
      'Comparative evaluation of supervised and unsupervised intrusion detection models',
      'Ensemble learning for attack classification',
      'Interactive security analytics dashboard',
      'Multi-dataset benchmarking across modern intrusion datasets',
      'Performance evaluation using Accuracy, Precision, Recall, F1-Score, and AUC',
    ],
    stack: {
      Frontend: ['React', 'Vite', 'Chart.js'],
      Backend: ['Python', 'Flask'],
      'Machine Learning': [
        'Scikit-learn',
        'XGBoost',
        'Random Forest',
        'Isolation Forest',
        'LSTM Autoencoder',
      ],
      'Data Processing': ['Pandas', 'NumPy', 'PCA'],
      Datasets: ['NSL-KDD', 'UNSW-NB15', 'CIC-IoMT-2024'],
    },
    learnings: [
      'Learned how feature engineering and dimensionality reduction significantly influence intrusion detection performance.',
      'Gained experience evaluating supervised and anomaly detection models across multiple cybersecurity datasets.',
      'Understood the trade-offs between model accuracy, generalization, and real-world deployment for AI-based security systems.',
    ],
  },
  {
    id: 'smart-study-assistant',
    title: 'Smart Study & Business Assistant',
    subtitle: 'AI • Cloud Computing • NLP',
    year: '2025',
    description:
      'An AI-powered cloud application that transforms lectures and meetings into searchable transcripts, concise summaries, and study-ready notes using speech recognition and NLP.',
    theme: 'cloud',
    tags: ['FastAPI', 'Whisper', 'AWS EC2', 'BART'],
    quickStack: ['FastAPI', 'Whisper', 'AWS EC2', 'BART'],
    coverImage: '/IMAGES/smart1.png',
    screenshots: [
      { src: '/IMAGES/smart1.png', alt: 'Upload interface' },
      { src: '/IMAGES/smart2.png', alt: 'Transcript view' },
      { src: '/IMAGES/smart3.png', alt: 'Summary output' },
    ],
    overview: [
      'Built a cloud-hosted AI assistant that converts long-form audio into accurate transcripts and concise summaries for students and professionals. The application combines speech recognition, abstractive summarization, and scalable cloud deployment to automate note-taking from lectures, meetings, and interviews.',
    ],
    problem:
      'Students and professionals spend significant time revisiting lengthy lectures, meetings, and interviews to extract important information. Manual transcription and summarization are repetitive, time-consuming, and often lead to missed insights.',
    solution:
      'Developed an end-to-end AI workflow where users upload audio files through a React interface, the backend transcribes speech using Whisper, generates concise summaries with BART, and returns structured results in seconds. The application is deployed on AWS EC2 with FastAPI and NGINX for secure cloud access.',
    highlights: [
      'End-to-end speech-to-summary AI workflow',
      'Audio transcription using Whisper Tiny',
      'Abstractive summarization with BART',
      'Secure FastAPI deployment behind NGINX',
      'Cloud-hosted AI inference on AWS EC2',
      'Asynchronous audio upload and processing',
    ],
    stack: {
      Frontend: ['React', 'Vite'],
      Backend: ['FastAPI', 'Python', 'Uvicorn', 'NGINX'],
      'AI & NLP': [
        'OpenAI Whisper Tiny',
        'Facebook BART',
        'Hugging Face Transformers',
        'Librosa',
      ],
      Cloud: ['AWS EC2', 'Ubuntu Server'],
    },
    learnings: [
      'Learned how to deploy AI inference pipelines on cloud infrastructure using FastAPI and AWS EC2.',
      'Gained practical experience integrating speech recognition and summarization models into a full-stack application.',
      'Understood the importance of scalable backend architecture for compute-intensive AI workloads.',
    ],
  },
];
