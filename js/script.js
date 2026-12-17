/* =====================================================
   PART 1: YOUR DATA  (edit this part to personalise)
   Everything below is SAMPLE placeholder content.
   Replace it with things you have really done.
   ===================================================== */

// Typing animation phrases in the hero
const typingPhrases = ["BCA 1st-Year Student", "Aspiring Developer", "Curious Problem Solver"];

// Skills: level is 0-100 (be honest, it is fine to be a beginner!)
const skillGroups = {
  "Programming Languages": [["C", 40], ["Python", 35], ["Java", 20], ["JavaScript", 25]],
  "Web Development": [["HTML", 50], ["CSS", 40], ["JavaScript (Web)", 25]],
  "Computer Science Fundamentals": [["Data Structures and Algorithms", 20], ["Object-Oriented Programming", 25], ["Database Management Systems", 20], ["Computer Networks", 15], ["Operating Systems", 15]],
  "Tools and Platforms": [["Git and GitHub", 25], ["VS Code", 50], ["MySQL", 20], ["Linux basics", 20]]
};

// Achievements: category must match one of the six names used below
const achievements = [
  { title: "Sample: Semester Result", category: "Academic", desc: "Replace with a real result, rank or academic recognition.", date: "Year 1, Sem 1", link: "" },
  { title: "Sample: HackerRank Practice", category: "Programming", desc: "Replace with the real number of problems or badges you earned.", date: "2026", link: "https://www.hackerrank.com/" },
  { title: "Sample: Calculator App", category: "Project", desc: "Replace with a project you actually built and what you learned.", date: "2026", link: "" },
  { title: "Sample: Workshop Attended", category: "Technical Event", desc: "Replace with a real workshop, hackathon or event.", date: "Year 1", link: "" },
  { title: "Sample: Online Course", category: "Learning", desc: "Replace with a real course, such as NPTEL, you completed.", date: "2026", link: "" },
  { title: "Sample: Helped at a College Event", category: "Leadership", desc: "Replace with real volunteering or club work.", date: "Year 1", link: "" }
];
const achievementCategories = ["All", "Academic", "Programming", "Project", "Technical Event", "Learning", "Leadership"];

// Projects: set github / demo to your real links (use "" if none yet)
const projects = [
  { title: "Personal Portfolio Website", tech: ["HTML", "CSS", "JavaScript"], desc: "A responsive site that showcases my learning journey.", github: "", demo: "" },
  { title: "Simple Calculator", tech: ["HTML", "CSS", "JavaScript"], desc: "A calculator for basic arithmetic with a clean interface.", github: "", demo: "" },
  { title: "Student Record Management System", tech: ["Python"], desc: "Add, view, update and delete student records from the terminal.", github: "", demo: "" },
  { title: "To-Do List Application", tech: ["JavaScript"], desc: "Add, complete and delete tasks in the browser.", github: "", demo: "" },
  { title: "Library Management System", tech: ["Python", "MySQL"], desc: "Track books and members using a MySQL database.", github: "", demo: "" },
  { title: "Number Guessing Game", tech: ["Python"], desc: "The computer picks a number and you guess it with hints.", github: "", demo: "" },
  { title: "Tic-Tac-Toe Game", tech: ["HTML", "CSS", "JavaScript"], desc: "A two-player game that detects wins and draws.", github: "", demo: "" }
];

// Certificates: link is the certificate URL or image path
const certificates = [
  { title: "Sample: Programming Fundamentals", org: "Issuing organisation", date: "Month Year", link: "" },
  { title: "Sample: Python Certificate", org: "Issuing organisation", date: "Month Year", link: "" },
  { title: "Sample: Web Development Certificate", org: "Issuing organisation", date: "Month Year", link: "" },
  { title: "Sample: Database Certificate", org: "Issuing organisation", date: "Month Year", link: "" },
  { title: "Sample: Technical Workshop", org: "College / organiser", date: "Month Year", link: "" },
  { title: "Sample: Online Course Completion", org: "Platform name", date: "Month Year", link: "" }
];

// Workshops & activities timeline (newest first)
const activities = [
  { title: "Sample: Tech Fest Participation", when: "Month Year", text: "Replace with what you did and learned." },
  { title: "Sample: Hackathon", when: "Month Year", text: "Replace with your real participation." },
  { title: "Sample: Coding Bootcamp or Workshop", when: "Month Year", text: "Replace with the real topic." },
  { title: "Sample: Peer-Learning Session", when: "Month Year", text: "Replace with a session you attended or led." },
  { title: "Sample: Volunteering", when: "Month Year", text: "Replace with real volunteering work." }
];

