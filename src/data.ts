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
    tags: ["JavaScript", "HTML", "CSS", "Data Visualization"],
    codeUrl: "https://github.com/ramyareddy04/data_and_info_viz",
    pinned: false
  },
  {
    id: 7,
    title: "Shut the Box",
    description: "X",
    tags: ["Python", "Game Theory", "Bash"],
    codeUrl: "https://github.com/ramyareddy04/shut_the_box",
    pinned: false
  },
  {
    id: 8,
    title: "Cribbage",
    description: "I built a rule-based agent to play the card game Cribbage. I created a statistical heuristic based on Schell's tables to decide on a discard policy.",
    tags: ["Python", "Game Theory", "Bash"],
    codeUrl: "https://github.com/ramyareddy04/cribbage",
    pinned: false
  },
  {
    id: 9,
    title: "Memory Management for WeenyOS",
    description: "I implemented standard library features for user processes in WeensyOS of a heap-management system for the kernel and a user-space memory allocation library for the OS. I coded functionality for the brk and sbrk system calls, which allow user processes to adjust their break. I took an optimistic allocation approach for a page fault handler, which lets the kernel optimize allocation of virtual memory to a set of processes than there is physical memory available. I took into consideration of rounding rules, error cases, and the mapping and unmapping of pages as the heap size changes. I took an explicit approach to a first-fit free-list dynamic memory allocator and coded for malloc, calloc, free, realloc, defrag, and heap_info functionality. I attained understanding on how dynamic memory allocation works.",
    tags: ["C", "Bash", "Testing"],
    pinned: false
  },
  {
    id: 10,
    title: "LaTeX Macro Processer",
    description: "I designed a macro processor in C that transforms a set of input files and output the result to the standard output. As the input is read, the program replaces macro strings according to value mappings and expansion rules that I defined. I construct built-in macros to help with the evaluation strategy, such as for \"\\def\", \"\\undef\", \"\\if\", \"\\ifdef\", \"\\include\", and \"\\expandafter\"; I utilize state machine logic to properly keep track of the current macro. I perform error detection for parsing, semantic, library, cyclic, and infinite-loop errors. The program runs in O(n) time through a stack data structure that keeps track of ongoing escape characters. After the C implementatin, I also coded the program using the same logic in Rust and learned about Rust safety standardings. This project let me think about low-level programming, the heap, stack, static memory and variable sizes.",
    tags: ["C", "Valgrind", "GNU", "Rust", "rust-analyzer", "Cargo"],
    pinned: false
  },
  {
    id: 11,
    title: "EDIT Research",
    description: "X",
    tags: ["Python", "Deep Learning", "Scripting", "Linux"],
    paperUrl: "https://proceedings.mlr.press/v194/reddy22a.html",
    pinned: false
  },
  {
    id: 12,
    title: "LifeCycle",
    description: "X",
    tags: ["JavaScript", "HTML", "CSS", "Express"],
    codeUrl: "https://github.com/MiscProjectsTJ/LifeCycle",
    pinned: false
  },
  {
    id: 13,
    title: "Debugging Memory Allocator",
    description: "I wrote a debugging wrapped around malloc and free that provides many of the features of Valgrind, including tracking memory usage; catching common programming errors, such as use after free or double free; detecting writing off the end of dynamically allocated memory; and catching less common programming errors, such as memory leaks and invalid pointers. The debugging allocator is also augmented with heavy hitter reporting that tells a programmer where most of the dynamically-allocated memory is allocated. I keep track of overall statistics about memory allocations with a heap data structure. Through this project, I also gained experience with scripting and debugging. I learned about dynamic memory, which the explicit allocation and deallocation of allows to write faster code, and understanding where memory issues can occur prevents programs that crash.",
    tags: ["C++", "Valgrind"],
    pinned: false
  },
  {
    id: 14,
    title: "Bash Shell Backend",
    description: "I implemented the backend of the Bash shell, building off a frontend parser. I coded for functionality such as execution of simple commands that take any number of arguments; definition of local environment variables; redirection of standard input and output; execution of pipelines, conditional commands, and sequences of conditional commands; subcommands; reporting the status of the last simple command, pipeline, conditional command, or subcommand; directory manipulation; and exit status. I used an abstract syntax tree to represent commands, which correspond to the command is parsed by a recursive descent parser. This project let me gain experience with the POSIX system call interface and process-level concurrency. I also learned about how a shell works and gained a understanding of address spaces, process forking, and the hierarchial grammar of Bash.",
    tags: ["C", "Bash"],
    pinned: false
  },
  {
    id: 15,
    title: "Virtual Memory Manager",
    description: "I implemented process memory isolation, virtual memory, and some system calls in a operating system called WeensyOS. I designed the code based on a X86-64 page table. I isolated kernel memory so it is inacessible to applications and isolated each process so they each have an independent page table. I changed WeensyOS to utilize virtual page allocation, letting system page allocation calls use any free physical page to satisfy a request. To take full advantage of virtual memory, I enabled overlapping address space as they can use the same virtual address for different physical memory. I implemented fork functionality, which copies the forking process's page table and shares memory containing the code. I implemented free functionality, which frees all memory associated with a process such as its code, data, heap, stack pages, and pages used for its page table pages. Through this, I understood OS concepts through working with kernel-level code.",
    tags: ["C", "Page tables", "Processes", "Kernel Coding"],
    pinned: false
  },
  // {
  //   id: 16,
  //   title: "Coin Detection",
  //   description: "X",
  //   tags: ["C++", "CV"],
  //   pinned: false
  // },
  {
    id: 17,
    title: "Tree Balancer",
    description: "I implemented three types of Binary Search Trees: the naive BST, the AVL Tree, and the Red-Black Tree. Trees are a significant data structure, and the BST specifically has the invariant that all nodes to the left of it are smaller while all nodes to the right of it are larger in value. When a BST is balance, it ensures that the minimum, maximum, contains, insert, and remove functions grow in logarithmic size rather than linearily. I coded the logic for a BST to maintain balance and extended the functionality to the subtypes of the AVL and Red-Black Trees, which are \"self-balacing\" BSTs.",
    tags: ["C++"],
    pinned: false
  },
  {
    id: 18,
    title: "Integrated Gradients",
    description: "Integrated Gradients (IG) explain why a model predicts a target class for a given input image by defining a path from the baseline image to the input, then integrating the gradient of the model's score with respect to the path. I use both the left and right-hand methods of computing Riemann sums to approximate the integral of this gradient along a linear path. I am able to replicate the method with accuracy to 5 significant figures compared to the Captum library's implementation of the method. I also calculate fidelity scores by thresholding the most significant pixels and summarizing these values through a characterization score.",
    tags: ["Python", "Deep Learning", "Trustworthy AI"],
    codeUrl: "https://github.com/ramyareddy04/integrated_gradients",
    pinned: false
  },
  {
    id: 19,
    title: "Adversarial Attacks",
    description: "I implemented the FGSM and PGD white-box evasion attacks and a training loop for an adversarially trained model using PGD as the adversarial example generation method. I implemented SAP from the Obfuscated Gradients paper, which keeps each activation from the previous layer with probability proportional to its absolute value; the choice is independent for each activation and the kept activations are rescaled. I trained a LResnett defended by SAP and then evaluate performance of the baseline, adversarially trained, and SAP model on adversarial images through an ablation study. Through replicating work done in state of the art papers, my experimentation taught me the tradeoffs in methods to handle adversarial attacks. The adversarial trained model is the most robust but requires 4-5x the amount of epochs as the SAP-defended model. The baseline requires the least amount of epochs to converge but is the most perceptible to adversarial attacks.",
    tags: ["Python", "Deep Learning", "Trustworthy AI"],
    codeUrl: "https://github.com/ramyareddy04/adversarial_attacks",
    pinned: false
  },
  {
    id: 20,
    title: "Federated Learning",
    description: "I implemented a minimal federated averaging (FedAvg) algorithm on real data. I processed the data and split the training data into n clients. First, I evaluate a global model using the centralized testing set, which is then copied and trained on in each of the single client's local data for a set number of epochs. Parameters are then aggregated by taking the element-wise average and stored as a tensor. I iterate this process in a training loop, which performs several communication rounds. In each round, a sample of the clients is taken and a copy of the aggregated model is trained using the local data once more for a set number of epochs. Again, the models are aggregated and used as the global model for the next round. Finally, I compare the federated learning process to training on the entire centralized training set. I also experiment with independence of data and find that non-IID FedAvg performs substanially worse than IID FedAvg indicating that data distribution needs to be taken into account when attempting to reach a convergent model through federated learning.",
    tags: ["Python", "Deep Learning", "Trustworthy AI"],
    codeUrl: "https://github.com/ramyareddy04/federated_learning",
    pinned: false
  }
];

export default MY_PROJECTS;