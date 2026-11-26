// YUVRYX — Firebase Initialization

const firebaseConfig = {
  apiKey: "AIzaSyAPQ_UmNmIwIsySunVnKtK9rSpVKMh21uM",
  authDomain: "yuvryx.firebaseapp.com",
  projectId: "yuvryx",
  storageBucket: "yuvryx.firebasestorage.app",
  messagingSenderId: "848820585745",
  appId: "1:848820585745:web:8e80e5edfb674313d6b8b0",
  measurementId: "G-2E37L3V0DQ"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const yuvryxAuth = firebase.auth();
const yuvryxDB = firebase.firestore();

console.log("YUVRYX Firebase initialized.");
/* ==========================================
   YUVRYX — ACADEMIC INTELLIGENCE SYSTEM
   Frontend Prototype | Build 001
========================================== */

const STORAGE_KEY = "yuvryx_demo_v1";

const defaultData = {
  profile: {
    name: "Yuvraj",
    exam: "JEE",
    className: "Class 11",
    target: "2028",
    username: "yuvraj"
  },
  subjects: [
    { name: "Physics", progress: 15, color: "cyan" },
    { name: "Chemistry", progress: 12, color: "purple" },
    { name: "Mathematics", progress: 10, color: "green" }
  ],
  backlogs: [
    { name: "Work, Energy & Power", subject: "Physics", priority: "High", status: "Pending" },
    { name: "Chemical Equilibrium", subject: "Chemistry", priority: "Medium", status: "Pending" },
    { name: "Circles", subject: "Mathematics", priority: "Medium", status: "Pending" }
  ],
  tasks: [],
  sessions: [],
  trials: [],
  mistakes: [],
  goals: [],
  conversations: [],
  activity: [],
  settings: { language: "English" }
};

let data;

try {
  data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || structuredClone(defaultData);
} catch {
  data = structuredClone(defaultData);
}

let currentPage = "command";
let chatHistory = [];

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#039;"
  })[c]);
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function recordActivity(message) {
  data.activity.unshift({
    message,
    date: new Date().toLocaleString()
  });
  data.activity = data.activity.slice(0, 100);
  save();
}

function totalStudyHours() {
  return data.sessions.reduce((sum, s) => sum + Number(s.hours || 0), 0);
}

function completedTasks() {
  return data.tasks.filter(t => t.done).length;
}

function pendingBacklogs() {
  return data.backlogs.filter(b => b.status !== "Completed").length;
}

function pageHeading(title, subtitle) {
  return `
    <div class="page-heading">
      <div class="eyebrow">YUVRYX / SYSTEM MODULE</div>
      <h1>${title}</h1>
      <p>${subtitle}</p>
    </div>`;
}

function stat(label, value, note, color = "cyan") {
  return `
    <div class="stat-card">
      <div class="stat-label">${label}</div>
      <div class="stat-value ${color}">${value}</div>
      <div class="stat-note">${note}</div>
    </div>`;
}

function progressRow(name, value) {
  return `
    <div class="progress-row">
      <div class="progress-info">
        <span>${escapeHTML(name)}</span>
        <span>${value}%</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${Math.min(100, Math.max(0, value))}%"></div>
      </div>
    </div>`;
}

function empty(message) {
  return `<div class="empty"><strong>NO RECORDS FOUND</strong>${message}</div>`;
}

