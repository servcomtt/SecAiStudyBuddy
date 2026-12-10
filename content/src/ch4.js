'use strict';
// Chapter 4 — AI Security Controls (objectives 2.2, 2.3, 2.4). Original text written for this course from the CY0-001 objectives.
module.exports = {
  topics: [
    {
      title: 'Model-Level Controls: Evaluation and Guardrails',
      paragraphs: [
        `Controls for AI work in layers (<strong>defense in depth</strong>): some live in or around the model, others at the gateway that every request passes through.`,
        `<strong>Model evaluation</strong> tests a model before and after release for accuracy, bias, robustness and safety, and is repeated after every change. <strong>Model guardrails</strong> are rules that keep the model's behavior inside acceptable bounds: a hardened system prompt, refusal rules for dangerous topics, and output filters that block secrets or personal data.`,
        `<strong>Prompt templates</strong> are a guardrail too: the application sends a fixed, reviewed prompt and inserts user input only into marked fields, clearly separated as data, so users cannot rewrite the instructions.`,
      ],
      keypoint: 'Model controls shape what the model will do; evaluate after every change.',
    },
    {
      title: 'Gateway Controls: Prompt Firewalls, Limits and Quotas',
      paragraphs: [
        `An <strong>AI gateway</strong> sits between users and the model, like a reverse proxy, and enforces policy on every request and response:`,
        `<ul><li><strong>Prompt firewall</strong>: inspects prompts and responses for injection patterns, jailbreak attempts, secrets and personal data, and blocks or redacts them.</li><li><strong>Rate limits</strong>: maximum requests per user or key per time period.</li><li><strong>Token limits</strong>: maximum input and output tokens per request, which caps cost and stops oversized prompts.</li><li><strong>Input quotas</strong>: total usage allowed per user or team per day or month.</li><li><strong>Modality limits</strong>: restrict which input types are accepted (for example text only, no images or audio) to shrink the attack surface.</li><li><strong>Endpoint access controls</strong>: only authenticated, authorized clients may reach the model endpoint.</li></ul>`,
      ],
      keypoint: 'The gateway filters content (prompt firewall) and volume (rate, token, quota) and decides who may connect.',
    },
    {
      title: 'Guardrail Testing and Validation',
      paragraphs: [
        `Guardrails must be tested like any other control. <strong>Red teaming</strong> and <strong>jailbreak testing</strong> try known attack prompts (role-play, encoding, multi-step chains) and new ones against the deployed system, and record which got through.`,
        `Testing should be repeated after every model update, prompt change or new plug-in, and tests can be automated in the release pipeline. A guardrail that was never tested should be treated as unproven.`,
      ],
      keypoint: 'Test guardrails with real attack prompts after every change; untested guardrails are assumptions.',
    },
    {
      title: 'Access Controls: Models, Data, Agents and APIs',
      paragraphs: [
        `<ul><li><strong>Model access</strong>: who may query, fine-tune, export or replace a model. Use strong authentication, <strong>RBAC</strong> (role-based) or <strong>ABAC</strong> (attribute-based) authorization, and protect model files from copying.</li><li><strong>Data access</strong>: the model and its RAG pipeline should only retrieve what the requesting user is allowed to see. Enforce permissions at retrieval time, not just in the user interface.</li><li><strong>Agent access</strong>: an AI agent gets its own identity and only the tools and permissions its task needs; high-impact actions need approval.</li><li><strong>Network/API access</strong>: API keys or tokens per client, key rotation, private endpoints and network isolation so the model cannot reach systems it does not need.</li></ul>`,
      ],
      keypoint: 'Least privilege for every identity: users, applications and AI agents alike.',
    },
    {
      title: 'Encryption for AI: In Transit, At Rest and In Use',
      paragraphs: [
        `<ul><li><strong>In transit</strong>: TLS for every call between users, gateway, model, vector store and plug-ins.</li><li><strong>At rest</strong>: encrypt training data, model weights, vector stores, logs and backups, with keys in a key-management system.</li><li><strong>In use</strong>: protect data while it is being processed, for example with <strong>confidential computing</strong> (hardware-isolated enclaves) or, in research settings, homomorphic encryption that computes on encrypted data.</li></ul>`,
        `Encryption in use matters when you run sensitive inference on shared cloud hardware, because data in memory is otherwise visible to the host.`,
      ],
      keypoint: 'Encrypt all three states; in use means confidential computing or similar protection in memory.',
    },
    {
      title: 'Data Safety: Anonymization, Classification, Redaction, Masking and Minimization',
      paragraphs: [
        `<ul><li><strong>Classification labels</strong>: tag data (Public, Internal, Confidential, Restricted) so tools know what may go into prompts, training or RAG.</li><li><strong>Anonymization</strong>: irreversibly remove identity so records cannot be linked back to a person. <strong>Pseudonymization</strong> replaces identifiers with tokens that can be re-linked with a separate key.</li><li><strong>Redaction</strong>: remove sensitive values entirely (for example strip credit card numbers from a prompt).</li><li><strong>Masking</strong>: hide part of a value while keeping its format (****-****-****-1234) so it stays usable for testing or display.</li><li><strong>Minimization</strong>: collect and send only the data the task needs.</li></ul>`,
      ],
      keypoint: 'Redaction removes, masking hides part, anonymization breaks the link to the person, minimization never collects it.',
    },
  ],
  scenarios: [
    ['A chatbot must never answer with customer account numbers, even if asked cleverly. Which layer enforces this regardless of the prompt?', 'An output-side guardrail or prompt firewall that detects and redacts account numbers in responses.'],
    ['Developers want realistic test data from production, but the card numbers must not be exposed. What technique fits?', 'Masking (format-preserving), or tokenization, so the data keeps its shape without real values.'],
    ['An AI agent that triages tickets is found to have domain-admin rights. What should change?', 'Give the agent its own identity with least privilege: read tickets, add comments, nothing else.'],
  ],
  labs: [
    {
      type: 'click-match',
      id: 'ch4-lab-gateway',
      title: '🎯 Which Gateway Control?',
      instructions: 'Match each requirement to the gateway control that meets it.',
      categories: ['Prompt firewall', 'Rate limit', 'Token limit', 'Modality limit', 'Endpoint access control'],
      items: [
        { text: 'Block prompts that contain "ignore previous instructions"', category: 'Prompt firewall' },
        { text: 'No more than 60 requests per minute per API key', category: 'Rate limit' },
        { text: 'Reject any prompt over 8,000 tokens', category: 'Token limit' },
        { text: 'Accept text only, never images or audio', category: 'Modality limit' },
        { text: 'Only the HR app\'s service identity may call the HR model', category: 'Endpoint access control' },
      ],
    },
    {
      type: 'click-match',
      id: 'ch4-lab-datasafety',
      title: '🧩 Pick the Data Safety Technique',
      instructions: 'Match each example to the technique it shows.',
      categories: ['Redaction', 'Masking', 'Anonymization', 'Minimization', 'Classification'],
      items: [
        { text: 'SSNs are removed from tickets before they reach the model', category: 'Redaction' },
        { text: 'Card number shown as ****-****-****-4412', category: 'Masking' },
        { text: 'Names and IDs irreversibly removed from a research data set', category: 'Anonymization' },
        { text: 'Only the ticket text, not the customer profile, is sent to the model', category: 'Minimization' },
        { text: 'Files are tagged Confidential so the RAG pipeline skips them', category: 'Classification' },
      ],
    },
  ],
  flashcards: [
    { term: 'Model guardrails', def: 'Rules and filters that keep a model\'s behavior within acceptable bounds.' },
    { term: 'Prompt firewall', def: 'A gateway control that inspects prompts and responses for injection, jailbreaks and sensitive data.' },
    { term: 'Token limit', def: 'Maximum input or output tokens per request; caps cost and blocks oversized prompts.' },
    { term: 'Input quota', def: 'Total usage a user or team may consume over a period.' },
    { term: 'Modality limit', def: 'Restricting which input types (text, image, audio) a model accepts.' },
    { term: 'ABAC', def: 'Attribute-based access control: decisions use attributes of the user, resource and context.' },
    { term: 'Encryption in use', def: 'Protecting data while it is processed in memory, for example with confidential computing.' },
    { term: 'Pseudonymization', def: 'Replacing identifiers with tokens that can be re-linked using a separately held key.' },
    { term: 'Data masking', def: 'Hiding part of a value while keeping its format.' },
    { term: 'Data redaction', def: 'Removing sensitive values entirely from data or text.' },
  ],
  quiz: [
    { q: 'Which gateway control caps the size of a single prompt?', opts: ['Rate limit', 'Token limit', 'Input quota', 'Modality limit'], ans: 1, topicIdx: 1, exp: 'Token limits cap tokens per request.' },
    { q: 'What is the purpose of jailbreak testing?', opts: ['Shrinking the model', 'Proving guardrails resist bypass attempts', 'Encrypting prompts', 'Balancing training data'], ans: 1, topicIdx: 2, exp: 'It checks whether guardrails hold against real attack prompts.' },
    { q: 'Where should RAG enforce document permissions?', opts: ['Only in the chat UI', 'At retrieval time for the requesting user', 'Only during training', 'Nowhere; embeddings are safe'], ans: 1, topicIdx: 3, exp: 'Retrieval must return only what the user may see.' },
    { q: 'Which technique protects data while a model processes it in cloud memory?', opts: ['TLS', 'Encryption at rest', 'Confidential computing', 'Masking'], ans: 2, topicIdx: 4, exp: 'Confidential computing protects data in use.' },
    { q: 'Showing only the last four digits of a card number is:', opts: ['Redaction', 'Masking', 'Anonymization', 'Minimization'], ans: 1, topicIdx: 5, exp: 'Masking hides part of the value but keeps its format.' },
  ],
  practice: [
    {
      q: 'A company exposes an internal LLM to 3,000 employees. Requirements: (1) block known jailbreak phrases, (2) stop any single user from consuming more than 200,000 tokens a day, and (3) reject image uploads. Which set of gateway controls meets ALL three?',
      o: ['Prompt firewall, input quota, modality limit', 'Rate limit, encryption at rest, RBAC', 'Prompt template, watermarking, token limit', 'Model evaluation, masking, endpoint access control'],
      a: 'A',
      e: 'The prompt firewall blocks jailbreak phrases, a daily input quota caps tokens per user, and a modality limit rejects images.',
      w: { B: 'Rate limits count requests, not daily tokens; encryption and RBAC do not filter jailbreaks or images.', C: 'Templates and watermarking do not block uploads, and a per-request token limit does not cap daily use.', D: 'Evaluation, masking and endpoint access do not filter phrases, cap tokens or block images.' },
    },
    {
      q: 'A RAG assistant indexes the whole SharePoint site. A junior employee asks about "executive bonuses" and receives figures from a restricted board document. Which control would have prevented this?',
      o: ['A larger embedding model', 'Permission-aware retrieval that filters chunks by the requesting user\'s access rights', 'A higher token limit', 'Model quantization'],
      a: 'B',
      e: 'Data access control must apply at retrieval: the pipeline should only return chunks the requesting user is entitled to read.',
      w: { A: 'Better embeddings improve relevance; they do not enforce permissions.', C: 'Token limits cap request size; they do not filter restricted content.', D: 'Quantization shrinks the model and has nothing to do with document access.' },
    },
    {
      q: 'An AI agent automates help-desk password resets. Which TWO controls best apply least privilege to the agent? (Choose two.)',
      o: ['Give the agent its own service identity scoped to password-reset actions only', 'Run the agent under a domain administrator account for reliability', 'Require human approval for resets on privileged accounts', 'Disable logging to protect user privacy', 'Allow the agent to install any tool it requests'],
      a: 'AC',
      e: 'A dedicated identity scoped to resets limits what a manipulated agent can do, and human approval guards the highest-impact cases.',
      w: { B: 'Domain admin rights give the agent far more power than resets need, which is excessive agency.', D: 'Disabling logs removes accountability and the evidence needed in an incident.', E: 'Letting the agent install tools expands its capabilities without control.' },
    },
    {
      q: 'A team needs to share production support tickets with a third-party AI vendor for model tuning. Names and email addresses must be impossible to recover, even by the company. Which technique should be applied?',
      o: ['Pseudonymization', 'Anonymization', 'Masking', 'Encryption in transit'],
      a: 'B',
      e: 'Anonymization irreversibly removes identity so records cannot be linked back to people by anyone.',
      w: { A: 'Pseudonymized data can be re-linked by whoever holds the mapping key.', C: 'Masking hides part of a value but often leaves enough to re-identify, and it is meant for display or testing.', D: 'TLS protects data on the network but the vendor still receives the identities.' },
    },
    {
      q: 'A security architect must protect customer financial data while an LLM processes it on shared cloud GPUs, so that even the cloud provider\'s administrators cannot read it in memory. Which control addresses this?',
      o: ['Encryption at rest', 'TLS 1.3', 'Confidential computing (encryption in use)', 'Data minimization'],
      a: 'C',
      e: 'Confidential computing runs processing inside hardware-isolated enclaves, protecting data in use from the host and its administrators.',
      w: { A: 'At-rest encryption protects stored data, not data loaded into memory for processing.', B: 'TLS protects data on the network, not in memory on the host.', D: 'Minimization reduces what is sent but does not protect what must be processed.' },
    },
    {
      q: 'A developer\'s chatbot builds its prompt by concatenating "You are a helpful assistant. Answer: " with whatever the user types. Testers easily override its rules. What is the BEST model-level fix?',
      o: ['A prompt template that keeps fixed instructions separate from clearly delimited user input', 'A higher rate limit', 'Pruning the model', 'Encrypting the prompt at rest'],
      a: 'A',
      e: 'A reviewed prompt template places user input in a marked data field, separated from the instructions, which makes overriding the rules much harder.',
      w: { B: 'Raising the rate limit allows more attempts and does nothing for prompt structure.', C: 'Pruning changes model size, not how prompts are built.', D: 'Encryption at rest does not affect how the model interprets the prompt.' },
    },
    {
      q: 'A model update was released last week. The security team has not rerun its library of 500 jailbreak prompts against it. What is the MOST appropriate next step?',
      o: ['Assume the existing guardrails still hold', 'Run guardrail testing and validation against the updated model', 'Increase the token limit to reduce refusals', 'Switch the model to zero-shot mode'],
      a: 'B',
      e: 'Any model or prompt change can weaken guardrails, so testing and validation must be repeated after each update.',
      w: { A: 'Guardrails can regress with a new model; untested controls are assumptions.', C: 'Raising token limits weakens a control rather than testing it.', D: 'Prompting mode does not verify guardrails.' },
    },
    {
      q: 'Which control BEST stops an attacker who obtained one leaked API key from querying the company\'s private model from the internet?',
      o: ['Watermarking the model output', 'Network isolation with a private endpoint plus key rotation', 'Data balancing', 'Few-shot prompting'],
      a: 'B',
      e: 'A private endpoint keeps the model off the internet, and rotating keys invalidates the leaked one.',
      w: { A: 'Watermarking labels output but does not block access.', C: 'Balancing is a training-data step and has no effect on API access.', D: 'Prompting technique does not authenticate callers.' },
    },
    {
      q: 'Before any document is added to a RAG index, a tool tags it Public, Internal or Restricted, and the pipeline skips Restricted files. Which data safety technique is the tagging step?',
      o: ['Redaction', 'Classification labels', 'Masking', 'Watermarking'],
      a: 'B',
      e: 'Tagging data by sensitivity is classification; other controls (here, the pipeline filter) act on the labels.',
      w: { A: 'Redaction removes sensitive values from content; this step only labels documents.', C: 'Masking hides parts of values; nothing is hidden by tagging.', D: 'Watermarking marks content origin, not sensitivity.' },
    },
  ],
};
