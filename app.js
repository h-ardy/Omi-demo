// A concept for Omi by Hardy Wang.
// Everything here is made-up sample data. Nothing is sent anywhere.

const $ = id => document.getElementById(id);

const ICON = {
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 004 0"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 002 2h10a2 2 0 002-2v-6"/></svg>',
  done: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#1c1c1e" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  chev: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7l1.5 1.5L8 6M4 14l1.5 1.5L8 13M11 7.5h9M11 14.5h9"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h12a2 2 0 012 2v6a2 2 0 01-2 2H9l-4 3v-3H4a2 2 0 01-2-2V7a2 2 0 012-2z"/><path d="M20 9a2 2 0 012 2v5a2 2 0 01-2 2h-1v3l-3-3"/></svg>',
  voice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M17 6a4 4 0 010 6M20 3.5a8 8 0 010 11"/></svg>',
  pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4-1 11-11-3-3L5 16z"/></svg>',
  note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>',
  flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"/></svg>',
  gearbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="12" rx="2"/><path d="M8 7V5h8v2M7 13h4M15 13h2"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
};

// The made-up conversation the scene acts out.
const script = [
  { who: 'Sam', at: '2:58 PM', said: 'Can you get me the slides before next week’s meeting?' },
  { who: 'You', at: '2:58 PM', said: 'Yeah, I’ll send you the deck by Friday.' },
  { who: 'Sam', at: '2:59 PM', said: 'Perfect. And bring a printed poster draft on Wednesday.' },
  { who: 'You', at: '3:00 PM', said: 'Got it. Let’s find 30 minutes next week to go over it with Priya.' },
  { who: 'Sam', at: '3:00 PM', said: 'Sounds good, I’ll tell her.' },
];

// The to-dos Omi would find in it. "line" points at the line each came from.
const found = [
  { id: 'f1', title: 'Send Sam the deck by Friday', due: 'later', dueLabel: 'Friday', line: 1 },
  { id: 'f2', title: 'Print the poster draft for Wednesday', due: 'tomorrow', dueLabel: 'Wednesday', line: 2 },
  { id: 'f3', title: 'Find 30 min with Priya next week', due: 'later', dueLabel: 'Next week', line: 3 },
];

const newConvo = {
  id: 'c-sam',
  title: 'Slides and poster plan with Sam',
  overview: 'Sam needs the slides before next week’s meeting. You’ll send the deck by Friday, bring a printed poster draft on Wednesday, and set up 30 minutes with Priya.',
  time: '2:58 PM',
  length: '3m',
  day: 'Today',
  icon: 'note',
  lines: script,
};

const DUE = { today: 'Today', tomorrow: 'Tomorrow', later: 'Later', none: 'No Deadline' };

function freshState(mode) {
  return {
    mode,
    tab: 'home',
    stack: [],
    sheet: null,
    phase: 'live',
    line: -1,
    secs: 0,
    pending: [],
    answers: {},
    liveTab: 'transcript',
    starred: false,
    showCompleted: false,
    todayOnly: false,
    daily: true,
    reminders: false,
    query: '',
    chat: [],
    newIds: [],
    convos: [
      { id: 'c-lab', title: 'Lab meeting check-in', overview: 'Went over this week’s plate readings and who covers the Thursday slot.', time: '10:12 AM', length: '12m', day: 'Today', icon: 'flask',
        lines: [{ who: 'Dr. Lee', at: '10:12 AM', said: 'Can someone cover Thursday?' }, { who: 'You', at: '10:13 AM', said: 'I can, and I’ll email Ms. Carter about the form.' }] },
      { id: 'c-club', title: 'Robotics club budget', overview: 'Agreed to split the filament order and ask about a second printer.', time: '4:40 PM', length: '8m', day: 'Yesterday', icon: 'gearbox',
        lines: [{ who: 'Maya', at: '4:40 PM', said: 'We’re almost out of filament.' }, { who: 'You', at: '4:41 PM', said: 'I’ll order more for the case.' }] },
    ],
    tasks: [
      { id: 't1', title: 'Email Ms. Carter about the lab form', due: 'today', done: false, convo: 'c-lab' },
      { id: 't2', title: 'Order filament for the case', due: 'later', done: false, convo: 'c-club' },
    ],
  };
}

function yesterdayLabel() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

let S = freshState('concept');
let lineTimer = null;
let clockTimer = null;
let bannerTimer = null;
let toastTimer = null;
let toastUndo = null;

