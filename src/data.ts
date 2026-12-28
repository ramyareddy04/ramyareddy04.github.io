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
    description: "Based on David Chaum's conception of eCash, I designed my own implementation of an anonymous cryptograpihc electronic cash system that can be used for payments. I use RSA blind signatures to issue digital tokens that can be verified without revealing the identity of the spender; through the use of a redb persistent key-value store the merchant handles double-spend tracking and multi-denomination keysets. I additionally use network serialization to split the different services (user, mint, and merchant) of the system. I also experiment with alternative padding such as the RSA-FSH and RSA-PSS signatures to ensure greater security, and the BDHKE method to make 33-byte compressed keys and thus smaller tokens compared to the 256-byte RSA signatures.",
    tags: ["Rust", "redb", "sockets/HTTP"],
    pinned: true
  },
  {
    id: 3,
    title: "Paradigm AMM Challenge",
    description: "I designed a fee strategy for an AMM that faces trades from both arbitrage bots and retail traders, achieving an average edge of overo 520. This is scored over 1000 simulations with randomized parameters to ensure that the strategy is robust to market environments. I consider the fair price of arbitrage, the trend of risk for the current market, and variables such as arrival rate, toxicity, activity, direction, and decay.",
    tags: ["Solidity", "Financial Analysis"],
    codeUrl: "https://github.com/ramyareddy04/amm_hallenge",
    pinned: false
  },
  {
    id: 4,
    title: "Mechanistic Interpretability of Edge-case Data",
    description: "For CPSC 4710 (Trustworthy Deep Learning), we conducted mechanistic interpretability research on propietary LLMs when exposed to minority data; specifically, the differences in model response when given the same task in standard English versus minority dialects. We created a custom Indirect Object Identification (IOI) dataset to allow for next-token prediction benchmarking. I created a greedy, reverse-topological pruning strategy to remove insignificant components of the model when generating a response. We found that Kullback-Leibler (KL) divergence between the distributions produced by the standard versus minority dialects to indicate high output-level fidelity. Circuit-level analysis suggest this variation caused by minority dialects are through a shared prcessing pipeline, concentrated within the early-to-middle layers. Dialect-sensitive cues influence intermediate representations before affecting downstream task-specific predictions.",
    tags: ['Python', 'Deep Learning', 'Trustworthy AI'],
    codeUrl: "https://github.com/ramyareddy04/ExplainableAI",
    paperUrl: "https://github.com/ramyareddy04/ExplainableAI/blob/main/CPSC_4710___Final_Project_Report.pdf",
    pinned: true
  },
  {
    id: 5,
    title: "MajorAudit",
    description: "As a member of Yale Computer Society, I developed an AI-enabled degree-auditing website for Yale students. I contributed to the original wireframe design process and to the technical discussions on how to best design components to keep consistency with Y/CS branding, while still offering an intuitive UI/UX. I expanded the course planning page to additionally include for students that do not follow the traditional continuous 8-semester schedule, such as those who attend summer school and students that take gap semesters, which result in a non-continuous scheduling and previously broke the data parsing. I worked on the integration of the backend of the site with the existing Firebase backend used by the club. I conducted A/B testing to ensure that the audit was comprehensive to students of all major and certificate combinations.",
    tags: ["TypeScript", "Python", "CSS", "JavaScript", "Firebase"],
    codeUrl: "https://github.com/YaleComputerSociety/MajorAudit",
    pinned: true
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
  },
  {
    id: 18,
    title: "Integrated Gradients",
    description: "X",
    tags: ["Python", "Deep Learning", "Trustworthy AI"],
    pinned: false
  },
  {
    id: 19,
    title: "Adversarial Attacks",
    description: "X",
    tags: ["Python", "Deep Learning", "Trustworthy AI"],
    pinned: false
  },
  {
    id: 20,
    title: "Federated Learning",
    description: "X",
    tags: ["Python", "Deep Learning", "Trustworthy AI"],
    pinned: false
  }
];

export default MY_PROJECTS;