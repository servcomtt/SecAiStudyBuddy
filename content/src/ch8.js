'use strict';
// Chapter 8 — AI Governance, Risk, and Compliance (objectives 4.1, 4.2, 4.3). Original text written for this course from the CY0-001 objectives.
module.exports = {
  topics: [
    {
      title: 'Governance Structures: AI Center of Excellence, Policies and Procedures',
      paragraphs: [
        `<strong>AI governance</strong> sets the rules, decision rights and oversight for how an organization chooses, builds, buys and uses AI. Without it, teams adopt tools on their own, data leaks, and nobody owns the risk.`,
        `An <strong>AI Center of Excellence (CoE)</strong> is a central, cross-functional team (technology, security, legal, risk, business) that sets standards, reviews proposed AI uses, shares good practice and keeps an inventory of AI systems.`,
        `<strong>AI policies and procedures</strong> turn principles into rules: acceptable use, which tools are approved, what data may go into prompts, how models are reviewed before release, and how incidents are reported.`,
      ],
      keypoint: 'Governance = who decides and by what rules; a CoE coordinates, policies make it enforceable.',
    },
    {
      title: 'AI-Related Roles',
      paragraphs: [
        `<ul><li><strong>Data scientist</strong>: explores data, designs and trains models.</li><li><strong>Data engineer</strong>: builds the pipelines that collect, clean and deliver data.</li><li><strong>ML engineer</strong>: turns models into reliable production software.</li><li><strong>MLOps engineer</strong>: automates training, testing, deployment and monitoring of models (CI/CD for ML).</li><li><strong>Platform engineer</strong>: runs the infrastructure (compute, GPUs, model serving) the AI runs on.</li><li><strong>AI architect</strong>: designs how AI components fit into the wider system.</li><li><strong>AI security architect</strong>: designs the security controls for AI systems.</li><li><strong>AI governance engineer</strong>: builds governance into tooling and processes (inventories, policy checks, documentation).</li><li><strong>AI risk analyst</strong>: identifies, assesses and tracks AI risks.</li><li><strong>AI auditor</strong>: independently checks that AI systems meet policy, regulation and their own requirements.</li></ul>`,
      ],
      keypoint: 'Builders (data, ML, MLOps, platform), designers (architects) and checkers (risk analyst, auditor) are separate roles.',
    },
    {
      title: 'Responsible AI Principles',
      paragraphs: [
        `<ul><li><strong>Fairness</strong>: similar people get similar outcomes; no unjust bias.</li><li><strong>Reliability and safety</strong>: the system works as intended and fails safely.</li><li><strong>Transparency</strong>: people know when AI is used and how it is used.</li><li><strong>Explainability</strong>: a decision can be explained in terms people understand.</li><li><strong>Privacy and security</strong>: data is protected; <strong>differential privacy</strong> adds calibrated noise so results cannot reveal any one person's data.</li><li><strong>Inclusiveness</strong>: the system works for people of different abilities, languages and backgrounds.</li><li><strong>Accountability</strong>: named people are answerable for the system's outcomes.</li><li><strong>Consistency</strong>: similar inputs give similar outputs over time.</li><li><strong>Awareness training</strong>: staff understand AI's limits, risks and policies.</li></ul>`,
      ],
      keypoint: 'Transparency says AI is used; explainability says why it decided; differential privacy protects individuals in results.',
    },
    {
      title: 'AI Risks and Shadow AI',
      paragraphs: [
        `<ul><li><strong>Introduction of bias</strong>: unfair outcomes from skewed data or design.</li><li><strong>Accidental data leakage</strong>: staff paste confidential data into public AI tools, or a model reveals training data.</li><li><strong>Reputational loss</strong>: a harmful or embarrassing AI output becomes public.</li><li><strong>Model accuracy and performance issues</strong>: wrong answers, hallucinations and drift.</li><li><strong>IP-related risks</strong>: generated output that copies protected work, unclear ownership of AI output, or loss of trade secrets through prompts.</li><li><strong>Autonomous systems risk</strong>: systems that act without human checks can cause harm quickly and at scale.</li></ul>`,
        `<strong>Shadow AI</strong> (a form of shadow IT) is AI used without approval or oversight, such as staff using personal chatbot accounts for work. It bypasses every control above. Answer it with approved alternatives, clear policy, training and discovery tools, not only blocking.`,
      ],
      keypoint: 'Shadow AI bypasses every control; give people an approved tool and a clear policy.',
    },
    {
      title: 'Laws and Standards: EU AI Act, OECD, ISO and NIST AI RMF',
      paragraphs: [
        `The <strong>EU AI Act</strong> regulates AI by risk level: <strong>unacceptable</strong> (banned, such as social scoring by public authorities), <strong>high risk</strong> (for example hiring, credit, critical infrastructure; strict requirements for risk management, data quality, documentation, human oversight and registration), <strong>limited risk</strong> (transparency duties, such as telling users they are talking to a chatbot and labeling deepfakes), and <strong>minimal risk</strong>. It applies to providers and deployers whose AI is used in the EU, wherever they are based.`,
        `The <strong>OECD AI Principles</strong> are international, high-level principles for trustworthy, human-centered AI adopted by many governments. <strong>ISO/IEC AI standards</strong> include ISO/IEC 42001 (an AI management system that can be certified) and ISO/IEC 23894 (AI risk management guidance).`,
        `The <strong>NIST AI Risk Management Framework (AI RMF)</strong> is voluntary guidance organized into four functions: <strong>Govern</strong> (culture, policies, roles), <strong>Map</strong> (context and risks), <strong>Measure</strong> (analyze and track risks) and <strong>Manage</strong> (prioritize and act).`,
      ],
      keypoint: 'EU AI Act: law, by risk tier. NIST AI RMF: Govern, Map, Measure, Manage. ISO 42001: certifiable AI management system.',
    },
    {
      title: 'Corporate Policies, Third Parties and Data Sovereignty',
      paragraphs: [
        `<ul><li><strong>Sanctioned vs. unsanctioned</strong>: list approved AI tools and uses; everything else is unsanctioned.</li><li><strong>Private vs. public models</strong>: private (self-hosted or contractually isolated) models can process sensitive data; public consumer models may keep or train on prompts and should not get confidential data.</li><li><strong>Sensitive data governance</strong>: rules for which data classifications may be used in prompts, fine-tuning and RAG.</li></ul>`,
        `<strong>Third-party compliance evaluations</strong> assess AI vendors before and during use: security questionnaires, independent audit reports and certifications, data-handling and retention terms, model documentation, and the right to audit.`,
        `<strong>Data sovereignty</strong> means data is subject to the laws of the country where it is stored or processed. AI services that process data in another region can break those laws, so choose model regions and contracts accordingly.`,
      ],
      keypoint: 'Approve tools, keep sensitive data on private models, assess vendors, and keep data where the law says it must stay.',
    },
  ],
  scenarios: [
    ['Employees use personal accounts on a public chatbot to summarize customer contracts. What risk is this and what is the response?', 'Shadow AI with accidental data leakage. Provide an approved private tool, publish a policy, train staff and monitor for unsanctioned use.'],
    ['Your company will sell an AI hiring-screening tool to EU customers. Which EU AI Act category likely applies?', 'High risk: expect risk management, data governance, documentation, human oversight and registration requirements.'],
    ['A regulator asks why your model denied a loan. Which responsible AI principle must you be able to meet?', 'Explainability, supported by accountability for the decision.'],
  ],
  labs: [
    {
      type: 'click-match',
      id: 'ch8-lab-roles',
      title: '🎯 Who Does What?',
      instructions: 'Match each responsibility to the AI role.',
      categories: ['Data engineer', 'MLOps engineer', 'AI security architect', 'AI risk analyst', 'AI auditor'],
      items: [
        { text: 'Builds the pipelines that collect and clean training data', category: 'Data engineer' },
        { text: 'Automates model training, testing, deployment and monitoring', category: 'MLOps engineer' },
        { text: 'Designs guardrails, access and encryption for the AI platform', category: 'AI security architect' },
        { text: 'Assesses and tracks the risks of each new AI use case', category: 'AI risk analyst' },
        { text: 'Independently checks compliance with policy and regulation', category: 'AI auditor' },
      ],
    },
    {
      type: 'click-match',
      id: 'ch8-lab-nist',
      title: '🧠 NIST AI RMF Functions',
      instructions: 'Match each activity to the AI RMF function.',
      categories: ['Govern', 'Map', 'Measure', 'Manage'],
      items: [
        { text: 'Assign accountability and publish AI policies', category: 'Govern' },
        { text: 'Describe the system\'s context, users and potential harms', category: 'Map' },
        { text: 'Test and track bias and accuracy metrics', category: 'Measure' },
        { text: 'Prioritize risks and apply treatments', category: 'Manage' },
      ],
    },
  ],
  flashcards: [
    { term: 'AI Center of Excellence', def: 'Cross-functional team that sets AI standards, reviews use cases and shares good practice.' },
    { term: 'MLOps engineer', def: 'Automates the training, testing, deployment and monitoring of models.' },
    { term: 'AI auditor', def: 'Independently checks that AI systems meet policy, regulation and requirements.' },
    { term: 'Explainability', def: 'The ability to explain why an AI system reached a decision.' },
    { term: 'Differential privacy', def: 'Adding calibrated noise so outputs cannot reveal any single person\'s data.' },
    { term: 'Shadow AI', def: 'AI tools or uses adopted without approval or oversight.' },
    { term: 'EU AI Act', def: 'EU law that regulates AI by risk tier: unacceptable, high, limited and minimal.' },
    { term: 'NIST AI RMF', def: 'Voluntary AI risk framework with four functions: Govern, Map, Measure, Manage.' },
    { term: 'ISO/IEC 42001', def: 'Certifiable standard for an AI management system.' },
    { term: 'Data sovereignty', def: 'Data is subject to the laws of the country where it is stored or processed.' },
  ],
  quiz: [
    { q: 'Which group centrally sets AI standards and reviews proposed AI uses?', opts: ['AI Center of Excellence', 'Help desk', 'Red team', 'Data engineers only'], ans: 0, topicIdx: 0, exp: 'The CoE coordinates AI standards and reviews.' },
    { q: 'Which role automates the model release pipeline?', opts: ['AI auditor', 'MLOps engineer', 'AI risk analyst', 'Data scientist'], ans: 1, topicIdx: 1, exp: 'MLOps engineers automate training, testing and deployment.' },
    { q: 'Telling users that they are talking to a chatbot supports which principle?', opts: ['Transparency', 'Consistency', 'Inclusiveness', 'Pruning'], ans: 0, topicIdx: 2, exp: 'Transparency means people know when AI is used.' },
    { q: 'Staff using personal AI accounts for work without approval is:', opts: ['Federated learning', 'Shadow AI', 'Model drift', 'Watermarking'], ans: 1, topicIdx: 3, exp: 'Unapproved AI use is shadow AI.' },
    { q: 'Which are the four NIST AI RMF functions?', opts: ['Plan, Do, Check, Act', 'Govern, Map, Measure, Manage', 'Identify, Protect, Detect, Respond', 'Collect, Prepare, Train, Deploy'], ans: 1, topicIdx: 4, exp: 'Govern, Map, Measure, Manage.' },
  ],
  practice: [
    {
      q: 'A survey finds that 40% of staff paste internal documents into free public chatbots using personal accounts. Which response BEST reduces the risk while keeping productivity?',
      o: ['Block every AI website and take no further action', 'Provide an approved private AI tool, publish an acceptable-use policy, train staff and monitor for unsanctioned use', 'Allow any tool as long as staff delete chats afterward', 'Fine-tune a public model on the internal documents'],
      a: 'B',
      e: 'Shadow AI is best answered with a sanctioned alternative plus policy, training and monitoring; blocking alone pushes use further out of sight.',
      w: { A: 'Blocking alone tends to drive use to personal devices without reducing the need.', C: 'Deleting chats does not undo what the provider already received.', D: 'Training a public model on internal documents would spread the data further.' },
    },
    {
      q: 'A company plans to sell AI software that ranks job applicants to employers in the EU. Under the EU AI Act, how is this system MOST likely classified?',
      o: ['Minimal risk', 'Limited risk', 'High risk', 'Unacceptable risk'],
      a: 'C',
      e: 'AI used in employment decisions such as recruitment is listed as high risk, which brings duties for risk management, data quality, documentation, human oversight and registration.',
      w: { A: 'Minimal risk covers uses like spam filters with no specific duties.', B: 'Limited risk mainly brings transparency duties, such as chatbots disclosing they are AI.', D: 'Unacceptable uses, such as social scoring by public authorities, are banned outright; recruitment tools are regulated, not banned.' },
    },
    {
      q: 'A risk team uses the NIST AI RMF. It has just documented a new model\'s intended users, deployment context and possible harms. Which function was this, and which comes next to quantify those risks?',
      o: ['Govern, then Manage', 'Map, then Measure', 'Measure, then Govern', 'Manage, then Map'],
      a: 'B',
      e: 'Understanding context and potential harms is Map; analyzing and tracking those risks with metrics is Measure.',
      w: { A: 'Govern covers culture, policy and roles, not system context, and Manage comes after measuring.', C: 'Measuring quantifies risk; it was not done yet, and Govern is not the next step for quantification.', D: 'Manage acts on prioritized risks, which requires them to be mapped and measured first.' },
    },
    {
      q: 'A bank must publish aggregate statistics from its AI fraud data without letting anyone work out whether a specific customer is in the data set. Which technique supports this?',
      o: ['Differential privacy', 'Model pruning', 'Data augmentation', 'Prompt templating'],
      a: 'A',
      e: 'Differential privacy adds calibrated noise so published results reveal almost nothing about any single individual.',
      w: { B: 'Pruning reduces model size; it does not protect individuals in statistics.', C: 'Augmentation adds training examples and offers no privacy guarantee.', D: 'Prompt templates control model input, not statistical disclosure.' },
    },
    {
      q: 'Which TWO roles are primarily responsible for independently checking AI systems and tracking AI risk, rather than building them? (Choose two.)',
      o: ['AI auditor', 'ML engineer', 'AI risk analyst', 'Data engineer', 'Platform engineer'],
      a: 'AC',
      e: 'The AI auditor provides independent assurance and the AI risk analyst identifies and tracks risk; the other roles build and run the systems.',
      w: { B: 'ML engineers build production model software.', D: 'Data engineers build data pipelines.', E: 'Platform engineers run the infrastructure.' },
    },
    {
      q: 'A customer complains that an AI model denied their insurance claim. Regulators require the company to tell the customer the main factors behind the decision. Which responsible AI principle is being applied?',
      o: ['Inclusiveness', 'Explainability', 'Consistency', 'Reliability'],
      a: 'B',
      e: 'Explaining which factors led to a specific decision is explainability.',
      w: { A: 'Inclusiveness is about the system working for diverse people.', C: 'Consistency is similar outputs for similar inputs over time.', D: 'Reliability is about working as intended and failing safely.' },
    },
    {
      q: 'A German hospital wants to use a cloud AI service to summarize patient notes. The service processes data in a region outside the EU by default. Which concern should be resolved FIRST?',
      o: ['Data sovereignty and where processing happens', 'Model quantization level', 'The size of the context window', 'Whether outputs are watermarked'],
      a: 'A',
      e: 'Patient data is subject to the laws where it is stored and processed; processing outside the allowed region may be unlawful, so the region and contract must be fixed first.',
      w: { B: 'Quantization affects performance, not legal location.', C: 'Context size is a technical detail that does not address legal exposure.', D: 'Watermarking does not address where data goes.' },
    },
    {
      q: 'Before signing with an AI vendor that will process customer records, which activity BEST supports compliance?',
      o: ['A third-party compliance evaluation: security questionnaire, independent audit reports, data retention terms and right to audit', 'A demonstration of the vendor\'s best output samples', 'Asking the vendor to raise its rate limits', 'Testing the vendor\'s user interface colors'],
      a: 'A',
      e: 'Third-party evaluations check how the vendor protects, retains and uses data, backed by independent evidence and contractual rights.',
      w: { B: 'Output samples show quality, not compliance.', C: 'Rate limits relate to capacity, not compliance.', D: 'Interface design has no compliance value.' },
    },
    {
      q: 'An organization wants an AI governance program that an external body can certify. Which standard fits this goal?',
      o: ['ISO/IEC 42001', 'OWASP LLM Top 10', 'MITRE ATLAS', 'OECD AI Principles'],
      a: 'A',
      e: 'ISO/IEC 42001 specifies an AI management system that organizations can be certified against.',
      w: { B: 'The OWASP list ranks application risks and offers no certification.', C: 'ATLAS is a threat knowledge base.', D: 'The OECD principles are high-level policy principles, not a certifiable management standard.' },
    },
    {
      q: 'An autonomous AI system adjusts prices on an e-commerce site every minute with no human review. A bug sets prices to $0 for two hours. Which risk category does this illustrate, and what control addresses it?',
      o: ['Autonomous systems risk; human oversight with limits and a kill switch', 'IP-related risk; watermarking', 'Data sovereignty; regional hosting', 'Introduction of bias; data balancing'],
      a: 'A',
      e: 'Systems that act without human checks can cause fast, wide harm. Guardrail limits, alerts and the ability for people to stop the system address it.',
      w: { B: 'No intellectual property was copied or lost.', C: 'Where the data lives did not cause the error.', D: 'This is an operational failure, not unfair treatment of a group.' },
    },
    {
      q: 'Marketing publishes AI-generated images that closely copy a well-known artist\'s copyrighted work. Which TWO AI risks does this create? (Choose two.)',
      o: ['IP-related risk', 'Reputational loss', 'Model denial of service', 'Membership inference', 'Data sovereignty'],
      a: 'AB',
      e: 'Output that copies protected work creates intellectual property exposure, and public criticism damages the brand\'s reputation.',
      w: { C: 'Nothing exhausted the model\'s resources.', D: 'No one tested whether a record was in the training data.', E: 'Data location laws are not at issue.' },
    },
    {
      q: 'A corporate policy states that confidential data may be used only with models hosted in the company\'s own cloud tenant, never with consumer chatbots. Which policy concept is this?',
      o: ['Private vs. public models', 'Data augmentation', 'Model pruning', 'Signature matching'],
      a: 'A',
      e: 'Distinguishing private (controlled) models from public consumer models for sensitive data is a core corporate AI policy element.',
      w: { B: 'Augmentation creates training data.', C: 'Pruning shrinks models.', D: 'Signature matching is a detection technique.' },
    },
  ],
};
