document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = [...document.querySelectorAll("section[id]")];
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-links");
  const yearSpan = document.getElementById("year");

  // Footer year
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Mobile nav
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
      });
    });
  }

  // Active nav link on scroll
  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${id}`
          );
        });
      }
    });
  });

  // Manual vs Automation switch on hero
  const switchBtns = document.querySelectorAll(".switch-btn");
  const switchContents = document.querySelectorAll(".switch-content");

  switchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");

      switchBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      switchContents.forEach((content) => {
        content.classList.toggle(
          "active",
          content.id === targetId
        );
      });
    });
  });

  // Example tabs
  const exampleTabs = document.querySelectorAll(".example-tab");
  const exampleContents = document.querySelectorAll(".example-content");

  exampleTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = tab.getAttribute("data-target");

      exampleTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      exampleContents.forEach((content) => {
        content.classList.toggle(
          "active",
          content.id === targetId
        );
      });
    });
  });
});
