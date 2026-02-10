// ===== MOBILE MENU =====
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Close menu when clicking on link
document.querySelectorAll(".nav-item").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

// ===== HERO TEXT ANIMATION ON LOAD =====
window.addEventListener("load", () => {
  const title = document.querySelector(".hero-title");
  const subtitle = document.querySelector(".hero-subtitle");
  const text = document.querySelector(".hero-text");
  const btns = document.querySelectorAll(".btn");

  setTimeout(() => {
    title.style.transition = "0.9s ease";
    title.style.opacity = 1;
    title.style.transform = "translateY(0)";
  }, 200);

  setTimeout(() => {
    subtitle.style.transition = "0.9s ease";
    subtitle.style.opacity = 1;
    subtitle.style.transform = "translateY(0)";
  }, 450);

  setTimeout(() => {
    text.style.transition = "0.9s ease";
    text.style.opacity = 1;
    text.style.transform = "translateY(0)";
  }, 700);

  btns.forEach((btn, index) => {
    setTimeout(() => {
      btn.style.transition = "0.9s ease";
      btn.style.opacity = 1;
      btn.style.transform = "translateY(0)";
    }, 950 + index * 200);
  });
});

// ===== SECTION REVEAL ON SCROLL =====
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  reveals.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < windowHeight - 120) {
      section.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// ===== CONTACT FORM (DEMO) =====
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Message sent successfully! (Demo)");
});

// Extra work

// ===== SCROLL PROGRESS BAR =====
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;

  document.getElementById("progressBar").style.width = scrollPercent + "%";
});
