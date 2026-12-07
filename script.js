// Public destinations only. Leave blank for the standalone screenshot demo.
const portalUrl = "";
const galleryUrl = "";
const eventArchiveUrls = { "2025-2026": "", "2024-2025": "" };
const dialog = document.getElementById("demoDialog");
const loginForm = document.getElementById("loginForm");
const loginId = document.getElementById("loginId");
const loginPassword = document.getElementById("loginPassword");
const loginStatus = document.getElementById("loginStatus");
const loginTabs = [...document.querySelectorAll("[data-login-role]")];
let loginRole = "student";

function selectLoginRole(role) {
  loginRole = role === "faculty" ? "faculty" : "student";
  for (const tab of loginTabs) {
    const selected = tab.dataset.loginRole === loginRole;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }
  document.getElementById("loginPanel").setAttribute("aria-labelledby", `${loginRole}LoginTab`);
  document.getElementById("loginSubmit").textContent = `Login as ${loginRole === "faculty" ? "Faculty" : "Student"}`;
  loginId.placeholder = `${loginRole === "faculty" ? "Faculty" : "Student"} login ID`;
  loginForm.reset();
  loginId.removeAttribute("aria-invalid");
  loginPassword.removeAttribute("aria-invalid");
  loginStatus.textContent = "";
}
for (const tab of loginTabs) {
  tab.addEventListener("click", () => selectLoginRole(tab.dataset.loginRole));
  tab.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const role = event.key === "Home" ? "student" : event.key === "End" ? "faculty" : loginRole === "student" ? "faculty" : "student";
    selectLoginRole(role);
    loginTabs.find(item => item.dataset.loginRole === role).focus();
  });
}
loginForm.addEventListener("submit", event => {
  event.preventDefault();
  const missingId = !loginId.value.trim(), missingPassword = !loginPassword.value;
  loginId.setAttribute("aria-invalid", String(missingId));
  loginPassword.setAttribute("aria-invalid", String(missingPassword));
  if (missingId || missingPassword) {
    loginStatus.textContent = "Enter a sample login ID and demo password.";
    (missingId ? loginId : loginPassword).focus();
    return;
  }
  // A static page cannot authenticate. Never transmit, log or store credentials.
  loginPassword.value = "";
  loginStatus.textContent = "Demo only: no sign-in request was sent.";
  showDemoNotice(`${loginRole === "faculty" ? "Faculty" : "Student"} login demo`, "This is a login interface preview, not a working sign-in service. No credentials were sent or saved. Use the real Sadhana application's login page after the hosted portal is connected.");
});

function showDemoNotice(title, description) {
  document.getElementById("dialogTitle").textContent = title;
  document.getElementById("dialogDescription").textContent = description;
  document.getElementById("message").textContent = description;
  if (!dialog.open) dialog.showModal();
}
function openDestination(url, title, description) {
  if (!url) { showDemoNotice(title, description); return; }
  try {
    const destination = new URL(url);
    if (!["https:", "http:"].includes(destination.protocol) || destination.username || destination.password) throw new Error("Invalid destination");
    window.location.assign(destination.href);
  } catch {
    showDemoNotice("Link not configured", "Enter a valid public HTTP or HTTPS address in script.js. No invalid link was opened.");
  }
}
document.querySelectorAll("[data-section]").forEach(button => button.addEventListener("click", () => {
  showDemoNotice(button.dataset.section, "This demo recreates the Sadhana section in the reference screenshot. For this college section and its complete information, visit the official MCA page.");
}));
document.getElementById("openPortal").addEventListener("click", () => openDestination(portalUrl, "Sadhana Application", "This static demo is not connected to the live Sadhana application. Add its hosted address to portalUrl in script.js when it is ready."));
document.getElementById("openGallery").addEventListener("click", () => openDestination(galleryUrl, "Event Gallery", "This static demo does not load actual event photographs. Add the public gallery address to galleryUrl in script.js to connect this button."));
document.querySelectorAll("[data-archive]").forEach(button => button.addEventListener("click", () => {
  const year = button.dataset.archive;
  openDestination(eventArchiveUrls[year], `Sadhana Events (${year})`, "This is a demonstration archive link. Add the official event-list or PDF address to eventArchiveUrls in script.js when it is available.");
}));
document.getElementById("closeDialog").addEventListener("click", () => dialog.close());
document.getElementById("dismissDialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
const menuToggle = document.getElementById("menuToggle");
const mainNavigation = document.getElementById("mainNavigation");
function setMenuOpen(open) {
  mainNavigation.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}
menuToggle.addEventListener("click", () => setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", event => { if (event.key === "Escape") setMenuOpen(false); });
const compactLayout = window.matchMedia("(max-width: 900px)");
function updateLayout() {
  document.getElementById("quickNavigation").open = !compactLayout.matches;
  setMenuOpen(false);
}
compactLayout.addEventListener("change", updateLayout);
updateLayout();
