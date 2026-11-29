// Ask First: unofficial concept for Omi by Hardy Wang.
// Everything here is made up sample data. Nothing is sent anywhere.

const $ = id => document.getElementById(id);

const conversation = [
  { who: 'Sam', at: '2:58 PM', said: 'Can you get me the slides before next week’s meeting?' },
  { who: 'You', at: '2:58 PM', said: 'Yeah, I’ll send you the deck by Friday.' },
  { who: 'Sam', at: '2:59 PM', said: 'Perfect. And bring a printed poster draft on Wednesday.' },
  { who: 'You', at: '3:00 PM', said: 'Got it. Let’s find 30 minutes next week to go over it with Priya.' },
  { who: 'Sam', at: '3:00 PM', said: 'Sounds good, I’ll tell her.' },
];

// The to-dos Omi would find in that conversation.
// "line" is the index of the line each one came from.
const suggestions = [
  { title: 'Send Sam the deck by Friday', due: 'Friday', line: 1 },
  { title: 'Print the poster draft for Wednesday', due: 'Wednesday', line: 2 },
  { title: 'Find 30 min with Priya next week', due: 'Next week', line: 3 },
];

const existingTasks = ['Email Ms. Carter about the lab form', 'Order filament for the case'];

const screens = ['listen', 'processing', 'lock', 'review', 'done', 'tasks'];

let mode = 'concept'; // 'concept' = with Ask First, 'today' = how Omi works now
let current = 'listen';
let cardIndex = 0;
let answers = [];
let lineTimer = null;
let clockTimer = null;
let seconds = 0;
let toastTimer = null;

