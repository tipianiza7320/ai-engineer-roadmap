import type { Fact } from './types'

// Migrated verbatim from apiRetirements and labAuditData. Nothing here has been
// re-verified: every checkedOn is null, and source is null because the old file
// linked no source for any of these items.
//
// API facts: name = old roadmapItem, detail = old badge text, successor = old
// replacement text, date = ISO form of the badge date.
// LAB/COURSE facts: name = old name, detail = old allowance + ". " + old caveat.
export const facts: readonly Fact[] = [
  {
    code: 'API-01',
    kind: 'api',
    name: 'DALL-E API (DALL-E 2 & DALL-E 3)',
    detail: 'Sunset May 12, 2026',
    status: 'retired',
    date: '2026-05-12',
    successor: 'OpenAI gpt-image-2.5 / 2.6 (Sunburst & Flare) via Responses API, Gemini Nano Banana 2.1, or open-source Diffusers.',
    affects: [12],
    source: null,
    checkedOn: null,
  },
  {
    code: 'API-02',
    kind: 'api',
    name: 'OpenAI Assistants API (RAG & Agents)',
    detail: 'Sunset Aug 26, 2026',
    status: 'retired',
    date: '2026-08-26',
    successor: 'OpenAI Responses API (with built-in File Search), OpenAI Agents SDK, and stateless version-controlled code.',
    affects: [10, 11],
    source: null,
    checkedOn: null,
  },
  {
    code: 'API-03',
    kind: 'api',
    name: 'OpenAI Hosted Fine-Tuning Platform',
    detail: 'Halts Dec 15, 2026',
    // The old file filed this under "Already Sunset", but the halt date is after 2026-11-29.
    status: 'upcoming',
    date: '2026-12-15',
    successor: 'Closed to new users. Run free LoRA / QLoRA SFT & DPO fine-tunes on open weights using Hugging Face TRL/PEFT + Unsloth on Kaggle GPUs.',
    affects: [5],
    source: null,
    checkedOn: null,
  },
  {
    code: 'API-04',
    kind: 'api',
    name: 'Legacy OpenAI TTS (tts-1, tts-1-hd, gpt-4o-mini-tts)',
    detail: 'Retires Jan 6, 2027',
    status: 'upcoming',
    date: '2027-01-06',
    successor: 'OpenAI GPT-Live (WebRTC/WebSocket), Realtime API (gpt-realtime-2.1-mini), or open-weight Hugging Face TTS pipelines.',
    affects: [12],
    source: null,
    checkedOn: null,
  },
  {
    code: 'API-05',
    kind: 'api',
    name: 'Hosted whisper-1 & gpt-4o-transcribe-diarize',
    detail: 'Retires Feb 26, 2027',
    status: 'upcoming',
    date: '2027-02-26',
    successor: 'Local MIT-licensed OpenAI Whisper (unaffected by API shutdowns), gpt-transcribe, or Google Gemini native audio.',
    affects: [12],
    source: null,
    checkedOn: null,
  },
  {
    code: 'LAB-01',
    kind: 'lab',
    name: 'Kaggle Notebooks (Top GPU Pick)',
    detail:
      '30 hrs/wk Dual NVIDIA T4 GPU + 20 hrs/wk TPU v5e-8, 20 GB persistent disk. Phone verification required; replaces closed SageMaker Studio Lab signups.',
    status: 'freemium',
    affects: [],
    source: null,
    checkedOn: null,
  },
  {
    code: 'LAB-02',
    kind: 'lab',
    name: 'Ollama Local Runtime',
    detail:
      'Unlimited $0 local inference & embeddings; pulls any Hugging Face GGUF model. Speed depends on fitting quantized weights into local GPU VRAM or unified RAM.',
    status: 'free',
    affects: [],
    source: null,
    checkedOn: null,
  },
  {
    code: 'LAB-03',
    kind: 'lab',
    name: 'Google AI Studio (Gemini API)',
    detail:
      'Free tier API key with no credit card required across Gemini models. Subject to per-minute RPM rate limits on burst traffic.',
    status: 'freemium',
    affects: [],
    source: null,
    checkedOn: null,
  },
  {
    code: 'LAB-04',
    kind: 'lab',
    name: 'Cohere Trial & OpenAI Moderation',
    detail:
      'Cohere: 1,000 calls/mo (20 RPM); OpenAI omni-moderation-latest: 100% free. Cohere trial disallows commercial use; Moderation API covers text & images up to 20 MB.',
    status: 'freemium',
    affects: [],
    source: null,
    checkedOn: null,
  },
  {
    code: 'COURSE-01',
    kind: 'course',
    name: '100% Free WITH Verified Certificates',
    detail:
      'Hugging Face Learn (Agents, MCP, Audio, Smol), Qdrant Essentials, MongoDB Univ., Harvard CS50, Kaggle Learn. Complete end-to-end labs and earn auditable badges at zero cost.',
    status: 'free',
    // Entries whose materials name these courses: CS50 (M01, M14), HF smol (M05), Qdrant/MongoDB (M09),
    // HF Agents and MCP (M11), HF Audio (M12), Kaggle Learn (M14).
    affects: [1, 5, 9, 11, 12, 14],
    source: null,
    checkedOn: null,
  },
  {
    code: 'COURSE-02',
    kind: 'course',
    name: 'DeepLearning.AI Short Courses (Freemium)',
    detail:
      'Lecture videos remain free to stream across RAG and Agentic tracks. Interactive labs, quizzes, and certificates moved behind Pro ($25–$30/mo) in 2025–2026.',
    status: 'freemium',
    affects: [],
    source: null,
    checkedOn: null,
  },
  {
    code: 'COURSE-03',
    kind: 'course',
    name: 'Google AI Essentials & Learn Prompting',
    detail:
      "Learn Prompting's open-source written guide and 1h intro remain free. Google AI Essentials requires $49/mo after 7 days; Learn Prompting Core requires $21–$39/mo.",
    status: 'freemium',
    affects: [],
    source: null,
    checkedOn: null,
  },
  {
    code: 'COURSE-04',
    kind: 'course',
    name: 'LangChain Academy & Anthropic Academy',
    detail:
      'All course videos, notebooks, and MCP/LangGraph curricula are free. LangGraph completion cert is free; LangChain Pro certification exam is paid.',
    status: 'freemium',
    // Anthropic Academy is a material in M02; LangChain Academy in M11.
    affects: [2, 11],
    source: null,
    checkedOn: null,
  },
]
