'use strict';
// Chapter 7 — Enabling Security with AI (objectives 3.1, 3.3). Original text written for this course from the CY0-001 objectives.
module.exports = {
  topics: [
    {
      title: 'AI-Enabled Security Tools',
      paragraphs: [
        `<ul><li><strong>IDE plug-ins</strong>: coding assistants inside the development environment that suggest code, flag insecure patterns and propose fixes as developers type.</li><li><strong>Browser plug-ins</strong>: add AI analysis to web pages, for example enriching an indicator of compromise with threat intelligence or warning about a phishing page.</li><li><strong>CLI plug-ins</strong>: bring AI into the terminal to explain commands, write scripts or summarize output.</li><li><strong>Chatbots and personal assistants</strong>: answer security questions, draft reports and walk users through procedures.</li><li><strong>MCP servers</strong>: the <strong>Model Context Protocol</strong> is an open standard that lets an AI assistant connect to tools and data sources (a SIEM, a ticketing system, a code repository) through a common interface.</li></ul>`,
        `Every such tool is also new attack surface: vet plug-ins, give them least privilege, and keep sensitive data out of tools that send it to outside services.`,
      ],
      keypoint: 'AI tools live where people work (IDE, browser, CLI, chat); MCP connects assistants to tools. Vet and limit them.',
    },
    {
      title: 'Security Use Cases: Detection and Analysis',
      paragraphs: [
        `<ul><li><strong>Signature matching</strong>: AI helps write and tune signatures (YARA, Sigma, IDS rules) and match known-bad patterns at scale.</li><li><strong>Anomaly detection and pattern recognition</strong>: learn what normal looks like for users, hosts and networks and flag deviations, catching attacks that have no signature.</li><li><strong>Vulnerability analysis</strong>: prioritize findings by exploitability and business impact, and explain them in plain language.</li><li><strong>Fraud detection</strong>: score transactions and accounts in real time based on behavior.</li></ul>`,
        `Signatures catch the known; anomaly detection catches the unknown but produces more false positives, so the two work best together.`,
      ],
      keypoint: 'Signatures for known threats, anomaly detection for unknown ones; use both.',
    },
    {
      title: 'Security Use Cases: Code, Testing and Communication',
      paragraphs: [
        `<ul><li><strong>Code quality and linting</strong>: AI reviews code for bugs, style problems and insecure patterns such as hard-coded secrets or SQL built from strings.</li><li><strong>Automated penetration testing</strong>: AI agents run reconnaissance, try exploits and chain findings within an approved scope, then report.</li><li><strong>Incident management and threat modeling</strong>: AI drafts timelines, suggests next steps and lists likely threats for a new design.</li><li><strong>Translation and summarization</strong>: turn foreign-language threat intelligence or long reports into short, usable briefs.</li></ul>`,
        `AI output in all these cases must be checked by a person before it changes production or goes to an executive: it can be wrong with full confidence.`,
      ],
      keypoint: 'AI speeds up code review, pen testing and reporting, but a human verifies before acting.',
    },
    {
      title: 'Automating Security Tasks: Scripts, Documents and Tickets',
      paragraphs: [
        `<ul><li><strong>Scripting tools (low-code, no-code)</strong>: let analysts build automations with visual builders or natural-language requests instead of writing code. Review the generated logic and permissions before running it.</li><li><strong>Document synthesis and summarization</strong>: generate policies, playbooks, shift handovers and executive summaries from many sources.</li><li><strong>Incident response ticket management</strong>: AI classifies, prioritizes, de-duplicates and enriches tickets, routes them to the right team and drafts updates.</li></ul>`,
      ],
      keypoint: 'Low-code and AI automation save time; review generated logic and permissions before it runs.',
    },
    {
      title: 'Change Management, AI Agents and CI/CD',
      paragraphs: [
        `<strong>Change management</strong>: AI can assess change requests, predict risk and recommend approval, and can trigger <strong>automated deployment and rollback</strong> when monitoring shows a problem. Keep humans in control of high-risk approvals.`,
        `<strong>AI agents</strong> plan and carry out multi-step tasks with tools, for example "contain this host and open a ticket." They need their own identity, least privilege, logging of every action and approval gates for destructive steps.`,
        `<strong>CI/CD automation</strong> builds security into the pipeline:`,
        `<ul><li><strong>Code scanning</strong> (static analysis) on every commit.</li><li><strong>Software composition analysis (SCA)</strong>: find vulnerable or badly licensed open-source dependencies.</li><li><strong>Unit, regression and model testing</strong>: prove the code still works, nothing old broke, and the model still meets accuracy and safety thresholds.</li><li><strong>Automated deployment and rollback</strong>: release automatically when tests pass and roll back automatically when checks fail.</li></ul>`,
      ],
      keypoint: 'Agents need identity, least privilege and approval gates; pipelines scan code, dependencies and models on every change.',
    },
  ],
  scenarios: [
    ['A developer wants an AI coding assistant to read the company\'s private repositories. What must be checked first?', 'Where the code is sent and stored, the vendor\'s data terms, and that the plug-in has only the access it needs.'],
    ['A new open-source library in your build has a known critical vulnerability. Which pipeline control finds it?', 'Software composition analysis (SCA).'],
    ['An AI agent proposes isolating 40 production servers during an incident. How should this be handled?', 'Require human approval for the high-impact action; let the agent prepare and document it.'],
  ],
  labs: [
    {
      type: 'click-match',
      id: 'ch7-lab-usecases',
      title: '🎯 Match the Task to the AI Use Case',
      instructions: 'Match each task to its AI use case.',
      categories: ['Signature matching', 'Anomaly detection', 'Code quality and linting', 'Fraud detection', 'Translation and summarization'],
      items: [
        { text: 'Generate a YARA rule for a known malware family', category: 'Signature matching' },
        { text: 'Flag a user downloading 50x their normal data volume', category: 'Anomaly detection' },
        { text: 'Find a hard-coded API key in a pull request', category: 'Code quality and linting' },
        { text: 'Score card payments for unusual spending behavior', category: 'Fraud detection' },
        { text: 'Turn a 40-page foreign-language threat report into a one-page brief', category: 'Translation and summarization' },
      ],
    },
    {
      type: 'click-order',
      id: 'ch7-lab-pipeline',
      title: '🧠 Order a Secure CI/CD Pipeline',
      instructions: 'Put the pipeline steps in a sensible order.',
      items: ['Commit code', 'Code scanning', 'Software composition analysis', 'Unit and regression tests', 'Model testing', 'Automated deployment', 'Monitor and roll back if checks fail'],
      answer: ['Commit code', 'Code scanning', 'Software composition analysis', 'Unit and regression tests', 'Model testing', 'Automated deployment', 'Monitor and roll back if checks fail'],
    },
  ],
  flashcards: [
    { term: 'MCP', def: 'Model Context Protocol: an open standard for connecting AI assistants to tools and data sources.' },
    { term: 'IDE plug-in', def: 'An AI assistant inside the development environment that suggests code and flags insecure patterns.' },
    { term: 'Anomaly detection', def: 'Learning normal behavior and flagging deviations, catching attacks without signatures.' },
    { term: 'Software composition analysis', def: 'Scanning open-source dependencies for known vulnerabilities and license issues.' },
    { term: 'Regression testing', def: 'Re-running tests to prove that a change did not break existing behavior.' },
    { term: 'Model testing', def: 'Pipeline tests that check a model still meets accuracy and safety thresholds.' },
    { term: 'AI agent', def: 'An AI system that plans and performs multi-step tasks using tools.' },
    { term: 'Automated rollback', def: 'Returning to the last good version automatically when checks fail after a release.' },
    { term: 'Low-code/no-code', def: 'Building automations with visual tools or plain-language requests instead of writing code.' },
  ],
  quiz: [
    { q: 'Which open standard connects AI assistants to tools and data sources?', opts: ['SCA', 'MCP', 'RAG', 'SIEM'], ans: 1, topicIdx: 0, exp: 'The Model Context Protocol is an open standard for tool connections.' },
    { q: 'Which approach catches attacks that have no known signature?', opts: ['Signature matching', 'Anomaly detection', 'Linting', 'Translation'], ans: 1, topicIdx: 1, exp: 'Anomaly detection flags deviations from normal.' },
    { q: 'Which pipeline step finds vulnerable open-source libraries?', opts: ['Unit testing', 'Software composition analysis', 'Regression testing', 'Rollback'], ans: 1, topicIdx: 4, exp: 'SCA inspects dependencies.' },
    { q: 'What should an AI agent need before isolating many production systems?', opts: ['Nothing; agents act alone', 'Human approval', 'A larger model', 'More tokens'], ans: 1, topicIdx: 4, exp: 'High-impact actions need an approval gate.' },
    { q: 'An AI tool that classifies, prioritizes and routes incident tickets supports:', opts: ['Ticket management', 'Model inversion', 'Data balancing', 'Watermarking'], ans: 0, topicIdx: 3, exp: 'This is incident response ticket management.' },
  ],
  practice: [
    {
      q: 'A SOC wants to detect insider data theft by employees whose activity matches no known attack signature. Which AI use case fits BEST?',
      o: ['Signature matching', 'Anomaly detection and pattern recognition', 'Translation', 'Code linting'],
      a: 'B',
      e: 'Insider theft rarely matches signatures; anomaly detection learns each user\'s normal behavior and flags unusual access or transfer volumes.',
      w: { A: 'Signatures only catch known patterns, which this activity lacks.', C: 'Translation changes language; it does not detect behavior.', D: 'Linting reviews code, not user activity.' },
    },
    {
      q: 'A development team adds AI to its pipeline. Requirements: find known-vulnerable open-source packages, prove a code change did not break existing features, and stop a model release if its accuracy drops. Which set of steps meets these requirements?',
      o: ['SCA, regression testing, model testing', 'Linting, watermarking, rate limiting', 'Code scanning, encryption at rest, prompt templates', 'Unit testing, data masking, token limits'],
      a: 'A',
      e: 'SCA finds vulnerable dependencies, regression tests prove old behavior still works, and model tests gate releases on accuracy thresholds.',
      w: { B: 'Watermarking and rate limiting are not pipeline quality gates for these requirements.', C: 'Encryption and prompt templates do not check dependencies or accuracy.', D: 'Masking and token limits do not test regressions or model accuracy.' },
    },
    {
      q: 'An analyst wants an AI assistant to query the SIEM, open tickets and read the CMDB through one standard interface. Which technology is designed for this?',
      o: ['Model Context Protocol (MCP) servers', 'Data balancing', 'GAN', 'Federated learning'],
      a: 'A',
      e: 'MCP provides a standard way to connect an AI assistant to tools and data sources such as a SIEM or ticketing system.',
      w: { B: 'Balancing prepares training data.', C: 'A GAN generates synthetic data.', D: 'Federated learning trains models across sites.' },
    },
    {
      q: 'An AI agent can contain endpoints during incidents. Which TWO safeguards are MOST important before letting it act in production? (Choose two.)',
      o: ['Give it a dedicated identity with only the permissions containment requires', 'Require human approval for actions affecting many or critical systems', 'Share an administrator\'s personal account with it', 'Disable logging of its actions to save storage', 'Let it modify its own permissions as needed'],
      a: 'AB',
      e: 'A scoped identity enforces least privilege and approval gates stop high-impact mistakes or manipulation from causing wide outages.',
      w: { C: 'Shared personal accounts remove accountability and grant far too much access.', D: 'Every agent action must be logged for review and forensics.', E: 'Self-granted permissions are the definition of excessive agency.' },
    },
    {
      q: 'A security engineer uses a no-code AI builder to create a workflow that disables accounts flagged by the SIEM. Before enabling it, what is the MOST important step?',
      o: ['Review the generated logic, triggers and permissions, and test it in a non-production environment', 'Increase its rate limit', 'Translate it into another language', 'Publish it to all teams immediately'],
      a: 'A',
      e: 'Generated automation can contain logic errors or excessive permissions. Reviewing and testing it before production avoids mass lockouts.',
      w: { B: 'A higher rate limit lets a faulty workflow do damage faster.', C: 'Translation does not validate logic.', D: 'Publishing untested automation spreads the risk.' },
    },
    {
      q: 'After a release, error rates triple within ten minutes. The pipeline automatically redeploys the previous version and opens a ticket. Which capability is this?',
      o: ['Automated rollback', 'Software composition analysis', 'Prompt templating', 'Membership inference'],
      a: 'A',
      e: 'Returning to the last good version automatically when monitoring shows failure is automated rollback.',
      w: { B: 'SCA checks dependencies before release, not live error rates.', C: 'Prompt templates control model input.', D: 'Membership inference is an attack on training data privacy.' },
    },
    {
      q: 'Developers use an AI IDE plug-in that sends code to the vendor\'s cloud. The repository includes customer data in test fixtures. What should the security team do FIRST?',
      o: ['Review the vendor\'s data handling terms and configure the plug-in so sensitive files and data are excluded', 'Ban all IDEs', 'Raise the plug-in\'s permissions so it works faster', 'Ignore it; IDE plug-ins never transmit code'],
      a: 'A',
      e: 'AI plug-ins can send code and data to external services. Understanding the terms and excluding sensitive content addresses the leak risk while keeping the tool.',
      w: { B: 'Banning IDEs stops development entirely.', C: 'More permissions increase the exposure.', D: 'Cloud-based plug-ins do transmit code to provide suggestions.' },
    },
  ],
};
