const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", event => {
    if (!menuToggle.contains(event.target) && !navLinks.contains(event.target)) {
      navLinks.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Highlight the current page in the main navigation.
const currentFile = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("#navLinks a").forEach(link => {
  if (link.getAttribute("href") === currentFile) link.classList.add("active");
});

// Reveal content as it enters the screen.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// Shared footer: the legal pages are linked here on every page.
const footer = document.getElementById("siteFooter");
if (footer) {
  footer.innerHTML = `
    <div class="container footer-inner">
      <a class="logo" href="index.html">NAIJA <span>LEGACY</span></a>
      <p>Celebrating our past. Appreciating our present. Inspiring our future.</p>
      <div class="footer-links">
        <a href="index.html">Home</a>
        <a href="history.html">History</a>
        <a href="achievements.html">Achievements</a>
        <a href="culture.html">Culture</a>
        <a href="recent-events.html">Recent Events</a>
        <a href="about.html">About</a>
        <a href="terms.html">Terms &amp; Conditions</a>
        <a href="privacy.html">Privacy Policy</a>
      </div>
      <div class="footer-bottom">© ${new Date().getFullYear()} Naija Legacy. Educational project.</div>
    </div>`;
}
