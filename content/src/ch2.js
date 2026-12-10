'use strict';
// Chapter 2 — Security and the AI Life Cycle (objectives 1.2, 1.3). Original text written for this course from the CY0-001 objectives.
module.exports = {
  topics: [
    {
      title: 'Why Data Security Matters to AI',
      paragraphs: [
        `An AI model is only as trustworthy as the data it learns from and the data it reads at run time. Securing data for AI means more than preventing breaches: it also means keeping data <strong>accurate</strong>, <strong>complete</strong>, <strong>authentic</strong> and <strong>used lawfully</strong>.`,
        `Bad or tampered data produces a model that makes bad decisions, and nobody may notice until it has already blocked real customers or missed real attacks. Data problems are also hard to undo, because the model has already "learned" them and must be retrained.`,
      ],
      keypoint: 'Protect data for confidentiality and for quality: a model inherits every flaw in its data.',
    },
    {
      title: 'Data Processing: Cleansing, Verification, Lineage, Integrity and Provenance',
      paragraphs: [
        `<ul><li><strong>Cleansing</strong>: fix or remove duplicates, errors, missing values and junk records before training.</li><li><strong>Verification</strong>: check that data is what it claims to be (correct format, ranges and labels).</li><li><strong>Integrity</strong>: make sure data has not been changed without authorization, for example with hashes, signatures and write-protected storage.</li><li><strong>Provenance</strong>: where the data came from and whether that source is trustworthy.</li><li><strong>Lineage</strong>: the full journey of the data: every source, copy and transformation on the way to the model.</li></ul>`,
        `Together, lineage and provenance let you answer "which data trained this model?" during an incident, and remove a poisoned source quickly.`,
      ],
      keypoint: 'Provenance = origin and trust; lineage = the whole journey; integrity = no unauthorized change.',
    },
    {
      title: 'Augmentation, Balancing and Data Types',
      paragraphs: [
        `<strong>Augmentation</strong> creates extra training examples from existing ones (rotated images, paraphrased text, synthetic attack traffic). <strong>Balancing</strong> fixes classes that are under-represented, for example when 99.9% of events are benign and the model never learns what an attack looks like.`,
        `<ul><li><strong>Structured</strong> data fits rows and columns with a fixed schema: a database of user accounts.</li><li><strong>Semi-structured</strong> data has tags or keys but no rigid schema: JSON, XML, most logs.</li><li><strong>Unstructured</strong> data has no predefined format: emails, PDFs, images, chat transcripts.</li></ul>`,
        `Unstructured data is the hardest to classify and scrub for sensitive content, so it carries the highest risk of leaking secrets into a model.`,
      ],
      keypoint: 'Balance rare classes so the model sees enough attacks; unstructured data is hardest to clean.',
    },
    {
      title: 'Watermarking and Retrieval-Augmented Generation (RAG)',
      paragraphs: [
        `<strong>Watermarking</strong> embeds a hidden, detectable signal in AI-generated output (or in a model itself) so its origin can be proven later. It helps label AI content, trace leaks and show that a stolen model is yours.`,
        `<strong>Retrieval-augmented generation (RAG)</strong> lets a model answer from your own documents without retraining. Documents are split into chunks and turned into <strong>embeddings</strong> (lists of numbers that capture meaning), which are stored in a <strong>vector store</strong>. At question time the system finds the most similar chunks and adds them to the prompt.`,
        `Security points: the vector store holds sensitive text and needs access control and encryption like any database; retrieval should respect the user's own permissions; and documents must be checked before they are added, because a planted document can steer every answer.`,
      ],
      keypoint: 'RAG = embeddings in a vector store, retrieved into the prompt; secure the store and vet what goes in.',
    },
    {
      title: 'The AI Life Cycle: From Business Case to Deployment',
      paragraphs: [
        `Security belongs at every stage, not just at the end:`,
        `<ul><li><strong>Business use case</strong>: confirm the AI serves a real corporate objective and that its risks are acceptable.</li><li><strong>Data collection</strong>: use trustworthy, authentic, lawfully obtained sources; collect only what is needed.</li><li><strong>Data preparation</strong>: cleanse, label, sanitize and balance in a controlled environment.</li><li><strong>Model development or selection</strong>: build, or choose a pre-trained model from a vetted source with a known supply chain.</li><li><strong>Model evaluation</strong>: test accuracy, bias, robustness and resistance to attacks such as jailbreaks.</li><li><strong>Deployment</strong>: integrate with authentication, authorization, encryption and logging.</li></ul>`,
      ],
      keypoint: 'Each stage has its own controls: a secure deployment cannot fix poisoned data or a bad business case.',
    },
    {
      title: 'Validation, Monitoring, Feedback and Human-Centric Design',
      paragraphs: [
        `<strong>Validation</strong> confirms in production that the deployed model still meets its requirements. <strong>Monitoring and maintenance</strong> watch for errors, incidents and <strong>drift</strong> (accuracy falling as real-world data changes), and trigger retraining. <strong>Feedback and iteration</strong> feed user reports and new data back into the next version.`,
        `<strong>Human-centric AI design</strong> keeps people in charge of decisions that matter:`,
        `<ul><li><strong>Human-in-the-loop</strong>: a person approves each decision before it takes effect, such as blocking an account.</li><li><strong>Human oversight</strong>: people supervise the system and can intervene or shut it down.</li><li><strong>Human validation</strong>: people check the model's outputs or results for accuracy and fairness.</li></ul>`,
      ],
      keypoint: 'High-impact AI decisions need a human: in the loop to approve, in oversight to stop, in validation to check.',
    },
  ],
  scenarios: [
    ['A poisoned web source is found in your training data. What records let you find every model that used it?', 'Data lineage and provenance records, which trace each source and transformation into each model version.'],
    ['Your fraud model has seen 2 million legitimate transactions and only 300 fraudulent ones. What data step helps?', 'Balancing (and possibly augmentation) so the fraud class is well represented in training.'],
    ['A RAG chatbot answers HR questions. An intern can see salary data through it. What is wrong?', 'Retrieval does not respect the user\'s permissions; the vector store needs access controls tied to the user.'],
  ],
  labs: [
    {
      type: 'click-order',
      id: 'ch2-lab-lifecycle',
      title: '🧠 Order the AI Life Cycle',
      instructions: 'Put the life-cycle stages in order, from first to last.',
      items: ['Business use case', 'Data collection', 'Data preparation', 'Model development/selection', 'Model evaluation', 'Deployment', 'Monitoring and maintenance', 'Feedback and iteration'],
      answer: ['Business use case', 'Data collection', 'Data preparation', 'Model development/selection', 'Model evaluation', 'Deployment', 'Monitoring and maintenance', 'Feedback and iteration'],
    },
    {
      type: 'click-match',
      id: 'ch2-lab-datatypes',
      title: '🎯 Structured, Semi-structured or Unstructured?',
      instructions: 'Match each data source to its type.',
      categories: ['Structured', 'Semi-structured', 'Unstructured'],
      items: [
        { text: 'SQL table of employee accounts', category: 'Structured' },
        { text: 'JSON events from a cloud audit log', category: 'Semi-structured' },
        { text: 'Scanned PDF contracts', category: 'Unstructured' },
        { text: 'XML threat-intelligence feed', category: 'Semi-structured' },
        { text: 'Recorded help-desk calls', category: 'Unstructured' },
        { text: 'Spreadsheet of asset inventory with fixed columns', category: 'Structured' },
      ],
    },
  ],
  flashcards: [
    { term: 'Data provenance', def: 'The origin of data and evidence that the source is trustworthy.' },
    { term: 'Data lineage', def: 'The record of data\'s whole journey: sources, copies and transformations into a model.' },
    { term: 'Data cleansing', def: 'Fixing or removing errors, duplicates and missing values before training.' },
    { term: 'Data balancing', def: 'Adjusting the training set so rare classes (such as attacks) are well represented.' },
    { term: 'Data augmentation', def: 'Creating extra training examples by transforming or synthesizing existing data.' },
    { term: 'Semi-structured data', def: 'Data with tags or keys but no rigid schema, such as JSON, XML and logs.' },
    { term: 'Watermarking', def: 'A hidden, detectable signal in AI output or a model that proves its origin.' },
    { term: 'Embedding', def: 'A list of numbers that represents the meaning of text or other data for similarity search.' },
    { term: 'Vector store', def: 'A database that stores embeddings and finds the most similar ones; the core of RAG.' },
    { term: 'Human-in-the-loop', def: 'A design where a person must approve an AI decision before it takes effect.' },
    { term: 'Model drift', def: 'Falling accuracy as real-world data changes away from the training data.' },
  ],
  quiz: [
    { q: 'Which record shows every transformation data went through on its way to a model?', opts: ['Provenance', 'Lineage', 'Watermark', 'Embedding'], ans: 1, topicIdx: 1, exp: 'Lineage tracks the whole journey; provenance is about the origin.' },
    { q: 'Which type of data is a JSON log entry?', opts: ['Structured', 'Semi-structured', 'Unstructured', 'Synthetic'], ans: 1, topicIdx: 2, exp: 'JSON has keys but no fixed schema, so it is semi-structured.' },
    { q: 'In RAG, where are document embeddings stored?', opts: ['In the system prompt', 'In a vector store', 'In the model weights', 'In the audit log'], ans: 1, topicIdx: 3, exp: 'A vector store holds embeddings and finds the closest matches.' },
    { q: 'Which life-cycle stage tests accuracy, bias and jailbreak resistance before release?', opts: ['Data collection', 'Model evaluation', 'Feedback and iteration', 'Business use case'], ans: 1, topicIdx: 4, exp: 'Model evaluation happens before deployment.' },
    { q: 'An analyst must approve each automated account lockout before it happens. What design is this?', opts: ['Human oversight', 'Human-in-the-loop', 'Human validation', 'Federated learning'], ans: 1, topicIdx: 5, exp: 'A person approving each decision is human-in-the-loop.' },
  ],
  practice: [
    {
      q: 'After a model starts misclassifying invoices, investigators need to identify which external data feeds, and which processing steps, were used to train each model version. Which TWO records should the team have maintained? (Choose two.)',
      o: ['Data lineage', 'Data provenance', 'Prompt templates', 'Rate-limit logs', 'Quantization settings'],
      a: 'AB',
      e: 'Provenance identifies the origin and trustworthiness of each feed, and lineage records every transformation and the model versions each feed reached.',
      w: { C: 'Prompt templates control run-time input, not the training history.', D: 'Rate-limit logs show request volumes, not where training data came from.', E: 'Quantization settings describe model compression, not data history.' },
    },
    {
      q: 'A company builds an internal chatbot that answers from policy documents using RAG. Which action BEST reduces the risk that a malicious document changes the chatbot\'s answers?',
      o: ['Increase the number of epochs', 'Vet and approve documents before they are embedded in the vector store', 'Switch to a larger LLM', 'Use zero-shot prompts'],
      a: 'B',
      e: 'RAG answers come from retrieved chunks, so a planted document can steer answers. Checking authenticity and approving content before ingestion stops it at the source.',
      w: { A: 'Epochs relate to training passes; a RAG system retrieves documents at run time without retraining.', C: 'A larger model still trusts whatever text is retrieved into its prompt.', D: 'Prompting style does not stop poisoned content from being retrieved.' },
    },
    {
      q: 'A network-intrusion model was trained on traffic in which only 0.05% of samples were attacks, and it now misses most attacks. Which data-processing step should be applied before retraining?',
      o: ['Watermarking', 'Data balancing', 'Data minimization', 'Pruning'],
      a: 'B',
      e: 'With so few attack samples, the model learns that "benign" is almost always right. Balancing (oversampling attacks, undersampling benign, or adding synthetic attacks) fixes the skew.',
      w: { A: 'Watermarking marks output origin and does nothing for class skew.', C: 'Minimization removes unnecessary data; it would not add attack examples.', D: 'Pruning shrinks a model; it does not fix the training data.' },
    },
    {
      q: 'An AI system automatically suspends user accounts it believes are compromised. Legal requires that no suspension takes effect without a person\'s approval. Which design meets this requirement?',
      o: ['Human oversight', 'Human-in-the-loop', 'Human validation after the fact', 'Feedback and iteration'],
      a: 'B',
      e: 'Human-in-the-loop means a person approves each decision before it takes effect.',
      w: { A: 'Oversight lets people supervise and intervene, but decisions can still take effect without approval.', C: 'Validation after the fact checks results once the suspension already happened.', D: 'Feedback and iteration improve later versions; they do not gate individual decisions.' },
    },
    {
      q: 'Six months after deployment, a phishing classifier\'s accuracy has dropped as attackers changed their lures. Which life-cycle activity should detect this, and what is the problem called?',
      o: ['Data collection; data poisoning', 'Monitoring and maintenance; model drift', 'Business use case; overreliance', 'Deployment; model theft'],
      a: 'B',
      e: 'Accuracy falling as real-world inputs change is model drift; ongoing monitoring catches it and triggers retraining.',
      w: { A: 'Poisoning is deliberate tampering with training data; here the world changed, and collection is an early stage.', C: 'The business case is decided before development and does not measure live accuracy.', D: 'Model theft is copying the model; deployment is not where accuracy is tracked over time.' },
    },
  ],
};
