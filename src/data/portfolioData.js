export const PROFILE = {
  monogram: 'NOOR',
  fullName: 'Harnoor Singh',
  roles: ['AI & ML Engineer', 'Software Engineer', 'Big Data Science'],
  headline: 'Building intelligent AI systems, scalable software, and data-driven products.',
  intro:
    'An AI & ML engineer and software builder focused on turning complex algorithms, data, and hardware into reliable, human-centered systems.',
  story:
    'With an Honours Computer Science foundation from York University and graduate studies in Big Data Science at Kozminski University, Harnoor builds across the full technical stack — from real-time emotion-aware NLP assistants and predictive machine learning models to cross-platform web/mobile apps, Selenium automation, and embedded systems.',
  quote: '“Innovation starts where convention ends.”',
  avatarUrl: './assets/profile.jpg',
  aiosUrl: 'https://singh-harnoor.github.io/AIos/',
  locations: ['Toronto, Canada', 'Enschede, Netherlands'],
  email: 'harnoorsohal249@gmail.com',
  socials: {
    email: {
      label: 'Email',
      handle: 'harnoorsohal249@gmail.com',
      href: 'mailto:harnoorsohal249@gmail.com',
    },
    linkedin: {
      label: 'LinkedIn',
      handle: 'in/harnoor-singh-sohal',
      href: 'https://www.linkedin.com/in/harnoor-singh-sohal/',
    },
    github: {
      label: 'GitHub',
      handle: '/Singh-Harnoor',
      href: 'https://github.com/Singh-Harnoor',
    },
    x: {
      label: 'X',
      handle: '@Harry25799368',
      href: 'https://x.com/Harry25799368',
    },
  },
};

export const IMPACT_METRICS = [
  {
    value: '18+',
    label: 'Core Technologies',
    sublabel: 'AI, Full-Stack, Hardware & Cloud',
  },
  {
    value: '8+',
    label: 'Shipped Systems',
    sublabel: 'NLP, Robotics, ML, Mobile & IoT',
  },
  {
    value: '+80%',
    label: 'Engagement Lift',
    sublabel: 'Web & E-commerce Instruction',
  },
  {
    value: '+15%',
    label: 'Reliability Gain',
    sublabel: 'Automated Testing @ UT BMS Lab',
  },
  {
    value: 'SIBOS',
    label: 'Global Speaker',
    sublabel: 'Emotion-Aware AI Live Demo',
  },
];

export const SKILL_DOMAINS = [
  { id: 'all', label: 'All Skills', count: 18 },
  { id: 'ai-ml', label: 'AI & ML', count: 4 },
  { id: 'fullstack', label: 'Full-Stack & Mobile', count: 5 },
  { id: 'systems', label: 'Systems & Hardware', count: 2 },
  { id: 'data-cloud', label: 'Data, Cloud & DevOps', count: 5 },
  { id: 'design-collab', label: 'Design & Leadership', count: 2 },
];

