const tabs = document.querySelectorAll('.tab');
const panels = {
  home: document.getElementById('homePanel'),
  learn: document.getElementById('learnPanel'),
  progress: document.getElementById('progressPanel'),
  settings: document.getElementById('settingsPanel'),
};

const modeCopy = {
  word: {
    label: 'Word Puzzle',
    title: 'Listen and spell the word',
    text: 'Target word category: weather. Use the audio cue and slot hints.',
  },
  audio: {
    label: 'Audio Recognition',
    title: 'Hear and identify the correct word',
    text: 'Listen to the spoken word and choose the matching spelling.',
  },
  sentence: {
    label: 'Sentence Builder',
    title: 'Arrange tokens into a complete sentence',
    text: 'Build the sentence in correct order with punctuation awareness.',
  },
  comprehension: {
    label: 'Comprehension',
    title: 'Read and answer for meaning',
    text: 'Use passage clues to answer literal and inferential questions.',
  },
};

const answerWord = 'RAINBOW';
let chosenLetters = [];
let availableLetters = shuffle(answerWord.split(''));
let elapsed = 0;
let timer = null;
let score = 0;
let streak = 0;
let hintsUsed = 0;
let reducedMotion = false;

const slotRow = document.getElementById('slotRow');
const letterBank = document.getElementById('letterBank');
const revealFill = document.getElementById('revealFill');
const timeElapsed = document.getElementById('timeElapsed');
const revealStage = document.getElementById('revealStage');
const feedback = document.getElementById('feedback');
const hintListItems = [...document.querySelectorAll('#hintList li')];
const scoreValue = document.getElementById('scoreValue');
const streakValue = document.getElementById('streakValue');
const hintCountValue = document.getElementById('hintCountValue');
const modeLabel = document.getElementById('modeLabel');
const promptTitle = document.getElementById('promptTitle');
const promptText = document.getElementById('promptText');
const modeSelect = document.getElementById('modeSelect');
const visualHintsToggle = document.getElementById('visualHintsToggle');

setupNavigation();
setupInteractions();
renderRound();
startTimer();

function setupNavigation() {
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((item) => item.classList.remove('is-active'));
      tab.classList.add('is-active');
      Object.values(panels).forEach((panel) => panel.classList.add('hidden'));
      panels[tab.dataset.tab].classList.remove('hidden');
    });
  });

  document.getElementById('startSessionBtn').addEventListener('click', () => {
    activateTab('learn');
  });

  document.querySelectorAll('.mode-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      modeSelect.value = btn.dataset.mode;
      updateModeCopy();
      activateTab('learn');
    });
  });
}

function setupInteractions() {
  document.getElementById('playAudioBtn').addEventListener('click', () => {
    setAudioStatus('Playing audio cue: "rainbow"');
  });

  document.getElementById('slowAudioBtn').addEventListener('click', () => {
    setAudioStatus('Playing slowed audio cue: "r-a-i-n-b-o-w"');
  });

  document.getElementById('requestHintBtn').addEventListener('click', () => {
    hintsUsed += 1;
    score = Math.max(0, score - 5);
    hintCountValue.textContent = hintsUsed;
    scoreValue.textContent = score;

    if (chosenLetters.length < answerWord.length) {
      chosenLetters.push(answerWord[chosenLetters.length]);
    }

    feedback.className = 'feedback';
    feedback.textContent = 'Hint applied: next letter suggested with score penalty.';
    renderRound();
  });

  document.getElementById('checkBtn').addEventListener('click', () => {
    const current = chosenLetters.join('');
    if (current === answerWord) {
      const timeBonus = Math.max(0, 30 - elapsed);
      score += 10 + timeBonus;
      streak += 1;
      feedback.className = 'feedback ok';
      feedback.textContent = `Correct. +${10 + timeBonus} points. Great audio-to-spelling mapping.`;
    } else {
      streak = 0;
      feedback.className = 'feedback bad';
      feedback.textContent = 'Not yet. Try replaying audio and using syllable cues.';
    }

    scoreValue.textContent = score;
    streakValue.textContent = streak;
  });

  document.getElementById('nextBtn').addEventListener('click', resetRound);

  modeSelect.addEventListener('change', updateModeCopy);

  visualHintsToggle.addEventListener('change', renderRound);

  document.getElementById('reduceMotionBtn').addEventListener('click', (event) => {
    reducedMotion = !reducedMotion;
    event.currentTarget.setAttribute('aria-pressed', String(reducedMotion));
    event.currentTarget.textContent = `Reduced Motion: ${reducedMotion ? 'On' : 'Off'}`;
    revealFill.style.transition = reducedMotion ? 'none' : 'width 250ms ease';
  });
}