function commandPage() {
  const backlog = pendingBacklogs();
  const hours = totalStudyHours().toFixed(1);
  const tasksDone = completedTasks();

  return `
    <section class="hero">
      <div class="eyebrow">PERSONAL COMMAND INTERFACE</div>
      <h1>Welcome back, ${escapeHTML(data.profile.name)}.</h1>
      <p>Your preparation. Your decisions. Your progress.
      YUVRYX is ready to monitor your academic journey.</p>
      <div class="hero-meta">
        <span class="tag">${escapeHTML(data.profile.exam)} ASPIRANT</span>
        <span class="tag">${escapeHTML(data.profile.className)}</span>
        <span class="tag">TARGET ${escapeHTML(data.profile.target)}</span>
        <span class="tag">SYSTEM ONLINE</span>
      </div>
    </section>

    <div class="grid stats-grid">
      ${stat("STUDY HOURS", hours, "Total recorded hours", "cyan")}
      ${stat("ACTIVE BACKLOGS", backlog, "Pending academic chapters", "red")}
      ${stat("TASKS COMPLETED", tasksDone, "Recorded completed tasks", "green")}
      ${stat("TOTAL TRIALS", data.trials.length, "External test records", "purple")}
    </div>

    <div class="grid two-grid">
      <section class="panel">
        <div class="panel-head">
          <h3>◈ SUBJECT INTELLIGENCE</h3>
          <small>Recorded progress</small>
        </div>
        ${data.subjects.map(s => progressRow(s.name, s.progress)).join("")}
        <button class="secondary-btn" data-page="ascension">OPEN ASCENSION →</button>
      </section>

      <section class="panel">
        <div class="panel-head">
          <h3>⚡ OVERDRIVE MONITOR</h3>
          <small>${backlog} active</small>
        </div>
        <div class="list">
          ${data.backlogs.filter(b => b.status !== "Completed").slice(0, 4).map(b => `
            <div class="list-item">
              <div>
                <strong>${escapeHTML(b.name)}</strong>
                <small>${escapeHTML(b.subject)}</small>
              </div>
              <span class="pill ${b.priority.toLowerCase()}">${escapeHTML(b.priority)}</span>
            </div>`).join("") || empty("No pending backlogs.")}
        </div>
        <button class="secondary-btn" data-page="overdrive" style="margin-top:14px">MANAGE BACKLOGS →</button>
      </section>
    </div>

    <section class="panel" style="margin-top:16px">
      <div class="panel-head">
        <h3>⌘ QUICK OPERATIONS</h3>
        <small>Student-controlled actions</small>
      </div>
      <div class="action-grid">
        <button class="action-btn" data-action="study"><span>◷</span><b>LOG STUDY</b></button>
        <button class="action-btn" data-action="backlog"><span>⚡</span><b>ADD BACKLOG</b></button>
        <button class="action-btn" data-action="task"><span>✧</span><b>ADD TASK</b></button>
        <button class="action-btn" data-page="jarvis"><span>◉</span><b>ASK JARVIS</b></button>
      </div>
    </section>

    <section class="panel" style="margin-top:16px">
      <div class="panel-head"><h3>◷ RECENT ACTIVITY</h3></div>
      ${data.activity.length ? `
        <div class="list">
          ${data.activity.slice(0, 5).map(a => `
            <div class="list-item">
              <strong>${escapeHTML(a.message)}</strong>
              <small>${escapeHTML(a.date)}</small>
            </div>`).join("")}
        </div>` : empty("Your recorded activity will appear here.")}
    </section>`;
}

function ascensionPage() {
  return `
    ${pageHeading("ASCENSION", "Your complete academic journey and subject-wise progress.")}
    <div class="grid stats-grid">
      ${stat("SUBJECTS", data.subjects.length, "Active subjects")}
      ${stat("CHAPTERS TRACKED", data.subjects.reduce((a,s)=>a+s.progress,0), "Combined progress points")}
      ${stat("COMPLETED TASKS", completedTasks(), "Recorded achievements", "green")}
      ${stat("BACKLOGS", pendingBacklogs(), "Still requiring attention", "red")}
    </div>
    <section class="panel">
      <div class="panel-head"><h3>SUBJECT PROGRESS</h3><small>Update percentages manually</small></div>
      ${data.subjects.map((s,i)=>`
        <div class="progress-row">
          <div class="progress-info">
            <span>${escapeHTML(s.name)}</span><span>${s.progress}%</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${s.progress}%"></div></div>
          <button class="secondary-btn" data-action="progress" data-index="${i}" style="margin-top:8px">UPDATE PROGRESS</button>
        </div>`).join("")}
    </section>
    <section class="panel" style="margin-top:16px">
      <div class="panel-head"><h3>ACADEMIC HISTORY</h3></div>
      ${data.activity.length ? `<div class="list">${data.activity.map(a=>`
        <div class="list-item"><strong>${escapeHTML(a.message)}</strong><small>${escapeHTML(a.date)}</small></div>
      `).join("")}</div>` : empty("Your academic history will build as you record activity.")}
    </section>`;
}