function esc(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(text).replace(/[&<>"']/g, c => map[c]);
}
const convoById = id => (id === newConvo.id ? newConvo : S.convos.find(c => c.id === id));
const route = () => S.stack[S.stack.length - 1];
const pendingCount = () => S.pending.length;

/* ---------- The conversation ---------- */

function startConversation() {
  clearTimeout(lineTimer);
  clearInterval(clockTimer);
  S.phase = 'live';
  S.line = -1;
  S.secs = 0;
  document.body.dataset.live = 'true';
  nextLine();
  clockTimer = setInterval(() => {
    S.secs += 3;
    const t = $('liveTimer');
    if (t) t.textContent = shortClock();
    const t2 = $('liveTimer2');
    if (t2) t2.textContent = shortClock();
  }, 400);
  render();
}

function nextLine() {
  if (S.phase !== 'live') return;
  S.line++;
  if (S.line >= script.length) {
    showScene(null);
    $('sceneNote').textContent = 'Conversation over. Omi wraps it up on its own.';
    lineTimer = setTimeout(wrapUp, 1600);
    return;
  }
  const line = script[S.line];
  showScene(line);
  updateLive();
  lineTimer = setTimeout(nextLine, Math.max(2000, line.said.length * 42 + 800));
}

function showScene(line) {
  document.querySelectorAll('.person').forEach(p => {
    const speaking = line && p.dataset.who === line.who;
    p.classList.toggle('talking', !!speaking);
    const bubble = p.querySelector('.bubble');
    if (speaking) bubble.textContent = line.said;
    bubble.classList.toggle('on', !!speaking);
  });
  if (line) $('sceneNote').textContent = 'Omi is listening. Tap Listening now on the phone to end it early.';
}

function updateLive() {
  const said = S.line >= 0 && S.line < script.length ? script[S.line] : null;
  const el = $('liveLine');
  if (el && said) el.textContent = `…${said.said}`;
  const route0 = route();
  if (route0 && route0.type === 'live' && S.liveTab !== 'summary') {
    const body = $('liveBody');
    if (body) body.innerHTML = script.slice(0, S.line + 1).map(l => `<div class="tline"><div class="tline-who"><b>${esc(l.who)}</b><span>${esc(l.at)}</span></div><div class="tline-said">${esc(l.said)}</div></div>`).join('');
  }
  const clock = $('clock');
  if (clock) clock.textContent = ['2:58', '2:58', '2:59', '3:00', '3:00'][Math.max(0, Math.min(S.line, 4))];
  renderLock();
}

function wrapUp() {
  if (S.phase !== 'live') return;
  clearTimeout(lineTimer);
  clearInterval(clockTimer);
  document.body.dataset.live = 'false';
  showScene(null);
  $('sceneNote').textContent = 'Conversation over.';
  S.phase = 'writing';
  if (route() && route().type === 'live') S.stack.pop();
  render();
  setTimeout(finishNotes, 1800);
}

function finishNotes() {
  if (S.phase !== 'writing') return;
  S.phase = 'ready';
  $('clock').textContent = '3:01';
  if (S.mode === 'concept') {
    S.pending = found.map(f => f.id);
    S.answers = {};
    setTimeout(() => showBanner(), 500);
  } else {
    found.forEach(f => addTask(f, true));
    if (screenState !== 'on') $('sceneNote').textContent = 'Conversation over. The phone stays dark, and the to-dos went straight to Tasks.';
  }
  render();
  renderLock();
}

/* ---------- Tasks ---------- */

function addTask(f, automatic) {
  if (S.tasks.some(t => t.from === f.id)) return;
  const id = 't-' + f.id;
  S.tasks.push({ id, title: f.title, due: f.due, done: false, convo: newConvo.id, from: f.id, automatic });
  S.newIds.push(id);
}

function toggleDone(id) {
  const task = S.tasks.find(t => t.id === id);
  if (!task) return;
  task.done = !task.done;
  render();
  if (task.done) toast('Task completed', 'Undo', () => { task.done = false; render(); });
}

/* ---------- Notification banner ---------- */

function noteText() {
  return `${pendingCount()} to-dos from your call with Sam. Review now? About 30 seconds.`;
}

function showBanner() {
  if (!pendingCount()) return;
  S.notified = true;
  if (screenState !== 'on') {
    wakeForNotification();
    updateSteps();
    return;
  }
  $('bannerText').textContent = noteText();
  $('banner').classList.add('on');
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(hideBanner, 8000);
  updateSteps();
}
function hideBanner() {
  $('banner').classList.remove('on');
}

/* ---------- Review ---------- */

function openReview() {
  hideBanner();
  S.opened = true;
  if (!route() || route().type !== 'review') S.stack.push({ type: 'review' });
  render();
}

function answer(add) {
  if (!route() || route().type !== 'review' || !pendingCount()) return;
  const id = S.pending[0];
  const f = found.find(x => x.id === id);
  const card = document.querySelector('.rcard:not(.behind)');
  if (card) {
    card.style.transform = `translateX(${add ? 480 : -480}px) rotate(${add ? 12 : -12}deg)`;
    card.style.opacity = '0';
  }
  S.answers[id] = add;
  if (add) addTask(f, false);
  setTimeout(() => {
    S.pending.shift();
    render();
    if (add) toast('Added 1 task to your list');
  }, 260);
}

function enableSwipe(card) {
  let startX = null;
  let dx = 0;
  card.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    startX = e.clientX;
    dx = 0;
    card.style.transition = 'none';
    card.setPointerCapture(e.pointerId);
  });
  card.addEventListener('pointermove', e => {
    if (startX === null) return;
    const scale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--s')) || 1;
    dx = (e.clientX - startX) / scale;
    card.style.transform = `translateX(${dx}px) rotate(${dx / 24}deg)`;
    card.querySelector('.stamp.add').style.opacity = Math.max(0, Math.min(1, dx / 90));
    card.querySelector('.stamp.no').style.opacity = Math.max(0, Math.min(1, -dx / 90));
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

/* ---------- Toast ---------- */

function toast(text, actionLabel, action) {
  $('toastText').textContent = text;
  $('toastAction').textContent = actionLabel || '';
  toastUndo = action || null;
  $('toast').classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').classList.remove('on'), 2600);
}

/* ---------- Rendering ---------- */

function render() {
  const r = route();
  let html;
  if (!r) html = shellHtml();
  else if (r.type === 'review') html = reviewHtml();
  else if (r.type === 'convo') html = convoHtml(r.id);
  else if (r.type === 'live') html = livePageHtml();
  else if (r.type === 'search') html = searchHtml();
  else if (r.type === 'chat') html = chatHtml();
  $('screen').innerHTML = html;
  renderSheet();
  updateSteps();
  const card = document.querySelector('.rcard:not(.behind)');
  if (card) enableSwipe(card);
  if (r && r.type === 'search') {
    const f = $('searchField');
    f.value = S.query;
    f.focus();
    renderResults();
  }
  if (r && r.type === 'chat') {
    const box = $('chatBox');
    box.scrollTop = box.scrollHeight;
  }
}

function shellHtml() {
  const onHome = S.tab === 'home';
  const right = onHome
    ? `${circle('calendar', 'Filter by date', 'calendar', S.todayOnly)}${circle('search', 'Search', 'search')}${circle('bell', 'Activity', 'activity')}${circle('gear', 'Settings', 'settings')}`
    : `${circle('search', 'Search', 'search')}${circle('gear', 'Settings', 'settings')}`;
  const trail = onHome ? '' : `<div class="trail">${circle('share', 'Task Integrations', 'export')}${circle('done', 'Completed', 'completed', S.showCompleted)}</div>`;
  return `
    <div class="appbar">
      <button type="button" class="battery-pill" data-act="device" aria-label="Omi pendant, battery 84 percent"><i></i>84%</button>
      <div class="appbar-right">${right}</div>
    </div>
    <div class="tabs" role="tablist">
      <button type="button" class="tab-word" role="tab" aria-selected="${onHome}" data-act="tab" data-tab="home">Home</button>
      <button type="button" class="tab-word" role="tab" aria-selected="${!onHome}" data-act="tab" data-tab="tasks">Tasks</button>
      <span class="spacer"></span>${trail}
    </div>
    <div class="content" id="content">${onHome ? homeHtml() : tasksHtml()}</div>
    <div class="fade-bottom"></div>
    ${onHome
      ? `<div class="bottom-row">
          <button type="button" class="ask-bar" data-act="chat">${ICON.chat}Ask anything</button>
          <button type="button" class="record-btn" data-act="record" aria-label="Start a new recording"><span></span></button>
        </div>`
      : `<button type="button" class="fab" data-act="newtask" aria-label="New Task">${ICON.plus}</button>`}`;
}

function circle(icon, label, act, on) {
  return `<button type="button" class="circle-btn${on ? ' on' : ''}" data-act="${act}" aria-label="${label}"><span>${ICON[icon]}</span></button>`;
}

function homeHtml() {
  let html = '';
  if (S.todayOnly) html += `<button type="button" class="chip" data-act="calendar">Today ✕</button>`;
  if (S.mode === 'concept' && S.phase === 'ready' && pendingCount()) {
    html += `<button type="button" class="entry-card" data-act="review">
      <span class="entry-icon">${ICON.voice}<span class="entry-badge">${pendingCount()}</span></span>
      <span class="entry-text"><b>Questions for you</b></span>${ICON.chev}
    </button>`;
  }
  const today = [];
  if (S.phase === 'live') today.push(liveCardHtml());
  else if (S.phase === 'writing') today.push(convoCardHtml(newConvo, 'writing'));
  else today.push(convoCardHtml(newConvo));
  S.convos.filter(c => c.day === 'Today').forEach(c => today.push(convoCardHtml(c)));
  html += `<div class="day-label">Today</div>${today.join('')}`;
  if (!S.todayOnly) {
    html += `<div class="day-label">${yesterdayLabel()}</div>`;
    S.convos.filter(c => c.day === 'Yesterday').forEach(c => (html += convoCardHtml(c)));
  }
  return html;
}

function liveCardHtml() {
  const said = S.line >= 0 && S.line < script.length ? script[S.line] : script[0];
  return `<button type="button" class="convo-card live-row" data-act="live">
    <span class="tile live-tile"><span class="live-dot"></span><span id="liveTimer">${shortClock()}</span></span>
    <span class="convo-main">
      <span class="convo-title">Listening now</span>
      <span class="convo-meta live-snippet" id="liveLine">…${esc(said.said)}</span>
    </span>${ICON.chev}
  </button>`;
}

function shortClock() {
  return S.secs < 60 ? `${S.secs}s` : `${Math.floor(S.secs / 60)}m`;
}

function convoCardHtml(c, state) {
  if (state === 'writing') {
    return `<button type="button" class="convo-card" data-act="live">
      <span class="tile"><span class="spin"></span></span>
      <span class="convo-main"><span class="convo-title">Processing...</span><span class="convo-meta">3:01 PM</span></span>
    </button>`;
  }
  const hasTasks = S.tasks.some(t => t.convo === c.id);
  return `<button type="button" class="convo-card" data-act="convo" data-id="${c.id}">
    <span class="tile">${ICON[c.icon]}</span>
    <span class="convo-main">
      <span class="convo-title">${esc(c.title)}</span>
      <span class="convo-meta">${c.time} • ${c.length}${hasTasks ? ` ${ICON.list}` : ''}</span>
    </span>
  </button>`;
}

function tasksHtml() {
  const open = S.tasks.filter(t => !t.done);
  const groups = ['today', 'tomorrow', 'later', 'none'];
  let html = '';
  groups.forEach(g => {
    const items = open.filter(t => t.due === g);
    if (items.length) html += `<div class="section-label">${DUE[g]}</div>${items.map(taskRowHtml).join('')}`;
  });
  if (!open.length) html += `<div class="empty">No open tasks. Tap + to add one.</div>`;
  const done = S.tasks.filter(t => t.done);
  if (S.showCompleted && done.length) {
    html += `<div class="section-label">Completed <button type="button" data-act="clear-done">Clear</button></div>${done.map(taskRowHtml).join('')}`;
  } else if (S.showCompleted) {
    html += `<div class="section-label">Completed</div><div class="empty" style="padding:12px">Nothing completed yet.</div>`;
  }
  return html;
}

function taskRowHtml(t) {
  const c = convoById(t.convo);
  const source = c ? (t.automatic ? `Saved automatically from ${c.title}` : `From ${c.title}`) : 'Added by you';
  return `<div class="task${t.done ? ' done' : ''}${S.newIds.includes(t.id) && !t.done ? ' new' : ''}">
    <button type="button" class="check" data-act="check" data-id="${t.id}" aria-label="${t.done ? 'Mark Incomplete' : 'Mark Complete'}">${ICON.check}</button>
    <button type="button" class="task-body" data-act="task" data-id="${t.id}">
      <div class="task-name">${esc(t.title)}</div>
      <div class="task-source">${esc(source)}</div>
    </button>
  </div>`;
}

function reviewHtml() {
  const total = found.length;
  const left = pendingCount();
  const head = `<div class="page-head"><button type="button" class="back" data-act="back" aria-label="Back">${ICON.back}</button><h3>Review</h3><span class="count">${left ? `${left} left` : ''}</span></div>`;
  if (!left) {
    const added = Object.values(S.answers).filter(Boolean).length;
    const dismissed = Object.values(S.answers).length - added;
    return `${head}<div class="review"><div class="done-wrap">
      <div class="big-tick">${ICON.check}</div>
      <div class="done-title">All caught up</div>
      <div class="done-sub">${added} added, ${dismissed} dismissed</div>
      <div class="hint">Nothing from this call will expire unseen.</div>
    </div>
    <div class="sheet-actions"><button type="button" class="wide-btn" data-act="view-tasks">View Tasks</button><button type="button" class="wide-btn secondary" data-act="home">Back to Home</button></div></div>`;
  }
  const done = total - left;
  const bars = found.map((_, i) => `<i class="${i < done ? 'done' : i === done ? 'current' : ''}"></i>`).join('');
  const cards = S.pending.slice(0, 2).map((id, i) => reviewCardHtml(found.find(f => f.id === id), i === 1)).reverse().join('');
  return `${head}<div class="review">
    <div class="progress">${bars}</div>
    <div class="deck">${cards}</div>
    <div class="hint">Swipe right to add, left to dismiss</div>
  </div>`;
}

function reviewCardHtml(f, behind) {
  const src = script[f.line];
  return `<article class="rcard${behind ? ' behind' : ''}">
    <div class="rcard-top">
      <span class="kind">${ICON.list}</span>
      <button type="button" class="rcard-open" data-act="ctx">
        <span class="rcard-text"><span class="rcard-title">${esc(f.title)}</span>
        <span class="rcard-quote">“${esc(src.said)}”</span></span>${ICON.chev}
      </button>
    </div>
    <div class="answers"><button type="button" class="pill primary" data-act="add">Add Task</button><button type="button" class="pill" data-act="dismiss">Dismiss</button></div>
    <div class="expires">${esc(src.who)} at ${esc(src.at)} • Expires in 2 days</div>
    <span class="stamp add">ADD</span><span class="stamp no">DISMISS</span>
  </article>`;
}

function linesHtml(lines) {
  return lines.map(l => `<div class="line"><div class="line-who"><span>${esc(l.who)}</span><span>${esc(l.at)}</span></div><div class="line-said">${esc(l.said)}</div></div>`).join('');
}

function convoHtml(id) {
  const c = convoById(id);
  const linked = S.tasks.filter(t => t.convo === id);
  const waiting = id === newConvo.id && S.mode === 'concept' ? pendingCount() : 0;
  let todos = '';
  if (waiting) todos += `<div class="waiting"><span>${waiting} to-dos waiting for you</span><button type="button" class="pill primary" data-act="review">Review</button></div>`;
  todos += linked.map(taskRowHtml).join('');
  if (!todos) todos = `<div class="hint" style="text-align:left;padding:6px 0">No to-dos from this conversation.</div>`;
  return `<div class="page-head"><button type="button" class="back" data-act="back" aria-label="Back">${ICON.back}</button><h3></h3><span class="ghost-right"></span></div>
  <div class="page">
    <div class="detail-head"><span class="tile">${ICON[c.icon]}</span><h4>${esc(c.title)}</h4></div>
    <div class="detail-meta">${c.day}, ${c.time} • ${c.length}</div>
    <p class="detail-text">${esc(c.overview)}</p>
    <div class="section-label">To-dos</div>${todos}
    <div class="section-label">Transcript</div>${linesHtml(c.lines)}
  </div>`;
}

function livePageHtml() {
  const lines = script.slice(0, S.line + 1);
  const body = S.liveTab === 'summary'
    ? `<div class="hint" style="text-align:left;padding:12px 0">Notes appear when the conversation ends.</div>`
    : lines.map(l => `<div class="tline"><div class="tline-who"><b>${esc(l.who)}</b><span>${esc(l.at)}</span></div><div class="tline-said">${esc(l.said)}</div></div>`).join('');
  return `<div class="detail-bar">
    <button type="button" class="round" data-act="back" aria-label="Back">${ICON.back}</button>
    <span class="spacer"></span>
    <button type="button" class="round${S.starred ? ' on' : ''}" data-act="star" aria-label="Star">${ICON.star}</button>
    <button type="button" class="round" data-act="more" aria-label="More">${ICON.more}</button>
  </div>
  <div class="page" id="liveList">
    <h4 class="big-title">Listening now</h4>
    <div class="meta-pills"><span class="mpill"><span class="mdot"></span>Live · <span id="liveTimer2">${shortClock()}</span></span><span class="mpill"><span class="avatar">Y</span>You</span></div>
    <div class="seg"><button type="button" data-act="ltab" data-tab="summary" aria-selected="${S.liveTab === 'summary'}">Summary</button><button type="button" data-act="ltab" data-tab="transcript" aria-selected="${S.liveTab !== 'summary'}">Transcript</button></div>
    <div id="liveBody">${body}</div>
  </div>
  <div class="live-bottom"><button type="button" class="big-pill" data-act="chat">Ask Omi</button><button type="button" class="big-pill red" data-act="wrap">End Conversation</button></div>`;
}

function searchHtml() {
  return `<div class="search-head"><input class="field" id="searchField" type="search" placeholder="Search conversations and tasks" autocomplete="off"><button type="button" class="text-btn" data-act="back">Cancel</button></div>
  <div class="page" id="results"></div>`;
}

function renderResults() {
  const q = S.query.trim().toLowerCase();
  const box = $('results');
  if (!box) return;
  if (!q) {
    box.innerHTML = `<div class="hint" style="text-align:left;padding:8px 2px">Try “Sam”, “deck” or “filament”.</div>`;
    return;
  }
  const convos = [...(S.phase === 'ready' ? [newConvo] : []), ...S.convos].filter(c => (c.title + ' ' + c.overview).toLowerCase().includes(q));
  const tasks = S.tasks.filter(t => t.title.toLowerCase().includes(q));
  let html = '';
  if (tasks.length) html += `<div class="section-label">Tasks</div>` + tasks.map(t => `<button type="button" class="result" data-act="task" data-id="${t.id}"><b>${esc(t.title)}</b><span>${DUE[t.due]}${t.done ? ', completed' : ''}</span></button>`).join('');
  if (convos.length) html += `<div class="section-label">Conversations</div>` + convos.map(c => `<button type="button" class="result" data-act="convo" data-id="${c.id}"><b>${esc(c.title)}</b><span>${c.day}, ${c.time}</span></button>`).join('');
  box.innerHTML = html || `<div class="hint" style="text-align:left;padding:8px 2px">No results for “${esc(S.query)}”.</div>`;
}

function chatHtml() {
  const msgs = S.chat.map(m => `<div class="msg ${m.me ? 'me' : 'omi'}">${esc(m.text)}</div>`).join('');
  const starters = S.chat.length ? '' : `<div class="msg omi">Ask me about your conversations and tasks.</div>
    <div class="suggest"><button type="button" data-act="ask" data-q="What did I promise Sam?">What did I promise Sam?</button><button type="button" data-act="ask" data-q="What’s on my list today?">What’s on my list today?</button></div>`;
  return `<div class="page-head"><button type="button" class="back" data-act="back" aria-label="Back">${ICON.back}</button><h3>Ask Omi</h3><span class="ghost-right"></span></div>
  <div class="chat" id="chatBox">${starters}${msgs}</div>
  <form class="composer" id="composer"><input class="field" id="chatField" placeholder="Ask anything" autocomplete="off"><button type="submit" class="send" aria-label="Send">${ICON.send}</button></form>`;
}

function reply(q) {
  const s = q.toLowerCase();
  const open = S.tasks.filter(t => !t.done);
  if (/sam|promise|deck|poster|slides|priya/.test(s)) {
    if (S.phase !== 'ready') return 'Your call with Sam is still going. Ask me again once Omi wraps it up.';
    return 'You told Sam you’d send the deck by Friday, bring a printed poster draft on Wednesday, and find 30 minutes with Priya next week.';
  }
  if (/today|list|task|to-do|todo/.test(s)) {
    if (!open.length) return 'Your list is empty. Nice.';
    return 'Open tasks: ' + open.map(t => `${t.title} (${DUE[t.due]})`).join('; ') + '.';
  }
  if (/filament|robot/.test(s)) return 'Yesterday the robotics club agreed to split the filament order. You said you’d order more for the case.';
  return 'This demo only knows about today’s calls and your tasks. Try asking what you promised Sam.';
}

function sendChat(text) {
  const q = text.trim();
  if (!q) return;
  S.chat.push({ me: true, text: q });
  S.chat.push({ me: false, text: reply(q) });
  render();
}

/* ---------- Sheets ---------- */

function renderSheet() {
  const o = $('overlay');
  if (!S.sheet) {
    o.classList.remove('on');
    o.innerHTML = '';
    return;
  }
  o.classList.add('on');
  o.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><div class="grabber"></div>${sheetHtml()}</div>`;
  const input = o.querySelector('input.field');
  if (input && S.sheet.type === 'newtask') input.focus();
}

function chipsHtml(selected) {
  return `<div class="chips">${Object.keys(DUE).map(k => `<button type="button" data-act="due" data-due="${k}" aria-pressed="${k === selected}">${DUE[k]}</button>`).join('')}</div>`;
}

function sheetHtml() {
  const s = S.sheet;
  if (s.type === 'task') {
    const t = S.tasks.find(x => x.id === s.id);
    if (!t) return '';
    const c = convoById(t.convo);
    return `<h4>Task</h4>
      <input class="field" id="taskTitle" value="${esc(t.title)}" aria-label="Task">
      <div class="sheet-label">Due</div>${chipsHtml(t.due)}
      ${c ? `<button type="button" class="row" data-act="convo" data-id="${c.id}"><span class="k">Conversation</span><span class="v">${esc(c.title)}</span>${ICON.chev}</button>` : ''}
      <div class="sheet-actions" style="margin-top:14px">
        <button type="button" class="wide-btn" data-act="sheet-check" data-id="${t.id}">${t.done ? 'Mark Incomplete' : 'Mark Complete'}</button>
        <button type="button" class="wide-btn secondary" data-act="delete" data-id="${t.id}" style="color:var(--o-red)">Delete</button>
      </div>`;
  }
  if (s.type === 'rdetail') {
    const f = found.find(x => x.id === s.id);
    if (!f) return '';
    const nearby = [f.line - 1, f.line, f.line + 1]
      .filter(j => j >= 0 && j < script.length)
      .map(j => `<div class="${j === f.line ? 'match' : ''}"><small>${esc(script[j].who)}, ${esc(script[j].at)}</small>${esc(script[j].said)}</div>`)
      .join('');
    return `<h4>${esc(f.title)}</h4>
      <div class="sheet-label">Conversation</div>
      <div class="context on">${nearby}</div>
      <div class="row"><span class="k">Task</span><span class="v">${esc(f.title)}</span></div>
      <div class="row"><span class="k">Due</span><span class="v">${esc(f.dueLabel)}</span></div>
      <div class="row"><span class="k">Project</span><span class="v">None</span></div>
      <div class="answers" style="margin-top:14px"><button type="button" class="pill primary" data-act="detail-add">Add Task</button><button type="button" class="pill" data-act="reason">Already Done</button><button type="button" class="pill" data-act="reason">Not Mine</button><button type="button" class="pill" data-act="reason">Not Useful</button></div>`;
  }
  if (s.type === 'more') {
    return `<h4>Conversation</h4>
      <div class="sheet-actions"><button type="button" class="wide-btn secondary" data-act="chat">Ask Omi about this</button><button type="button" class="wide-btn secondary" data-act="wrap" style="color:var(--o-red)">End Conversation</button></div>`;
  }
  if (s.type === 'newtask') {
    return `<h4>New Task</h4>
      <form id="newTaskForm"><input class="field" id="newTitle" placeholder="What do you need to do?" autocomplete="off">
      <div class="sheet-label">Due</div>${chipsHtml(s.due || 'today')}
      <button type="submit" class="wide-btn">Add Task</button></form>`;
  }
  if (s.type === 'settings') {
    return `<h4>Settings</h4>
      <div class="set-row"><div>Ask me after conversations<small>The new flow. Off is how Omi works today.</small></div><button type="button" class="switch" role="switch" aria-checked="${S.mode === 'concept'}" data-act="set-ask"></button></div>
      <div class="set-row"><div>Daily summary<small>One recap of your day in the evening.</small></div><button type="button" class="switch" role="switch" aria-checked="${S.daily}" data-act="set-daily"></button></div>
      <div class="set-row"><div>Concept<small>Made by Hardy Wang. Not made by Omi.</small></div></div>`;
  }
  if (s.type === 'activity') {
    const items = [];
    if (S.phase === 'ready') items.push(['Notes ready', 'Slides and poster plan with Sam, 3:01 PM']);
    items.push(['Notes ready', 'Lab meeting check-in, 10:24 AM'], ['Notes ready', 'Robotics club budget, yesterday']);
    return `<h4>Activity</h4>${items.map(i => `<div class="set-row"><div>${i[0]}<small>${esc(i[1])}</small></div></div>`).join('')}`;
  }
  if (s.type === 'device') {
    return `<h4>Omi</h4>
      <div class="set-row"><div>Pendant<small>Connected</small></div></div>
      <div class="set-row"><div>Battery<small>84%</small></div></div>
      <div class="set-row"><div>Listening<small>${S.phase === 'live' ? 'On a call right now' : 'Ready'}</small></div></div>`;
  }
  if (s.type === 'export') {
    return `<h4>Task Integrations</h4>
      <div class="set-row"><div>Apple Reminders<small>Copy new tasks to Reminders.</small></div><button type="button" class="switch" role="switch" aria-checked="${S.reminders}" data-act="set-reminders"></button></div>`;
  }
  if (s.type === 'calendar') {
    return `<h4>Show conversations from</h4>
      <div class="chips"><button type="button" data-act="day" data-day="all" aria-pressed="${!S.todayOnly}">All days</button><button type="button" data-act="day" data-day="today" aria-pressed="${S.todayOnly}">Today</button></div>`;
  }
  return '';
}

function closeSheet() {
  if (S.sheet && S.sheet.type === 'task') {
    const t = S.tasks.find(x => x.id === S.sheet.id);
    const input = $('taskTitle');
    if (t && input && input.value.trim()) t.title = input.value.trim();
  }
  S.sheet = null;
  render();
}

/* ---------- Clicks ---------- */

function act(name, el) {
  const id = el.dataset.id;
  switch (name) {
    case 'tab': S.tab = el.dataset.tab; render(); break;
    case 'review': openReview(); break;
    case 'add': answer(true); break;
    case 'dismiss': answer(false); break;
    case 'ctx': S.sheet = { type: 'rdetail', id: S.pending[0] }; render(); break;
    case 'reason': S.sheet = null; render(); answer(false); break;
    case 'detail-add': S.sheet = null; render(); answer(true); break;
    case 'star': S.starred = !S.starred; render(); break;
    case 'more': S.sheet = { type: 'more' }; render(); break;
    case 'ltab': S.liveTab = el.dataset.tab; render(); break;
    case 'back': S.stack.pop(); render(); break;
    case 'home': S.stack = []; S.tab = 'home'; render(); break;
    case 'view-tasks': S.stack = []; S.tab = 'tasks'; render(); break;
    case 'convo': S.sheet = null; S.stack.push({ type: 'convo', id }); render(); break;
    case 'live': S.stack.push({ type: 'live' }); render(); break;
    case 'wrap': S.sheet = null; wrapUp(); break;
    case 'check': toggleDone(id); break;
    case 'sheet-check': toggleDone(id); S.sheet = null; render(); break;
    case 'task': S.sheet = { type: 'task', id }; render(); break;
    case 'delete': {
      const i = S.tasks.findIndex(t => t.id === id);
      const [removed] = S.tasks.splice(i, 1);
      S.sheet = null;
      render();
      toast('Task deleted', 'Undo', () => { S.tasks.splice(i, 0, removed); render(); });
      break;
    }
    case 'due': {
      if (S.sheet.type === 'task') {
        const t = S.tasks.find(x => x.id === S.sheet.id);
        const input = $('taskTitle');
        if (input && input.value.trim()) t.title = input.value.trim();
        t.due = el.dataset.due;
      } else {
        S.sheet.draft = $('newTitle').value;
        S.sheet.due = el.dataset.due;
      }
      render();
      if (S.sheet.type === 'newtask' && S.sheet.draft) $('newTitle').value = S.sheet.draft;
      break;
    }
    case 'newtask': S.sheet = { type: 'newtask', due: 'today' }; render(); break;
    case 'completed': S.showCompleted = !S.showCompleted; render(); break;
    case 'clear-done': S.tasks = S.tasks.filter(t => !t.done); render(); break;
    case 'export': S.sheet = { type: 'export' }; render(); break;
    case 'set-reminders': S.reminders = !S.reminders; render(); toast(S.reminders ? 'New tasks will copy to Reminders' : 'Reminders sync off'); break;
    case 'settings': S.sheet = { type: 'settings' }; render(); break;
    case 'set-ask': setMode(S.mode === 'concept' ? 'today' : 'concept'); break;
    case 'set-daily': S.daily = !S.daily; render(); break;
    case 'activity': S.sheet = { type: 'activity' }; render(); break;
    case 'device': S.sheet = { type: 'device' }; render(); break;
    case 'calendar': S.sheet = { type: 'calendar' }; render(); break;
    case 'day': S.todayOnly = el.dataset.day === 'today'; S.sheet = null; render(); break;
    case 'search': S.query = ''; S.stack.push({ type: 'search' }); render(); break;
    case 'chat': S.sheet = null; S.stack.push({ type: 'chat' }); render(); break;
    case 'ask': sendChat(el.dataset.q); break;
    case 'record': restart(); toast('New conversation started'); break;
  }
}

$('phone').addEventListener('click', e => {
  if (e.target === $('overlay')) { closeSheet(); return; }
  const el = e.target.closest('[data-act]');
  if (el && $('phone').contains(el)) act(el.dataset.act, el);
});

$('phone').addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'composer') {
    const f = $('chatField');
    sendChat(f.value);
    $('chatField').focus();
  }
  if (e.target.id === 'newTaskForm') {
    const title = $('newTitle').value.trim();
    if (!title) { $('newTitle').focus(); return; }
    const id = 'n' + Date.now();
    S.tasks.push({ id, title, due: S.sheet.due || 'today', done: false, convo: null });
    S.newIds.push(id);
    S.sheet = null;
    S.tab = 'tasks';
    render();
    toast('Task added');
  }
});

$('phone').addEventListener('input', e => {
  if (e.target.id === 'searchField') {
    S.query = e.target.value;
    renderResults();
  }
});

$('banner').addEventListener('click', openReview);
$('banner').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openReview(); });
$('toastAction').addEventListener('click', () => {
  if (toastUndo) toastUndo();
  toastUndo = null;
  $('toast').classList.remove('on');
});

document.addEventListener('keydown', e => {
  if (e.target.matches('input')) return;
  if (screenState !== 'on') return;
  if (e.key === 'ArrowRight') answer(true);
  if (e.key === 'ArrowLeft') answer(false);
  if (e.key === 'Escape') {
    if (S.sheet) closeSheet();
    else if (S.stack.length) { S.stack.pop(); render(); }
  }
});

/* ---------- Power button and lock screen ---------- */

let screenState = 'on';
let lockKey = '';

const powerHints = {
  on: 'Turn the screen off, like putting the phone in your pocket.',
  off: 'Screen off. Press again to wake it.',
  lock: 'Locked. Tap the phone to open it, or press to turn it off.',
};

function setScreen(state) {
  screenState = state;
  $('phone').dataset.screen = state;
  $('powerBtn').setAttribute('aria-pressed', state === 'off' ? 'true' : 'false');
  $('powerHint').textContent = powerHints[state];
  if (state !== 'on') {
    hideBanner();
    $('toast').classList.remove('on');
  }
  renderLock();
}

function renderLock() {
  $('lockTime').textContent = $('clock').textContent;
  $('lockDate').textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const show = S.mode === 'concept' && S.notified && !S.opened && pendingCount() > 0;
  const key = show ? noteText() : '';
  if (key === lockKey) return;
  lockKey = key;
  $('lockNotes').innerHTML = show
    ? `<button type="button" class="lock-note" id="lockNote"><span class="app-icon" aria-hidden="true"></span><span class="banner-head">Omi<span>now</span></span><span class="banner-body">${esc(key)}</span></button>`
    : '';
}

function wakeForNotification() {
  const phone = $('phone');
  const wasOff = screenState === 'off';
  lockKey = null;
  setScreen('lock');
  if (wasOff) {
    phone.classList.remove('wake');
    void phone.offsetWidth;
    phone.classList.add('wake');
  }
  const frame = document.querySelector('.phone-frame');
  frame.classList.remove('buzz');
  void frame.offsetWidth;
  frame.classList.add('buzz');
}

function unlock(then) {
  const lock = $('lock');
  if (lock.classList.contains('opening')) return;
  lock.classList.add('opening');
  setTimeout(() => {
    lock.classList.remove('opening');
    setScreen('on');
    if (then) then();
    else render();
  }, 320);
}

function pressPower() {
  const phone = $('phone');
  phone.classList.remove('wake');
  if (screenState === 'off') {
    void phone.offsetWidth;
    phone.classList.add('wake');
    setScreen('lock');
  } else {
    setScreen('off');
  }
}

let lockStartY = null;
$('lock').addEventListener('pointerdown', e => { lockStartY = e.clientY; });
$('lock').addEventListener('pointerup', e => {
  if (lockStartY === null) return;
  const dy = e.clientY - lockStartY;
  lockStartY = null;
  if (e.target.closest('#lockNote')) unlock(openReview);
  else if (dy < -30 || Math.abs(dy) < 10) unlock();
});
$('powerBtn').addEventListener('click', pressPower);

/* ---------- Steps beside the phone ---------- */

function updateSteps() {
  let step;
  if (S.mode === 'concept') {
    const r = route();
    if (S.phase === 'live') step = 1;
    else if (S.phase === 'writing') step = 2;
    else if (r && r.type === 'review') step = pendingCount() ? (Object.keys(S.answers).length ? 5 : 4) : 6;
    else step = pendingCount() ? 3 : 6;
  } else {
    step = S.phase === 'live' ? 1 : S.phase === 'writing' ? 2 : 3;
  }
  const list = S.mode === 'concept' ? $('stepsConcept') : $('stepsToday');
  [...list.children].forEach((li, i) => {
    li.classList.toggle('on', i + 1 === step);
    li.classList.toggle('past', i + 1 < step);
  });
}

/* ---------- Mode, restart and sizing ---------- */

function restart() {
  clearTimeout(lineTimer);
  clearInterval(clockTimer);
  clearTimeout(bannerTimer);
  hideBanner();
  $('toast').classList.remove('on');
  S = freshState(S.mode);
  $('clock').textContent = '2:58';
  lockKey = null;
  setScreen('on');
  startConversation();
}

function setMode(mode) {
  S.mode = mode;
  document.body.dataset.mode = mode;
  document.querySelectorAll('[data-mode-btn]').forEach(b => b.setAttribute('aria-pressed', b.dataset.modeBtn === mode));
  restart();
}

function fitPhone() {
  const narrow = window.innerWidth < 1100;
  const height = window.innerHeight - (narrow ? 40 : 130);
  const width = window.innerWidth - 32;
  const scale = Math.max(0.55, Math.min(1, height / 812, width / 393));
  document.documentElement.style.setProperty('--s', scale.toFixed(3));
}

document.querySelectorAll('[data-mode-btn]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.modeBtn)));
$('restart').addEventListener('click', restart);
window.addEventListener('resize', fitPhone);

// The people in the scene blink now and then.
setInterval(() => {
  document.querySelectorAll('.person').forEach(p => {
    if (Math.random() < 0.5) {
      p.classList.add('blink');
      setTimeout(() => p.classList.remove('blink'), 140);
    }
  });
}, 2600);

fitPhone();
setScreen('on');
startConversation();
