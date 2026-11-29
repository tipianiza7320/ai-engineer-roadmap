import type { VectorDbPick } from './types'

// Migrated verbatim from the Milestone 9 <select id="vectordb-selector"> options
// (constraint = option text) and the vectorDbOptions map (name, why = fit, url).
export const vectorDbPicks: readonly VectorDbPick[] = [
  {
    id: 'qdrant',
    constraint: 'Best Free Certificate + Rust Hybrid Search',
    name: 'Qdrant (Rust, Apache 2.0)',
    why: 'Best overall learning & hybrid-search pick: offers a 1 GB forever-free cloud cluster, native HNSW + payload filtering, server-side dense+sparse fusion, and the free Qdrant Essentials course with a completion certificate.',
    url: 'https://qdrant.tech/course/essentials/',
  },
  {
    id: 'supabase',
    constraint: 'Already Running PostgreSQL / SQL Auth',
    name: 'Supabase (pgvector on PostgreSQL)',
    why: 'Best if you already run PostgreSQL: stores embeddings right alongside relational tables so you can combine HNSW/IVFFlat vector search with ordinary SQL WHERE clauses and Row-Level Security.',
    url: 'https://supabase.com/docs/guides/ai',
  },
  {
    id: 'chroma',
    constraint: 'Fastest Local Python/JS Prototyping',
    name: 'Chroma (Apache 2.0)',
    why: 'Lowest-friction local prototyping: spin up an embedded PersistentClient in Python or JS in three lines of code, with full support for metadata filtering and multimodal collections.',
    url: 'https://docs.trychroma.com/docs/overview/introduction',
  },
  {
    id: 'lancedb',
    constraint: 'Multimodal Media Blobs (Images/Video) & Serverless',
    name: 'LanceDB (Embedded Multimodal Lakehouse)',
    why: 'Ideal for multimodal AI: serverless embedded architecture that stores raw images, audio, and video blobs directly alongside vector indexes and streams remote hf:// datasets lazily.',
    url: 'https://docs.lancedb.com',
  },
  {
    id: 'mongodb',
    constraint: 'Operational JSON Documents (MongoDB Atlas)',
    name: 'MongoDB Atlas Vector Search',
    why: "Best for document/NoSQL backends: keeps operational JSON documents and vector indexes in one database, backed by MongoDB University's free Vector Search & RAG courses (with Credly badge).",
    url: 'https://learn.mongodb.com/courses/rag-with-mongodb',
  },
  {
    id: 'faiss',
    constraint: 'Learning Low-Level IVF/PQ Index Math',
    name: 'FAISS (Meta Similarity Search Library)',
    why: 'Best for mastering low-level index mechanics: C++/Python library (not a managed DB) where you directly benchmark IndexFlatL2, IVFFlat Voronoi cells, and Product Quantization.',
    url: 'https://www.pinecone.io/learn/series/faiss/faiss-tutorial/',
  },
  {
    id: 'weaviate',
    constraint: 'Multi-Tenant Hybrid Search + Structured Path',
    name: 'Weaviate (Open-Source + Free Sandbox)',
    why: 'Strong hybrid search and multi-tenancy engine with an 18.75-hour AI Developer path in Weaviate Academy and thorough chunking/ingestion guides.',
    url: 'https://weaviate.io/learn',
  },
  {
    id: 'pinecone',
    constraint: 'Zero-Ops Managed Cloud SaaS',
    name: 'Pinecone (Managed Cloud SaaS)',
    why: 'Minimal operational burden at production scale with serverless autoscaling, hybrid sparse-dense indexes, and an authoritative free Learning Center.',
    url: 'https://www.pinecone.io/learn/',
  },
]