// Education timeline
const education = [
  { title: "Bachelor of Computer Applications (BCA), First Year", when: "2026 - Expected graduation: 2029", text: "Jain University Kochi." },
  { title: "[Previous qualification, e.g. Higher Secondary]", when: "[Years]", text: "[School name], [board], [stream or result if you wish]." }
];

/* =====================================================
   PART 2: HELPER FUNCTIONS
   ===================================================== */

// Shortcut for document.getElementById
const $ = (id) => document.getElementById(id);

// Build a timeline list from an array
function renderTimeline(listId, items) {
  $(listId).innerHTML = items.map((i) =>
    `<li><h3>${i.title}</h3><span class="when">${i.when}</span><p>${i.text}</p></li>`).join("");
}

// Only allow real links; otherwise show a button that tells the user what to do
function linkButton(label, url, extraClass) {
  if (url) return `<a class="btn btn-small ${extraClass}" href="${url}" target="_blank" rel="noopener">${label}</a>`;
  return `<button class="btn btn-small ${extraClass} no-link" type="button">${label}</button>`;
}

/* =====================================================
   PART 3: BUILD THE PAGE CONTENT
   ===================================================== */

// ----- Skills (with remove and add) -----
function renderSkills() {
  const box = $("skillsContainer");
  box.innerHTML = "";
  for (const group in skillGroups) {
    const div = document.createElement("div");
    div.className = "skill-group";
    div.innerHTML = `<h3>${group}</h3><div class="skill-list"></div>`;
    skillGroups[group].forEach((skill, index) => {
      const item = document.createElement("div");
      item.className = "skill";
      item.innerHTML = `<span class="skill-name">${skill[0]}</span>
        <button class="skill-remove" aria-label="Remove ${skill[0]}">×</button>
        <div class="bar"><div class="bar-fill" data-level="${skill[1]}"></div></div>`;
      item.querySelector("button").addEventListener("click", () => { skillGroups[group].splice(index, 1); renderSkills(); });
      div.querySelector(".skill-list").appendChild(item);
    });
    box.appendChild(div);
  }
  // Animate bars a moment after drawing them
  setTimeout(() => document.querySelectorAll(".bar-fill").forEach((b) => (b.style.width = b.dataset.level + "%")), 50);
}

$("skillGroup").innerHTML = Object.keys(skillGroups).map((g) => `<option>${g}</option>`).join("");
$("addSkillForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("skillName").value.trim();
  if (!name) return;
  skillGroups[$("skillGroup").value].push([name, Number($("skillLevel").value)]);
  $("skillName").value = "";
  renderSkills();
});

// ----- Achievements with category filter -----
function renderAchievements(filter) {
  const list = filter === "All" ? achievements : achievements.filter((a) => a.category === filter);
  $("achGrid").innerHTML = list.map((a) => `
    <article class="ach-card">
      <div class="ach-proof" role="img" aria-label="Certificate or proof image placeholder">Proof image placeholder</div>
      <div class="ach-body">
        <div class="ach-meta"><span class="tag">${a.category}</span><span>${a.date}</span></div>
        <h3>${a.title}</h3>
        <p>${a.desc}</p>
        <span class="sample-note">Sample placeholder</span>
        ${a.link ? `<a class="btn btn-small btn-outline" href="${a.link}" target="_blank" rel="noopener">View link</a>` : ""}
      </div>
    </article>`).join("");
}
$("achFilters").innerHTML = achievementCategories.map((c, i) =>
  `<button class="filter-btn ${i === 0 ? "active" : ""}" data-cat="${c}">${c}</button>`).join("");
$("achFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderAchievements(btn.dataset.cat);
});

// ----- Projects (click a card to flip it) -----
$("projectGrid").innerHTML = projects.map((p) => `
  <div class="project" tabindex="0" role="button" aria-label="Flip card for ${p.title}">
    <div class="project-inner">
      <div class="project-face">
        <div class="project-preview" role="img" aria-label="Preview placeholder for ${p.title}">Preview image</div>
        <h3>${p.title}</h3>
        <div class="chips">${p.tech.map((t) => `<span class="chip">${t}</span>`).join("")}</div>
        <div class="project-links">${linkButton("GitHub", p.github, "btn-outline")}${linkButton("Live Demo", p.demo, "btn-primary")}</div>
      </div>
      <div class="project-face project-back">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <p class="sample-note">Sample project idea. Click again to flip back.</p>
      </div>
    </div>
  </div>`).join("");

