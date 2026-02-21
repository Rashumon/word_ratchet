# Word Ratchet Wireframe Plan

## 1. Information Architecture
- Primary navigation:
  - Home
  - Learn (Play)
  - Progress
  - Settings
- Secondary context tabs (within Learn):
  - Word Puzzle
  - Audio Recognition
  - Sentence Builder
  - Comprehension

## 2. Global Layout System
- Top bar:
  - App title
  - Active profile
  - Session timer
  - Accessibility quick toggles
- Main content region:
  - Left panel: prompt/instructions
  - Center panel: interactive puzzle/task surface
  - Right panel: hints/progress meter
- Bottom rail:
  - Primary action (Check/Submit/Next)
  - Replay audio
  - Request hint

## 3. Screen Wireframes

## 3.1 Home / Session Launch
### Purpose
Enable quick start and personalized recommended path.

### Components
- Welcome card with current streak.
- "Start Recommended Session" CTA.
- Mode cards for manual mode selection.
- Daily goal indicator.

### Key interactions
- Start button opens first queued challenge.
- Mode card click opens mode intro + level selector.

## 3.2 Mode Intro / Difficulty Selection
### Purpose
Set challenge intensity and support options before play.

### Components
- Difficulty slider (Beginner -> Advanced).
- Optional time pressure toggle.
- Hint intensity selector (High/Medium/Low).
- Preview of round types.

### Key interactions
- "Start" saves temporary mode settings.

## 3.3 Word Puzzle Gameplay
### Purpose
Practice spelling through timed puzzle solving.

### Components
- Audio prompt player (play/slow/replay).
- Letter slots (empty or partially revealed).
- Letter bank tiles.
- Progressive reveal timeline bar.
- Feedback panel (correctness + explanation).

### Key interactions
- Drag/click letters into slots.
- Timeline triggers auto hints at configured intervals.
- Check validates current answer.

### States
- Idle
- Attempting
- Correct
- Incorrect (with targeted hint)

## 3.4 Audio Recognition Gameplay
### Purpose
Map spoken words/phrases to correct text.

### Components
- Audio player with waveform.
- Multiple choice options and optional free-typing field.
- Confidence meter prompt ("How sure are you?").
- Repeat counter indicator.

### Key interactions
- Replay and slow playback.
- Select answer or type response.
- Submit for immediate feedback.

## 3.5 Sentence Builder Gameplay
### Purpose
Train syntax and grammar sequencing.

### Components
- Token bank (word chips).
- Sentence lane with placeholders.
- Grammar hint badge (optional).
- Punctuation assistant toggle.

### Key interactions
- Drag/drop word chips to build sentence.
- Snap validation highlights misplaced segments.

## 3.6 Comprehension Gameplay
### Purpose
Develop paragraph-level understanding.

### Components
- Passage panel (read and optional read-aloud).
- Question card with answer options.
- "Find in passage" contextual hint.
- Progress dots for question set.

### Key interactions
- Read/listen toggle.
- Select answer and submit.
- Request line-reference hint.

## 3.7 Round Result Modal
### Purpose
Provide immediate, constructive feedback.

### Components
- Result headline (Correct / Try Again).
- Why-it's-correct explanation.
- Hint usage and time summary.
- Next action: Retry or Next Round.

## 3.8 Session Summary Screen
### Purpose
Close learning loop and suggest next steps.

### Components
- Accuracy by mode chart.
- Hint dependency trend.
- Personalized recommendation list.
- "Continue Training" CTA.

## 3.9 Progress Dashboard
### Purpose
Show long-term growth and focus areas.

### Components
- Weekly skill trend lines.
- Heatmap of completed content areas.
- Weak skill alerts.
- Mastery milestone timeline.

## 3.10 Settings / Accessibility
### Purpose
Customize experience for ability and comfort.

### Components
- Font settings (including dyslexia-friendly option).
- Text size and line spacing controls.
- Contrast themes.
- Audio speed and voice pack options.
- Input mode settings (touch/keyboard).

## 4. Progressive Reveal Interaction Spec
- Reveal bar visible on gameplay screens.
- Example schedule:
  - 10s: first clue (starting letter or cue icon).
  - 20s: structural clue (syllable split / token grouping).
  - 30s: directional clue (next move/position guidance).
- Manual hint button always available with explicit score impact.

## 5. Responsive Behavior
- Desktop/tablet:
  - Three-column gameplay layout.
- Mobile:
  - Stacked layout (prompt -> puzzle -> hints -> actions).
  - Sticky bottom action bar for submit/replay/hint.

## 6. Accessibility and UX Rules
- Keyboard-first traversal with visible focus states.
- ARIA labels for all interactive controls.
- Color-independent hint encoding (icons + labels).
- Optional reduced motion mode.

## 7. Prototype Priorities
1. Home + session launch.
2. Word Puzzle round with progressive reveal.
3. Audio replay and visual hint toggles.
4. Result modal and session summary card.
