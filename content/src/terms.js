'use strict';
// Terminology groups (one per domain), built from the chapter flashcards. Shown on the Terminology page and in search.
module.exports = [
 {
  "id": "tg1",
  "label": "1.0 Basic AI Concepts Related to Cybersecurity",
  "badge": "1.0",
  "color": "#1765cc",
  "bg": "rgba(26,115,232,0.12)",
  "terms": [
   {
    "name": "Data augmentation",
    "def": "Creating extra training examples by transforming or synthesizing existing data."
   },
   {
    "name": "Data balancing",
    "def": "Adjusting the training set so rare classes (such as attacks) are well represented."
   },
   {
    "name": "Data cleansing",
    "def": "Fixing or removing errors, duplicates and missing values before training."
   },
   {
    "name": "Data lineage",
    "def": "The record of data's whole journey: sources, copies and transformations into a model."
   },
   {
    "name": "Data provenance",
    "def": "The origin of data and evidence that the source is trustworthy."
   },
   {
    "name": "Deep learning",
    "def": "Machine learning with many-layered neural networks; strong on images, audio and language."
   },
   {
    "name": "Embedding",
    "def": "A list of numbers that represents the meaning of text or other data for similarity search."
   },
   {
    "name": "Epoch",
    "def": "One complete pass through the training data set."
   },
   {
    "name": "Federated learning",
    "def": "Training a shared model across sites that keep their raw data and send only model updates."
   },
   {
    "name": "GAN",
    "def": "Generative adversarial network: a generator creates fakes while a discriminator learns to spot them."
   },
   {
    "name": "Human-in-the-loop",
    "def": "A design where a person must approve an AI decision before it takes effect."
   },
   {
    "name": "Machine learning",
    "def": "AI that learns patterns from example data instead of following hand-written rules."
   },
   {
    "name": "Model drift",
    "def": "Falling accuracy as real-world data changes away from the training data."
   },
   {
    "name": "Pruning",
    "def": "Removing low-value weights or neurons to make a model smaller and faster."
   },
   {
    "name": "Quantization",
    "def": "Storing model weights with fewer bits to save memory and speed up inference."
   },
   {
    "name": "Semi-structured data",
    "def": "Data with tags or keys but no rigid schema, such as JSON, XML and logs."
   },
   {
    "name": "SLM",
    "def": "Small language model: cheaper, narrower model that can run on local hardware."
   },
   {
    "name": "System prompt",
    "def": "The instruction that sets a model's role, rules and limits before any user input."
   },
   {
    "name": "Transformer",
    "def": "Neural-network design that uses attention to weigh every part of the input against the rest; the basis of LLMs."
   },
   {
    "name": "Vector store",
    "def": "A database that stores embeddings and finds the most similar ones; the core of RAG."
   },
   {
    "name": "Watermarking",
    "def": "A hidden, detectable signal in AI output or a model that proves its origin."
   }
  ]
 },
 {
  "id": "tg2",
  "label": "2.0 Securing AI Systems",
  "badge": "2.0",
  "color": "#1e7b34",
  "bg": "rgba(52,168,83,0.12)",
  "terms": [
   {
    "name": "ABAC",
    "def": "Attribute-based access control: decisions use attributes of the user, resource and context."
   },
   {
    "name": "AI cost monitoring",
    "def": "Tracking spend on prompts, responses, processing and storage, with budget alerts."
   },
   {
    "name": "Audit trail",
    "def": "A record of who did what and when, such as prompt or model changes."
   },
   {
    "name": "Backdoor (trojan)",
    "def": "Hidden model behavior that activates only when a secret trigger appears in the input."
   },
   {
    "name": "Data masking",
    "def": "Hiding part of a value while keeping its format."
   },
   {
    "name": "Data redaction",
    "def": "Removing sensitive values entirely from data or text."
   },
   {
    "name": "Encryption in use",
    "def": "Protecting data while it is processed in memory, for example with confidential computing."
   },
   {
    "name": "Excessive agency",
    "def": "An AI agent with more permissions, tools or autonomy than its task requires."
   },
   {
    "name": "Hallucination",
    "def": "Confident model output that is false or unsupported."
   },
   {
    "name": "Immutable logs",
    "def": "Append-only or write-once logs that cannot be altered, preserving evidence."
   },
   {
    "name": "Indirect prompt injection",
    "def": "Hidden instructions in content the model reads (web page, email, document) that hijack its behavior."
   },
   {
    "name": "Input quota",
    "def": "Total usage a user or team may consume over a period."
   },
   {
    "name": "Insecure output handling",
    "def": "Passing model output to other systems without validation, enabling XSS or injection."
   },
   {
    "name": "Jailbreaking",
    "def": "Prompt manipulation that bypasses a model's safety rules, often with role-play or chained prompts."
   },
   {
    "name": "Log sanitization",
    "def": "Removing or masking secrets and personal data before logs are stored or shared."
   },
   {
    "name": "Membership inference",
    "def": "Determining whether a specific record was part of a model's training data."
   },
   {
    "name": "MITRE ATLAS",
    "def": "Knowledge base of adversary tactics and techniques against AI systems, modeled on ATT&CK."
   },
   {
    "name": "Modality limit",
    "def": "Restricting which input types (text, image, audio) a model accepts."
   },
   {
    "name": "Model guardrails",
    "def": "Rules and filters that keep a model's behavior within acceptable bounds."
   },
   {
    "name": "Model inversion",
    "def": "Reconstructing sensitive training data by analyzing a model's outputs."
   },
   {
    "name": "Model theft",
    "def": "Copying a model's weights or behavior, often by mass querying to train a look-alike."
   },
   {
    "name": "Overreliance",
    "def": "Trusting AI output without verification, so errors and hallucinations spread."
   },
   {
    "name": "OWASP LLM Top 10",
    "def": "List of the most critical security risks in applications built on large language models."
   },
   {
    "name": "Prompt firewall",
    "def": "A gateway control that inspects prompts and responses for injection, jailbreaks and sensitive data."
   },
   {
    "name": "Prompt monitoring",
    "def": "Capturing and reviewing model inputs (queries) and outputs (responses)."
   },
   {
    "name": "Pseudonymization",
    "def": "Replacing identifiers with tokens that can be re-linked using a separately held key."
   },
   {
    "name": "Rate monitoring",
    "def": "Tracking request volumes per user, key and endpoint to spot abuse."
   },
   {
    "name": "Response confidence level",
    "def": "A model's estimate of how likely its answer is correct; low values can trigger human review."
   },
   {
    "name": "Token limit",
    "def": "Maximum input or output tokens per request; caps cost and blocks oversized prompts."
   }
  ]
 },
 {
  "id": "tg3",
  "label": "3.0 AI-assisted Security",
  "badge": "3.0",
  "color": "#8a6800",
  "bg": "rgba(251,188,4,0.12)",
  "terms": [
   {
    "name": "Adversarial example",
    "def": "Input with small deliberate changes that makes a model misclassify it."
   },
   {
    "name": "AI agent",
    "def": "An AI system that plans and performs multi-step tasks using tools."
   },
   {
    "name": "Anomaly detection",
    "def": "Learning normal behavior and flagging deviations, catching attacks without signatures."
   },
   {
    "name": "Attack vector discovery",
    "def": "Finding weaknesses an attack can use, increasingly automated with AI."
   },
   {
    "name": "Automated data correlation",
    "def": "AI joining scattered data sources into a detailed profile of a target."
   },
   {
    "name": "Automated rollback",
    "def": "Returning to the last good version automatically when checks fail after a release."
   },
   {
    "name": "Deepfake",
    "def": "AI-generated or altered audio, video or images that appear real."
   },
   {
    "name": "Disinformation",
    "def": "False content created and spread deliberately to deceive."
   },
   {
    "name": "IDE plug-in",
    "def": "An AI assistant inside the development environment that suggests code and flags insecure patterns."
   },
   {
    "name": "Low-code/no-code",
    "def": "Building automations with visual tools or plain-language requests instead of writing code."
   },
   {
    "name": "MCP",
    "def": "Model Context Protocol: an open standard for connecting AI assistants to tools and data sources."
   },
   {
    "name": "Misinformation",
    "def": "False content shared without intent to deceive."
   },
   {
    "name": "Model testing",
    "def": "Pipeline tests that check a model still meets accuracy and safety thresholds."
   },
   {
    "name": "Obfuscation",
    "def": "Hiding malicious code or intent, for example by AI-driven rewriting of malware."
   },
   {
    "name": "Out-of-band verification",
    "def": "Confirming a request through a separate, known channel such as a call-back number."
   },
   {
    "name": "Regression testing",
    "def": "Re-running tests to prove that a change did not break existing behavior."
   },
   {
    "name": "Software composition analysis",
    "def": "Scanning open-source dependencies for known vulnerabilities and license issues."
   }
  ]
 },
 {
  "id": "tg4",
  "label": "4.0 AI Governance, Risk, and Compliance",
  "badge": "4.0",
  "color": "#c5221f",
  "bg": "rgba(234,67,53,0.12)",
  "terms": [
   {
    "name": "AI auditor",
    "def": "Independently checks that AI systems meet policy, regulation and requirements."
   },
   {
    "name": "AI Center of Excellence",
    "def": "Cross-functional team that sets AI standards, reviews use cases and shares good practice."
   },
   {
    "name": "Data sovereignty",
    "def": "Data is subject to the laws of the country where it is stored or processed."
   },
   {
    "name": "Differential privacy",
    "def": "Adding calibrated noise so outputs cannot reveal any single person's data."
   },
   {
    "name": "EU AI Act",
    "def": "EU law that regulates AI by risk tier: unacceptable, high, limited and minimal."
   },
   {
    "name": "Explainability",
    "def": "The ability to explain why an AI system reached a decision."
   },
   {
    "name": "ISO/IEC 42001",
    "def": "Certifiable standard for an AI management system."
   },
   {
    "name": "MLOps engineer",
    "def": "Automates the training, testing, deployment and monitoring of models."
   },
   {
    "name": "NIST AI RMF",
    "def": "Voluntary AI risk framework with four functions: Govern, Map, Measure, Manage."
   },
   {
    "name": "Shadow AI",
    "def": "AI tools or uses adopted without approval or oversight."
   }
  ]
 }
];
