import type { Layer } from './types'

// Migrated verbatim from architectureLayers (old ids layer-1..layer-6 -> L1..L6).
// Ordered foundation (L1) -> multimodal (L6); the old file listed them top-down.
export const layers: readonly Layer[] = [
  {
    code: 'L1',
    title: 'Software Foundation & AI Security Guardrails',
    milestones: [1, 2, 7],
    summary:
      'Provides async API backends, typed validation, OWASP LLM defenses against indirect prompt injection, content moderation, and red-teaming.',
    components: ['Python FastAPI / TypeScript Full-Stack', 'OpenAI omni-moderation-latest (Free)', 'Hashed safety_identifier & Least Privilege', 'NVIDIA garak & Promptfoo Red-Teaming'],
    caveat:
      "Indirect prompt injection cannot be solved by system-prompt wording alone—break the 'lethal trifecta' of private data, untrusted input, and outbound exfiltration.",
  },
  {
    code: 'L2',
    title: 'Frontier & Open-Weight Model Routing',
    milestones: [3, 4, 8],
    summary:
      'Balances latency, privacy, and accuracy-per-dollar across hosted frontier APIs, Hugging Face Inference Providers, local Ollama, and browser WebGPU.',
    components: ['OpenAI, Anthropic Claude & Google Gemini', 'Mistral, Cohere, Azure AI & Bedrock', 'Hugging Face Hub & Transformers.js', 'Ollama Local GGUF Runtimes'],
    caveat:
      'Top coding models sit within an 8.2-point accuracy band while varying 129x in cost per test. Route routine tasks to small or local models.',
  },
  {
    code: 'L3',
    title: 'Prompt & Context Engineering + Optimization',
    milestones: [5, 6],
    summary:
      'Controls token budgets, prefix KV caching, structured JSON schemas, programmatic prompt compilation (DSPy), and open-weight LoRA fine-tuning.',
    components: ['Responses API & Structured Outputs', 'Prompt Caching & tiktoken', 'DSPy Signatures & MIPROv2', 'LoRA / QLoRA SFT & DPO (TRL/PEFT)'],
    caveat:
      'Reasoning tokens bill at full output rates (5x input). Place static instructions before dynamic user text to maximize KV cache hits.',
  },
  {
    code: 'L4',
    title: 'Embeddings, Vector Search & Hybrid RAG',
    milestones: [9, 10],
    summary:
      'Grounds model outputs in private or fast-changing knowledge using calibrated chunking, dense/sparse vectors, reranking, and Ragas evaluation.',
    components: ['Sentence Transformers & OpenAI Embeddings', 'Qdrant / Supabase pgvector / Chroma', 'BM25 + HNSW Hybrid Retrieval', 'LangChain, LlamaIndex & Ragas Evals'],
    caveat:
      'RAG outperforms unsupervised fine-tuning for factual knowledge injection. Chunk size and overlap alone can shift retrieval recall by up to 9%.',
  },
  {
    code: 'L5',
    title: 'Agentic Workflows, Tool Loops & MCP',
    milestones: [11],
    facts: ['API-02'],
    summary:
      'Orchestrates multi-step reasoning, structured tool execution, human-in-the-loop approvals, and standardized context connections via MCP.',
    components: ['ReAct & CodeAgent Loops', 'OpenAI Agents SDK & Responses API', 'LangGraph & HF smolagents', 'Model Context Protocol (MCP) Servers'],
    caveat:
      'OpenAI Assistants API sunset August 26, 2026. Start with deterministic workflows before autonomous loops and enforce turn caps + human approval on writes.',
  },
  {
    code: 'L6',
    title: 'Multimodal & Developer Tooling',
    milestones: [12, 13],
    facts: ['API-01', 'API-04', 'API-05'],
    summary:
      'Handles vision, image generation, video understanding, and speech pipelines alongside AI-native IDEs and terminal pair programmers.',
    components: ['OpenAI Vision & gpt-image-2.6', 'Gemini Native Video & Audio', 'Local MIT Whisper & HF Audio', 'Cline, Aider & GitHub Copilot Free'],
    caveat:
      'DALL-E 2/3 shut down May 2026, and legacy OpenAI TTS/Whisper endpoints retire Jan–Feb 2027. Always verify AI-generated code with deterministic unit tests.',
  },
]
