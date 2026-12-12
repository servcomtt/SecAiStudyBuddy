'use strict';
// course.config.js — SecAiStudyBuddy (CompTIA SecAI+ CY0-001). Everything that makes this app one course; the engine is
// synced from CourseTemplate (see docs/TEMPLATE.md). After editing, run: node scripts/build-content.js
module.exports = {
  // Template version this course's engine files were last synced from (written by scripts/sync-template.js).
  templateVersion: 'template-v10',

  slug: 'secaiplus',
  storagePrefix: 'secaiplus',      // never change: learners' saved progress is keyed by it
  name: 'CompTIA SecAI+',
  shortName: 'SecAI+',
  examCode: 'CY0-001',
  vendor: 'CompTIA',
  description: 'Validates the skills to secure AI systems and use AI to strengthen security: AI concepts for cybersecurity, securing AI systems, AI-assisted security, and AI governance, risk and compliance.',

  exam: {
    maxQuestions: 60,   // comptia.org SecAI+ page, checked 2026-12-10
    minutes: 60,
    passPct: 63,      // 600 on the 100-900 scale
  },

  // No Python code labs in this course.
  codeLabs: { skulpt: false },

  ai: { topicArea: 'AI security concepts' },

  seed: {
    courseId: 'c-secaiplus-000-000000000001',
    version: 'CY0-001',
    passingScore: 70,
  },

  outline: { chapters: 8, domains: 4, objectives: 15 },
  // Starter outline only: no study content or practice questions yet (see content/src/manifest.json flaggedGaps).
  contentMinimums: { topics: 0, scenarios: 0, labs: 0, flashcards: 0, quiz: 0, practiceBank: 0 },

  bankQuality: { bestAnswer: [], duplicateSentence: [], duplicateOption: [], hyphenSpace: [] },
};