function overdrivePage() {
  return `
    ${pageHeading("OVERDRIVE", "Backlog management and academic recovery tracking.")}
    <div class="grid stats-grid">
      ${stat("TOTAL BACKLOGS", data.backlogs.length, "All recorded chapters")}
      ${stat("PENDING", pendingBacklogs(), "Require attention", "red")}
      ${stat("COMPLETED", data.backlogs.length-pendingBacklogs(), "Recovery progress", "green")}
      ${stat("PRIORITY HIGH", data.backlogs.filter(b=>b.priority==="High"&&b.status!=="Completed").length, "High-priority items", "purple")}
    </div>
    <section class="panel">
      <div class="panel-head">
        <h3>BACKLOG DATABASE</h3>
        <button class="primary-btn" data-action="backlog">+ ADD BACKLOG</button>
      </div>
      <div class="list">
        ${data.backlogs.map((b,i)=>`
          <div class="list-item">
            <div>
              <strong>${escapeHTML(b.name)}</strong>
              <small>${escapeHTML(b.subject)} · ${escapeHTML(b.status)}</small>
            </div>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
              <span class="pill ${b.status==="Completed"?"done":b.priority.toLowerCase()}">${escapeHTML(b.status==="Completed"?"DONE":b.priority)}</span>
              ${b.status!=="Completed"?`<button class="secondary-btn" data-action="complete-backlog" data-index="${i}">DONE</button>`:""}
              <button class="danger-btn" data-action="delete-backlog" data-index="${i}">×</button>
            </div>
          </div>`).join("") || empty("No backlogs recorded.")}
      </div>
    </section>`;
}

function momentumPage() {
  const hours = totalStudyHours();
  const todayHours = data.sessions.filter(s=>s.date===today()).reduce((a,s)=>a+Number(s.hours),0);
  return `
    ${pageHeading("MOMENTUM", "Monitor study consistency, recorded hours and daily activity.")}
    <div class="grid stats-grid">
      ${stat("TOTAL HOURS", hours.toFixed(1), "All recorded sessions")}
      ${stat("TODAY", todayHours.toFixed(1), "Study hours recorded today", "green")}
      ${stat("SESSIONS", data.sessions.length, "Total study sessions", "purple")}
      ${stat("DAILY TARGET", "—", "Set your target in your planner")}
    </div>
    <section class="panel">
      <div class="panel-head">
        <h3>STUDY SESSION LOG</h3>
        <button class="primary-btn" data-action="study">+ LOG SESSION</button>
      </div>
      ${data.sessions.length ? `<div class="list">${data.sessions.slice().reverse().map(s=>`
        <div class="list-item">
          <div><strong>${escapeHTML(s.subject)}</strong><small>${escapeHTML(s.date)} · ${escapeHTML(s.note||"No notes")}</small></div>
          <span class="pill">${Number(s.hours).toFixed(1)} HRS</span>
        </div>`).join("")}</div>` : empty("Record your first study session.")}
    </section>`;
}

function strategyPage() {
  return `
    ${pageHeading("STRATEGY", "Your student-controlled daily and weekly planner.")}
    <section class="panel">
      <div class="panel-head">
        <h3>PERSONAL TASK PLANNER</h3>
        <button class="primary-btn" data-action="task">+ ADD TASK</button>
      </div>
      ${data.tasks.length ? `<div class="list">${data.tasks.map((t,i)=>`
        <div class="list-item">
          <div>
            <strong>${escapeHTML(t.title)}</strong>
            <small>${escapeHTML(t.subject)} · ${escapeHTML(t.date)}</small>
          </div>
          <div style="display:flex;gap:7px;align-items:center">
            <span class="pill ${t.done?"done":"medium"}">${t.done?"COMPLETED":"PENDING"}</span>
            <button class="secondary-btn" data-action="toggle-task" data-index="${i}">${t.done?"UNDO":"DONE"}</button>
            <button class="danger-btn" data-action="delete-task" data-index="${i}">×</button>
          </div>
        </div>`).join("")}</div>` : empty("Your personal study tasks will appear here.")}
    </section>
    <section class="panel" style="margin-top:16px">
      <div class="panel-head"><h3>PLANNING PRINCIPLE</h3></div>
      <p style="color:var(--muted)">You control your schedule. JARVIS can provide suggestions, but it cannot automatically create or modify your plans.</p>
    </section>`;
}

