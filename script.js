const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Skills: [name, icon, level]. 1 = Learning, 2 = Practising, 3 = Used in projects.
   Edit these numbers so they match your real ability. */
const skills = [
  ["Python", "code", 3],
  ["Pandas", "table", 3],
  ["NumPy", "sigma", 2],
  ["SQL", "database", 2],
  ["MySQL", "server", 2],
  ["Excel", "sheet", 2],
  ["Power BI", "bar-chart-3", 3],
  ["Data Cleaning", "filter", 3],
  ["Data Visualization", "pie-chart", 3],
  ["HTML", "file-code", 3],
  ["CSS", "palette", 3],
  ["JavaScript", "braces", 3],
];
const levels = ["", "Learning", "Practising", "Used in projects"];
$("#skillGrid").innerHTML = skills
  .map(
    ([name, icon, level]) => `
  <article class="card skill reveal">
    <i data-lucide="${icon}"></i><h3>${name}</h3>
    <div class="meter" aria-hidden="true">${[1, 2, 3].map((n) => `<i class="${n <= level ? "on" : ""}"></i>`).join("")}</div>
    <small>${levels[level]}</small>
  </article>`,
  )
  .join("");

/* Icons (the page still works if the CDN is unavailable) */
window.lucide?.createIcons();

/* Loader */
const hideLoader = () => $(".loader").classList.add("done");
addEventListener("load", hideLoader);
setTimeout(hideLoader, 2500);

/* Typing effect */
const roles = [
  "Data Analyst",
  "Python Developer",
  "SQL Enthusiast",
  "Power BI Learner",
];
let role = 0,
  chars = 0,
  deleting = false;
function type() {
  const word = roles[role];
  chars += deleting ? -1 : 1;
  $("#typed").textContent = word.slice(0, chars);
  let wait = deleting ? 45 : 90;
  if (!deleting && chars === word.length) {
    deleting = true;
    wait = 1400;
  } else if (deleting && chars === 0) {
    deleting = false;
    role = (role + 1) % roles.length;
  }
  setTimeout(type, wait);
}
if (!calm) {
  $("#typed").textContent = "";
  type();
}

/* Mobile menu */
const menu = $(".menu"),
  links = $("#links");
function setMenu(open) {
  menu.classList.toggle("open", open);
  links.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menu.addEventListener("click", () =>
  setMenu(!links.classList.contains("open")),
);
links.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

/* Sticky navbar, back-to-top and active link */
function onScroll() {
  $(".nav").classList.toggle("scrolled", scrollY > 30);
  $(".top").classList.toggle("show", scrollY > 600);
  let current = "home";
  $$("main section").forEach((s) => {
    if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id;
  });
  $$("#links a").forEach((a) =>
    a.classList.toggle("active", a.hash === `#${current}`),
  );
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* Scroll reveal */
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }),
  { threshold: 0.1 },
);
$$(".reveal").forEach((el) => observer.observe(el));

/* Card glow follows the pointer */
$$(".grid .card").forEach((card) =>
  card.addEventListener("pointermove", (e) => {
    const box = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - box.left}px`);
    card.style.setProperty("--y", `${e.clientY - box.top}px`);
  }),
);

/* Contact form: opens the visitor's email app (static hosts have no server) */
$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const to = $("#email").getAttribute("href").replace("mailto:", "");
  if (to.endsWith("@example.com")) {
    $("#status").textContent =
      "Email is not set up yet. Please reach out on LinkedIn.";
    return;
  }
  const subject = encodeURIComponent(
    `Portfolio enquiry from ${data.get("name")}`,
  );
  const body = encodeURIComponent(
    `${data.get("message")}\n\nReply to: ${data.get("email")}`,
  );
  location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  $("#status").textContent =
    "Your email app should open. Press send there to finish.";
});

$("#year").textContent = new Date().getFullYear();