document.querySelectorAll(".project").forEach((card) => {
  const flip = (e) => {
    if (e.target.closest(".btn")) return; // let buttons work normally
    card.classList.toggle("flipped");
  };
  card.addEventListener("click", flip);
  card.addEventListener("keydown", (e) => { if (e.key === "Enter") flip(e); });
});

// Buttons without a link explain what to do instead of doing nothing
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("no-link")) {
    alert("No link added yet. Open js/script.js and add your GitHub or demo link to this item.");
  }
});

// ----- Certificates with preview popup -----
$("certGrid").innerHTML = certificates.map((c, i) => `
  <article class="card cert">
    <h3>${c.title}</h3>
    <span class="org">${c.org}</span>
    <span class="date">${c.date}</span>
    <button class="btn btn-small btn-outline" data-cert="${i}">View Certificate</button>
  </article>`).join("");

const modal = $("modal");
$("certGrid").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-cert]");
  if (!btn) return;
  const c = certificates[btn.dataset.cert];
  $("modalTitle").textContent = c.title;
  $("modalText").textContent = `${c.org} - ${c.date}`;
  // If you add a real image path in "link", it is shown here
  $("modalImg").innerHTML = c.link ? `<img src="${c.link}" alt="Certificate: ${c.title}" style="max-width:100%;max-height:100%">` : "Certificate image placeholder";
  modal.hidden = false;
  $("modalClose").focus();
});
function closeModal() { modal.hidden = true; }
$("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

renderTimeline("activityTimeline", activities);
renderTimeline("eduTimeline", education);
renderSkills();
renderAchievements("All");
$("year").textContent = new Date().getFullYear();

/* =====================================================
   PART 4: INTERACTIVE FEATURES
   ===================================================== */

// ----- Hamburger menu -----
const hamburger = $("hamburger"), navLinks = $("navLinks");
hamburger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  hamburger.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", open);
});
// Close the menu after choosing a link (smooth scrolling itself is done in CSS)
navLinks.addEventListener("click", (e) => {
  if (e.target.classList.contains("nav-link")) { navLinks.classList.remove("open"); hamburger.classList.remove("open"); }
});

// ----- Typing animation -----
let phraseIndex = 0, charIndex = 0, deleting = false;
function type() {
  const word = typingPhrases[phraseIndex];
  charIndex += deleting ? -1 : 1;
  $("typing").textContent = word.substring(0, charIndex);
  let delay = deleting ? 50 : 100;
  if (!deleting && charIndex === word.length) { deleting = true; delay = 1400; }
  else if (deleting && charIndex === 0) { deleting = false; phraseIndex = (phraseIndex + 1) % typingPhrases.length; delay = 400; }
  setTimeout(type, delay);
}
type();

// ----- Scroll reveal -----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visible"); revealObserver.unobserve(en.target); } });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ----- Active nav link + back-to-top button -----
const sections = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll(".nav-link");
window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach((s) => { if (window.scrollY >= s.offsetTop - 140) current = s.id; });
  links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + current));
  $("backTop").classList.toggle("show", window.scrollY > 500);
});
$("backTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ----- Dark / light mode (remembered if the browser allows it) -----
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  $("themeToggle").textContent = theme === "light" ? "☀" : "☾";
  try { localStorage.setItem("theme", theme); } catch (err) { /* storage blocked, ignore */ }
}
let saved = "dark";
try { saved = localStorage.getItem("theme") || "dark"; } catch (err) { /* ignore */ }
setTheme(saved);
$("themeToggle").addEventListener("click", () => {
  setTheme(document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light");
});

// ----- Contact form validation (no server, nothing is sent) -----
$("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const fields = [
    ["cName", "errName", "Enter your name."],
    ["cEmail", "errEmail", "Enter a valid email like name@example.com."],
    ["cSubject", "errSubject", "Enter a subject."],
    ["cMessage", "errMessage", "Write a message of at least 10 characters."]
  ];
  let valid = true;
  fields.forEach(([inputId, errId, msg]) => {
    const value = $(inputId).value.trim();
    let ok = value !== "";
    if (inputId === "cEmail") ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if (inputId === "cMessage") ok = value.length >= 10;
    $(errId).textContent = ok ? "" : msg;
    if (!ok) valid = false;
  });
  const note = $("formNote");
  if (valid) {
    note.textContent = "Looks good! This demo has no backend, so nothing was sent. Email me directly using the address above.";
    note.classList.add("ok");
    $("contactForm").reset();
  } else {
    note.classList.remove("ok");
  }
});