function intelPage() {
  const subjects = data.subjects;
  const max = Math.max(1,...data.sessions.map(s=>Number(s.hours)));
  return `
    ${pageHeading("INTEL", "Your personal academic analytics and performance intelligence.")}
    <div class="grid stats-grid">
      ${stat("STUDY HOURS", totalStudyHours().toFixed(1), "Recorded total")}
      ${stat("TASK COMPLETION", completedTasks(), "Completed tasks", "green")}
      ${stat("ACTIVE BACKLOGS", pendingBacklogs(), "Pending chapters", "red")}
      ${stat("TEST RECORDS", data.trials.length, "External trials", "purple")}
    </div>
    <div class="grid two-grid">
      <section class="panel">
        <div class="panel-head"><h3>SUBJECT PROGRESS</h3></div>
        ${subjects.map(s=>progressRow(s.name,s.progress)).join("")}
      </section>
      <section class="panel">
        <div class="panel-head"><h3>RECENT STUDY SESSIONS</h3></div>
        ${data.sessions.length ? `
          <div class="chart-bars">
            ${data.sessions.slice(-7).map(s=>`
              <div class="chart-col">
                <div class="chart-bar" style="height:${Math.max(5,Number(s.hours)/max*100)}%"></div>
                <small>${escapeHTML(s.date.slice(5))}</small>
              </div>`).join("")}
          </div>` : empty("Record study sessions to generate analytics.")}
      </section>
    </div>
    <section class="panel" style="margin-top:16px">
      <div class="panel-head"><h3>ANALYTICS NOTE</h3></div>
      <p style="color:var(--muted)">All figures are based on information you enter. Readiness estimates and rank predictions are not available in this demo prototype.</p>
    </section>`;
}

function trialsPage() {
  return `
    ${pageHeading("TRIALS", "Record results from tests you take outside YUVRYX.")}
    <section class="panel">
      <div class="panel-head">
        <h3>EXTERNAL TEST RECORDS</h3>
        <button class="primary-btn" data-action="trial">+ ADD RESULT</button>
      </div>
      ${data.trials.length ? `<div class="list">${data.trials.map(t=>`
        <div class="list-item">
          <div>
            <strong>${escapeHTML(t.name)}</strong>
            <small>${escapeHTML(t.date)} · ${escapeHTML(t.exam)}</small>
            <small>Physics: ${escapeHTML(t.physics||"—")} · Chemistry: ${escapeHTML(t.chemistry||"—")} · Maths/Biology: ${escapeHTML(t.third||"—")}</small>
          </div>
          <span class="pill">${escapeHTML(t.marks)} MARKS</span>
        </div>`).join("")}</div>` : empty("No external test results recorded yet.")}
    </section>
    <p style="color:var(--muted);font-size:12px;margin-top:13px">YUVRYX does not provide tests, question papers or test materials.</p>`;
}

function archivePage() {
  return `
    ${pageHeading("ARCHIVE", "Your personal academic history, records and mistake vault.")}
    <div class="grid stats-grid">
      ${stat("ACTIVITY LOGS", data.activity.length, "Recorded activities")}
      ${stat("MISTAKES", data.mistakes.length, "Personal mistake records", "red")}
      ${stat("STUDY SESSIONS", data.sessions.length, "Historical records")}
      ${stat("ACHIEVEMENTS", completedTasks(), "Completed task records", "purple")}
    </div>
    <section class="panel">
      <div class="panel-head">
        <h3>PERSONAL MISTAKE VAULT</h3>
        <button class="primary-btn" data-action="mistake">+ RECORD MISTAKE</button>
      </div>
      ${data.mistakes.length ? `<div class="list">${data.mistakes.map(m=>`
        <div class="list-item">
          <div><strong>${escapeHTML(m.topic)}</strong><small>${escapeHTML(m.reason)}</small><small>${escapeHTML(m.lesson)}</small></div>
          <span class="pill">${escapeHTML(m.subject)}</span>
        </div>`).join("")}</div>` : empty("Record your own mistakes and lessons here.")}
    </section>
    <section class="panel" style="margin-top:16px">
      <div class="panel-head"><h3>ACTIVITY HISTORY</h3></div>
      ${data.activity.length ? `<div class="list">${data.activity.map(a=>`
        <div class="list-item"><strong>${escapeHTML(a.message)}</strong><small>${escapeHTML(a.date)}</small></div>
      `).join("")}</div>` : empty("No historical activity yet.")}
    </section>`;
}

const faculty = [
  ["RY","Rahul Yadav Sir","Physics","JEE"],
  ["MR","Manish Raj Sir","Physics","NEET"],
  ["AK","Arvind Kaliya Sir","Mathematics","JEE"],
  ["SJ","Sachin Jakhar Sir","Mathematics","JEE"],
  ["VS","Vipin Sharma Sir","Botany","NEET"],
  ["SS","Samapti Sinha Ma'am","Zoology","NEET"],
  ["SP","Seep Pahuja Ma'am","Zoology","NEET"],
  ["FR","Faisal Razaq Sir","Physical Chemistry","JEE"],
  ["SD","Sudhanshu Sir","Physical Chemistry","NEET"],
  ["RA","Rohit Agarwal Sir","Organic Chemistry","JEE"],
  ["PK","Pankaj Sir","Organic Chemistry","NEET"],
  ["OP","Om Pandey Sir","Inorganic Chemistry","JEE + NEET"]
];