export const SKILLS = [
  {
    id: 'python',
    name: 'Python',
    domain: 'ai-ml',
    domainLabel: 'AI & ML',
    tier: 'Core Mastery',
    tagline: 'Versatile language used in AI, ML, and web dev.',
    fileName: 'gaze_emotion_pipeline.py',
    language: 'python',
    snippet: `import cv2
import numpy as np

def analyze_session(frame, sentiment_score: float):
    """Real-time computer vision & affective AI pipeline."""
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    pupil = cv2.HoughCircles(gray, cv2.HOUGH_GRADIENT, 1.2, 40)
    state = "empathetic_assist" if sentiment_score < 0.35 else "engaged"
    return {"pupil_detected": pupil is not None, "mode": state}`,
    relatedProjects: ['eye-tracking', 'tweet-scheduler', 'household-income', 'interview-predictor'],
  },
  {
    id: 'pytorch-tf',
    name: 'TensorFlow & PyTorch',
    domain: 'ai-ml',
    domainLabel: 'AI & ML',
    tier: 'Core Mastery',
    tagline: 'Powerful frameworks for deep learning.',
    fileName: 'affective_classifier.py',
    language: 'python',
    snippet: `import torch
import torch.nn as nn

class EmotionEncoder(nn.Module):
    def __init__(self, d_model: int = 256, num_emotions: int = 6):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(d_model, 128),
            nn.GELU(),
            nn.Dropout(0.15),
            nn.Linear(128, num_emotions),
        )

    def forward(self, embeddings: torch.Tensor) -> torch.Tensor:
        return torch.softmax(self.net(embeddings), dim=-1)`,
    relatedProjects: ['sibos-ai', 'household-income', 'interview-predictor'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    domain: 'fullstack',
    domainLabel: 'Full-Stack & Mobile',
    tier: 'Core Mastery',
    tagline: 'The language of the web, used with frameworks like React and Vue.',
    fileName: 'aios_orchestrator.js',
    language: 'javascript',
    snippet: `export async function orchestrateIntent(query, tools) {
  const intent = await classifyPrompt(query);
  const pipeline = tools.filter((t) => intent.capabilities.includes(t.id));

  return Promise.all(
    pipeline.map((tool) => tool.execute({ query, confidence: intent.score }))
  );
}`,
    relatedProjects: ['scribe-app'],
  },
  {
    id: 'react-angular',
    name: 'React & Angular',
    domain: 'fullstack',
    domainLabel: 'Full-Stack & Mobile',
    tier: 'Production Ready',
    tagline: 'Front-end frameworks for interactive UIs.',
    fileName: 'AgentOrchestrator.tsx',
    language: 'tsx',
    snippet: `export function AgentStatus({ activeModel, latencyMs }) {
  return (
    <section className="glass-panel rounded-2xl p-5">
      <span className="font-mono text-xs text-cyan-400">LIVE ORCHESTRATION</span>
      <h3 className="mt-1 text-lg font-semibold">{activeModel}</h3>
      <p className="text-sm text-zinc-400">Response latency: {latencyMs}ms</p>
    </section>
  );
}`,
    relatedProjects: ['scribe-app'],
  },
  {
    id: 'vue',
    name: 'Vue.js',
    domain: 'fullstack',
    domainLabel: 'Full-Stack & Mobile',
    tier: 'Production Ready',
    tagline: 'A progressive JavaScript framework for building interactive UIs.',
    fileName: 'MediaAnalyzer.vue',
    language: 'vue',
    snippet: `<script setup>
import { ref, computed } from 'vue';
const clips = ref([{ id: 1, title: 'UT Interview #04', duration: 312 }]);
const totalSeconds = computed(() =>
  clips.value.reduce((acc, item) => acc + item.duration, 0)
);
</script>

<template>
  <article class="scribe-card">
    <p>Indexed Media: {{ clips.length }} · {{ totalSeconds }}s</p>
  </article>
</template>`,
    relatedProjects: ['scribe-app'],
  },
  {
    id: 'java',
    name: 'Java',
    domain: 'fullstack',
    domainLabel: 'Full-Stack & Mobile',
    tier: 'Production Ready',
    tagline: 'Popular for backend and enterprise software.',
    fileName: 'BaconGraphController.java',
    language: 'java',
    snippet: `public final class BaconGraphService {
    public int computeBaconNumber(Session session, String actorId) {
        String cypher = """
            MATCH p = shortestPath((a:Actor {id: $id})-[:ACTED_IN*]-(k:Actor {name: 'Kevin Bacon'}))
            RETURN length(p) / 2 AS baconNumber
        """;
        return session.run(cypher, Map.of("id", actorId))
                      .single().get("baconNumber").asInt();
    }
}`,
    relatedProjects: ['neo4j-bacon'],
  },
  {
    id: 'html-css',
    name: 'HTML / CSS',
    domain: 'fullstack',
    domainLabel: 'Full-Stack & Mobile',
    tier: 'Core Mastery',
    tagline: 'Foundation of web structure and styling. Key to responsive design.',
    fileName: 'responsive-grid.css',
    language: 'css',
    snippet: `.engineering-showcase {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: clamp(1rem, 2.5vw, 2rem);
  backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.08);
}`,
    relatedProjects: ['scribe-app'],
  },
  {
    id: 'sql-nosql',
    name: 'SQL & NoSQL',
    domain: 'data-cloud',
    domainLabel: 'Data, Cloud & DevOps',
    tier: 'Production Ready',
    tagline: 'Databases like MySQL, PostgreSQL and Neo4j.',
    fileName: 'graph_and_relational.sql',
    language: 'sql',
    snippet: `-- Relational cohort aggregation (PostgreSQL)
SELECT education_tier,
       ROUND(AVG(household_income), 2) AS avg_income,
       COUNT(*) AS sample_size
FROM demographic_records
GROUP BY education_tier
ORDER BY avg_income DESC;

-- Graph shortest-path traversal (Neo4j Cypher)
MATCH p = shortestPath((a:Actor)-[:ACTED_IN*]-(b:Actor {name: "Kevin Bacon"}))
RETURN p;`,
    relatedProjects: ['neo4j-bacon', 'household-income'],
  },
  {
    id: 'c-cpp-fortran',
    name: 'C / C++ / Fortran',
    domain: 'systems',
    domainLabel: 'Systems & Hardware',
    tier: 'Systems Level',
    tagline: 'System-level programming and scientific computing.',
    fileName: 'dragon12_alu.c',
    language: 'c',
    snippet: `#include <stdint.h>

typedef enum { OP_ADD, OP_SUB, OP_MUL, OP_DIV } AluOp;

int32_t execute_register_op(int32_t acc, int32_t operand, AluOp op) {
    switch (op) {
        case OP_ADD: return acc + operand;
        case OP_SUB: return acc - operand;
        case OP_MUL: return acc * operand;
        case OP_DIV: return operand != 0 ? acc / operand : 0;
    }
    return acc;
}`,
    relatedProjects: ['dragon12-calc'],
  },
  {
    id: 'riscv-verilog',
    name: 'RISC-V & Verilog',
    domain: 'systems',
    domainLabel: 'Systems & Hardware',
    tier: 'Hardware Architecture',
    tagline: 'Hardware description and computer architecture.',
    fileName: 'alu_pipeline.v',
    language: 'verilog',
    snippet: `module alu_stage (
    input  wire        clk,
    input  wire [31:0] rs1, rs2,
    input  wire [1:0]  op_sel,
    output reg  [31:0] rd_out
);
    always @(posedge clk) begin
        case (op_sel)
            2'b00: rd_out <= rs1 + rs2;
            2'b01: rd_out <= rs1 - rs2;
            2'b10: rd_out <= rs1 & rs2;
            default: rd_out <= rs1 ^ rs2;
        endcase
    end
endmodule`,
    relatedProjects: ['dragon12-calc'],
  },
  {
    id: 'prolog',
    name: 'Prolog',
    domain: 'ai-ml',
    domainLabel: 'AI & ML',
    tier: 'Symbolic AI',
    tagline: 'Logic programming for AI and symbolic computation.',
    fileName: 'symbolic_reasoner.pl',
    language: 'prolog',
    snippet: `% Symbolic knowledge base & inference rules
skill_domain(harnoor, ai_engineering).
skill_domain(harnoor, machine_learning).
skill_domain(harnoor, systems_engineering).

full_stack_ai_engineer(Person) :-
    skill_domain(Person, ai_engineering),
    skill_domain(Person, systems_engineering).`,
    relatedProjects: ['sibos-ai'],
  },
  {
    id: 'r-lang',
    name: 'R Programming',
    domain: 'ai-ml',
    domainLabel: 'AI & ML',
    tier: 'Data Science',
    tagline: 'Great for data science and statistical analysis.',
    fileName: 'socioeconomic_model.R',
    language: 'r',
    snippet: `library(dplyr)

income_summary <- census_df |>
  filter(!is.na(household_income)) |>
  group_by(region, bracket) |>
  summarise(
    median_income = median(household_income),
    confidence = round(mean(model_prob), 3),
    .groups = "drop"
  )`,
    relatedProjects: ['household-income', 'interview-predictor'],
  },
  {
    id: 'docker-k8s',
    name: 'Docker & Kubernetes',
    domain: 'data-cloud',
    domainLabel: 'Data, Cloud & DevOps',
    tier: 'Infrastructure',
    tagline: 'Containerization and orchestration tools.',
    fileName: 'inference-deployment.yaml',
    language: 'yaml',
    snippet: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: aios-orchestrator
spec:
  replicas: 3
  template:
    spec:
      containers:
        - name: llm-router
          image: ghcr.io/singh-harnoor/aios:latest
          ports: [{ containerPort: 8080 }]`,
    relatedProjects: ['sibos-ai'],
  },
  {
    id: 'cloud',
    name: 'Cloud Platforms',
    domain: 'data-cloud',
    domainLabel: 'Data, Cloud & DevOps',
    tier: 'AWS · GCP · Azure',
    tagline: 'AWS, GCP, and Azure cloud computing solutions.',
    fileName: 'cloud-deploy.sh',
    language: 'bash',
    snippet: `# Multi-cloud artifact sync & serverless rollout
aws s3 sync ./dist s3://noor-portfolio-edge --delete
gcloud run deploy aios-gateway \\
  --region northamerica-northeast1 \\
  --allow-unauthenticated`,
    relatedProjects: ['sibos-ai', 'scribe-app'],
  },
  {
    id: 'cicd-agile',
    name: 'CI/CD & Agile',
    domain: 'data-cloud',
    domainLabel: 'Data, Cloud & DevOps',
    tier: 'Automation',
    tagline: 'Streamlined software development workflows.',
    fileName: '.github/workflows/deploy.yml',
    language: 'yaml',
    snippet: `name: Build & Verify Portfolio
on: [push]
jobs:
  ship:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm test && npm run build
      - uses: peaceiris/actions-gh-pages@v4`,
    relatedProjects: ['scribe-app'],
  },
  {
    id: 'git-bash',
    name: 'Git & Bash',
    domain: 'data-cloud',
    domainLabel: 'Data, Cloud & DevOps',
    tier: 'Core Mastery',
    tagline: 'Version control and scripting productivity.',
    fileName: 'release-check.sh',
    language: 'bash',
    snippet: `#!/usr/bin/env bash
set -euo pipefail

git fetch origin main --prune
git log --oneline -n 5
echo "✓ Workspace verified and ready for release"`,
    relatedProjects: ['tweet-scheduler', 'neo4j-bacon'],
  },
  {
    id: 'figma-adobe',
    name: 'Figma & Adobe Suite',
    domain: 'design-collab',
    domainLabel: 'Design & Leadership',
    tier: 'Product UI/UX',
    tagline: 'UI/UX tools for design and prototyping.',
    fileName: 'design-tokens.json',
    language: 'json',
    snippet: `{
  "brand": "NOOR",
  "direction": "Human-Centered AI & Engineering Interfaces",
  "palette": {
    "obsidian": "#050609",
    "alabaster": "#F5F3EE",
    "champagne": "#E5C07B",
    "cyanSignal": "#22D3EE"
  }
}`,
    relatedProjects: ['scribe-app', 'sibos-ai'],
  },
  {
    id: 'collab-tools',
    name: 'Collaboration Tools',
    domain: 'design-collab',
    domainLabel: 'Design & Leadership',
    tier: 'Team Operations',
    tagline: 'Jira, Confluence, Slack, and Teams for teamwork.',
    fileName: 'sprint-blueprint.md',
    language: 'markdown',
    snippet: `## Sprint Delivery Protocol
- **Jira**: Epics broken into testable vertical slices
- **Confluence**: Architecture Decision Records (ADRs)
- **Slack / Teams**: Async demos & stakeholder sign-off
- **Result**: +15% release reliability & +25% team efficiency`,
    relatedProjects: ['scribe-app', 'sibos-ai'],
  },
];

export const AIOS_PRESETS = [
  {
    id: 'meeting',
    prompt: 'Schedule a meeting for Friday',
    intent: 'CALENDAR_ORCHESTRATION',
    latency: '142ms',
    steps: [
      'Intent parsed → Temporal slot extraction ("Friday")',
      'Tool selected → Calendar Availability Resolver',
      'Drafted invite payload & conflict-checked slots',
    ],
    response:
      'Found two open windows on Friday (10:30 AM & 2:00 PM EST). Ready to dispatch calendar invite with agenda summary.',
  },
  {
    id: 'note',
    prompt: 'Draft a quick note to my boss',
    intent: 'EXECUTIVE_COMMS',
    latency: '118ms',
    steps: [
      'Intent parsed → Tone calibration (concise, executive)',
      'Tool selected → Workspace Context & Draft Composer',
      'Synthesized status update with next milestones',
    ],
    response:
      'Draft ready: "Hi — quick update: the Q4 ML inference milestone is live in staging with 15% higher test reliability. Happy to walk through the metrics tomorrow."',
  },
  {
    id: 'email',
    prompt: 'Draft an email recapping our SIBOS AI demo',
    intent: 'MULTI_AGENT_SYNTHESIS',
    latency: '164ms',
    steps: [
      'Intent parsed → Event synthesis & follow-up drafting',
      'Tool selected → Knowledge Retrieval + Mail Composer',
      'Structured highlights across WebUI, Furhat & AR/VR',
    ],
    response:
      'Prepared follow-up note highlighting the live real-time emotional analysis demo across Furhat Robotics, Mobile, and WebUI interfaces.',
  },
];

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai-ml', label: 'AI & Machine Learning' },
  { id: 'fullstack', label: 'Full-Stack & Mobile' },
  { id: 'embedded', label: 'Embedded & Hardware' },
  { id: 'research', label: 'Research & Graph' },
];

export const PROJECTS = [
  {
    id: 'sibos-ai',
    title: 'AI with Emotional Analysis for SIBOS Conference',
    shortTitle: 'SIBOS Emotion-Aware AI Assistant',
    category: 'ai-ml',
    projectType: 'AI & Robotics',
    date: 'September 2023',
    location: 'Toronto, Ontario',
    role: 'AI Engineer, Software Developer, and Speaker',
    featured: true,
    summary:
      'Developed an NLP-based system to detect emotional tone in real-time, demoed live at the global SIBOS conference across WebUI, Furhat Robotics, Mobile App, and AR/VR.',
    overview:
      'As an AI Engineer and Speaker, I spearheaded the creation of an innovative AI personal assistant tailored for the SIBOS Conference. This groundbreaking project seamlessly integrates emotional analysis, offering users a uniquely empathetic experience. The assistant, accessible via various interfaces including WebUI, Furhat Robotics, Mobile App, and AR/VR, ensures a comprehensive and engaging interaction.',
    highlightsTitle: 'Key Features',
    highlights: [
      {
        label: 'Emotional Awareness',
        text: "The AI personal assistant boasts emotional intelligence, recognizing and acknowledging users' emotional states. Real-time sentiment analysis contributes to a more nuanced and personalized interaction.",
      },
      {
        label: 'Proactive Measures',
        text: "By understanding users' emotions, the assistant takes proactive measures to enhance their experience. Tailored responses and actions align with users' emotional needs, fostering a more empathetic interaction.",
      },
      {
        label: 'Multi-Platform Accessibility',
        text: 'Accessible across WebUI, Furhat Robotics, Mobile App, and AR/VR — ensuring a consistent and immersive human-AI interaction.',
      },
    ],
    toolbox: [
      {
        name: 'Kotlin',
        detail:
          'Facilitated Natural Language Processing (NLP) and sentiment analysis with efficient handling of linguistic nuances.',
      },
      {
        name: 'OpenAI',
        detail:
          'Empowered the assistant to generate contextually relevant and emotionally resonant conversational responses.',
      },
      { name: 'Furhat Robotics', detail: 'Embodied social robotics interface for live conference interaction.' },
      { name: 'AR/VR & WebUI', detail: 'Multi-modal cross-platform interaction channels.' },
    ],
    tags: ['Kotlin', 'OpenAI', 'NLP', 'Furhat Robotics', 'AR/VR'],
    impact:
      'Redefines human-AI interaction by infusing real-time emotional intelligence into a multi-modal assistant, showcased live on the international SIBOS stage.',
    link: 'mailto:harnoorsohal249@gmail.com',
    linkLabel: 'Request Demo Details',
    visualType: 'sibos-sentiment',
    mediaUrl: 'https://singh-harnoor.github.io/portfolio/assets/sibos-Gm2Iu8nb.3gp',
  },
  {
    id: 'scribe-app',
    title: 'ScriBe Mobile App & Website for Media Recording and Analysis',
    shortTitle: 'ScriBe Cross-Platform Media Suite',
    category: 'fullstack',
    projectType: 'Mobile App and Website',
    date: 'January 2023',
    location: 'University of Twente, Enschede, Netherlands',
    role: 'Mobile App & Web Front-End Developer',
    featured: true,
    summary:
      'Built a cross-platform mobile app and Vue.js web suite for efficient media recording, automated storage optimization, and research analysis at the University of Twente.',
    overview:
      'As a Mobile App and Web Front-End Developer, I designed and developed the ScriBe App and Scribe Website to support media recording, analysis, and visualization for students at the University of Twente. The cross-platform solution empowers users with efficient tools to capture and analyze audio-visual content for academic and research purposes.',
    highlightsTitle: 'Key Features',
    highlights: [
      {
        label: 'Media Recording',
        text: 'Seamless capture of audio-visual content on mobile, buffering temporarily before secure server transmission.',
      },
      {
        label: 'Efficient Resource Management',
        text: 'Automatically purges local device files after verified upload to optimize storage on research devices.',
      },
      {
        label: 'Server-Side Archiving & Visualization',
        text: 'Media files are archived, analyzed, and visualized on the server for repeatable academic insight.',
      },
      {
        label: 'Web-Based Project Management',
        text: 'Create media analysis projects, upload/select recordings, and apply multiple analysis tools in the Vue.js dashboard.',
      },
    ],
    toolbox: [
      { name: 'Ionic Framework', detail: 'Performant, consistent UI across iOS and Android.' },
      { name: 'Angular', detail: 'Dynamic, responsive mobile architecture.' },
      { name: 'Capacitor Plug-in', detail: 'Native device hardware and media recording APIs.' },
      { name: 'Vue.js', detail: 'Fast, modular web interface for project and media management.' },
    ],
    tags: ['Ionic', 'Angular', 'Capacitor', 'Vue.js', 'REST APIs'],
    impact:
      'Significantly improved how students and researchers at the University of Twente capture, manage, and analyze interview and storytelling media.',
    link: 'https://www.youtube.com/watch?v=jdO1kY-QnCo',
    linkLabel: 'Watch Video Demo',
    visualType: 'scribe-waveform',
  },
  {
    id: 'neo4j-bacon',
    title: 'Neo4j-Powered Six Degrees of Kevin Bacon',
    shortTitle: 'Neo4j Six Degrees Graph Engine',
    category: 'research',
    projectType: 'Back-End Software Development',
    date: 'June 2022',
    location: 'Toronto, Canada',
    role: 'Back-end Software Developer',
    featured: false,
    summary:
      'Engineered a high-performance Neo4j graph database model and Java REST API to map actor-movie networks and compute shortest-path Bacon numbers dynamically.',
    overview:
      'I spearheaded the development of an advanced application that calculates the "Six Degrees of Kevin Bacon," leveraging graph database technology and RESTful architecture to map and traverse relationships between actors and movies.',
    highlightsTitle: 'Architecture & Highlights',
    highlights: [
      {
        label: 'Neo4j Graph Database',
        text: 'Modeled complex many-to-many actor and film relationships natively as a high-speed property graph.',
      },
      {
        label: 'Optimized Shortest-Path Traversal',
        text: 'Implemented efficient graph traversal algorithms to compute exact Bacon numbers with low latency.',
      },
      {
        label: 'Java REST API & Status Semantics',
        text: 'Clean client-server endpoints to insert actors, movies, and edges with full HTTP status feedback (200, 400, 404, 500).',
      },
    ],
    toolbox: [
      { name: 'Neo4j', detail: 'Native graph storage and shortest-path Cypher traversal.' },
      { name: 'Java', detail: 'Fast, strongly-typed backend server and API layer.' },
      { name: 'REST API', detail: 'Clean HTTP endpoints with strict status code error handling.' },
    ],
    tags: ['Java', 'Neo4j', 'Graph DB', 'REST API'],
    impact:
      'Demonstrates scalable graph data modeling, shortest-path algorithmic thinking, and clean backend API architecture.',
    link: 'https://github.com/Singh-Harnoor/Software-Design',
    linkLabel: 'View GitHub Repo',
    visualType: 'neo4j-graph',
  },
  {
    id: 'eye-tracking',
    title: 'Eye Tracking Software for University of Twente Students',
    shortTitle: 'Affordable OpenCV Eye-Tracking Suite',
    category: 'research',
    projectType: 'Computer Vision Software',
    date: 'September 2022',
    location: 'BMS Lab, University of Twente, Enschede, Netherlands',
    role: 'Software Developer',
    featured: false,
    summary:
      'Democratized eye-tracking research by pairing a 50€ camera + 3D-printed mount with Python & OpenCV calibration, gaze masking, and Excel heatmap export.',
    overview:
      'In addressing the need for affordable eye-tracking solutions at the University of Twente, I spearheaded the development of a cost-effective Eye Tracking Software. This initiative aimed to democratize access to eye-tracking technology, enabling a large number of students to benefit without a significant financial burden.',
    highlightsTitle: 'Key Features',
    highlights: [
      {
        label: '50€ Hardware Accessibility',
        text: 'Replaced expensive lab rigs with a 50€ camera and custom 3D-printed attachment, opening research access to far more students.',
      },
      {
        label: 'Calibration & Real-Time Gaze Tracking',
        text: "Python & OpenCV pupil evaluation and calibration accurately masks screen coordinates corresponding to the user's live gaze.",
      },
      {
        label: 'Structured Excel Telemetry',
        text: 'Logs timestamped gaze coordinates to Excel for immediate graphing, heat-mapping, and behavioral analysis.',
      },
    ],
    toolbox: [
      { name: 'Python & OpenCV', detail: 'Pupil localization, calibration, gaze projection, and logging.' },
      { name: '3D-Printed Optics Rig', detail: 'Budget 50€ camera mount engineered for student labs.' },
      { name: 'Excel Export', detail: 'Structured datasets ready for heatmaps and academic analysis.' },
    ],
    tags: ['Python', 'OpenCV', 'Computer Vision', '3D Printing'],
    impact:
      'Expanded behavioral research capacity at the University of Twente BMS Lab by drastically lowering the cost barrier of eye-tracking hardware.',
    link: 'mailto:harnoorsohal249@gmail.com',
    linkLabel: 'Inquire About Research',
    visualType: 'eye-gaze',
  },
  {
    id: 'household-income',
    title: 'Household Income Prediction',
    shortTitle: 'Socioeconomic Income ML Predictor',
    category: 'ai-ml',
    projectType: 'Machine Learning & Data Science',
    date: 'October 2023',
    location: 'Toronto, Ontario',
    role: 'Machine Learning Engineer, Data Scientist',
    featured: false,
    summary:
      'Built and benchmarked classification and quantitative machine learning pipelines to forecast household income brackets from demographic and social features.',
    overview:
      'In my role as a Machine Learning Engineer and Data Scientist, I spearheaded a pivotal project focused on predicting household income. Through the application of robust machine learning methodologies, the aim was to create an accurate model capable of forecasting income levels based on relevant demographic and social factors.',
    highlightsTitle: 'Key Objectives',
    highlights: [
      {
        label: 'Data Exploration & Statistical Analysis',
        text: 'Conducted deep EDA in Jupyter Notebook to uncover socioeconomic correlations, feature distributions, and data edge cases.',
      },
      {
        label: 'Multi-Model Classification & Tuning',
        text: 'Evaluated and fine-tuned classification and quantitative learning models to maximize predictive accuracy across income brackets.',
      },
    ],
    toolbox: [
      { name: 'Jupyter Notebook', detail: 'Interactive experimentation, diagnostics, and visualization.' },
      { name: 'ML Classifiers', detail: 'Comparative benchmarking across classification and regression models.' },
      { name: 'Python Data Stack', detail: 'End-to-end preprocessing, feature engineering, and validation.' },
    ],
    tags: ['Python', 'Machine Learning', 'Jupyter', 'Data Science'],
    impact:
      'Delivers a reliable, interpretable predictive framework for socioeconomic forecasting using multi-model comparison.',
    link: 'https://github.com/Singh-Harnoor/Machine-Learning/blob/main/IncomePredictorML.ipynb',
    linkLabel: 'Open Notebook on GitHub',
    visualType: 'image-card',
    imageUrl: './assets/money.png',
  },
  {
    id: 'interview-predictor',
    title: 'Interview Selection Predictor',
    shortTitle: 'Candidate Selection ML Model',
    category: 'ai-ml',
    projectType: 'Machine Learning & Data Science',
    date: 'December 2023',
    location: 'Toronto, Ontario',
    role: 'Machine Learning Engineer & Data Scientist',
    featured: false,
    summary:
      'Designed predictive classification and quantitative ML models to evaluate candidate interview success probabilities from resume and historical hiring datasets.',
    overview:
      'As a dedicated Machine Learning Engineer and Data Scientist, I took charge of a transformative project centered around optimizing interview selection processes. The goal was to enhance decision-making and streamline the candidate selection journey by applying advanced machine learning techniques.',
    highlightsTitle: 'Key Objectives',
    highlights: [
      {
        label: 'Data-Driven Decision Making',
        text: 'Leveraged classification pipelines in Jupyter Notebook to identify the strongest signals influencing interview outcomes.',
      },
      {
        label: 'Predictive Hiring Insights',
        text: 'Built quantitative learning models providing structured probability insights into candidate suitability.',
      },
    ],
    toolbox: [
      { name: 'Jupyter Notebook', detail: 'Reproducible experimentation and analytical reporting.' },
      { name: 'Supervised ML Models', detail: 'Classification and quantitative models benchmarked on hiring data.' },
    ],
    tags: ['Machine Learning', 'Classification', 'Jupyter', 'Analytics'],
    impact:
      'Demonstrates applied predictive analytics for strategic HR decision-making and streamlined hiring pipelines.',
    link: 'https://github.com/Singh-Harnoor/Machine-Learning/blob/main/Job%20Selection%20Machine%20Learning%20Project.pdf',
    linkLabel: 'Read Project Report (PDF)',
    visualType: 'image-card',
    imageUrl: './assets/scout.png',
  },
  {
    id: 'tweet-scheduler',
    title: 'Tweet Scheduler for Twitter (BeagleBone AI IoT)',
    shortTitle: 'BeagleBone AI IoT Tweet Scheduler',
    category: 'embedded',
    projectType: 'Embedded Systems and AI',
    date: 'December 2023',
    location: 'Toronto, Ontario',
    role: 'Embedded Systems Developer',
    featured: false,
    summary:
      'Fused BeagleBone AI IoT hardware with Python and the Twitter API to automate timed tweet scheduling and dynamic trend-aware interactive polls.',
    overview:
      'In my capacity as an Embedded Systems Developer, I conceived and executed a Tweet Scheduler leveraging the IoT capabilities of Beaglebone AI. This innovative system automates tweet generation and engagement, enhancing user interaction through dynamic features like polls. Built with Python and integrated with the Twitter API, it represents a seamless fusion of embedded systems and social media functionality.',
    highlightsTitle: 'Key Features',
    highlights: [
      {
        label: 'IoT-Powered Scheduling',
        text: 'Runs autonomously on BeagleBone AI hardware to craft and dispatch posts on precise schedules.',
      },
      {
        label: 'Interactive Poll Generation',
        text: 'Automatically creates interactive Twitter polls incorporating user preferences and trending topics.',
      },
    ],
    toolbox: [
      { name: 'BeagleBone AI', detail: 'Embedded Linux IoT compute board driving autonomous execution.' },
      { name: 'Python', detail: 'Backend scheduling daemon and API orchestration.' },
      { name: 'Twitter API', detail: 'Automated publishing and poll creation endpoints.' },
    ],
    tags: ['BeagleBone AI', 'Python', 'IoT', 'Twitter API'],
    impact:
      'Bridges embedded IoT edge hardware with cloud social automation for always-on audience engagement.',
    link: 'mailto:harnoorsohal249@gmail.com',
    linkLabel: 'Request Architecture Info',
    visualType: 'iot-scheduler',
  },
  {
    id: 'dragon12-calc',
    title: 'Dragon 12 Microcontroller Calculator',
    shortTitle: 'Dragon 12 Assembly Calculator',
    category: 'embedded',
    projectType: 'Embedded Systems',
    date: 'November 2023',
    location: 'Toronto, ON',
    role: 'Embedded Systems Developer',
    featured: false,
    summary:
      'Built a low-level embedded calculator on the Dragon 12 development board with assembly programming for real-time deterministic arithmetic and hardware I/O.',
    overview:
      'As the lead Embedded Systems Developer, I spearheaded the creation of the Dragon 12 Calculator — a project that integrates software and hardware seamlessly to deliver advanced calculation functionality. This endeavor showcased my ability to work at the intersection of electronics and code, bringing complex embedded systems to life.',
    highlightsTitle: 'Key Features',
    highlights: [
      {
        label: 'Real-Time Microcontroller Arithmetic',
        text: 'Executes mathematical operations with low-level assembly precision in a compact, power-conscious footprint.',
      },
      {
        label: 'Direct Hardware I/O Interface',
        text: 'Integrates physical keypad input and LCD/LED display modules directly on the Dragon 12 board.',
      },
    ],
    toolbox: [
      { name: 'Dragon 12 Dev Board', detail: 'Microcontroller platform with direct peripheral register control.' },
      { name: 'Assembly & Embedded Design', detail: 'Deterministic timing, interrupt handling, and hardware integration.' },
    ],
    tags: ['Dragon 12', 'Assembly', 'Microcontrollers', 'Embedded'],
    impact:
      'Showcases ground-up hardware/software co-design and mastery of low-level microcontroller engineering.',
    link: 'mailto:harnoorsohal249@gmail.com',
    linkLabel: 'Ask About Hardware Build',
    visualType: 'interactive-calculator',
    imageUrl: 'https://singh-harnoor.github.io/portfolio/assets/dragon-W3ZHX9F_.png',
  },
];

export const EXPERIENCE = [
  {
    id: 'recipe-unlimited',
    role: 'Assistant General Manager',
    organization: 'Recipe Unlimited',
    location: 'Toronto, Canada',
    period: 'Apr 2024 – Aug 2026',
    type: 'Operations & Leadership',
    impactMetric: '2+ Years Operations Leadership',
    bullets: [
      'Directed daily store operations, workforce scheduling, inventory control, and service quality standards across high-volume shifts.',
      'Led team coaching, onboarding, and cross-functional coordination to sustain strong guest satisfaction, cost discipline, and operational consistency.',
    ],
    skills: ['Operations Management', 'Team Leadership', 'Scheduling', 'KPI Tracking', 'Cost Control'],
  },
  {
    id: 'ccbst-selenium',
    role: 'Automation Developer',
    organization: 'CCBST College',
    location: 'Toronto, Canada',
    period: 'Jan 2025 – May 2025',
    type: 'Software Automation',
    impactMetric: 'Selenium WebDriver Automation',
    bullets: [
      'Engineered automated browser workflows and regression test suites using Selenium WebDriver to streamline repetitive web portal tasks and QA verification.',
      'Implemented reliable locator strategies, automated validation scripts, and structured run diagnostics to reduce manual testing overhead.',
    ],
    skills: ['Selenium', 'Python', 'WebDriver', 'Test Automation', 'QA Engineering'],
  },
  {
    id: 'new-circles',
    role: 'Web Design & E-commerce Instructor for Entrepreneurs',
    organization: 'New Circles Community Services',
    location: 'Toronto, Canada',
    period: 'Dec 2023 – Present',
    type: 'Instruction & Leadership',
    impactMetric: '+80% Engagement & Retention',
    bullets: [
      'Led classes of aspiring entrepreneurs in web design and e-commerce development, resulting in an 80% increase in student engagement and retention.',
      'Delivered hands-on training in UI design, focusing on practical applications like online store setup and UX best practices.',
    ],
    skills: ['UI/UX Design', 'Web Design', 'E-commerce', 'Mentorship'],
  },
  {
    id: 'cherry-hills',
    role: 'Assistant Manager',
    organization: 'Cherry Hills Programs',
    location: 'Toronto, Canada',
    period: 'Nov 2023 – Jan 2024',
    type: 'Seasonal Management',
    impactMetric: '+25% Operational Efficiency',
    bullets: [
      'Managed daily operations and facilitated smooth workflow for a team of 12 employees during peak holiday sales.',
      'Contributed to a 25% increase in overall efficiency through streamlined communication and scheduling.',
    ],
    skills: ['Team Leadership', 'Operations', 'Scheduling', 'Communication'],
  },
  {
    id: 'york-lassonde',
    role: 'Academic Peer Support Assistant',
    organization: 'Lassonde School of Engineering, York University',
    location: 'Toronto, Canada',
    period: 'May 2023 – Dec 2023',
    type: 'Contract',
    impactMetric: '100+ Students / Semester',
    bullets: [
      'Supported 100+ students each semester by providing academic assistance and resolving technical issues related to course enrollment.',
    ],
    skills: ['Technical Support', 'Engineering Advising', 'Problem Solving'],
  },
  {
    id: 'ut-bms-lab',
    role: 'Creative Technologist / Software Developer',
    organization: 'BMS Lab, University of Twente',
    location: 'Enschede, Netherlands',
    period: 'Aug 2022 – Apr 2023',
    type: 'Internship',
    impactMetric: '+15% App Reliability',
    bullets: [
      'Developed mobile apps for Android and iOS using Flutter and Ionic Framework.',
      'Created eye-tracking software using Python for research purposes, leading to improved user behavior analysis.',
      'Collaborated on front-end development for web applications using Vue.js and RESTful APIs.',
      'Implemented automated testing strategies, improving application reliability by 15%.',
    ],
    skills: ['Flutter', 'Ionic', 'Python', 'Vue.js', 'REST APIs', 'Automated Testing'],
  },
];

export const EDUCATION_DEGREES = [
  {
    id: 'masters',
    shortLabel: "M.Sc. Big Data Science",
    institution: 'Kozminski University',
    school: "Master's Level · Full-Time",
    degree: 'M.Sc. in Big Data Science',
    programTag: 'In Progress · Semester 1',
    location: 'Warsaw, Poland',
    period: 'Oct 2026 – Present',
    badgeStat: 'Sem 1 · 30 ECTS',
    summary:
      'Graduate studies in Big Data Science focused on statistical inference, large-scale database systems, quantitative finance, and data science engineering in Python and R.',
    highlights: [
      { title: 'Semester 1 Coursework Completed', detail: '30 ECTS' },
      { title: 'Core Data & Analytics Track', detail: '21 ECTS' },
      { title: 'Quantitative Finance & Strategy', detail: '8 ECTS' },
    ],
    tracks: [
      { id: 'all', label: 'All Sem 1 Courses' },
      { id: 'data-prog', label: 'Data & Programming' },
      { id: 'quant-stats', label: 'Stats & Finance' },
      { id: 'foundations', label: 'Research & Career' },
    ],
    courses: [
      {
        code: 'SEM 1 · 5 ECTS',
        title: 'Databases',
        term: 'Core Courses II',
        track: 'data-prog',
        focus: 'Relational and analytical database architectures, advanced SQL querying, and scalable data storage.',
        skills: ['Databases', 'Advanced SQL', 'Data Modeling', 'Query Optimization'],
      },
      {
        code: 'SEM 1 · 4 ECTS',
        title: 'Programming in Python',
        term: 'Core Courses II',
        track: 'data-prog',
        focus: 'Applied Python engineering for data pipelines, numerical computing, and reproducible analytics.',
        skills: ['Python', 'Data Pipelines', 'Numerical Computing', 'Data Analysis'],
      },
      {
        code: 'SEM 1 · 4 ECTS',
        title: 'Programming in R',
        term: 'Core Courses II',
        track: 'data-prog',
        focus: 'Statistical programming, data wrangling, modeling workflows, and exploratory analysis in R.',
        skills: ['R Programming', 'Statistical Computing', 'Data Wrangling', 'Analytics'],
      },
      {
        code: 'SEM 1 · 4 ECTS',
        title: 'Data Visualization',
        term: 'Core Courses II',
        track: 'data-prog',
        focus: 'Visual encoding, exploratory graphics, and communicating complex quantitative findings clearly.',
        skills: ['Data Visualization', 'Visual Storytelling', 'Exploratory Analysis', 'Dashboards'],
      },
      {
        code: 'SEM 1 · 4 ECTS',
        title: 'Mathematical Statistics',
        term: 'Core Courses II',
        track: 'quant-stats',
        focus: 'Rigorous statistical inference, parameter estimation, hypothesis testing, and probability distributions.',
        skills: ['Mathematical Statistics', 'Statistical Inference', 'Hypothesis Testing', 'Estimation Theory'],
      },
      {
        code: 'SEM 1 · 5 ECTS',
        title: 'Calculus for Finance',
        term: 'Core Courses',
        track: 'quant-stats',
        focus: 'Mathematical calculus and optimization techniques applied to financial modeling and quantitative analysis.',
        skills: ['Quantitative Finance', 'Financial Calculus', 'Optimization', 'Quantitative Modeling'],
      },
      {
        code: 'SEM 1 · 3 ECTS',
        title: 'Career Track Seminar',
        term: 'Core Courses',
        track: 'foundations',
        focus: 'Industry alignment, applied analytics case discussions, and graduate career strategy in data science.',
        skills: ['Data Strategy', 'Industry Analysis', 'Executive Communication'],
      },
      {
        code: 'SEM 1 · 1 ECTS',
        title: 'Studying Methodology',
        term: 'Introductory',
        track: 'foundations',
        focus: 'Graduate research methods, academic rigor, and structured scientific inquiry.',
        skills: ['Research Methodology', 'Critical Synthesis', 'Academic Writing'],
      },
    ],
  },
  {
    id: 'bachelors',
    shortLabel: 'B.Sc. Computer Science',
    institution: 'York University',
    school: 'Lassonde School of Engineering',
    degree: 'B.Sc., Honours Computer Science',
    programTag: 'Honours · Co-op Program',
    location: 'Toronto, Ontario, Canada',
    period: '2020 – 2024',
    badgeStat: 'GPA 7.71 / 9.0',
    summary:
      'Built a strong foundation across artificial intelligence, algorithms, software architecture, embedded hardware, and applied mathematics, complemented by international co-op experience.',
    highlights: [
      {
        title: "Dean's Honour Roll",
        detail: 'Winter 2021 & 2022',
      },
      {
        title: 'York University International Scholarship of Merit',
        detail: '2020',
      },
      {
        title: 'Bennett Family Entrance Scholarship',
        detail: '2020',
      },
      {
        title: 'York University Continuing Student Scholarship',
        detail: '2020',
      },
    ],
    tracks: [
      { id: 'all', label: 'All Courses' },
      { id: 'ai-theory', label: 'AI & Theory' },
      { id: 'software-data', label: 'Software & Data' },
      { id: 'systems-hw', label: 'Systems & Hardware' },
      { id: 'math-science', label: 'Math & Science' },
      { id: 'creative-breadth', label: 'Creative & Breadth' },
    ],
    courses: [
    {
      code: 'EECS 3401',
      title: 'Introduction to AI and Logic Programming',
      term: 'Fall/Winter 2023',
      track: 'ai-theory',
      focus: 'Symbolic AI, knowledge representation, search strategies, and automated reasoning.',
      skills: ['Artificial Intelligence', 'Prolog', 'Logic Programming', 'Search Algorithms'],
      featured: true,
    },
    {
      code: 'EECS 3311',
      title: 'Software Design',
      term: 'Summer 2022',
      track: 'software-data',
      focus: 'Object-oriented architecture, design patterns, graph-backed APIs, and maintainable systems.',
      skills: ['Software Architecture', 'Design Patterns', 'Java', 'REST APIs', 'Neo4j'],
      featured: true,
    },
    {
      code: 'EECS 3421',
      title: 'Introduction to Database Systems',
      term: 'Summer 2023',
      track: 'software-data',
      focus: 'Relational schema design, SQL querying, normalization, transactions, and indexing.',
      skills: ['SQL', 'Relational Modeling', 'Database Design', 'Query Optimization'],
      featured: true,
    },
    {
      code: 'EECS 3101',
      title: 'Design and Analysis of Algorithms',
      term: 'Summer 2023',
      track: 'ai-theory',
      focus: 'Asymptotic complexity, divide-and-conquer, greedy strategies, dynamic programming, and graphs.',
      skills: ['Algorithm Design', 'Dynamic Programming', 'Graph Theory', 'Complexity Analysis'],
      featured: true,
    },
    {
      code: 'EECS 3215',
      title: 'Embedded Systems',
      term: 'Fall/Winter 2023',
      track: 'systems-hw',
      focus: 'Microcontroller programming, hardware-software interfacing, interrupts, and real-time I/O.',
      skills: ['Embedded Systems', 'Dragon 12', 'Assembly', 'Hardware Interfacing', 'IoT'],
      featured: true,
    },
    {
      code: 'EECS 2021',
      title: 'Computer Organization',
      term: 'Fall/Winter 2021',
      track: 'systems-hw',
      focus: 'Processor architecture, digital logic, instruction sets, pipelining, and memory hierarchy.',
      skills: ['RISC-V', 'Verilog', 'Computer Architecture', 'Digital Logic'],
      featured: true,
    },
    {
      code: 'EECS 3461',
      title: 'User Interfaces',
      term: 'Summer 2022',
      track: 'software-data',
      focus: 'Human-computer interaction, usability engineering, interactive prototyping, and UX evaluation.',
      skills: ['UI/UX Design', 'HCI', 'Prototyping', 'Usability Testing'],
      featured: true,
    },
    {
      code: 'EECS 2031',
      title: 'Software Tools',
      term: 'Fall/Winter 2021',
      track: 'systems-hw',
      focus: 'Systems programming in C, Unix/Linux command-line workflows, shell scripting, and debugging.',
      skills: ['C Programming', 'Bash', 'Unix/Linux', 'Git', 'Build Tooling'],
      featured: true,
    },
    {
      code: 'EECS 2001',
      title: 'Introduction to the Theory of Computation',
      term: 'Fall/Winter 2021',
      track: 'ai-theory',
      focus: 'Finite automata, regular and context-free languages, Turing machines, and decidability.',
      skills: ['Automata Theory', 'Formal Languages', 'Computability'],
    },
    {
      code: 'EECS 2011',
      title: 'Fundamentals of Data Structures',
      term: 'Fall/Winter 2021',
      track: 'software-data',
      focus: 'Trees, heaps, hash tables, graphs, recursion, and performance trade-offs.',
      skills: ['Data Structures', 'Trees & Graphs', 'Hash Maps', 'Java'],
    },
    {
      code: 'EECS 2030',
      title: 'Advanced Object Oriented Programming',
      term: 'Fall/Winter 2021',
      track: 'software-data',
      focus: 'Encapsulation, inheritance, polymorphism, contracts, and automated unit testing.',
      skills: ['Object-Oriented Design', 'Java', 'Unit Testing', 'Software Contracts'],
    },
    {
      code: 'EECS 1022',
      title: 'Programming for Mobile Computing',
      term: 'Fall/Winter 2020',
      track: 'software-data',
      focus: 'Event-driven mobile app engineering, UI layouts, and responsive interaction logic.',
      skills: ['Mobile Development', 'Event-Driven UI', 'Java', 'State Management'],
    },
    {
      code: 'EECS 1015',
      title: 'Intro. to Computer Science & Programming',
      term: 'Fall/Winter 2020',
      track: 'software-data',
      focus: 'Foundational problem-solving, algorithmic thinking, and clean Python programming.',
      skills: ['Python', 'Problem Solving', 'Modular Code', 'Debugging'],
    },
    {
      code: 'EECS 2501',
      title: 'Fortran and Scientific Computing',
      term: 'Fall/Winter 2023',
      track: 'systems-hw',
      focus: 'Numerical computation, array processing, and scientific simulation in Fortran.',
      skills: ['Fortran', 'Scientific Computing', 'Numerical Methods'],
    },
    {
      code: 'EECS 1019',
      title: 'Discrete Math for Computer Science',
      term: 'Fall/Winter 2020',
      track: 'ai-theory',
      focus: 'Mathematical proofs, sets, relations, combinatorics, induction, and discrete graphs.',
      skills: ['Discrete Math', 'Formal Proofs', 'Combinatorics'],
    },
    {
      code: 'MATH 1090',
      title: 'Intro. to Logic for Computer Science',
      term: 'Summer 2021',
      track: 'ai-theory',
      focus: 'Propositional and predicate calculus, deduction systems, and formal verification basics.',
      skills: ['Formal Logic', 'Predicate Calculus', 'Deductive Reasoning'],
    },
    {
      code: 'EECS 1001',
      title: 'Research Directions in Computing',
      term: 'Fall/Winter 2020',
      track: 'ai-theory',
      focus: 'Survey of contemporary computing research domains, methodology, and academic inquiry.',
      skills: ['CS Research', 'Technical Analysis'],
    },
    {
      code: 'COOP 2100 / 2109',
      title: 'Lassonde Co-op Professional Development & Work-Terms',
      term: 'Fall/Winter 2022',
      track: 'software-data',
      focus: 'Applied industry software engineering and international co-op placement at University of Twente.',
      skills: ['Agile Delivery', 'Cross-Cultural Teamwork', 'Production Engineering'],
    },
    {
      code: 'MATH 1021',
      title: 'Linear Algebra I',
      term: 'Summer 2022',
      track: 'math-science',
      focus: 'Vector spaces, matrices, linear transformations, and foundations for machine learning.',
      skills: ['Linear Algebra', 'Matrix Operations', 'ML Math Foundations'],
    },
    {
      code: 'MATH 2030',
      title: 'Elementary Probability',
      term: 'Fall/Winter 2021',
      track: 'math-science',
      focus: 'Probability distributions, random variables, expectation, and probabilistic modeling.',
      skills: ['Probability Theory', 'Statistical Modeling', 'Bayesian Foundations'],
    },
    {
      code: 'MODR 1610 & MATH 1620',
      title: 'Introduction to Statistical Methods I & II',
      term: 'Fall/Winter 2020',
      track: 'math-science',
      focus: 'Exploratory statistics, hypothesis testing, confidence intervals, and regression analysis.',
      skills: ['Statistical Analysis', 'Hypothesis Testing', 'Regression', 'Data Interpretation'],
    },
    {
      code: 'MATH 1300 & MATH 1310',
      title: 'Differential & Integral Calculus with Applications',
      term: 'Fall/Winter 2020',
      track: 'math-science',
      focus: 'Derivatives, optimization, integration, and analytical modeling for engineering.',
      skills: ['Calculus', 'Optimization', 'Mathematical Modeling'],
    },
    {
      code: 'PHYS 1411 & PHYS 1412',
      title: 'Physics Fundamentals 1 & 2',
      term: 'Fall/Winter 2020',
      track: 'math-science',
      focus: 'Classical mechanics, waves, electricity, and magnetism underpinning hardware systems.',
      skills: ['Physics', 'Electromagnetism', 'Quantitative Analysis'],
    },
    {
      code: 'VISA 1006',
      title: 'The Photographic Experience',
      term: 'Fall/Winter 2021',
      track: 'creative-breadth',
      focus: 'Visual composition, lighting, framing, and aesthetic storytelling.',
      skills: ['Visual Direction', 'Composition', 'Creative Storytelling'],
    },
    {
      code: 'ECON 1000',
      title: 'Introduction to Microeconomics',
      term: 'Summer 2021',
      track: 'creative-breadth',
      focus: 'Market structures, decision theory, incentives, and strategic economic thinking.',
      skills: ['Microeconomics', 'Product Strategy', 'Decision Analysis'],
    },
    {
      code: 'ANTH 1120 & PHIL 2015',
      title: 'Anthropology & Ancient Greek Philosophy',
      term: '2021 – 2023',
      track: 'creative-breadth',
      focus: 'Cultural context, human-centered perspectives, ethics, and first-principles reasoning.',
      skills: ['Critical Thinking', 'Human-Centered Context', 'First-Principles Reasoning'],
    },
  ],
  },
];
