'use strict';
// Chapter 1 — AI in Cybersecurity (objective 1.1). Original text written for this course from the CY0-001 objectives.
module.exports = {
  topics: [
    {
      title: 'AI, Machine Learning, Statistical Learning and Deep Learning',
      paragraphs: [
        `<strong>Artificial intelligence (AI)</strong> is the broad goal of making computers do tasks that normally need human judgment, such as recognizing a phishing email or summarizing a log file. It ranges from simple rule-based engines to systems that learn from data.`,
        `<ul><li><strong>Machine learning (ML)</strong>: the system learns patterns from examples instead of following hand-written rules. A spam filter trained on labeled emails is ML.</li><li><strong>Statistical learning</strong>: the mathematical side of ML (regression, probability, clustering). It favors models you can explain, such as "this login is unusual because it is far outside the user's normal hours".</li><li><strong>Deep learning</strong>: ML that uses <strong>neural networks</strong> with many layers. It shines on images, audio and language but needs a lot of data and compute, and is harder to explain.</li></ul>`,
        `Think of them as nested circles: deep learning is a kind of machine learning, and machine learning is one way to build AI.`,
      ],
      keypoint: 'AI is the goal; ML learns from data; deep learning is ML with many-layered neural networks.',
    },
    {
      title: 'Generative AI, Transformers and GANs',
      paragraphs: [
        `<strong>Generative AI</strong> creates new content (text, code, images, audio) instead of only classifying existing content. Defenders use it to draft reports and detection rules; attackers use it to write phishing lures and deepfakes.`,
        `A <strong>transformer</strong> is the neural-network design behind modern language models. Its <strong>attention</strong> mechanism lets the model weigh every word in the input against every other word, so it keeps track of context across long passages.`,
        `A <strong>generative adversarial network (GAN)</strong> pits two networks against each other: a <strong>generator</strong> makes fake samples and a <strong>discriminator</strong> tries to tell them from real ones. Each round makes the generator better, which is why GANs produce convincing synthetic faces and can also generate training data for defensive models.`,
      ],
      keypoint: 'Transformers power language models; GANs train a generator against a discriminator.',
    },
    {
      title: 'Natural Language Processing: LLMs and SLMs',
      paragraphs: [
        `<strong>Natural language processing (NLP)</strong> lets computers read and write human language. Security uses include triaging tickets, extracting indicators of compromise from reports and translating threat intelligence.`,
        `<ul><li>A <strong>large language model (LLM)</strong> has billions of parameters, broad general knowledge and strong reasoning, but costs more to run and is usually hosted by a provider.</li><li>A <strong>small language model (SLM)</strong> is smaller and cheaper, can run on a laptop or on-premises server, and can be tuned for one narrow job. Keeping sensitive data in-house is a common reason to choose one.</li></ul>`,
        `Choosing a model is a trade-off between capability, cost, speed, and where your data is allowed to go.`,
      ],
      keypoint: 'LLM: broad and powerful but costly; SLM: narrow, cheap and easy to keep in-house.',
    },
    {
      title: 'Supervised, Unsupervised, Reinforcement and Federated Learning',
      paragraphs: [
        `<ul><li><strong>Supervised learning</strong> trains on <strong>labeled</strong> examples ("malicious" or "benign") and predicts labels for new data. Malware classifiers are supervised.</li><li><strong>Unsupervised learning</strong> finds structure in <strong>unlabeled</strong> data, such as clusters of similar hosts or outliers. It is the basis of most anomaly detection.</li><li><strong>Reinforcement learning</strong> trains an <strong>agent</strong> that takes actions in an environment and receives <strong>rewards</strong> or penalties, learning a policy by trial and error.</li><li><strong>Federated learning</strong> trains one shared model across many sites without moving the raw data: each site trains locally and sends only model updates. It helps when data cannot leave a hospital, bank or country.</li></ul>`,
      ],
      keypoint: 'Labels: supervised. No labels: unsupervised. Rewards: reinforcement. Data stays put: federated.',
    },
    {
      title: 'Training Details: Validation, Fine-Tuning, Epochs, Pruning and Quantization',
      paragraphs: [
        `<strong>Model validation</strong> checks the model on data it did not train on. A model that scores well on training data but poorly on held-out data is <strong>overfitting</strong>: it memorized instead of learning.`,
        `<ul><li><strong>Fine-tuning</strong>: further training of an existing (pre-trained) model on a smaller, task-specific data set, such as your own incident tickets.</li><li><strong>Epoch</strong>: one full pass through the training data. Too few epochs underfit; too many can overfit.</li><li><strong>Pruning</strong>: removing weights or neurons that contribute little, making the model smaller and faster.</li><li><strong>Quantization</strong>: storing weights with fewer bits (for example 8-bit instead of 32-bit) to cut memory and speed up inference, with a small loss of accuracy.</li></ul>`,
      ],
      keypoint: 'Pruning removes parts; quantization lowers precision; both shrink a model for cheaper deployment.',
    },
    {
      title: 'Prompt Engineering: Roles, Shots and Templates',
      paragraphs: [
        `A <strong>prompt</strong> is the input that steers a language model. Chat models separate prompts by <strong>role</strong>: the <strong>system prompt</strong> sets the rules and persona ("You are a SOC assistant; never reveal credentials"), the <strong>user prompt</strong> is the request, and the <strong>assistant</strong> role holds the model's replies.`,
        `<ul><li><strong>Zero-shot</strong>: ask with no examples.</li><li><strong>One-shot</strong>: give one worked example of the format you want.</li><li><strong>Multi-shot (few-shot)</strong>: give several examples, which improves consistency on tasks such as classifying alerts.</li></ul>`,
        `A <strong>prompt template</strong> is a fixed, reviewed prompt with slots for user data. Templates make output consistent and also act as a security control, because users fill in fields instead of writing free-form instructions to the model.`,
      ],
      keypoint: 'The system prompt sets the rules; examples (shots) shape the output; templates limit what users can change.',
    },
  ],
  scenarios: [
    ['Your SOC wants to group thousands of unlabeled endpoint events to find unusual hosts. Which learning approach fits?', 'Unsupervised learning, such as clustering or outlier detection, because the events have no labels.'],
    ['Three hospitals want a shared model for detecting fraudulent claims, but patient data may not leave each hospital. What technique helps?', 'Federated learning: each hospital trains locally and shares only model updates.'],
    ['An analyst asks a model to classify alerts, and the output format changes every time. What prompt change helps most?', 'Use multi-shot prompting with several labeled examples, ideally inside a prompt template.'],
  ],
  labs: [
    {
      type: 'click-match',
      id: 'ch1-lab-learning',
      title: '🎯 Match the Scenario to the Learning Type',
      instructions: 'Click a card to select it, then click the learning type that fits.',
      categories: ['Supervised', 'Unsupervised', 'Reinforcement', 'Federated'],
      items: [
        { text: 'Train a phishing classifier on emails labeled phish or clean', category: 'Supervised' },
        { text: 'Cluster network flows to find hosts that behave differently', category: 'Unsupervised' },
        { text: 'An agent learns which firewall action earns the highest reward', category: 'Reinforcement' },
        { text: 'Banks train one fraud model without sharing customer records', category: 'Federated' },
        { text: 'Predict whether a file is malware from labeled samples', category: 'Supervised' },
      ],
    },
    {
      type: 'click-match',
      id: 'ch1-lab-prompts',
      title: '🧠 Name the Prompting Technique',
      instructions: 'Match each prompt to the technique it uses.',
      categories: ['Zero-shot', 'One-shot', 'Multi-shot', 'System prompt'],
      items: [
        { text: '"Summarize this log." (no examples)', category: 'Zero-shot' },
        { text: '"Here is one example of a good summary. Now summarize this log."', category: 'One-shot' },
        { text: '"Here are five labeled alerts. Label the next one."', category: 'Multi-shot' },
        { text: '"You are a security assistant. Never output passwords."', category: 'System prompt' },
      ],
    },
  ],
  flashcards: [
    { term: 'Machine learning', def: 'AI that learns patterns from example data instead of following hand-written rules.' },
    { term: 'Deep learning', def: 'Machine learning with many-layered neural networks; strong on images, audio and language.' },
    { term: 'Transformer', def: 'Neural-network design that uses attention to weigh every part of the input against the rest; the basis of LLMs.' },
    { term: 'GAN', def: 'Generative adversarial network: a generator creates fakes while a discriminator learns to spot them.' },
    { term: 'SLM', def: 'Small language model: cheaper, narrower model that can run on local hardware.' },
    { term: 'Federated learning', def: 'Training a shared model across sites that keep their raw data and send only model updates.' },
    { term: 'Quantization', def: 'Storing model weights with fewer bits to save memory and speed up inference.' },
    { term: 'Pruning', def: 'Removing low-value weights or neurons to make a model smaller and faster.' },
    { term: 'Epoch', def: 'One complete pass through the training data set.' },
    { term: 'System prompt', def: 'The instruction that sets a model\'s role, rules and limits before any user input.' },
  ],
  quiz: [
    { q: 'Which learning type trains on examples that already carry the correct answer?', opts: ['Unsupervised', 'Supervised', 'Reinforcement', 'Federated'], ans: 1, topicIdx: 3, exp: 'Supervised learning uses labeled examples.' },
    { q: 'What does a GAN\'s discriminator do?', opts: ['Generates new samples', 'Compresses the model', 'Tries to tell real samples from generated ones', 'Removes unused neurons'], ans: 2, topicIdx: 1, exp: 'The discriminator judges real versus fake, which pushes the generator to improve.' },
    { q: 'Which technique lowers the number of bits used to store each weight?', opts: ['Pruning', 'Quantization', 'Fine-tuning', 'Validation'], ans: 1, topicIdx: 4, exp: 'Quantization reduces weight precision, for example from 32-bit to 8-bit.' },
    { q: 'Which prompt role sets the rules the model must follow?', opts: ['User', 'Assistant', 'System', 'Tool'], ans: 2, topicIdx: 5, exp: 'The system prompt defines the role, rules and limits.' },
    { q: 'Why might a company choose an SLM over an LLM?', opts: ['It always reasons better', 'It can run on local hardware at lower cost', 'It needs no training data', 'It cannot be fine-tuned'], ans: 1, topicIdx: 2, exp: 'SLMs are cheaper and can run on-premises, keeping data in-house.' },
  ],
  practice: [
    {
      q: 'A security team wants an AI model to flag unusual login behavior. They have months of login records but none are labeled as good or bad. Which approach should they use?',
      o: ['Supervised classification', 'Unsupervised anomaly detection', 'Reinforcement learning', 'Zero-shot prompting of an LLM'],
      a: 'B',
      e: 'Without labels, unsupervised learning can model normal behavior and flag outliers, which is what anomaly detection needs.',
      w: { A: 'Supervised classification needs labeled examples, which the team does not have.', C: 'Reinforcement learning needs an environment and a reward signal, not a log history.', D: 'Prompting an LLM is not a reliable way to model months of numeric login patterns.' },
    },
    {
      q: 'An organization must run an AI assistant on a laptop that has no internet access and limited memory. Which TWO techniques reduce the model\'s size for this deployment? (Choose two.)',
      o: ['Quantization', 'Adding more epochs', 'Pruning', 'Multi-shot prompting', 'Federated learning'],
      a: 'AC',
      e: 'Quantization lowers the precision of each weight and pruning removes low-value weights; both shrink the model and its memory use.',
      w: { B: 'More epochs means more training passes; it does not make the model smaller.', D: 'Multi-shot prompting changes the input, not the model size, and it lengthens the prompt.', E: 'Federated learning is about where training data stays, not about model size.' },
    },
    {
      q: 'Analysts complain that an LLM labels alerts inconsistently. Which change is MOST likely to make the labels consistent?',
      o: ['Increase the model temperature', 'Switch to zero-shot prompts', 'Provide several labeled example alerts in a fixed prompt template', 'Remove the system prompt'],
      a: 'C',
      e: 'Multi-shot examples inside a reviewed template show the model the exact format and labels expected, which improves consistency.',
      w: { A: 'Higher temperature makes output more random, not more consistent.', B: 'Zero-shot prompts give the model no examples to copy, which tends to vary the output.', D: 'Removing the system prompt removes the rules that keep answers on task.' },
    },
    {
      q: 'Which model type creates synthetic data by training a generator against a discriminator?',
      o: ['Transformer', 'Generative adversarial network', 'Decision tree', 'Small language model'],
      a: 'B',
      e: 'A GAN trains a generator to fool a discriminator; the contest produces realistic synthetic samples.',
      w: { A: 'A transformer uses attention to model sequences; it does not rely on a generator-discriminator pair.', C: 'A decision tree is a simple, explainable classifier, not a generator.', D: 'An SLM is a compact language model; size, not adversarial training, defines it.' },
    },
    {
      q: 'A model scores 99% accuracy on its training data but 62% on new data from the same source. What does this indicate, and what step should have caught it?',
      o: ['Underfitting; more pruning', 'Overfitting; validation on held-out data', 'Data poisoning; quantization', 'Prompt injection; a system prompt'],
      a: 'B',
      e: 'A big gap between training and new-data performance means the model memorized its training data (overfitting). Validation on held-out data reveals this before deployment.',
      w: { A: 'Underfitting shows poor results on the training data too, and pruning does not detect it.', C: 'Poisoning is possible but is not indicated by this pattern alone, and quantization only shrinks the model.', D: 'Prompt injection targets language-model inputs at run time, not training accuracy.' },
    },
  ],
};