function facultyPage() {
  return `
    ${pageHeading("FACULTY", "A curated educator recommendation directory.")}
    <div class="faculty-grid">
      ${faculty.map(f=>`
        <div class="faculty-card">
          <div class="faculty-avatar">${f[0]}</div>
          <h3>${escapeHTML(f[1])}</h3>
          <p>${escapeHTML(f[2])}</p>
          <span class="pill">${escapeHTML(f[3])}</span>
          <p style="margin-top:12px">Recommended educator</p>
        </div>`).join("")}
    </div>
    <p style="color:var(--muted);font-size:12px;margin-top:16px">Directory only. No external links, lectures or study materials.</p>`;
}

function jarvisPage() {
  return `
    ${pageHeading("JARVIS", "Your personal academic intelligence advisor.")}
    <div class="grid two-grid">
      <section class="panel rank-card">
        <div class="eyebrow">STARK-INSPIRED INTERFACE</div>
        <div class="rank-orb">J</div>
        <h2 style="font:700 20px Orbitron;margin:0">J.A.R.V.I.S.</h2>
        <p style="color:var(--muted)">Academic Intelligence Interface</p>
        <span class="pill">REACTIVE MODE</span>
        <p style="color:var(--muted);font-size:12px;margin-top:20px">Frontend demonstration. Real AI connection requires a secure backend.</p>
      </section>
      <section class="panel">
        <div class="panel-head"><h3>ACADEMIC CONTEXT</h3></div>
        <div class="list-item"><strong>Exam</strong><span class="pill">${escapeHTML(data.profile.exam)}</span></div>
        <div class="list-item"><strong>Class</strong><span class="pill">${escapeHTML(data.profile.className)}</span></div>
        <div class="list-item"><strong>Backlogs</strong><span class="pill">${pendingBacklogs()}</span></div>
        <div class="list-item"><strong>Study hours</strong><span class="pill">${totalStudyHours().toFixed(1)}</span></div>
      </section>
    </div>
    <section class="panel chat-box" style="margin-top:16px">
      <div class="panel-head"><h3>◉ JARVIS CONVERSATION</h3><small>DEMO MODE</small></div>
      <div class="chat-messages" id="chatMessages">
        <div class="chat-msg jarvis"><small>JARVIS</small>System online, Yuvraj. I can currently display your recorded academic data. Full AI reasoning will be enabled after backend integration.</div>
      </div>
      <form class="chat-form" id="chatForm">
        <input class="chat-input" id="chatInput" placeholder="Ask about your academic records..." autocomplete="off">
        <button class="primary-btn">SEND</button>
      </form>
    </section>`;
}

function settingsPage() {
  return `
    ${pageHeading("SETTINGS", "Your private account and application preferences.")}
    <section class="panel">
      <div class="panel-head"><h3>STUDENT PROFILE</h3></div>
      <form id="profileForm" class="form-grid">
        <div class="field"><label>FULL NAME</label><input name="name" value="${escapeHTML(data.profile.name)}" required></div>
        <div class="field"><label>USERNAME</label><input name="username" value="${escapeHTML(data.profile.username)}" required></div>
        <div class="field"><label>CLASS</label>
          <select name="className">
            ${["Class 11","Class 12","Dropper"].map(x=>`<option ${data.profile.className===x?"selected":""}>${x}</option>`).join("")}
          </select>
        </div>
        <div class="field"><label>EXAM</label>
          <select name="exam">
            ${["JEE","NEET"].map(x=>`<option ${data.profile.exam===x?"selected":""}>${x}</option>`).join("")}
          </select>
        </div>
        <div class="field"><label>TARGET YEAR</label><input name="target" value="${escapeHTML(data.profile.target)}"></div>
        <div class="field full"><button class="primary-btn">SAVE PROFILE</button></div>
      </form>
    </section>
    <section class="panel" style="margin-top:16px">
      <div class="panel-head"><h3>DATA MANAGEMENT</h3></div>
      <p style="color:var(--muted);font-size:13px">This prototype stores demo data in this browser only.</p>
      <div class="form-actions">
        <button class="secondary-btn" data-action="export">EXPORT DEMO DATA</button>
        <button class="danger-btn" data-action="reset">RESET DEMO DATA</button>
      </div>
    </section>`;
}