function escapeHtml(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(text).replace(/[&<>"']/g, c => map[c]);
}

function phoneClock(secs) {
  if (secs < 60) return '2:58';
  if (secs < 120) return '2:59';
  return '3:00';
}

function showScreen(name) {
  current = name;
  screens.forEach(s => $('screen-' + s).classList.toggle('on', s === name));
  $('clock').textContent = name === 'listen' ? phoneClock(seconds) : '3:01';
  updateSteps();
}

// Highlight the step in the side notes that matches the current screen.
function updateSteps() {
  const conceptSteps = { listen: 1, processing: 2, lock: 3, review: answers.length ? 5 : 4, done: 6, tasks: 6 };
  const todaySteps = { listen: 1, processing: 2, tasks: 3 };
  const list = mode === 'concept' ? $('stepsConcept') : $('stepsToday');
  const step = (mode === 'concept' ? conceptSteps : todaySteps)[current] || 1;
  [...list.children].forEach((li, i) => {
    li.classList.toggle('on', i + 1 === step);
    li.classList.toggle('past', i + 1 < step);
  });
}

function startListening() {
  clearInterval(lineTimer);
  clearInterval(clockTimer);
  seconds = 0;
  $('timer').textContent = '0:00';

  $('transcript').innerHTML = conversation.map(line =>
    `<div class="line">
      <div class="speaker"><span>${escapeHtml(line.who)}</span><span>${escapeHtml(line.at)}</span></div>
      <div class="said">${escapeHtml(line.said)}</div>
    </div>`
  ).join('');

  // Show one line of the conversation about every second.
  const lines = [...$('transcript').children];
  let shown = 0;
  const showNext = () => {
    if (shown < lines.length) lines[shown++].classList.add('on');
  };
  showNext();
  lineTimer = setInterval(showNext, 1100);

  // The call timer runs fast so a 3 minute call fits in a few seconds.
  clockTimer = setInterval(() => {
    seconds += 9;
    const m = Math.floor(seconds / 60);
    const s = String(seconds % 60).padStart(2, '0');
    $('timer').textContent = `${m}:${s}`;
    if (current === 'listen') $('clock').textContent = phoneClock(seconds);
  }, 400);

  showScreen('listen');
}

function finish() {
  clearInterval(lineTimer);
  clearInterval(clockTimer);
  [...$('transcript').children].forEach(el => el.classList.add('on'));
  showScreen('processing');

  setTimeout(() => {
    if (current !== 'processing') return;
    if (mode === 'concept') {
      showScreen('lock');
      setTimeout(() => $('notification').classList.add('on'), 450);
    } else {
      renderTasks(true);
      showScreen('tasks');
    }
  }, 1500);
}

function openReview() {
  cardIndex = 0;
  answers = [];
  buildCards();
  showScreen('review');
}

function buildCards() {
  $('deck').innerHTML = suggestions.map((item, i) => {
    const source = conversation[item.line];
    // Show the line the to-do came from, plus one line before and after.
    const nearby = [item.line - 1, item.line, item.line + 1]
      .filter(j => j >= 0 && j < conversation.length)
      .map(j => `<div class="${j === item.line ? 'match' : ''}">
          <small>${escapeHtml(conversation[j].who)}, ${escapeHtml(conversation[j].at)}</small>${escapeHtml(conversation[j].said)}
        </div>`)
      .join('');

    return `<article class="card" data-i="${i}">
      <div class="card-meta"><span>Task</span><span>Due ${escapeHtml(item.due)}</span></div>
      <div class="card-title">${escapeHtml(item.title)}</div>
      <div class="quote">“${escapeHtml(source.said)}”<b>${escapeHtml(source.who)}, ${escapeHtml(source.at)}</b></div>
      <button type="button" class="show-more">Show conversation</button>
      <div class="context">${nearby}</div>
      <div class="expires">Expires in 2 days if you don’t answer</div>
      <span class="stamp add">ADD</span>
      <span class="stamp dismiss">DISMISS</span>
    </article>`;
  }).join('');

  $('deck').querySelectorAll('.show-more').forEach(btn =>
    btn.addEventListener('click', e => {
      e.stopPropagation();
      toggleContext();
    })
  );
  $('deck').querySelectorAll('.card').forEach(enableSwipe);
  layoutCards();
}

// The current card sits on top, the next one peeks out behind it.
function layoutCards() {
  $('deck').querySelectorAll('.card').forEach(card => {
    const i = Number(card.dataset.i);
    card.style.transform = '';
    card.classList.toggle('hidden', i < cardIndex || i > cardIndex + 1);
    card.classList.toggle('behind', i === cardIndex + 1);
    card.style.zIndex = 10 - i;
  });
  $('count').textContent = `${Math.min(cardIndex + 1, suggestions.length)} of ${suggestions.length}`;
  [...$('progress').children].forEach((bar, i) => {
    bar.className = i < cardIndex ? 'done' : i === cardIndex ? 'current' : '';
  });
  updateSteps();
}

function toggleContext() {
  const card = $('deck').querySelector(`.card[data-i="${cardIndex}"]`);
  if (!card) return;
  const context = card.querySelector('.context');
  context.classList.toggle('on');
  card.querySelector('.show-more').textContent =
    context.classList.contains('on') ? 'Hide conversation' : 'Show conversation';
}

function showToast(text) {
  $('toastText').textContent = text;
  $('toast').classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').classList.remove('on'), 1400);
}

function answer(add) {
  if (current !== 'review' || cardIndex >= suggestions.length) return;

  const card = $('deck').querySelector(`.card[data-i="${cardIndex}"]`);
  card.style.transform = `translateX(${add ? 520 : -520}px) rotate(${add ? 14 : -14}deg)`;
  card.style.opacity = '0';

  answers.push(add);
  if (add) showToast('Added 1 task to your list');
  cardIndex++;

  if (cardIndex < suggestions.length) {
    setTimeout(layoutCards, 60);
  } else {
    setTimeout(() => {
      const added = answers.filter(Boolean).length;
      $('doneText').textContent = `${added} added, ${answers.length - added} dismissed`;
      showScreen('done');
    }, add ? 520 : 360);
  }
}

// Drag the top card past 90px to add (right) or dismiss (left).
function enableSwipe(card) {
  let startX = null;
  let dx = 0;

  card.addEventListener('pointerdown', e => {
    if (Number(card.dataset.i) !== cardIndex || e.target.closest('button')) return;
    startX = e.clientX;
    dx = 0;
    card.style.transition = 'none';
    card.setPointerCapture(e.pointerId);
  });

  card.addEventListener('pointermove', e => {
    if (startX === null) return;
    // The phone is scaled, so divide by the scale to move the card with the finger.
    const scale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--s')) || 1;
    dx = (e.clientX - startX) / scale;
    card.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)`;
    card.querySelector('.stamp.add').style.opacity = Math.max(0, Math.min(1, dx / 90));
    card.querySelector('.stamp.dismiss').style.opacity = Math.max(0, Math.min(1, -dx / 90));
  });

  const release = () => {
    if (startX === null) return;
    startX = null;
    card.style.transition = '';
    card.querySelectorAll('.stamp').forEach(s => (s.style.opacity = 0));
    if (dx > 90) answer(true);
    else if (dx < -90) answer(false);
    else card.style.transform = '';
  };
  card.addEventListener('pointerup', release);
  card.addEventListener('pointercancel', release);
}

// fromToday: in "Omi today" every to-do is saved automatically,
// and the Review section only holds a suggestion from the Mac app.
function renderTasks(fromToday) {
  const added = fromToday ? suggestions : suggestions.filter((_, i) => answers[i]);

  const macSuggestion = fromToday
    ? `<div class="pending">
        <div class="title3" style="margin:6px 2px 8px">Review</div>
        <div class="pending-row">
          <div class="task-name">Reply to the design feedback thread</div>
          <div class="from">From your Mac</div>
          <div class="pending-buttons">
            <button type="button" class="obtn secondary compact" data-pending>Add Task</button>
            <button type="button" class="obtn plain compact" data-pending>Dismiss</button>
          </div>
        </div>
      </div>`
    : '';

  const todayRows = existingTasks.map(name =>
    `<div class="task"><span class="checkbox"></span><div><div class="task-name">${escapeHtml(name)}</div></div></div>`
  ).join('');

  const laterRows = added.map(item =>
    `<div class="task new"><span class="checkbox"></span><div>
      <div class="task-name">${escapeHtml(item.title)}</div>
      <div class="task-source">${fromToday ? 'Saved automatically from call with Sam' : 'You added this from call with Sam'}</div>
    </div></div>`
  ).join('');

  $('taskList').innerHTML = `${macSuggestion}<div class="group">Today</div>${todayRows}<div class="group">Later</div>${laterRows}`;

  $('taskList').querySelectorAll('[data-pending]').forEach(btn =>
    btn.addEventListener('click', () => {
      btn.closest('.pending').remove();
      showToast('Added 1 task to your list');
    })
  );
}

function restart() {
  $('notification').classList.remove('on');
  cardIndex = 0;
  answers = [];
  startListening();
}

function setMode(newMode) {
  mode = newMode;
  document.body.dataset.mode = newMode;
  $('modeConcept').setAttribute('aria-pressed', newMode === 'concept');
  $('modeToday').setAttribute('aria-pressed', newMode === 'today');
  restart();
}

// Scale the phone so the whole thing fits on screen.
function fitPhone() {
  const spaceAbove = window.innerWidth < 900 ? 40 : 150;
  const height = window.innerHeight - spaceAbove;
  const width = window.innerWidth - 32;
  const scale = Math.max(0.55, Math.min(1, height / 812, width / 393));
  document.documentElement.style.setProperty('--s', scale.toFixed(3));
}

$('finish').addEventListener('click', finish);
$('notification').addEventListener('click', openReview);
$('add').addEventListener('click', () => answer(true));
$('dismiss').addEventListener('click', () => answer(false));
$('later').addEventListener('click', () => { renderTasks(false); showScreen('tasks'); });
$('viewTasks').addEventListener('click', () => { renderTasks(false); showScreen('tasks'); });
$('restart').addEventListener('click', restart);
$('modeConcept').addEventListener('click', () => setMode('concept'));
$('modeToday').addEventListener('click', () => setMode('today'));

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') answer(true);
  if (e.key === 'ArrowLeft') answer(false);
});
window.addEventListener('resize', fitPhone);

fitPhone();
startListening();
