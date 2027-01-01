/* Single source of truth for site copy. */
export interface Project {
  id: string;
  title: string;
  kind: string;
  context: string;
  summary: string;
  facts: string[];
  stack: string[];
  repo?: string;
  live?: string;
}
export interface Job { org: string; role: string; when: string; text: string }
export interface Profile {
  name: string; first: string; role: string; location: string; school: string;
  intro: string; short: string; email: string; github: string; linkedin: string; leetcode: string; resume: string;
  projects: Project[];
  jobs: Job[];
  other: { title: string; text: string; href: string }[];
  skills: {
    Languages: string[];
    "What I can build": string[];
    "Tools I reach for most": string[];
    "How I build": string;
  };
  awards: string[];
}

export const P: Profile = {
  "name": "Manvik Talwar",
  "first": "Manvik",
  "role": "AI/ML engineer",
  "location": "Ghaziabad, India",
  "school": "B.Tech CSE (AI & ML), Manipal University Jaipur, 2023 to 2027",
  "intro": "I build RAG chatbots, LLM agents, automation and startup MVPs, with the checks that make their answers safe to rely on. I live in Ghaziabad, India, and work remotely. I am open to full-time roles from July 2027 and freelance projects now. Four internships and a Deloitte capstone are behind me.",
  "short": "Final-year student building LLM systems with measured evaluation and a human in the loop.",
  "email": "manvik.talwar@gmail.com",
  "github": "https://github.com/CodexManvik",
  "linkedin": "https://www.linkedin.com/in/manvik-talwar",
  "leetcode": "https://leetcode.com/u/Manvik77",
  "resume": "/manvik-talwar-resume.pdf",
  "projects": [
    {
      "id": "intelliops",
      "title": "IntelliOps",
      "kind": "Agentic AIOps platform",
      "context": "Deloitte Capstone Programme, 2026",
      "summary": "Groups alert storms into incidents, ranks likely root causes, and runs reversible fixes on Kubernetes with automatic rollback. The LLM agent can only pick from a closed set of actions, and every action waits for a human to approve it.",
      "facts": [
        "Seven Rust services over Redis Streams and PostgreSQL, with a React operator console",
        "Rebuilt from Python to Rust: idle memory fell from about 500 MiB to 111 MiB, and the images shrank from 495 MiB to under 55 MiB",
        "Three anomaly detectors, scored against a seeded benchmark so a change that makes alerts worse gets caught"
      ],
      "stack": [
        "Rust",
        "Redis Streams",
        "PostgreSQL",
        "Kubernetes",
        "React"
      ],
      "repo": "https://github.com/CodexManvik/intelliops",
      "live": "https://codexmanvik.github.io/intelliops/"
    },
    {
      "id": "claims",
      "title": "Claims Auto-Adjudication Engine",
      "kind": "Health insurance claims",
      "context": "Niva Bupa internship, 2026",
      "summary": "A seven-gate pipeline that checks policy, member, coverage, waiting period, exclusions and finances. Deterministic rules do most of the work; an LLM reads discharge summaries, and uncertain claims go to a human review queue instead of getting an automated verdict.",
      "facts": [
        "The model is forced to return valid, structured JSON, so downstream code never has to guess",
        "LLM calls per bill line item cut from about 11 to 1 by batching",
        "Runs on a local Gemma model or a cloud API, your choice"
      ],
      "stack": [
        "Python",
        "FastAPI",
        "llama.cpp",
        "GBNF",
        "SSE"
      ],
      "repo": "https://github.com/CodexManvik/policy-automate"
    },
    {
      "id": "interview",
      "title": "Interview Mirror",
      "kind": "AI interview panel",
      "context": "Team of two, with Archit Badoni",
      "summary": "A panel of three AI interviewers (technical, manager, HR) who take turns, each with a separate voice. Questions come from your resume and the job description, and the body-language analysis runs in the browser so video never leaves your machine.",
      "facts": [
        "Scoring uses two LLM graders, a tie-break pass and a transcript evidence check",
        "Groq-hosted LLMs and Whisper; Azure neural voices; MediaPipe on-device",
        "Three separate voices take turns, so you practise answering a panel rather than a single chatbot"
      ],
      "stack": [
        "Groq",
        "Whisper",
        "MediaPipe",
        "Azure TTS",
        "React"
      ],
      "live": "https://interview-mirror-hy2n.vercel.app"
    },
    {
      "id": "aethel",
      "title": "Aethel",
      "kind": "Local-first desktop AI agent",
      "context": "Personal project, v2.0.0-beta.2",
      "summary": "Runs multi-step tasks on your PC through an MCP tool hub with permission manifests, approval gates and one-click rollback. After three identical runs, a task compiles into a macro that no longer needs the LLM.",
      "facts": [
        "A small classifier on CPU alone tells actions from plain chat in about 0.2 s, with 0.91 precision and recall on held-out labelled examples",
        "Ships as a Windows installer on GitHub Releases",
        "Repeated tasks compile into macros that no longer call the LLM"
      ],
      "stack": [
        "llama.cpp",
        "FastAPI",
        "Tauri",
        "MCP",
        "LanceDB"
      ],
      "repo": "https://github.com/CodexManvik/Aethel"
    },
    {
      "id": "watermark",
      "title": "Invisible image watermarking",
      "kind": "DWT-CNN in TensorFlow",
      "context": "Deep learning project",
      "summary": "A network that hides a 256-bit message in an image, trains against six simulated attacks (including differentiable JPEG), and reads the message back. Its bit error rate is 2.4 to 7 times lower than a classical DWT baseline.",
      "facts": [
        "The changes are invisible to the eye (37.3 dB PSNR, 0.97 SSIM)",
        "About 18 ms per image on a consumer RTX 3050",
        "Only 3.2% of message bits flip after the attacks, trained on 50K mixed images"
      ],
      "stack": [
        "TensorFlow",
        "Wavelets",
        "Python"
      ],
      "repo": "https://github.com/CodexManvik/Deep-Learning-Based-Watermarking"
    },
    {
      "id": "rag",
      "title": "Agentic RAG for distributed content",
      "kind": "LangGraph pipeline",
      "context": "Personal project",
      "summary": "A pipeline that plans, retrieves, checks whether the evidence is enough, reformulates, writes an answer and validates its citations. When the evidence is weak or the query is out of policy it declines to answer rather than guess.",
      "facts": [
        "Finds a relevant source in its top results 69% of the time, on models running locally",
        "Blocked every prompt-injection test query",
        "Comes with its own evaluation harness, so every tuning change is measured instead of guessed"
      ],
      "stack": [
        "LangGraph",
        "BM25",
        "Embeddings",
        "Python"
      ],
      "repo": "https://github.com/CodexManvik/Agentic-Rag-for-Distributed-Content"
    },
    {
      "id": "discord",
      "title": "Discord plugins",
      "kind": "Open-source BetterDiscord plugins",
      "context": "Personal project, public on GitHub",
      "summary": "Eighteen small plugins for Discord, plus a HomeBase screen that installs and manages them. Most of them improve favourites: fast GIF previews, categories you can share as packs, favourite videos, pictures, files and text, and backups. Each ships as a single file, and the project has its own Game Boy-style website with a page for every plugin.",
      "facts": [
        "Eighteen plugins, each a single file you can drop in",
        "Its own website with a download and a page per plugin",
        "Automated checks run on every push"
      ],
      "stack": [
        "JavaScript",
        "BetterDiscord",
        "Astro",
        "GitHub Actions"
      ],
      "repo": "https://github.com/CodexManvik/discord-plugins",
      "live": "https://codexmanvik.github.io/discord-plugins/"
    }
  ],
  "jobs": [
    {
      "org": "PlexusCare",
      "role": "AI/ML engineer intern",
      "when": "Sep 2026 to Dec 2026",
      "text": "Built and tested the document-to-claim pipeline for a pilot that helps a maternity hospital prepare insurance claims for a person to review and sign. Compared OCR approaches and tracked down failure cases."
    },
    {
      "org": "Deloitte Capstone Programme",
      "role": "Capstone engineer",
      "when": "Aug 2026 to Sep 2026",
      "text": "Built IntelliOps, an agentic AIOps platform with human-approved remediation and a benchmark harness that runs in CI."
    },
    {
      "org": "Niva Bupa Health Insurance",
      "role": "AI engineering intern",
      "when": "May 2026 to Jul 2026",
      "text": "Built a claims auto-adjudication engine for the ReAssure 3.0 policy, with grammar-constrained LLM output and confidence-based routing to human reviewers."
    },
    {
      "org": "TechLearn",
      "role": "Backend engineering intern",
      "when": "Feb 2026 to May 2026",
      "text": "Shipped the Dashboard Stats API, now the main analytics endpoint in production. Moved submission retrieval to cursor-based pagination and added composite indexes."
    },
    {
      "org": "Path Infotech",
      "role": "AI development intern",
      "when": "Jun 2025 to Aug 2025",
      "text": "Deployed an enterprise RAG assistant on company servers, with Azure Cognitive Search indexing for PDFs and a citation layer so every answer links to its sources."
    }
  ],
  "other": [
    {
      "title": "FloatChat-AI",
      "text": "Ask questions about Argo ocean float data in plain language. Smart India Hackathon 2025 national semi-finalist.",
      "href": "https://github.com/CodexManvik/FloatChat-AI"
    },
    {
      "title": "Sofia",
      "text": "The enterprise RAG assistant built at Path Infotech, on Azure OpenAI and Cognitive Search.",
      "href": "https://github.com/CodexManvik/Sofia-A-Chatbot-For-Realtime-Document-Insights"
    },
    {
      "title": "MusicGen",
      "text": "A two-layer LSTM in PyTorch trained on Schubert piano MIDI that generates new pieces.",
      "href": "https://github.com/CodexManvik/automatic-music-generation"
    }
  ],
  "skills": {
    "Languages": [
      "Python",
      "Rust",
      "TypeScript",
      "SQL"
    ],
    "What I can build": [
      "Retrieval systems that cite their sources",
      "LLM agents that ask before they act",
      "Ways to measure whether an LLM change helped",
      "Structured, reliable output from language models",
      "Models that run locally on your own machine",
      "Backend APIs and database performance",
      "Anomaly detection on live data",
      "Deep learning for images",
      "Deployments with automatic rollback"
    ],
    "Tools I reach for most": [
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Kubernetes",
      "Git",
      "llama.cpp"
    ],
    "How I build": "I build with Claude Code every day, and with every other major AI coding assistant I've tried. I ship real work with them."
  },
  "awards": [
    "Smart India Hackathon 2025, national semi-finalist (FloatChat-AI)",
    "Student Excellence Award at Manipal University Jaipur, five times",
    "Dell x GDG Ideathon finalist",
    "NPTEL topper in Deep Learning and in Design and Analysis of Algorithms"
  ]
};