const pages = {
  command: ["Command Centre", commandPage],
  ascension: ["Ascension", ascensionPage],
  overdrive: ["Overdrive", overdrivePage],
  momentum: ["Momentum", momentumPage],
  strategy: ["Strategy", strategyPage],
  intel: ["Intel", intelPage],
  trials: ["Trials", trialsPage],
  archive: ["Archive", archivePage],
  faculty: ["Faculty", facultyPage],
  jarvis: ["JARVIS", jarvisPage],
  settings: ["Settings", settingsPage]
};

function render(page = currentPage) {
  currentPage = pages[page] ? page : "command";
  const [title, renderFunction] = pages[currentPage];

  document.getElementById("pageTitle").textContent = title;
  document.getElementById("breadcrumb").textContent = currentPage.toUpperCase();
  document.getElementById("view").innerHTML = renderFunction();

  document.querySelectorAll("[data-page]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.page === currentPage);
  });

  document.getElementById("sidebar").classList.remove("mobile-open");
}

function navigate(page) {
  render(page);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", event => {
  const nav = event.target.closest("[data-page]");
  if (nav) {
    navigate(nav.dataset.page);
    return;
  }

  const action = event.target.closest("[data-action]");
  if (!action) return;

  const type = action.dataset.action;
  const index = Number(action.dataset.index);

  if (type === "study") addStudy();
  if (type === "backlog") addBacklog();
  if (type === "task") addTask();
  if (type === "trial") addTrial();
  if (type === "mistake") addMistake();

  if (type === "complete-backlog") {
    data.backlogs[index].status = "Completed";
    save(); recordActivity("Completed backlog: " + data.backlogs[index].name);
    render(); toast("Backlog marked completed.");
  }

  if (type === "delete-backlog") {
    if (confirm("Delete this backlog record?")) {
      data.backlogs.splice(index, 1); save(); render(); toast("Backlog deleted.");
    }
  }

  if (type === "toggle-task") {
    data.tasks[index].done = !data.tasks[index].done;
    save(); recordActivity("Updated task: " + data.tasks[index].title);
    render(); toast("Task updated.");
  }

  if (type === "delete-task") {
    data.tasks.splice(index, 1); save(); render(); toast("Task deleted.");
  }

  if (type === "progress") {
    const value = prompt("Enter new progress percentage (0–100):", data.subjects[index].progress);
    if (value === null) return;
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0 || n > 100) return toast("Enter a valid percentage.");
    data.subjects[index].progress = n;
    save(); recordActivity("Updated " + data.subjects[index].name + " progress.");
    render(); toast("Progress updated.");
  }

  if (type === "export") exportData();

  if (type === "reset") {
    if (confirm("Reset all local demo data? This cannot be undone.")) {
      data = structuredClone(defaultData);
      save(); render(); toast("Demo data reset.");
    }
  }
});

function addStudy() {
  const subject = prompt("Subject (Physics / Chemistry / Mathematics):");
  if (!subject) return;
  const hours = Number(prompt("Study duration in hours:"));
  if (!Number.isFinite(hours) || hours <= 0 || hours > 24) return toast("Enter valid study hours.");
  const note = prompt("Optional session note:") || "";
  data.sessions.push({ subject, hours, note, date: today() });
  save(); recordActivity("Logged " + hours + " study hours in " + subject);
  render(); toast("Study session recorded.");
}

function addBacklog() {
  const name = prompt("Chapter name:");
  if (!name) return;
  const subject = prompt("Subject (Physics / Chemistry / Mathematics):");
  if (!subject) return;
  const priority = prompt("Priority: High / Medium / Low", "Medium");
  const valid = ["high","medium","low"];
  if (!valid.includes(String(priority).toLowerCase())) return toast("Invalid priority.");
  data.backlogs.push({
    name, subject,
    priority: priority[0].toUpperCase()+priority.slice(1).toLowerCase(),
    status: "Pending"
  });
  save(); recordActivity("Added backlog: " + name);
  render(); toast("Backlog added.");
}

function addTask() {
  const title = prompt("Task title:");
  if (!title) return;
  const subject = prompt("Subject:");
  if (!subject) return;
  const date = prompt("Due date (YYYY-MM-DD):", today()) || today();
  data.tasks.push({ title, subject, date, done: false });
  save(); recordActivity("Added study task: " + title);
  render(); toast("Task added.");
}

