-- =============================================================
-- Study Buddy — Seed Data
-- Works with both PostgreSQL and SQLite.
-- Run AFTER schema creation.
--
-- Provides:
--   • 1 admin user     (admin@studybuddy.local / password)
--   • 1 demo student   (student@studybuddy.local / password)
--   • 1 course         from course.config.js (content block below is generated)
--   • 1 module per chapter, 1 lab record per lab activity (generated)
--   • 2 enrollments    both demo users enrolled in the course
--   • 2 entitlements   student gets access to all labs
--
-- IMPORTANT: Replace password hashes before production use.
-- Hashes below are bcrypt rounds=10 of "password" (the well-known
-- sample hash; it is NOT "changeme123"). server.js refuses to start in production
-- while these accounts exist.
-- Generate fresh hashes:  node -e "require('bcryptjs').hash('yourpassword',10).then(console.log)"
-- =============================================================


-- =============================================================
-- USERS
-- =============================================================

INSERT INTO users (id, email, display_name, password_hash, role, is_active, settings_json)
VALUES
  (
    'u-admin-0000-0000-000000000001',
    'admin@studybuddy.local',
    'Study Buddy Admin',
    '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', -- password
    'admin',
    1,
    '{}'
  ),
  (
    'u-demo-0000-0000-000000000002',
    'student@studybuddy.local',
    'Demo Student',
    '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', -- password
    'student',
    1,
    '{"fontSize":"15","fontFamily":"system","lineHeight":"1.6","theme":"default","reduceMotion":"0","boldText":"0","underlineLinks":"0"}'
  );


-- =============================================================
-- COURSES
-- =============================================================

-- @@BEGIN content@@
INSERT INTO courses (id, slug, exam_code, title, description, vendor, version, chapter_count, passing_score, is_active)
VALUES (
  'c-secaiplus-000-000000000001',
  'secaiplus',
  'CY0-001',
  'CompTIA SecAI+',
  'Validates the skills to secure AI systems and use AI to strengthen security: AI concepts for cybersecurity, securing AI systems, AI-assisted security, and AI governance, risk and compliance.',
  'CompTIA',
  'CY0-001',
  8,
  70.00,
  1
);

INSERT INTO modules (id, course_id, slug, title, sort_order, topic_count, flashcard_count, quiz_question_count, is_active)
VALUES
  ('m-ch1-0000-0000-000000000001', 'c-secaiplus-000-000000000001', 'ch1', 'AI in Cybersecurity', 1, 6, 10, 5, 1),
  ('m-ch2-0000-0000-000000000002', 'c-secaiplus-000-000000000001', 'ch2', 'Security and the AI Life Cycle', 2, 6, 11, 5, 1),
  ('m-ch3-0000-0000-000000000003', 'c-secaiplus-000-000000000001', 'ch3', 'AI Threats and Attacks', 3, 6, 11, 5, 1),
  ('m-ch4-0000-0000-000000000004', 'c-secaiplus-000-000000000001', 'ch4', 'AI Security Controls', 4, 6, 10, 5, 1),
  ('m-ch5-0000-0000-000000000005', 'c-secaiplus-000-000000000001', 'ch5', 'AI Monitoring and Auditing', 5, 6, 8, 5, 1),
  ('m-ch6-0000-0000-000000000006', 'c-secaiplus-000-000000000001', 'ch6', 'AI-Enhanced Attacks', 6, 5, 8, 5, 1),
  ('m-ch7-0000-0000-000000000007', 'c-secaiplus-000-000000000001', 'ch7', 'Enabling Security with AI', 7, 5, 9, 5, 1),
  ('m-ch8-0000-0000-000000000008', 'c-secaiplus-000-000000000001', 'ch8', 'AI Governance, Risk, and Compliance', 8, 6, 10, 5, 1);

