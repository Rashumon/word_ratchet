# Word Ratchet Product Specification

## 1. Product Summary
Word Ratchet is an adaptive literacy learning game that helps users improve spelling, audio recognition, vocabulary, sentence fluency, and reading comprehension. The app uses progressive hinting and time-based puzzle direction reveals so users with different ability levels can succeed without losing challenge.

## 2. Goals
- Improve spelling accuracy and retention through repeated, context-rich practice.
- Improve phoneme-level listening and word recognition from audio cues.
- Support mixed abilities with adaptive difficulty, pacing, and hint intensity.
- Build sentence and comprehension skills beyond isolated word drills.
- Keep motivation high with short rounds, feedback loops, and clear progression.

## 3. Target Users
- Emerging readers (children or adult learners).
- Learners with dyslexia or processing differences needing multimodal support.
- ESL learners improving pronunciation and listening-to-spelling mapping.
- General users seeking vocabulary and comprehension training.

## 4. Core Learning Modes
### 4.1 Word Puzzle Mode
- User hears a word and sees scrambled letters or blank slots.
- User builds/spells the target word.
- Progressive reveal can expose first letter, syllable boundaries, or directional clue.

### 4.2 Audio Recognition Mode
- User hears a spoken word/phrase.
- User selects or types the matching word.
- Optional replay with slowed audio.

### 4.3 Sentence Builder Mode
- User arranges words into a valid sentence.
- Optional grammar and punctuation hints.
- Supports syntax and sequence understanding.

### 4.4 Comprehension Mode
- User reads/listens to a short passage.
- User answers literal and inferential questions.
- Hints can identify key sentence locations.

## 5. Adaptation and Accessibility
### 5.1 Ability Profiles
- Beginner, Intermediate, Advanced defaults.
- Per-skill level tracking (spelling, listening, comprehension).
- Dynamic adjustment based on recent attempts.

### 5.2 Accessibility Supports
- Visual hints: color coding, directional arrows, slot highlighting.
- Audio hints: replay, slow mode, syllable chunk playback.
- Reading supports: dyslexia-friendly font toggle, spacing controls, contrast themes.
- Motor/cognitive supports: larger hit targets, reduced time pressure mode.

### 5.3 Progressive Reveal System
- Puzzle starts with minimal guidance.
- At time thresholds (for example 10s, 20s, 30s), reveal one additional clue.
- Reveal types: letter position, directional path, next likely token, contextual sentence hint.
- Users may manually request a hint with a score penalty.

## 6. Game Mechanics
- Round loop: prompt -> attempt -> feedback -> next challenge.
- Score factors: correctness, speed, hints used, streak.
- Stars or mastery points per skill track.
- Error-aware repetition for missed words/questions.

## 7. Content Framework
- Word sets grouped by grade/band and theme.
- Difficulty dimensions:
  - Word length and phonetic complexity.
  - Sentence complexity.
  - Passage length and question depth.
- Include homophones, near-minimal pairs, and morphology families.

## 8. User Flow
1. User selects profile or continues prior session.
2. App suggests personalized daily path.
3. User plays 3-10 rounds across modes.
4. End-of-session summary shows skill gains and next focus areas.

## 9. Feedback and Assessment
- Immediate feedback on each attempt.
- Explain-why feedback for wrong answers (where applicable).
- Weekly progress snapshots:
  - Accuracy trend
  - Audio recognition score
  - Comprehension score
  - Hint dependency trend

## 10. Data Model (MVP)
- UserProfile: id, age_band, accessibility_prefs.
- SkillState: spelling_level, listening_level, comprehension_level.
- RoundResult: mode, prompt_id, correct, time_to_complete, hints_used.
- ContentItem: type (word/sentence/passage), difficulty_tags, answer_key.

## 11. MVP Scope
- Included:
  - Word Puzzle, Audio Recognition, Sentence Builder.
  - Timed progressive reveal.
  - Basic adaptation by recent accuracy.
  - Session summary dashboard.
- Deferred:
  - Teacher dashboard.
  - Multiplayer/co-op.
  - Advanced analytics exports.

## 12. Success Metrics
- Learning:
  - +20% spelling accuracy after 2 weeks.
  - Reduced hint usage over time for same difficulty band.
- Engagement:
  - 4+ sessions/week median.
  - Session completion rate above 70%.
- Accessibility efficacy:
  - Improved completion for users with accessibility toggles enabled.

## 13. Non-Functional Requirements
- Responsive design for tablet and desktop.
- Keyboard navigable and screen-reader-friendly UI.
- Low-latency audio playback and replay controls.
- Safe content moderation for user-visible text.

## 14. Risks and Mitigations
- Risk: Over-hinting reduces learning effort.
  - Mitigation: adaptive hint cooldown and score tradeoff.
- Risk: Audio quality/device variance affects recognition tasks.
  - Mitigation: multiple voice packs and replay normalization.
- Risk: One-size difficulty frustrates mixed users.
  - Mitigation: per-skill adaptation and optional manual overrides.
