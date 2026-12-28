const MY_PROJECTS: Project[] = [
  {
    id: 1,
    title: "Prediction Markets Oracle",
    description: "For CPSC 3640 (Decentralized Finance and AI), we built a multi-modal decentralized oracle network. We queried real Polymarket data using the Gamma API and after exploratory analysis, identified a dataset of about 1000 closed markets. I utilized the DSpy framework to generate Chain-of-Thought based queries and resolution conditions. I utilized the Exa and SearXNG search engines to iterate through the queries and find sources relevant to the market question. After finding enough sources to answer the market question, I grounded the model's resolution using text pulled from the webpages. We experimented with different rules to ultimately have a model with over 90% accuracy with an average of 15 seconds to complete the entire resolution process. This is comprable to Chainlink's own experiment, with substantially less compute and at zero cost.",
    tags: ['Python', 'SQL', 'RAG', 'LLM Inference'],
    codeUrl: "https://github.com/ramyareddy04/polymarket_oracle",
    pinned: true
  },
  {
    id: 2,
    title: "Anonymous Payments System",
    description: "X",
    tags: ["Rust"],
    pinned: true
  },
  {
    id: 3,
    title: "Paradigm AMM Challenge",
    description: "X",
    tags: ["Solidity", "Financial Analysis"],
    codeUrl: "example",
    pinned: true
  },
  {
    id: 4,
    title: "Mechanistic Interpretability of Edge-case Data",
    description: "For CPSC 4710 (Trustworthy Deep Learning), we conducted mechanistic interpretability research on propietary LLMs when exposed to minority data; specifically, the differences in model output when given the same message in standard English versus minority dialects. We created a custom Indirect Object Identification (IOI) dataset to allow for next-token prediction benchmarking. I created a greedy graph-based algorithm to prune insignificant components of the model. We identified certain parts of the model to be commonly significant for the minority dialects, while not being important in the standard vernacular, implying there are indeed architectural differences in how minority dialects are understood by LLMs.",
    tags: ['Python', 'Deep Learning', 'Trustworthy AI'],
    codeUrl: "example",
    paperUrl: "example",
    pinned: true
  },
  {
    id: 5,
    title: "MajorAudit",
    description: "As a part of Yale Computer Society, I contributed to the development of an AI-enabled degree-auditing website for Yale students. I was involved in the original wireframe design process and contribuited to technical discussions on how to best design components to keep consistency with Y/CS branding, while still offering a convenient UI/UX. I expanded the course planning page to additionally include for summer semesters and students that take gap semesters, which result in a non-continuous scheduling and previously broke the data parsing. I worked on the integration of the backend of the site with the existing Firebase backend used by the club. I conducted A/B testing to ensure that the audit was comprehensive to students of all major and certificate combinations.",
    tags: ["TypeScript", "Python", "CSS", "JavaScript", "Firebase"],
    codeUrl: "https://github.com/YaleComputerSociety/MajorAudit",
    pinned: false
  },
  {
    id: 6,
    title: "d3-Graph Visualizer",
    description: "X",
    tags: ["JavaScript", "HTML", "CSS"],
    codeUrl: "example",
    pinned: false
  },
  {
    id: 7,
    title: "Shut the Box",
    description: "X",
    tags: ["Python", "Game Theory", "Bash"],
    codeUrl: "example",
    pinned: false
  },
  {
    id: 8,
    title: "Cribbage",
    description: "X",
    tags: ["Python", "Game Theory", "Bash"],
    codeUrl: "example",
    pinned: false
  },
  {
    id: 9,
    title: "WeenyOS",
    description: "X",
    tags: ["C", "Bash"],
    pinned: false
  },
  {
    id: 10,
    title: "LaTeX Processer",
    description: "X",
    tags: ["C", "Rust"],
    pinned: false
  },
  {
    id: 11,
    title: "EDIT Research",
    description: "X",
    tags: ["Python", "Deep Learning", "Scripting", "Linux"],
    paperUrl: "example",
    pinned: false
  },
  {
    id: 12,
    title: "LifeCycle",
    description: "X",
    tags: ["JavaScript", "HTML", "CSS", "Express"],
    codeUrl: "example",
    pinned: false
  },
  {
    id: 13,
    title: "Memory Allocator",
    description: "X",
    tags: ["C"],
    pinned: false
  },
  {
    id: 14,
    title: "Bash Shell Backend",
    description: "X",
    tags: ["C"],
    pinned: false
  },
  {
    id: 15,
    title: "Virtual Memory Manager",
    description: "X",
    tags: ["C"],
    pinned: false
  },
  {
    id: 16,
    title: "Coin Detection",
    description: "X",
    tags: ["C++", "CV"],
    pinned: false
  },
  {
    id: 17,
    title: "Geometric Shape Animations",
    description: "X",
    tags: ["C++"],
    pinned: false
  }
];

export default MY_PROJECTS;