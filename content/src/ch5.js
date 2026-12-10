'use strict';
// Chapter 5 — AI Monitoring and Auditing (objective 2.5). Original text written for this course from the CY0-001 objectives.
module.exports = {
  topics: [
    {
      title: 'Prompt Monitoring: Queries and Responses',
      paragraphs: [
        `<strong>Prompt monitoring</strong> captures and reviews what users send to the model (the <strong>query</strong>) and what it sends back (the <strong>response</strong>). It reveals injection and jailbreak attempts, sensitive data being pasted into prompts, policy-breaking requests, and unsafe or wrong answers.`,
        `Monitoring can be real-time (a prompt firewall raising alerts) or retrospective (sampling conversations for review). Users should be told that prompts are monitored, and the monitoring itself must respect privacy rules.`,
      ],
      keypoint: 'Watch both directions: what goes in (attacks, leaks) and what comes out (unsafe or wrong answers).',
    },
    {
      title: 'Log Monitoring, Sanitization and Protection',
      paragraphs: [
        `AI logs record requests, responses, tool calls, errors and administrative changes. Forward them to the SIEM and alert on anomalies such as repeated guardrail blocks from one user or an agent calling a tool it never used before.`,
        `<strong>Log sanitization</strong> removes or masks secrets and personal data before logs are stored, because prompts often contain passwords, keys or customer records. Sanitize at several points: at capture, before forwarding, and before anyone exports logs.`,
        `<strong>Log protection</strong> keeps logs trustworthy: restrict access, encrypt them, make them append-only or write-once (immutable), hash or sign them to prove integrity, and keep them as long as the retention policy and regulations require, then delete them.`,
      ],
      keypoint: 'Sanitize logs so they do not become a leak; protect them so they hold up as evidence.',
    },
    {
      title: 'Response Confidence and Rate Monitoring',
      paragraphs: [
        `Many models can report a <strong>confidence level</strong> (or probability) with a result. Monitoring confidence helps: low-confidence answers can be routed to a person, flagged to the user, or blocked for high-impact decisions. A sudden drop in average confidence can signal drift or attack.`,
        `<strong>Rate monitoring</strong> tracks requests per user, key and endpoint over time. Spikes can indicate model theft attempts, denial of service, a runaway agent loop or a compromised API key.`,
      ],
      keypoint: 'Low confidence = send to a human; unusual rates = investigate theft, DoS or runaway automation.',
    },
    {
      title: 'AI Cost Monitoring',
      paragraphs: [
        `AI costs are usage-based, so cost is also a security signal. Track the cost of <strong>prompts</strong> (input tokens), <strong>responses</strong> (output tokens), <strong>processing</strong> (GPU or compute time) and <strong>storage</strong> (training data, vector stores, logs, model versions).`,
        `Set budgets and alerts per team, application and key. A cost spike may be abuse (stolen keys, model DoS), a bug, or simply growth; either way someone should look.`,
      ],
      keypoint: 'Budget alerts on tokens, compute and storage catch abuse and bugs as well as overspending.',
    },
    {
      title: 'Auditing for Quality: Hallucinations, Accuracy and Bias',
      paragraphs: [
        `An <strong>audit</strong> is a periodic, documented check that the AI system meets its requirements. Set an audit schedule and clear criteria before you start.`,
        `<ul><li><strong>Hallucinations</strong>: sample answers and check them against trusted sources; require citations for factual answers and check that the citations exist and support the claim.</li><li><strong>Accuracy</strong>: define a metric (precision, recall, error rate) and evaluate against current data, not only the original test set.</li><li><strong>Bias and fairness</strong>: compare results across groups, involve diverse reviewers, and apply fairness measures when gaps appear.</li></ul>`,
        `Document findings and mitigations, and feed user feedback into the next audit.`,
      ],
      keypoint: 'Audit against defined metrics on current data, check citations, and compare outcomes across groups.',
    },
    {
      title: 'Auditing Access and Compliance',
      paragraphs: [
        `Access audits confirm that only the right people, applications and agents can reach models, data and logs. Review role assignments, API keys, third-party and vendor access, and dormant accounts on a schedule.`,
        `Maintain and review <strong>audit trails</strong>: who changed a prompt template, who deployed a model, who exported data. Compare the findings with policy and regulatory requirements, and track each finding to closure.`,
      ],
      keypoint: 'Review who can reach models, data and logs, including vendors, and keep audit trails of every change.',
    },
  ],
  scenarios: [
    ['Prompt logs for your help-desk bot contain customers\' full card numbers. What should be added?', 'Log sanitization (redaction or masking) at capture, plus restricted, encrypted log storage.'],
    ['An AI service\'s monthly bill tripled overnight, driven by one API key. What do you suspect and do?', 'A stolen or abused key (or model DoS). Revoke or rotate the key, review rate and cost logs, and add per-key quotas.'],
    ['A medical-triage model gives low-confidence results for some cases. How should the system handle them?', 'Route low-confidence results to a clinician for review instead of acting on them automatically.'],
  ],
  labs: [
    {
      type: 'click-match',
      id: 'ch5-lab-signal',
      title: '🎯 What Does the Signal Suggest?',
      instructions: 'Match each monitoring signal to its most likely cause.',
      categories: ['Model theft attempt', 'Prompt injection attempts', 'Model drift', 'Stolen API key'],
      items: [
        { text: 'One client sends 300,000 systematically varied queries', category: 'Model theft attempt' },
        { text: 'Many blocked prompts containing "ignore your instructions"', category: 'Prompt injection attempts' },
        { text: 'Average confidence and accuracy slide down over months', category: 'Model drift' },
        { text: 'A key used from three new countries at 3 a.m. with a cost spike', category: 'Stolen API key' },
      ],
    },
    {
      type: 'click-order',
      id: 'ch5-lab-audit',
      title: '🧠 Order an AI Audit',
      instructions: 'Put the audit steps in a sensible order.',
      items: ['Set the audit schedule and scope', 'Establish clear criteria and metrics', 'Collect samples and evidence', 'Evaluate against current data', 'Document findings and mitigations', 'Track mitigations to closure'],
      answer: ['Set the audit schedule and scope', 'Establish clear criteria and metrics', 'Collect samples and evidence', 'Evaluate against current data', 'Document findings and mitigations', 'Track mitigations to closure'],
    },
  ],
  flashcards: [
    { term: 'Prompt monitoring', def: 'Capturing and reviewing model inputs (queries) and outputs (responses).' },
    { term: 'Log sanitization', def: 'Removing or masking secrets and personal data before logs are stored or shared.' },
    { term: 'Immutable logs', def: 'Append-only or write-once logs that cannot be altered, preserving evidence.' },
    { term: 'Response confidence level', def: 'A model\'s estimate of how likely its answer is correct; low values can trigger human review.' },
    { term: 'Rate monitoring', def: 'Tracking request volumes per user, key and endpoint to spot abuse.' },
    { term: 'AI cost monitoring', def: 'Tracking spend on prompts, responses, processing and storage, with budget alerts.' },
    { term: 'Hallucination', def: 'Confident model output that is false or unsupported.' },
    { term: 'Audit trail', def: 'A record of who did what and when, such as prompt or model changes.' },
  ],
  quiz: [
    { q: 'Why sanitize AI logs?', opts: ['To shrink the model', 'Because prompts and responses can contain secrets and personal data', 'To speed up inference', 'To balance the training set'], ans: 1, topicIdx: 1, exp: 'Logs can capture sensitive data from prompts and answers.' },
    { q: 'What should happen to a low-confidence answer for a high-impact decision?', opts: ['Act on it immediately', 'Route it to a human for review', 'Delete the log', 'Raise the token limit'], ans: 1, topicIdx: 2, exp: 'Low confidence should trigger human review.' },
    { q: 'Which cost element covers GPU time?', opts: ['Prompt', 'Storage', 'Processing', 'Response'], ans: 2, topicIdx: 3, exp: 'Processing covers compute.' },
    { q: 'How should a hallucination audit check factual answers?', opts: ['Count tokens', 'Verify claims and citations against trusted sources', 'Check the rate limit', 'Retrain the model'], ans: 1, topicIdx: 4, exp: 'Compare answers and citations with trusted sources.' },
    { q: 'Which audit reviews vendor API keys and dormant accounts?', opts: ['Bias audit', 'Access audit', 'Accuracy audit', 'Cost audit'], ans: 1, topicIdx: 5, exp: 'Access audits review who can reach AI resources.' },
  ],
  practice: [
    {
      q: 'During an investigation, the team finds that AI gateway logs contain full API secrets that users pasted into prompts. Analysts and a contractor can read these logs. Which TWO actions BEST address the problem? (Choose two.)',
      o: ['Sanitize logs at capture to redact secrets', 'Raise the model\'s token limit', 'Restrict and audit access to the logs', 'Turn off prompt monitoring', 'Fine-tune the model on the logs'],
      a: 'AC',
      e: 'Sanitizing at capture stops secrets from being stored, and restricting log access limits who can see what was already captured.',
      w: { B: 'Token limits cap request size and do not remove secrets from logs.', D: 'Turning off monitoring removes the ability to detect attacks and misuse.', E: 'Training on logs that contain secrets would spread the secrets into the model.' },
    },
    {
      q: 'An AI fraud-review system flags transactions with a confidence score. The business wants to block clear fraud automatically while avoiding wrongly blocking good customers. Which approach meets this goal?',
      o: ['Block every flagged transaction regardless of score', 'Auto-block only high-confidence results and send low-confidence results to a human reviewer', 'Ignore confidence and rely on rate limits', 'Disable flagging for low-value transactions only'],
      a: 'B',
      e: 'Using confidence thresholds lets the system act on clear cases and route uncertain ones to people, balancing speed and fairness.',
      w: { A: 'Blocking everything flagged would block good customers when the model is unsure.', C: 'Rate limits control volume, not decision quality.', D: 'Value-based exceptions do not use the model\'s own uncertainty.' },
    },
    {
      q: 'The finance team reports that the AI platform bill rose from $4,000 to $31,000 in a month. Which monitoring would have detected this earliest?',
      o: ['Bias auditing', 'AI cost monitoring with budget alerts per key and application', 'Quarterly access reviews', 'Watermark detection'],
      a: 'B',
      e: 'Cost monitoring with budget thresholds alerts as soon as spending departs from normal, often within hours.',
      w: { A: 'Bias audits check fairness, not spend.', C: 'A quarterly review would find it months later, after the money is spent.', D: 'Watermark detection identifies AI-generated content, not spend.' },
    },
    {
      q: 'An auditor must check whether a legal-research assistant invents case law. Which audit method is MOST appropriate?',
      o: ['Measure average response latency', 'Sample answers and verify each cited case exists and supports the claim', 'Count requests per user', 'Review the GPU utilization graph'],
      a: 'B',
      e: 'Hallucination audits verify claims and citations against trusted sources; invented case law shows up as citations that do not exist or do not say what is claimed.',
      w: { A: 'Latency says nothing about factual accuracy.', C: 'Request counts measure usage, not truthfulness.', D: 'GPU use measures cost and capacity, not accuracy.' },
    },
    {
      q: 'A loan-approval model approves 71% of applicants from one region and 38% from another with similar financial profiles. Which audit focus does this finding belong to, and what should follow?',
      o: ['Access audit; rotate keys', 'Bias and fairness audit; investigate data and apply fairness measures', 'Cost audit; add quotas', 'Hallucination audit; require citations'],
      a: 'B',
      e: 'Different outcomes for similar profiles across groups is a fairness finding. Investigate the data and features, then apply and document mitigations.',
      w: { A: 'Access audits review who can reach the system, not outcome gaps.', C: 'Cost has nothing to do with approval rates.', D: 'Citations do not apply to approval scores.' },
    },
    {
      q: 'Investigators need AI gateway logs to be admissible evidence after an incident. Which control MOST helps prove the logs were not altered?',
      o: ['Storing logs in an immutable (write-once) store with integrity hashes', 'Keeping logs on the model server\'s local disk', 'Letting administrators edit logs to remove noise', 'Compressing logs daily'],
      a: 'A',
      e: 'Write-once storage and hashes show the logs have not changed since they were written, supporting their integrity as evidence.',
      w: { B: 'Local disk on the monitored server can be altered by an attacker who compromises it.', C: 'Editable logs cannot prove integrity.', D: 'Compression saves space but proves nothing about tampering.' },
    },
    {
      q: 'Rate monitoring shows an internal AI agent made 48,000 calls to the ticketing API in an hour, against a normal 300. Nobody changed its configuration. What is the MOST likely explanation to investigate first?',
      o: ['A runaway agent loop or manipulation causing repeated tool calls', 'Normal seasonal growth', 'Model quantization', 'Improved accuracy'],
      a: 'A',
      e: 'A sudden 160-fold rise from an agent points to a loop or manipulation (for example a prompt injection making it repeat actions). Investigate and throttle it.',
      w: { B: 'Seasonal growth does not multiply traffic 160 times in an hour.', C: 'Quantization changes model size, not call volume.', D: 'Accuracy changes do not cause floods of API calls.' },
    },
  ],
};
