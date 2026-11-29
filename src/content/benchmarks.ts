import type { Benchmark } from './types'

// Migrated verbatim from renderChart1 in the old HTML. Not re-measured:
// source and measuredOn are null (the old file linked no source for the chart).
//
// Mode captions are the per-mode captions renderChart1 writes at load time
// (they replace the static HTML caption). metric = old Chart.js dataset label;
// label = old toggle button text; rows use the unwrapped (raw) bar labels.
//



export const benchmarks: readonly Benchmark[] = [
  {
    id: 'model-economics',
    title: 'SWE-Bench Verified: Cost vs. Accuracy',
    modes: [
      {
        id: 'cost',
        label: 'Cost/Test ($)',
        metric: 'Cost Per Test (USD)',
        unit: 'USD',
        rows: [
          { label: 'DeepSeek V4 Flash (Budget Tier)', value: 0.010 },
          { label: 'Mid-Tier Open Router Model', value: 0.085 },
          { label: 'Frontier Balanced Coding Tier', value: 0.640 },
          { label: 'Claude Fable 5 (Flagship Tier)', value: 2.047 },
        ],
        caption:
          'Cost per test ($) on SWE-Bench Verified (minimal harness, Aug 2026): Claude Fable 5 costs ~200x more per attempt ($2.047) than DeepSeek V4 Flash ($0.010).',
      },
      {
        id: 'accuracy',
        label: 'Accuracy (%)',
        metric: 'SWE-Bench Verified Accuracy (%)',
        unit: '%',
        rows: [
          { label: 'DeepSeek V4 Flash (Budget Tier)', value: 88.8 },
          { label: 'Mid-Tier Open Router Model', value: 91.4 },
          { label: 'Frontier Balanced Coding Tier', value: 93.6 },
          { label: 'Claude Fable 5 (Flagship Tier)', value: 95.0 },
        ],
        caption:
          'SWE-Bench Verified accuracy (%) across the same tiers: accuracy compresses inside a narrow 6.2-point spread (88.8% to 95.0%) despite a 200x price gap.',
      },
    ],
    takeaway:
      'DeepSeek V4 Flash hits 88.8% at $0.010/test vs. Claude Fable 5 at 95.0% for $2.047/test (~200x cost for +6.2 accuracy points). Also remember OpenAI reasoning tokens bill at full output rates (5x input).',
    source: null,
    measuredOn: null,
  },
  {
    // renderChart2 in the old HTML. Title and takeaway change per mode.
    id: 'engineering-metrics',
    title: 'RAG Chunking Strategy Recall (%)',
    modes: [
      {
        id: 'chunking',
        label: 'RAG Chunking',
        title: 'RAG Chunking Strategy Recall (%)',
        metric: 'Retrieval Recall (%)',
        unit: '%',
        rows: [
          { label: 'TokenSplitter 250w (125 Overlap)', value: 82.4 },
          { label: 'RecursiveChar 200w (Calibrated)', value: 81.2 },
          { label: 'TokenSplitter 250w (Zero Overlap)', value: 77.1 },
          { label: 'Uncalibrated Default Separator', value: 73.4 },
        ],
        caption:
          'Chroma Research benchmarks show chunking choices shift retrieval recall by up to 9%, with calibrated token overlap outperforming zero-overlap splits.',
        takeaway:
          'TokenTextSplitter (250 tokens, 125-token overlap) achieves 82.4% recall vs. 77.1% with zero overlap—always benchmark with Ragas before scaling.',
      },
      {
        id: 'trust',
        label: 'AI Code Trust',
        title: '2026 Developer Adoption vs. Reliability (%)',
        metric: 'Benchmark / Survey Rate (%)',
        unit: '%',
        rows: [
          { label: 'Daily AI Tool Usage (Devs)', value: 51.0 },
          { label: 'Devs Trusting AI Accuracy', value: 29.0 },
          { label: 'Org AI Adoption (AI Index 2026)', value: 88.0 },
          { label: 'OSWorld Agent Task Success', value: 66.0 },
        ],
        caption:
          'Empirical reality check from Stanford HAI AI Index 2026 & Stack Overflow survey: high adoption contrasts with a 29% trust gap and ~34% computer-use agent failure rates.',
        takeaway:
          'Because agents fail ~1 in 3 computer-use tasks and only 29% of devs trust AI code out-of-the-box, automated tests and human-in-the-loop gates are mandatory.',
      },
    ],
    takeaway:
      'TokenTextSplitter (250 tokens, 125-token overlap) achieves 82.4% recall vs. 77.1% with zero overlap—always benchmark with Ragas before scaling.',
    source: null,
    measuredOn: null,
  },
]
