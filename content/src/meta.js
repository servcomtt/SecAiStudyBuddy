'use strict';
// CompTIA SecAI+ (CY0-001) outline. Objectives from the official CY0-001 objectives v4.0 (content/secaiplus-objectives-structure.md),
// converted on 2026-12-10, checked against CompTIA SecAI+ CY0-001 Exam Objectives (4.0).pdf. Chapters follow the 8 course modules.
const objectives = {
  "1.1": {
    "num": "1.1",
    "title": "Compare and contrast various AI types and techniques used in cybersecurity.",
    "bullets": [
      "Types of AI: Generative AI, Machine learning, Statistical learning, Transformers, Deep learning, GANs, NLP (LLMs, SLMs)",
      "Model training techniques: Model validation, Supervised, unsupervised, reinforcement, federated learning, Fine-tuning, epoch, pruning, quantization",
      "Prompt engineering: System/user prompts, One-shot, multi-shot, zero-shot, System roles, templates"
    ]
  },
  "1.2": {
    "num": "1.2",
    "title": "Explain the importance of data security in relation to AI.",
    "bullets": [
      "Data processing: Cleansing, verification, lineage, integrity, provenance, Augmentation, balancing",
      "Data types: Structured, semi-structured, unstructured",
      "Watermarking",
      "RAG: Vector storage, embeddings"
    ]
  },
  "1.3": {
    "num": "1.3",
    "title": "Explain the importance of security throughout the life cycle of AI.",
    "bullets": [
      "Business use case and alignment with corporate objectives",
      "Data collection (trustworthiness, authenticity)",
      "Data preparation",
      "Model development/selection",
      "Model evaluation",
      "Deployment",
      "Validation",
      "Monitoring and maintenance",
      "Feedback and iteration",
      "Human-centric AI design: Human-in-the-loop, human oversight, human validation"
    ]
  },
  "2.1": {
    "num": "2.1",
    "title": "Given a scenario, use AI threat-modeling resources.",
    "bullets": [
      "OWASP Top 10 (LLM Top 10, ML Security Top 10)",
      "MIT AI Risk Repository",
      "MITRE ATLAS",
      "CVE AI Working Group",
      "Threat-modeling frameworks"
    ]
  },
  "2.2": {
    "num": "2.2",
    "title": "Given a set of requirements, implement security controls for AI systems.",
    "bullets": [
      "Model controls: Model evaluation, Model guardrails (prompt templates)",
      "Gateway controls: Prompt firewalls, Rate limits, token limits, input quotas, Modality limits, Endpoint access controls",
      "Guardrail testing and validation"
    ]
  },
  "2.3": {
    "num": "2.3",
    "title": "Given a scenario, implement appropriate access controls for AI systems.",
    "bullets": [
      "Model access",
      "Data access",
      "Agent access",
      "Network/API access"
    ]
  },
  "2.4": {
    "num": "2.4",
    "title": "Given a scenario, implement data security controls for AI systems.",
    "bullets": [
      "Encryption (in transit, at rest, in use)",
      "Data safety: Anonymization, Classification labels, Redaction, Masking, Minimization"
    ]
  },
  "2.5": {
    "num": "2.5",
    "title": "Given a scenario, implement monitoring and auditing for AI systems.",
    "bullets": [
      "Prompt monitoring (query, response)",
      "Log monitoring, sanitization, protection",
      "Response confidence level",
      "Rate monitoring",
      "AI cost monitoring (prompts, storage, response, processing)",
      "Auditing for quality/compliance: Hallucinations, accuracy, bias/fairness, access"
    ]
  },
  "2.6": {
    "num": "2.6",
    "title": "Given a scenario, analyze the evidence of an attack and suggest compensating controls for AI systems.",
    "bullets": [
      "Attack types: Backdoor, trojan, prompt injection, poisoning, Jailbreaking, input manipulation, introducing biases, Guardrail circumvention, integration manipulation, Model inversion, model theft, supply chain attacks, Transfer learning attacks, model skewing, output integrity attacks, Membership inference, insecure output handling, Model DoS, sensitive information disclosure, Insecure plug-in design, excessive agency, overreliance",
      "Compensating controls: Prompt firewalls, Model guardrails, Access controls, Data integrity controls, Encryption, Prompt templates, Rate limiting, Least privilege"
    ]
  },
  "3.1": {
    "num": "3.1",
    "title": "Given a scenario, use AI-enabled tools to facilitate security tasks.",
    "bullets": [
      "Tools/applications: IDE plug-ins, browser plug-ins, CLI plug-ins, Chatbots, personal assistants, MCP server",
      "Use cases: Signature matching, Code quality and linting, Vulnerability analysis, Automated penetration testing, Anomaly detection and pattern recognition, Incident management and threat modeling, Fraud detection, Translation and summarization"
    ]
  },
  "3.2": {
    "num": "3.2",
    "title": "Explain how AI enables or enhances attack vectors.",
    "bullets": [
      "AI-generated content/deepfake: Impersonation, misinformation, disinformation",
      "Adversarial networks",
      "Reconnaissance",
      "Social engineering",
      "Obfuscation",
      "Automated data correlation",
      "Automated attack generation: Attack vector discovery, payloads, malware, honeypot, DDoS"
    ]
  },
  "3.3": {
    "num": "3.3",
    "title": "Given a scenario, use AI to automate security tasks.",
    "bullets": [
      "Scripting tools (low-code, no-code)",
      "Document synthesis and summarization",
      "Incident response ticket management",
      "Change management: AI-assisted approvals, Automated deployment/rollback",
      "AI agents",
      "CI/CD automation: Code scanning, Software composition analysis, Unit, regression, and model testing, Automated deployment/rollback"
    ]
  },
  "4.1": {
    "num": "4.1",
    "title": "Explain organizational governance structures that support AI.",
    "bullets": [
      "Organizational structures: AI Center of Excellence, AI policies and procedures",
      "AI-related roles: Data scientist, AI architect, ML engineer, Platform engineer, MLOps engineer, AI security architect, AI governance engineer, AI risk analyst, AI auditor, Data engineer"
    ]
  },
  "4.2": {
    "num": "4.2",
    "title": "Explain risks associated with AI.",
    "bullets": [
      "Responsible AI principles: Fairness, Reliability and safety, Transparency, Privacy and security, Differential privacy, Explainability, Inclusiveness, Accountability, Consistency, Awareness training",
      "Risks: Introduction of bias, Accidental data leakage, Reputational loss, Model accuracy and performance issues, IP-related risks, Autonomous systems risk",
      "Shadow IT / Shadow AI"
    ]
  },
  "4.3": {
    "num": "4.3",
    "title": "Summarize the impact of compliance on business use and development of AI.",
    "bullets": [
      "EU AI Act",
      "OECD standards",
      "ISO AI standards",
      "NIST AI Risk Management Framework (AIRMF)",
      "Corporate policies: Sanctioned vs. unsanctioned, Private vs. public models, Sensitive data governance",
      "Third-party compliance evaluations",
      "Data sovereignty"
    ]
  }
};
const domains = [
  {"id":"1.0","name":"Basic AI Concepts Related to Cybersecurity","pct":17,"color":"#1a73e8","text":"#1765cc","bg":"rgba(26,115,232,0.12)", objectives: ["1.1","1.2","1.3"].map((k) => objectives[k]) },
  {"id":"2.0","name":"Securing AI Systems","pct":40,"color":"#34a853","text":"#1e7b34","bg":"rgba(52,168,83,0.12)", objectives: ["2.1","2.2","2.3","2.4","2.5","2.6"].map((k) => objectives[k]) },
  {"id":"3.0","name":"AI-assisted Security","pct":24,"color":"#fbbc04","text":"#8a6800","bg":"rgba(251,188,4,0.12)", objectives: ["3.1","3.2","3.3"].map((k) => objectives[k]) },
  {"id":"4.0","name":"AI Governance, Risk, and Compliance","pct":19,"color":"#ea4335","text":"#c5221f","bg":"rgba(234,67,53,0.12)", objectives: ["4.1","4.2","4.3"].map((k) => objectives[k]) },
];
const ch = (id, domain, title, desc, tags, hero, objs) => ({ id, domain, title, desc, tags, hero, objectives: objs.map((k) => objectives[k]) });
const chapters = [
  ch("ch1", "1.0", "AI in Cybersecurity", "AI, machine learning and deep learning, language models, model training techniques and prompt engineering.", ["Generative AI","Training","LLMs","Prompts"], "What AI is, how models learn, and how prompts steer them.", ["1.1"]),
  ch("ch2", "1.0", "Security and the AI Life Cycle", "Data security for AI (processing, data types, watermarking, RAG) and security at every stage of the AI life cycle.", ["Data quality","RAG","Life cycle","Human-in-the-loop"], "Protect the data and every stage from business case to retraining.", ["1.2","1.3"]),
  ch("ch3", "2.0", "AI Threats and Attacks", "AI threat-modeling resources and the attacks against AI systems, with the evidence they leave and compensating controls.", ["OWASP","ATLAS","Prompt injection","Poisoning"], "Know the attacks, the evidence they leave and the controls that answer them.", ["2.1","2.6"]),
  ch("ch4", "2.0", "AI Security Controls", "Model and gateway controls, guardrail testing, access to models, data, agents and APIs, and data security controls.", ["Guardrails","Prompt firewalls","Access","Encryption"], "Defense in depth for models, gateways, access and data.", ["2.2","2.3","2.4"]),
  ch("ch5", "2.0", "AI Monitoring and Auditing", "Prompt, log, rate and cost monitoring for AI systems, and audits for hallucinations, accuracy, bias and access.", ["Prompt monitoring","Logs","Costs","Auditing"], "Watch what goes in and out, and prove the system behaves.", ["2.5"]),
  ch("ch6", "3.0", "AI-Enhanced Attacks", "How attackers use AI: deepfakes, adversarial networks, reconnaissance, social engineering, obfuscation and automated attack generation.", ["Deepfakes","Social engineering","Obfuscation","Attack generation"], "The attacker's side of AI and how to spot it.", ["3.2"]),
  ch("ch7", "3.0", "Enabling Security with AI", "AI-enabled security tools and use cases, and using AI to automate security work, change management and CI/CD.", ["Copilots","MCP","Anomaly detection","CI/CD"], "Put AI to work for the defenders, safely.", ["3.1","3.3"]),
  ch("ch8", "4.0", "AI Governance, Risk, and Compliance", "AI governance structures and roles, responsible AI and AI risks, and the laws, standards and policies that shape AI use.", ["Governance","Responsible AI","EU AI Act","NIST AI RMF"], "Who decides, what can go wrong, and which rules apply.", ["4.1","4.2","4.3"]),
];
const examDetails = ['Exam code CY0-001', 'Up to 60 questions: multiple-choice and performance-based', '60 minutes', 'Passing score: 600 on a scale of 100-900', 'Recommended experience: 3-4 years in IT with at least 2 years hands-on cybersecurity; Security+, CySA+ or PenTest+'];
const examTips = ['Domain 2.0 Securing AI Systems is 40% of the exam: study it first', 'Know which framework fits which job: OWASP LLM Top 10, MITRE ATLAS, NIST AI RMF, EU AI Act'];
module.exports = { domains, chapters, examDetails, examTips, objectives };