function addTrial() {
  const name = prompt("External test name:");
  if (!name) return;
  const marks = prompt("Total marks obtained:");
  if (marks === null || marks.trim() === "") return;
  const date = prompt("Test date (YYYY-MM-DD):", today()) || today();
  const exam = prompt("Exam type (JEE / NEET):", data.profile.exam) || data.profile.exam;
  const physics = prompt("Physics score (optional):") || "";
  const chemistry = prompt("Chemistry score (optional):") || "";
  const third = prompt("Mathematics / Biology score (optional):") || "";
  data.trials.push({ name, marks, date, exam, physics, chemistry, third });
  save(); recordActivity("Recorded external test: " + name);
  render(); toast("Test result saved.");
}

function addMistake() {
  const topic = prompt("Topic or question reference:");
  if (!topic) return;
  const subject = prompt("Subject:");
  if (!subject) return;
  const reason = prompt("What was the mistake?");
  if (!reason) return;
  const lesson = prompt("What is the correct approach or lesson?");
  if (!lesson) return;
  data.mistakes.push({ topic, subject, reason, lesson });
  save(); recordActivity("Recorded a mistake: " + topic);
  render(); toast("Mistake saved in Archive.");
}

function exportData() {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "YUVRYX-demo-data.json";
  a.click();
  URL.revokeObjectURL(url);
  toast("Export prepared.");
}

/* JARVIS demo responses — not a real AI connection */

function jarvisReply(message) {
  const q = message.toLowerCase();

  if (q.includes("backlog")) {
    return `You currently have ${pendingBacklogs()} pending backlogs. Open OVERDRIVE to review them.`;
  }
  if (q.includes("hour") || q.includes("study")) {
    return `Your recorded study time is ${totalStudyHours().toFixed(1)} hours across ${data.sessions.length} sessions.`;
  }
  if (q.includes("task")) {
    return `You have ${data.tasks.length - completedTasks()} pending tasks and ${completedTasks()} completed tasks.`;
  }
  if (q.includes("progress")) {
    return data.subjects.map(s => `${s.name}: ${s.progress}%`).join(" | ");
  }
  if (q.includes("test") || q.includes("trial")) {
    return `You have recorded ${data.trials.length} external test results in TRIALS.`;
  }
  if (q.includes("hello") || q.includes("hi")) {
    return "Hello, Yuvraj. System online. What academic record would you like to review?";
  }
  return "This demo can retrieve your recorded backlogs, study hours, tasks, subject progress and test records. Full AI reasoning will be integrated through a secure backend.";
}

document.addEventListener("submit", event => {
  if (event.target.id === "chatForm") {
    event.preventDefault();
    const input = document.getElementById("chatInput");
    const message = input.value.trim();
    if (!message) return;

    const messages = document.getElementById("chatMessages");
    messages.insertAdjacentHTML("beforeend", `
      <div class="chat-msg user"><small>YOU</small>${escapeHTML(message)}</div>
    `);

    const reply = jarvisReply(message);
    messages.insertAdjacentHTML("beforeend", `
      <div class="chat-msg jarvis"><small>JARVIS · DEMO</small>${escapeHTML(reply)}</div>
    `);

    chatHistory.push({ user: message, jarvis: reply, date: new Date().toISOString() });
    input.value = "";
    messages.scrollTop = messages.scrollHeight;
  }

  if (event.target.id === "profileForm") {
    event.preventDefault();
    const form = new FormData(event.target);
    data.profile.name = form.get("name");
    data.profile.username = form.get("username");
    data.profile.className = form.get("className");
    data.profile.exam = form.get("exam");
    data.profile.target = form.get("target");
    save();
    recordActivity("Updated student profile.");
    render("settings");
    toast("Profile updated.");
  }
});

/* SIDEBAR CONTROLS */

document.getElementById("collapseBtn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("collapsed");
});

document.getElementById("mobileMenu").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("mobile-open");
});

/* LIVE CLOCK */

function updateClock() {
  document.getElementById("clock").textContent =
    new Date().toLocaleTimeString("en-IN", { hour12: false });
}
updateClock();
setInterval(updateClock, 1000);

/* INITIALISE */

render("command");

/* =====================================
   YUVRYX — AUTHENTICATION SYSTEM
===================================== */

