import type { Gate } from './types'

// Migrated verbatim from portfolioGates. legacyId must stay exactly as the old
// ids because saved progress (localStorage) stores them.
export const gates: readonly Gate[] = [
  {
    code: 'G1',
    short: 'Cost-tracked API service',
    legacyId: 'gate-1',
    title: 'Multi-Model, Cost-Tracked API Service',
    milestones: [1, 2, 3, 4, 5],
    stack: ['FastAPI or TypeScript', 'Google AI Studio (Free)', 'Ollama Local', 'Responses API / tiktoken'],
    deliverable:
      'Build a typed backend querying both Gemini (free tier) and local Ollama via an OpenAI-compatible interface. Enforce strict JSON schema outputs, pre-flight token counting, prefix-cache-friendly prompt ordering, and task-based routing that sends routine classification to a small local model while escalating complex synthesis.',
  },
  {
    code: 'G2',
    short: 'Hardened open-weights app',
    legacyId: 'gate-2',
    title: 'Hardened Open-Weights App with Red-Team Audit',
    milestones: [6, 7, 8],
    stack: ['OpenAI omni-moderation-latest', 'Transformers.js (WebGPU)', 'NVIDIA garak', 'Promptfoo'],
    deliverable:
      'Add free content moderation, privacy-preserving hashed safety_identifier tracking, constrained inputs/outputs, and one client-side Transformers.js capability. Run garak and promptfoo against your live endpoint and publish a 1-page security report detailing failed probes and architectural mitigations.',
  },
  {
    code: 'G3',
    short: 'Evaluated hybrid RAG',
    legacyId: 'gate-3',
    title: 'Evaluated Hybrid RAG Engine',
    milestones: [9, 10],
    stack: ['Qdrant or Supabase pgvector', 'Sentence Transformers', 'Hybrid BM25 + Dense', 'Ragas Evals'],
    deliverable:
      'Index a real technical documentation corpus using open-source embeddings. Implement hybrid sparse+dense retrieval with reranking, and publish a Ragas benchmark table comparing at least two chunking strategies across Context Precision, Context Recall, and Faithfulness.',
  },
  {
    code: 'G4',
    short: 'Observable MCP agent',
    legacyId: 'gate-4',
    title: 'Observable Multimodal MCP Agent',
    milestones: [11, 12, 13],
    stack: ['LangGraph / OpenAI Agents SDK / smolagents', 'Custom MCP Server', 'Local Whisper / Gemini Video', 'Cline / Aider + OpenTelemetry'],
    deliverable:
      'Build a bounded tool-using agent wired to a custom MCP server you authored plus local Whisper transcription or Gemini video understanding. Enforce read-only permissions, human-in-the-loop confirmation before side effects, OpenTelemetry/LangSmith traces, and unit tests authored with Cline or Aider.',
  },
]