INSERT INTO labs (id, module_id, activity_id, title, lab_type, instructions, max_score, passing_score, sort_order, is_active)
VALUES
  ('l-ch1-01', 'm-ch1-0000-0000-000000000001', 'ch1-lab-learning', 'Match the Scenario to the Learning Type', 'click-match', 'Click a card to select it, then click the learning type that fits.', 100, 70, 1, 1),
  ('l-ch1-02', 'm-ch1-0000-0000-000000000001', 'ch1-lab-prompts', 'Name the Prompting Technique', 'click-match', 'Match each prompt to the technique it uses.', 100, 70, 2, 1),
  ('l-ch2-01', 'm-ch2-0000-0000-000000000002', 'ch2-lab-lifecycle', 'Order the AI Life Cycle', 'click-order', 'Put the life-cycle stages in order, from first to last.', 100, 70, 1, 1),
  ('l-ch2-02', 'm-ch2-0000-0000-000000000002', 'ch2-lab-datatypes', 'Structured, Semi-structured or Unstructured?', 'click-match', 'Match each data source to its type.', 100, 70, 2, 1),
  ('l-ch3-01', 'm-ch3-0000-0000-000000000003', 'ch3-lab-resources', 'Pick the Threat-Modeling Resource', 'click-match', 'Match each need to the resource that serves it best.', 100, 70, 1, 1),
  ('l-ch3-02', 'm-ch3-0000-0000-000000000003', 'ch3-lab-controls', 'Match the Attack to a Compensating Control', 'click-match', 'Choose the control that best answers each attack.', 100, 70, 2, 1),
  ('l-ch4-01', 'm-ch4-0000-0000-000000000004', 'ch4-lab-gateway', 'Which Gateway Control?', 'click-match', 'Match each requirement to the gateway control that meets it.', 100, 70, 1, 1),
  ('l-ch4-02', 'm-ch4-0000-0000-000000000004', 'ch4-lab-datasafety', 'Pick the Data Safety Technique', 'click-match', 'Match each example to the technique it shows.', 100, 70, 2, 1),
  ('l-ch5-01', 'm-ch5-0000-0000-000000000005', 'ch5-lab-signal', 'What Does the Signal Suggest?', 'click-match', 'Match each monitoring signal to its most likely cause.', 100, 70, 1, 1),
  ('l-ch5-02', 'm-ch5-0000-0000-000000000005', 'ch5-lab-audit', 'Order an AI Audit', 'click-order', 'Put the audit steps in a sensible order.', 100, 70, 2, 1),
  ('l-ch6-01', 'm-ch6-0000-0000-000000000006', 'ch6-lab-attacks', 'Name the AI-Enhanced Attack', 'click-match', 'Match each description to the attack technique.', 100, 70, 1, 1),
  ('l-ch6-02', 'm-ch6-0000-0000-000000000006', 'ch6-lab-defenses', 'Pick the Defense', 'click-match', 'Match each threat to the defense that best counters it.', 100, 70, 2, 1),
  ('l-ch7-01', 'm-ch7-0000-0000-000000000007', 'ch7-lab-usecases', 'Match the Task to the AI Use Case', 'click-match', 'Match each task to its AI use case.', 100, 70, 1, 1),
  ('l-ch7-02', 'm-ch7-0000-0000-000000000007', 'ch7-lab-pipeline', 'Order a Secure CI/CD Pipeline', 'click-order', 'Put the pipeline steps in a sensible order.', 100, 70, 2, 1),
  ('l-ch8-01', 'm-ch8-0000-0000-000000000008', 'ch8-lab-roles', 'Who Does What?', 'click-match', 'Match each responsibility to the AI role.', 100, 70, 1, 1),
  ('l-ch8-02', 'm-ch8-0000-0000-000000000008', 'ch8-lab-nist', 'NIST AI RMF Functions', 'click-match', 'Match each activity to the AI RMF function.', 100, 70, 2, 1);

INSERT INTO course_enrollments (id, user_id, course_id, enrolled_by, is_active)
VALUES
  ('e-admin-sx-0000000000001', 'u-admin-0000-0000-000000000001', 'c-secaiplus-000-000000000001', 'u-admin-0000-0000-000000000001', 1),
  ('e-demo-sx-00000000000001', 'u-demo-0000-0000-000000000002',  'c-secaiplus-000-000000000001', 'u-admin-0000-0000-000000000001', 1);

INSERT INTO user_lab_entitlements (id, user_id, lab_id, granted_by)
SELECT 'ent-demo-' || l.id, 'u-demo-0000-0000-000000000002', l.id, 'u-admin-0000-0000-000000000001'
FROM labs l
WHERE l.module_id IN ('m-ch1-0000-0000-000000000001', 'm-ch2-0000-0000-000000000002', 'm-ch3-0000-0000-000000000003', 'm-ch4-0000-0000-000000000004', 'm-ch5-0000-0000-000000000005', 'm-ch6-0000-0000-000000000006', 'm-ch7-0000-0000-000000000007', 'm-ch8-0000-0000-000000000008');
-- @@END content@@
