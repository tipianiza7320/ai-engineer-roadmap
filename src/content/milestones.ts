import type { Milestone } from './types'

// Migrated verbatim from source/ai_engineer_roadmap_interactive_resource_navigator.html
// (milestonesData). Gate mapping from the old portfolio gate badges.
export const milestones: readonly Milestone[] = [
  {
    code: 'M01',
    short: 'Software engineering track',
    num: 1,
    stage: 'foundations',
    gate: 'G1',
    title: 'Prerequisites: Software Engineering Track',
    subtopics: ['Frontend', 'Backend', 'Full-Stack', 'Git & CLI Tooling'],
    hasCert: true,
    summary:
      'Select ONE foundational engineering track (Python Backend or TypeScript Full-Stack offers the smoothest AI SDK support) plus core shell and Git workflows.',
    resources: [
      { name: 'Harvard CS50P & CS50 SQL (Python Backend)', url: 'https://cs50.harvard.edu/python/', tag: 'Free CS50 Cert' },
      { name: 'FastAPI Official Tutorial (Async APIs & Pydantic)', url: 'https://fastapi.tiangolo.com/tutorial/', tag: 'Official Docs' },
      { name: 'University of Helsinki — Full Stack Open', url: 'https://fullstackopen.com/en/', tag: 'Free Univ. Cert' },
      { name: 'The Odin Project & MDN Web Docs (Frontend)', url: 'https://www.theodinproject.com/', tag: 'Project Track' },
      { name: 'MIT CSAIL — The Missing Semester (2026 Ed.)', url: 'https://missing.csail.mit.edu/', tag: 'Git/CLI/Agents' },
    ],
    action:
      'Build and deploy one small CRUD service (FastAPI + SQLite/Postgres or Node/Express + React) that validates typed JSON payloads, handles async HTTP errors, and reads secrets from .env.',
  },
  {
    code: 'M02',
    short: 'What is an AI engineer?',
    num: 2,
    stage: 'foundations',
    gate: 'G1',
    title: 'Introduction: What Is an AI Engineer?',
    subtopics: ['Impact on Product Development', 'Roles & Responsibilities', 'AI Engineer vs ML Engineer', 'AI vs AGI'],
    hasCert: false,
    summary:
      'Distinguish product-focused AI Engineering (adapting, evaluating, and shipping foundation models) from classical ML training and hype-driven AGI claims.',
    resources: [
      { name: 'swyx — The Rise of the AI Engineer', url: 'https://www.latent.space/p/ai-engineer/', tag: 'Foundational Essay' },
      { name: 'Chip Huyen — Building LLM Applications & 2025 Pitfalls', url: 'https://huyenchip.com/2025/01/16/ai-engineering-pitfalls.html', tag: 'Production Guide' },
      { name: 'Eugene Yan — Patterns for Building LLM Systems', url: 'https://eugeneyan.com/writing/llm-patterns/', tag: '7-Pattern Playbook' },
      { name: 'Google DeepMind — Levels of AGI (arXiv:2311.02462)', url: 'https://arxiv.org/abs/2311.02462', tag: 'Autonomy Taxonomy' },
      { name: 'Stanford HAI — AI Index Report 2026 & Anthropic Academy', url: 'https://academy.claude.com/', tag: '2026 Empirical Data' },
    ],
    action:
      'Draft a 1-page engineering memo defining when a feature should use deterministic rules, classical ML, or an LLM pipeline, citing non-determinism and autonomy boundaries.',
  },
  {
    code: 'M03',
    short: 'Terminology & pre-trained models',
    num: 3,
    stage: 'foundations',
    gate: 'G1',
    title: 'Common Terminology & Using Pre-trained Models',
    subtopics: ['Inference', 'Training', 'Pre-trained Models', 'Benefits & Limitations', 'LLMs / Embeddings / RAG / Agents'],
    hasCert: false,
    summary:
      'Understand tokenization, Transformer self-attention, pre-training vs. post-training, KV caching, and sampling so you can diagnose hallucinations and latency.',
    resources: [
      { name: 'Andrej Karpathy — Deep Dive into LLMs like ChatGPT', url: 'https://karpathy.ai/', tag: 'Video Walkthrough' },
      { name: '3Blue1Brown — Attention & Jay Alammar Illustrated Transformer', url: 'https://jalammar.github.io/illustrated-transformer/', tag: 'Visual Intuition' },
      { name: 'Jurafsky & Martin — SLP3 Textbook (Aug 2026 Draft)', url: 'https://web.stanford.edu/~jurafsky/slp3/', tag: 'Stanford PDF' },
      { name: 'Hugging Face LLM Course (Chapters 1–4)', url: 'https://huggingface.co/learn/llm-course', tag: 'Colab Notebooks' },
      { name: 'Microsoft — Generative AI for Beginners (21 Lessons)', url: 'https://github.com/microsoft/generative-ai-for-beginners', tag: 'Python & TS' },
    ],
    action:
      'Summarize in writing how transfer learning saves pre-training cost while introducing four constraints: frozen knowledge cutoffs, KV-cache memory growth, stochasticity, and confabulation.',
  },
  {
    code: 'M04',
    short: 'Models & cloud platforms',
    num: 4,
    stage: 'foundations',
    gate: 'G1',
    title: 'Popular AI Models & Cloud Platforms',
    subtopics: ['OpenAI Models', 'Anthropic Claude', 'Google Gemini', 'Azure AI', 'AWS SageMaker', 'Hugging Face', 'Mistral', 'Cohere', 'Replicate'],
    hasCert: true,
    summary:
      'Gain deep fluency in one primary hosted API plus open weights, and benchmark models by accuracy-per-dollar and latency rather than vendor marketing.',
    resources: [
      { name: 'OpenAI Models, Claude Docs & Google AI Studio Docs', url: 'https://aistudio.google.com/docs', tag: 'Frontier APIs' },
      { name: 'Microsoft Learn — Develop Generative AI Apps in Azure', url: 'https://learn.microsoft.com/en-us/training/paths/develop-generative-ai-apps/', tag: 'Azure Path' },
      { name: 'AWS Skill Builder — Fundamentals of GenAI & Bedrock', url: 'https://skillbuilder.aws/', tag: 'Free AWS Cert' },
      { name: 'Mistral Docs, Cohere LLMU & Replicate Cog Docs', url: 'https://docs.mistral.ai/', tag: 'Specialist Platforms' },
      { name: 'Artificial Analysis, Arena & HF Open LLM Leaderboard', url: 'https://artificialanalysis.ai/models', tag: 'Independent Evals' },
    ],
    action:
      'Compare two frontier models and one open-weight model on the same prompt task, logging Time-to-First-Token (TTFT), output quality, and cost per 1,000 requests.',
  },
  {
    code: 'M05',
    short: 'OpenAI API, tokens & fine-tuning',
    num: 5,
    stage: 'prompt-safety',
    gate: 'G1',
    title: 'OpenAI API, Managing Tokens & Fine-Tuning',
    subtopics: ['Chat Completions vs Responses API', 'OpenAI Playground', 'Maximum Tokens & Counting', 'Pricing', 'Fine-tuning (SFT & DPO)'],
    hasCert: true,
    summary:
      "Master the modern Responses API, exact pre-flight token counting, prefix KV caching, and open-weight LoRA/QLoRA fine-tuning (replacing OpenAI's hosted fine-tuning, which halts 2026-12-15).",
    resources: [
      { name: 'OpenAI Migration to Responses, Token Counting & Caching Docs', url: 'https://developers.openai.com/api/docs/guides/migrate-to-responses', tag: 'Official Guides' },
      { name: 'OpenAI Cookbook & tiktoken BPE Library', url: 'https://github.com/openai/openai-cookbook', tag: '77.6k stars · Repo' },
      { name: 'Hugging Face — a smol course (SFT, DPO, TRL & PEFT)', url: 'https://huggingface.co/learn/smol-course', tag: 'Free HF Cert' },
      { name: 'Maxime Labonne — llm-course Unsloth Fine-Tuning Notebooks', url: 'https://github.com/mlabonne/llm-course', tag: 'Free Colab GPUs' },
    ],
    action:
      'Run a zero-cost LoRA SFT or DPO fine-tune of a small open model on Kaggle/Colab using Hugging Face TRL, and verify prefix cache hits in an API wrapper.',
  },
  {
    code: 'M06',
    short: 'Prompt & context engineering',
    num: 6,
    stage: 'prompt-safety',
    gate: 'G2',
    title: 'Prompt Engineering & Context Engineering',
    subtopics: ['Prompt Engineering', 'Prompt Engineering Roadmap', 'ReAct Prompting', 'Context Engineering', 'DSPy Optimization'],
    hasCert: true,
    summary:
      'Move beyond phrasing tricks to full Context Engineering—managing instructions, tools, and memory—and programmatic prompt optimization via DSPy.',
    resources: [
      { name: 'DAIR.AI — Prompt Engineering Guide (incl. ReAct)', url: 'https://www.promptingguide.ai/', tag: '80.4k stars · Reference' },
      { name: 'Anthropic Interactive Tutorial & 2026 Best Practices', url: 'https://github.com/anthropics/prompt-eng-interactive-tutorial', tag: '9 Jupyter Labs' },
      { name: 'Google Prompt Engineering Whitepaper (Lee Boonstra)', url: 'https://www.kaggle.com/whitepaper-prompt-engineering', tag: '12 Core Patterns' },
      { name: 'Simon Willison — Raw Python ReAct Loop Pattern', url: 'https://til.simonwillison.net/llms/python-react-pattern', tag: 'Zero-Framework' },
      { name: 'Anthropic Context Engineering, HF Context Course & DSPy', url: 'https://dspy.ai/', tag: 'Free HF Cert' },
    ],
    action:
      "Benchmark zero-shot vs. few-shot structured prompts on 20 tricky inputs, then implement Simon Willison's raw Python ReAct loop against a local tool without any agent framework.",
  },
  {
    code: 'M07',
    short: 'AI safety, security & ethics',
    num: 7,
    stage: 'prompt-safety',
    gate: 'G2',
    title: 'AI Safety, Security & Ethics',
    subtopics: ['Prompt Injection Attacks', 'Security & Privacy', 'Bias & Fairness', 'OpenAI Moderation API', '5 Safety Best Practices'],
    hasCert: false,
    summary:
      'Treat indirect prompt injection as an architectural security boundary; implement free content moderation, hashed end-user IDs, and automated red-teaming.',
    resources: [
      { name: 'OWASP Top 10 for LLM Applications v2025', url: 'https://genai.owasp.org/resource/owasp-top-10-for-llm-applications-2025/', tag: 'Security Standard' },
      { name: 'Simon Willison — Prompt Injection & Lethal Trifecta Series', url: 'https://simonwillison.net/series/prompt-injection/', tag: 'Threat Modeling' },
      { name: 'OpenAI Moderation (omni-moderation-latest) & safety_identifier', url: 'https://developers.openai.com/api/docs/guides/moderation', tag: 'Free Endpoint' },
      { name: 'Lakera Gandalf & PortSwigger Web LLM Attack Labs', url: 'https://gandalf.lakera.ai/', tag: 'Interactive Labs' },
      { name: 'NVIDIA garak, Microsoft PyRIT & Promptfoo Scanners', url: 'https://github.com/NVIDIA/garak', tag: 'CLI Red-Teaming' },
    ],
    action:
      "Complete Lakera Gandalf and PortSwigger's Web LLM labs, wire OpenAI's free omni-moderation-latest check into a backend, and run a garak or promptfoo vulnerability scan.",
  },
  {
    code: 'M08',
    short: 'Open-source AI & Ollama',
    num: 8,
    stage: 'rag-oss',
    gate: 'G2',
    title: 'Open-Source AI: Hugging Face, Transformers.js & Ollama',
    subtopics: ['Open vs Closed Source', 'Popular Open Models', 'Hugging Face Hub & Tasks', 'Inference SDK', 'Transformers.js', 'Ollama Models & SDK'],
    hasCert: false,
    summary:
      'Run open-weight models locally via Ollama, serverlessly via Hugging Face Inference Providers, and directly inside browser tabs with WebGPU + Transformers.js.',
    resources: [
      { name: 'Open Source Initiative — Open Source AI Definition (OSAID 1.0)', url: 'https://opensource.org/ai/open-source-ai-definition', tag: 'License Audit' },
      { name: 'Hugging Face Tasks & Inference Providers Docs', url: 'https://huggingface.co/docs/inference-providers/index', tag: '200k+ Models' },
      { name: 'Transformers.js Official Docs (Browser & WebGPU ML)', url: 'https://huggingface.co/docs/transformers.js/index', tag: 'Client-Side JS' },
      { name: 'Ollama Library, ollama-python, ollama-js & HF GGUF Guide', url: 'https://huggingface.co/docs/hub/ollama', tag: 'Local Inference' },
    ],
    action:
      'Build the exact same text classifier or summarizer three ways: locally with Ollama, serverlessly via Hugging Face Inference SDK, and client-side in-browser with Transformers.js.',
  },
  {
    code: 'M09',
    short: 'Embeddings & vector databases',
    num: 9,
    stage: 'rag-oss',
    gate: 'G3',
    title: 'Embeddings & Vector Databases',
    subtopics: ['What are Embeddings', 'Use Cases (Search/Classify/RecSys/Anomaly)', 'OpenAI Embeddings & Pricing', 'Sentence Transformers', 'Pick 1 of 8 Vector DBs', 'Indexing & Similarity Search'],
    hasCert: true,
    summary:
      'Understand dense, sparse, and Matryoshka embeddings, master HNSW/IVF/PQ indexing tradeoffs, and gain deep fluency in one vector database.',
    resources: [
      { name: 'Vicki Boykis — What Are Embeddings? (Book & Notebooks)', url: 'https://vickiboykis.com/what_are_embeddings/', tag: 'Open Monograph' },
      { name: 'OpenAI Embeddings Guide & Sentence Transformers (sbert.net)', url: 'https://www.sbert.net/', tag: 'API + Open Weights' },
      { name: 'MTEB Leaderboard (Retrieval & Domain Benchmarks)', url: 'https://huggingface.co/spaces/mteb/leaderboard', tag: 'Model Selection' },
      { name: 'Qdrant Essentials Course (Free Cert) or MongoDB Vector Search', url: 'https://qdrant.tech/course/essentials/', tag: 'Free DB Certs' },
      { name: 'Supabase pgvector, Chroma, LanceDB & Pinecone FAISS Guide', url: 'https://www.pinecone.io/learn/series/faiss/faiss-tutorial/', tag: '8 DBs Covered' },
    ],
    action:
      'Complete Qdrant Essentials (earning a free certificate) or build a Supabase pgvector index, evaluating Recall@10 and MRR across dense vs. hybrid search.',
  },
  {
    code: 'M10',
    short: 'RAG implementation',
    num: 10,
    stage: 'rag-oss',
    gate: 'G3',
    title: 'RAG & Implementation (SDKs, LangChain & LlamaIndex)',
    subtopics: ['RAG Use Cases', 'RAG vs Fine-tuning', 'Chunking & Embedding', 'Retrieval & Generation', 'RAG Alternative (File Search)', 'Direct SDKs vs LangChain vs LlamaIndex'],
    hasCert: false,
    summary:
      'Engineer grounded retrieval pipelines with calibrated chunking, hybrid BM25 + dense fusion, reranking, and quantitative Ragas evaluation.',
    resources: [
      { name: 'Ovadia et al. — Fine-Tuning or Retrieval? (arXiv:2312.05934)', url: 'https://arxiv.org/abs/2312.05934', tag: 'RAG vs FT Evidence' },
      { name: 'Chroma Research — Evaluating Chunking Strategies', url: 'https://research.trychroma.com/evaluating-chunking', tag: 'Chunking Science' },
      { name: 'Lance Martin — Learn RAG from Scratch (Zero-Framework)', url: 'https://github.com/langchain-ai/rag-from-scratch', tag: '10.2k stars · Notebooks' },
      { name: 'LangChain Retrieval Docs & LlamaIndex Official RAG Guide', url: 'https://developers.llamaindex.ai/python/framework/understanding/rag/', tag: 'Framework Docs' },
      { name: 'Ragas Evaluation Framework Docs', url: 'https://docs.ragas.io/', tag: 'Eval Metrics' },
    ],
    action:
      'Build a hybrid RAG Q&A engine over real technical docs and publish a Ragas table comparing two chunking strategies on Context Precision, Context Recall, and Faithfulness.',
  },
  {
    code: 'M11',
    short: 'Agents, tool calling & MCP',
    num: 11,
    stage: 'agents-multi',
    gate: 'G4',
    title: 'AI Agents, Tool Calling & Model Context Protocol (MCP)',
    subtopics: ['Agents Use Cases', 'ReAct Prompting', 'Manual Implementation', 'OpenAI Functions / Tools', 'Agents SDK & MCP (Replacing Assistants API)'],
    hasCert: true,
    summary:
      'Design bounded tool interfaces (ACI), build manual and framework-backed agents, and expose tools cleanly via the open Model Context Protocol (MCP).',
    resources: [
      { name: 'Anthropic — Building Effective Agents & OpenAI Practical Guide', url: 'https://www.anthropic.com/research/building-effective-agents', tag: 'Architecture Playbooks' },
      { name: 'Hugging Face AI Agents Course (smolagents, LangGraph, GAIA)', url: 'https://huggingface.co/learn/agents-course', tag: 'Free HF Cert' },
      { name: 'Hugging Face + Anthropic MCP Course (Python & TS)', url: 'https://huggingface.co/learn/mcp-course/unit0/introduction', tag: 'Free MCP Certs' },
      { name: 'Microsoft — AI Agents for Beginners (18 Lessons + OpenTelemetry)', url: 'https://microsoft.github.io/ai-agents-for-beginners/', tag: 'Full Curriculum' },
      { name: 'OpenAI Agents SDK, LangChain Academy & UC Berkeley CS294-196', url: 'https://openai.github.io/openai-agents-python/', tag: 'Modern SDKs' },
    ],
    action:
      'Build a bounded research agent first in raw Python / smolagents, then refactor it in LangGraph or OpenAI Agents SDK wired to a custom MCP server with human approval on writes.',
  },
  {
    code: 'M12',
    short: 'Multimodal AI',
    num: 12,
    stage: 'agents-multi',
    gate: 'G4',
    title: 'Multimodal AI (Vision, Image Gen, Video & Audio)',
    subtopics: ['Image Understanding & Generation', 'Video Understanding', 'Audio (TTS & STT)', 'OpenAI Vision / gpt-image / Realtime', 'Local Whisper & HF Models', 'LangChain & LlamaIndex Multimodal'],
    hasCert: true,
    summary:
      'Build cross-modal pipelines using current image/realtime endpoints, Gemini native video/audio, local MIT-licensed Whisper, and multimodal RAG indexes.',
    resources: [
      { name: 'OpenAI Images/Vision, gpt-image-2.6 & Realtime API Docs', url: 'https://developers.openai.com/api/docs/guides/images-vision', tag: 'Active Endpoints' },
      { name: 'Google Gemini Video (Agentic Mode) & Audio Docs', url: 'https://aistudio.google.com/docs/video-understanding', tag: 'Free Tier Video' },
      { name: 'Open-Source Whisper (MIT) & Hugging Face Audio Course', url: 'https://huggingface.co/learn/audio-course', tag: 'Free Audio Cert' },
      { name: 'HF Computer Vision & Diffusion Models Courses', url: 'https://huggingface.co/learn/diffusion-course', tag: 'ViT & Diffusers' },
      { name: 'LangChain & LlamaIndex Multi-Modal RAG Guides', url: 'https://www.llamaindex.ai/blog/multi-modal-rag-621de7525fea', tag: 'TextNode + ImageNode' },
    ],
    action:
      'Build a multimodal lecture or PDF-report assistant that transcribes audio locally with Whisper, extracts slide visuals, indexes both modalities, and answers with timestamps.',
  },
  {
    code: 'M13',
    short: 'AI code editors & agents',
    num: 13,
    stage: 'agents-multi',
    gate: 'G4',
    title: 'Development Tools: AI Code Editors & Coding Agents',
    subtopics: ['AI Code Editors', 'Code Completion Tools', 'Agentic Coding Workflows'],
    hasCert: false,
    summary:
      'Adopt disciplined Explore -> Plan -> Implement -> Verify workflows across free inline completion tools and open-source in-IDE or terminal coding agents.',
    resources: [
      { name: 'GitHub Copilot Free Plan & Customization Docs', url: 'https://docs.github.com/copilot', tag: '2,000 Comp/mo Free' },
      { name: 'Cline (100% Open-Source In-IDE Coding Agent)', url: 'https://github.com/cline/cline', tag: '$0 w/ Ollama/BYOK' },
      { name: 'Aider (Open-Source Git-Native Terminal Pair Programmer)', url: 'https://aider.chat/docs/', tag: 'CLI Agent' },
      { name: 'MIT Missing Semester 2026 — Agentic Coding Lecture', url: 'https://missing.csail.mit.edu/', tag: 'Workflow Discipline' },
    ],
    action:
      'Configure Cline or Aider with concise repo rules (<200 lines) and automated pytest/lint verifiers to implement and test a multi-file feature safely.',
  },
  {
    code: 'M14',
    short: 'Continue learning',
    num: 14,
    stage: 'agents-multi',
    gate: null,
    title: 'Continue Learning: Related Tracks on Your Roadmap',
    subtopics: ['AI & Data Scientist Roadmap', 'Prompt Engineering Track', 'Data Analyst Roadmap'],
    hasCert: true,
    summary:
      'Deepen your adjacent foundations in classical ML mathematics, PyTorch deep learning, LLM-as-a-Judge evaluations, and SQL/Pandas analytics.',
    resources: [
      { name: 'Mathematics for Machine Learning & ISLP (Free Textbooks)', url: 'https://www.statlearning.com/', tag: 'Free PDFs + Labs' },
      { name: 'Dive into Deep Learning (Nov 2026) & fast.ai Coders Course', url: 'https://d2l.ai/', tag: 'PyTorch / JAX' },
      { name: 'Harvard CS50 AI with Python & Stanford CS336 (Spring 2026)', url: 'https://cs50.harvard.edu/ai/', tag: 'Free CS50 Cert' },
      { name: 'Kaggle Learn (ML, Deep Learning, Pandas & BigQuery SQL)', url: 'https://www.kaggle.com/learn', tag: 'Free Micro-Certs' },
      { name: 'Eugene Yan — Evaluating LLM-Evaluators & DSPy', url: 'https://eugeneyan.com/tag/production/', tag: 'Prompt Evals' },
    ],
    action:
      'Choose one adjacent track based on your target role and complete either Kaggle\'s SQL/ML certificates, CS50 AI, or an aligned LLM-as-a-Judge eval pipeline.',
  },
]