(() => {
  const API_URL = "https://yuvryx-backend.onrender.com";

  const authScreen = document.getElementById("authScreen");
  const appShell = document.querySelector(".app-shell");

  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  const loginTab = document.getElementById("loginTab");
  const registerTab = document.getElementById("registerTab");

  const authMessage = document.getElementById("authMessage");

  if (!authScreen || !appShell || !loginForm || !registerForm) {
    console.error("YUVRYX: Authentication HTML elements missing.");
    return;
  }

  // Lock dashboard until authentication succeeds.
  appShell.classList.add("auth-locked");

  function showMessage(message, isError = false) {
    authMessage.textContent = message;
    authMessage.style.color = isError ? "#ff7070" : "#42e8ff";
  }

  function switchTab(mode) {
    const isLogin = mode === "login";

    loginForm.hidden = !isLogin;
    registerForm.hidden = isLogin;

    loginTab.classList.toggle("active", isLogin);
    registerTab.classList.toggle("active", !isLogin);

    showMessage("");
  }

  loginTab.addEventListener("click", () => switchTab("login"));
  registerTab.addEventListener("click", () => switchTab("register"));

  async function authenticate(endpoint, username, password, form) {
    const submitButton = form.querySelector('button[type="submit"]');

    submitButton.disabled = true;
    showMessage("Connecting to YUVRYX...");

    try {
      const response = await fetch(`${API_URL}/api/auth/${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || result.error || "Authentication failed.");
      }

      if (!result.token) {
        throw new Error("Authentication token missing from server.");
      }

      await yuvryxAuth.signInWithCustomToken(result.token);

      showMessage("Authentication successful.");

    } catch (error) {
      console.error("YUVRYX authentication error:", error);
      showMessage(error.message || "Something went wrong.", true);
    } finally {
      submitButton.disabled = false;
    }
  }

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value;

    await authenticate("login", username, password, loginForm);
  });

  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document.getElementById("registerUsername").value.trim();
    const password = document.getElementById("registerPassword").value;

    if (!/^[a-z0-9_]{3,20}$/.test(username)) {
      showMessage("Use 3–20 lowercase letters, numbers or underscores.", true);
      return;
    }

    if (password.length < 8) {
      showMessage("Password must contain at least 8 characters.", true);
      return;
    }

    await authenticate("register", username, password, registerForm);
  });

  // Restore the dashboard when a valid Firebase session exists.
 
const identityScreen = document.getElementById("identityScreen");
const identityForm = document.getElementById("identityForm");
const identityMessage = document.getElementById("identityMessage");

async function loadStudentProfile(user) {
  try {
    const token = await user.getIdToken();

    const response = await fetch(`${API_URL}/api/student/profile`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Profile loading failed.");
    }

    const profile = result.profile;

    if (
      !profile.fullName ||
      !profile.class ||
      !profile.exam ||
      !profile.targetYear
    ) {
      authScreen.style.display = "none";
      identityScreen.style.display = "flex";
      appShell.classList.add("auth-locked");
      return;
    }

    window.yuvryxStudentProfile = profile;

    identityScreen.style.display = "none";
    authScreen.style.display = "none";
    appShell.classList.remove("auth-locked");

    console.log("YUVRYX: Student profile loaded.");
  } catch (error) {
    console.error("Profile loading error:", error);
    showMessage("Could not load your profile. Please refresh.", true);
  }
}

yuvryxAuth.onAuthStateChanged(user => {
  if (user) {
    loadStudentProfile(user);
  } else {
    identityScreen.style.display = "none";
    authScreen.style.display = "flex";
    appShell.classList.add("auth-locked");
    switchTab("login");
    console.log("YUVRYX: Login required.");
  }
});

identityForm.addEventListener("submit", async event => {
  event.preventDefault();

  const user = yuvryxAuth.currentUser;
  if (!user) return;

  const submitButton = identityForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  identityMessage.textContent = "Saving student identity...";

  try {
    const token = await user.getIdToken();

    const profileData = {
      fullName: document.getElementById("identityName").value.trim(),
      studentClass: document.getElementById("identityClass").value,
      exam: document.getElementById("identityExam").value,
      targetYear: Number(document.getElementById("identityYear").value)
    };

    const response = await fetch(`${API_URL}/api/student/profile`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(profileData)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Profile could not be saved.");
    }

    window.yuvryxStudentProfile = result.profile;

    identityMessage.textContent = "Identity saved successfully.";

    identityScreen.style.display = "none";
    appShell.classList.remove("auth-locked");

    console.log("YUVRYX: Student identity initialized.");

  } catch (error) {
    console.error("Identity save error:", error);
    identityMessage.textContent = error.message;
  } finally {
    submitButton.disabled = false;
  }
});


  console.log("YUVRYX authentication interface connected.");
})();

console.log("YUVRYX SYSTEM INITIALISED — BUILD 001");