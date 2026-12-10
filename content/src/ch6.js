'use strict';
// Chapter 6 — AI-Enhanced Attacks (objective 3.2). Original text written for this course from the CY0-001 objectives.
module.exports = {
  topics: [
    {
      title: 'Deepfakes: Impersonation, Misinformation and Disinformation',
      paragraphs: [
        `A <strong>deepfake</strong> is AI-generated or AI-altered audio, video or images that look real. Attackers use them for <strong>impersonation</strong>: a cloned voice of the CFO calling finance to approve a transfer, or a fake video call with "executives".`,
        `<strong>Misinformation</strong> is false content spread without intent to deceive (someone shares a fake photo believing it). <strong>Disinformation</strong> is false content created and spread on purpose to deceive, such as a fake image of an explosion meant to move markets.`,
        `<strong>Defenses:</strong> out-of-band verification (call back on a known number), approval workflows for payments, code words for urgent requests, content provenance and watermark checks, and awareness training that includes deepfake examples.`,
      ],
      keypoint: 'Verify urgent requests through a second, known channel; voice and video are no longer proof of identity.',
    },
    {
      title: 'Adversarial Networks and Evasion',
      paragraphs: [
        `Attackers use <strong>adversarial</strong> techniques against defensive AI. A GAN can generate malware variants, phishing pages or network traffic that a detection model scores as benign. <strong>Adversarial examples</strong> are inputs with small, deliberate changes that make a model misclassify them.`,
        `<strong>Defenses:</strong> train detectors with adversarial examples (adversarial training), combine AI detection with signatures and behavior rules, and monitor for detection rates that suddenly drop.`,
      ],
      keypoint: 'Attackers train against your detectors; layer AI detection with other methods.',
    },
    {
      title: 'AI-Powered Reconnaissance and Automated Data Correlation',
      paragraphs: [
        `<strong>Reconnaissance</strong> is gathering information about a target before attacking. AI speeds it up: it scrapes social media, job postings, code repositories and leaked data, and summarizes the organization's people, technologies and likely weak points.`,
        `<strong>Automated data correlation</strong> joins scattered facts (a leaked email list, an org chart on a networking site, a breached password set) into a profile that a human would take weeks to build.`,
        `<strong>Defenses:</strong> limit what the organization publishes, monitor for leaked credentials, and run your own OSINT reviews to see what attackers see.`,
      ],
      keypoint: 'AI turns public scraps into a detailed target profile; reduce what you expose.',
    },
    {
      title: 'Social Engineering and Obfuscation',
      paragraphs: [
        `Generative AI removes the classic warning signs of phishing: messages now have perfect grammar, match the company's tone, and are personalized for each target at scale. Chatbots can hold convincing, real-time conversations in any language.`,
        `<strong>Obfuscation</strong> hides malicious intent or code. AI can rewrite malware so each copy looks different (polymorphism), rephrase phishing text to slip past filters, or disguise prompts to get around guardrails.`,
        `<strong>Defenses:</strong> behavior-based detection rather than spelling checks, email authentication (SPF, DKIM, DMARC), phishing-resistant MFA, and training that focuses on the request (urgency, money, credentials) rather than on typos.`,
      ],
      keypoint: 'Do not rely on bad grammar to spot phishing; judge the request and use phishing-resistant MFA.',
    },
    {
      title: 'Automated Attack Generation',
      paragraphs: [
        `AI can generate attacks faster than people:`,
        `<ul><li><strong>Attack vector discovery</strong>: scanning code, configurations and exposed services to find weaknesses.</li><li><strong>Payloads</strong>: writing exploit code and tailoring it to the target.</li><li><strong>Malware</strong>: writing or mutating malicious code, including new variants that evade signatures.</li><li><strong>Honeypots</strong>: attackers may use AI to spot defenders' decoys, while defenders use AI to make honeypots more convincing.</li><li><strong>DDoS</strong>: coordinating botnets and adapting traffic patterns in real time to evade mitigation.</li></ul>`,
        `The result is more attacks, faster, by less-skilled actors. <strong>Defenses:</strong> fast patching, attack-surface management, behavior-based detection and automated response that matches the attacker's speed.`,
      ],
      keypoint: 'AI lowers the skill and time needed to attack; defenders need speed and behavior-based detection.',
    },
  ],
  scenarios: [
    ['An accounts-payable clerk gets a video call from the "CEO" asking for an urgent wire to a new vendor. What should policy require?', 'Out-of-band verification through a known number and a second approver before any new-payee transfer.'],
    ['Phishing reports dropped, but compromises rose. The new lures have flawless grammar. What should change in training and controls?', 'Teach users to judge the request, not the spelling, and deploy phishing-resistant MFA and email authentication.'],
    ['Your malware detector\'s catch rate fell sharply after attackers started releasing many slightly different variants. What technique are they likely using, and how do you respond?', 'AI-driven obfuscation/adversarial variants. Use adversarial training, behavior-based detection and layered controls.'],
  ],
  labs: [
    {
      type: 'click-match',
      id: 'ch6-lab-attacks',
      title: '🎯 Name the AI-Enhanced Attack',
      instructions: 'Match each description to the attack technique.',
      categories: ['Impersonation', 'Disinformation', 'Reconnaissance', 'Obfuscation', 'Automated attack generation'],
      items: [
        { text: 'A cloned voice of the CFO requests a payment', category: 'Impersonation' },
        { text: 'A fake image is spread on purpose to move a stock price', category: 'Disinformation' },
        { text: 'AI scrapes job ads and profiles to map the target\'s tech stack', category: 'Reconnaissance' },
        { text: 'Malware is rewritten so every copy has a different signature', category: 'Obfuscation' },
        { text: 'An AI tool finds a vulnerable service and writes a working exploit', category: 'Automated attack generation' },
      ],
    },
    {
      type: 'click-match',
      id: 'ch6-lab-defenses',
      title: '🛡️ Pick the Defense',
      instructions: 'Match each threat to the defense that best counters it.',
      categories: ['Out-of-band verification', 'Phishing-resistant MFA', 'Adversarial training', 'Reduce public exposure'],
      items: [
        { text: 'Deepfake video call asking for a transfer', category: 'Out-of-band verification' },
        { text: 'Perfectly written credential-phishing emails', category: 'Phishing-resistant MFA' },
        { text: 'GAN-generated malware that evades the AI detector', category: 'Adversarial training' },
        { text: 'AI-driven reconnaissance from social media and job posts', category: 'Reduce public exposure' },
      ],
    },
  ],
  flashcards: [
    { term: 'Deepfake', def: 'AI-generated or altered audio, video or images that appear real.' },
    { term: 'Misinformation', def: 'False content shared without intent to deceive.' },
    { term: 'Disinformation', def: 'False content created and spread deliberately to deceive.' },
    { term: 'Adversarial example', def: 'Input with small deliberate changes that makes a model misclassify it.' },
    { term: 'Automated data correlation', def: 'AI joining scattered data sources into a detailed profile of a target.' },
    { term: 'Obfuscation', def: 'Hiding malicious code or intent, for example by AI-driven rewriting of malware.' },
    { term: 'Out-of-band verification', def: 'Confirming a request through a separate, known channel such as a call-back number.' },
    { term: 'Attack vector discovery', def: 'Finding weaknesses an attack can use, increasingly automated with AI.' },
  ],
  quiz: [
    { q: 'False content spread deliberately to deceive is:', opts: ['Misinformation', 'Disinformation', 'Hallucination', 'Watermarking'], ans: 1, topicIdx: 0, exp: 'Intent to deceive makes it disinformation.' },
    { q: 'Which defense best counters a deepfake voice request for a payment?', opts: ['Spell-checking the email', 'Out-of-band verification', 'Higher token limits', 'Quantization'], ans: 1, topicIdx: 0, exp: 'Verify through a separate, known channel.' },
    { q: 'What makes AI-generated phishing harder to spot?', opts: ['It is always longer', 'It has no spelling or grammar mistakes and is personalized', 'It uses only images', 'It never contains links'], ans: 1, topicIdx: 3, exp: 'Clean, personalized text removes classic warning signs.' },
    { q: 'Inputs slightly altered to make a model misclassify them are:', opts: ['Embeddings', 'Adversarial examples', 'Prompt templates', 'Epochs'], ans: 1, topicIdx: 1, exp: 'Adversarial examples exploit model weaknesses.' },
    { q: 'AI joining leaked data, org charts and social profiles into a target dossier is:', opts: ['Automated data correlation', 'Data balancing', 'Model pruning', 'Federated learning'], ans: 0, topicIdx: 2, exp: 'Correlation combines scattered data into a profile.' },
  ],
  practice: [
    {
      q: 'A finance clerk receives a video call in which the CEO and CFO appear and ask for an urgent $250,000 transfer to a new supplier. Which control would MOST reliably stop this fraud?',
      o: ['Requiring that the clerk recognize the executives\' faces', 'A policy requiring call-back verification on a known number and dual approval for new payees', 'Blocking all video-conferencing software', 'Running a spell-checker on meeting invites'],
      a: 'B',
      e: 'Deepfakes defeat recognition of faces and voices. Out-of-band verification and dual approval for new payees break the attack regardless of how real the call looks.',
      w: { A: 'Deepfake video is designed to pass visual recognition.', C: 'Blocking video tools is impractical and the attack could move to phone calls.', D: 'Spelling has nothing to do with a live deepfake call.' },
    },
    {
      q: 'Security awareness training still teaches users to look for spelling mistakes in phishing. Phishing success rates have risen since attackers adopted generative AI. Which TWO changes are MOST effective? (Choose two.)',
      o: ['Train users to judge the request (urgency, credentials, money) instead of the writing quality', 'Deploy phishing-resistant MFA such as FIDO2 security keys', 'Teach users to trust messages with perfect grammar', 'Disable email filtering to reduce false positives', 'Ban all external email'],
      a: 'AB',
      e: 'AI-written lures have no spelling clues, so training must focus on what is being asked. Phishing-resistant MFA protects accounts even when a user is fooled.',
      w: { C: 'Perfect grammar is now normal for phishing, so it is no sign of trust.', D: 'Removing filtering lets more phishing through.', E: 'Banning external email is unworkable for most businesses.' },
    },
    {
      q: 'A threat report notes that a group used AI to combine a breached customer list, public LinkedIn org charts and GitHub commits into personalized attacks on developers. Which AI-enhanced technique does this describe?',
      o: ['Model inversion', 'Automated data correlation', 'Data balancing', 'Watermarking'],
      a: 'B',
      e: 'Joining several data sources into a detailed target profile is automated data correlation, a reconnaissance accelerator.',
      w: { A: 'Model inversion extracts training data from a model; no model was attacked here.', C: 'Balancing is a training-data preparation step.', D: 'Watermarking marks content origin and is a defensive tool.' },
    },
    {
      q: 'A doctored image of a disaster spreads online. Some users share it believing it is real; the original creator made it to cause panic. How should the creator\'s and the sharers\' content be classified?',
      o: ['Both are disinformation', 'The creator\'s is disinformation; the sharers\' is misinformation', 'Both are misinformation', 'The creator\'s is misinformation; the sharers\' is disinformation'],
      a: 'B',
      e: 'Disinformation is created to deceive on purpose; people who spread it believing it is true are spreading misinformation.',
      w: { A: 'The sharers had no intent to deceive, so their content is misinformation.', C: 'The creator intended to deceive, which makes it disinformation.', D: 'This reverses the definitions: intent to deceive belongs to the creator.' },
    },
    {
      q: 'Attackers train a generative model against a copy of a vendor\'s AI malware detector until it produces samples the detector scores as benign. What should the defender add?',
      o: ['Adversarial training plus layered behavior-based detection', 'A larger token limit', 'A shorter log retention period', 'Zero-shot prompting'],
      a: 'A',
      e: 'Adversarial networks target a single model\'s blind spots. Training the detector on adversarial samples and layering it with behavior and signature controls reduces the gap.',
      w: { B: 'Token limits apply to language-model prompts, not malware detection.', C: 'Shorter retention removes evidence and does not improve detection.', D: 'Prompting style is unrelated to malware classifiers.' },
    },
    {
      q: 'A small criminal group with limited skills begins launching exploits against new vulnerabilities within hours of their disclosure. Analysts suspect AI tools that find exposed services and write the exploit code. Which defensive priority BEST matches this threat?',
      o: ['Faster patching and attack-surface management', 'Longer change-approval cycles', 'Removing MFA to simplify access', 'Relying only on annual penetration tests'],
      a: 'A',
      e: 'Automated attack generation shrinks the time between disclosure and exploitation. Knowing what is exposed and patching quickly reduce the window.',
      w: { B: 'Slower changes lengthen exposure when attackers move faster.', C: 'Removing MFA makes compromise easier.', D: 'Annual tests are far too infrequent against hours-long exploit cycles.' },
    },
    {
      q: 'A security team notices that each captured copy of a malware family has a different file hash and rearranged code, though the behavior is identical. Which AI-enabled technique is the attacker using, and which detection approach still works?',
      o: ['Obfuscation (polymorphism); behavior-based detection', 'Reconnaissance; file-hash blocklists', 'Disinformation; watermark checks', 'Model theft; rate limiting'],
      a: 'A',
      e: 'Rewriting code so every copy looks different is obfuscation. Hash signatures fail, but detection based on what the code does still catches it.',
      w: { B: 'Hash blocklists are exactly what changing hashes defeat, and this is not reconnaissance.', C: 'This is malware, not false information, and watermarks are not used in malware.', D: 'No model is being copied.' },
    },
  ],
};