function renderRound() {
  renderSlots();
  renderLetterBank();
  updateReveal();
}

function renderSlots() {
  slotRow.innerHTML = '';
  const hintsOn = visualHintsToggle.checked;

  for (let i = 0; i < answerWord.length; i += 1) {
    const slot = document.createElement('div');
    slot.className = 'slot';

    const autoReveal = revealLevel() >= 1 && i === 0;
    const typed = chosenLetters[i];

    if (typed) {
      slot.textContent = typed;
      slot.classList.add('revealed');
    } else if (hintsOn && autoReveal) {
      slot.textContent = answerWord[0];
      slot.classList.add('revealed');
    } else {
      slot.textContent = '';
    }

    slotRow.appendChild(slot);
  }
}

function renderLetterBank() {
  letterBank.innerHTML = '';
  availableLetters.forEach((letter, index) => {
    const button = document.createElement('button');
    button.className = 'letter';
    button.textContent = letter;
    button.addEventListener('click', () => {
      if (chosenLetters.length >= answerWord.length) return;
      chosenLetters.push(letter);
      availableLetters.splice(index, 1);
      renderRound();
    });
    letterBank.appendChild(button);
  });
}

function updateReveal() {
  const capped = Math.min(elapsed, 30);
  const pct = (capped / 30) * 100;

  revealFill.style.width = `${pct}%`;
  timeElapsed.textContent = `${elapsed}s`;
  document.querySelector('.reveal-track').setAttribute('aria-valuenow', String(capped));

  const level = revealLevel();
  revealStage.textContent = level === 0 ? 'None' : level === 1 ? 'Stage 1' : level === 2 ? 'Stage 2' : 'Stage 3';

  hintListItems.forEach((item) => {
    const threshold = Number(item.dataset.threshold);
    item.classList.toggle('active', elapsed >= threshold);
  });
}

function revealLevel() {
  if (elapsed >= 30) return 3;
  if (elapsed >= 20) return 2;
  if (elapsed >= 10) return 1;
  return 0;
}

function startTimer() {
  clearInterval(timer);
  timer = setInterval(() => {
    const timePressure = document.getElementById('timePressureToggle').checked;
    elapsed += timePressure ? 1 : 0;
    updateReveal();

    if (elapsed >= 30) {
      feedback.className = 'feedback';
      feedback.textContent = 'Final reveal active: direction cue points left-to-right through slots.';
    }
  }, 1000);
}

function resetRound() {
  elapsed = 0;
  chosenLetters = [];
  availableLetters = shuffle(answerWord.split(''));
  feedback.className = 'feedback';
  feedback.textContent = 'New round loaded. Listen first, then build the word.';
  setAudioStatus('Audio ready');
  renderRound();
}

function updateModeCopy() {
  const mode = modeSelect.value;
  const copy = modeCopy[mode];
  modeLabel.textContent = copy.label;
  promptTitle.textContent = copy.title;
  promptText.textContent = copy.text;
}

function setAudioStatus(text) {
  document.getElementById('audioStatus').textContent = text;
}

function activateTab(name) {
  tabs.forEach((item) => item.classList.toggle('is-active', item.dataset.tab === name));
  Object.entries(panels).forEach(([key, panel]) => {
    panel.classList.toggle('hidden', key !== name);
  });
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
