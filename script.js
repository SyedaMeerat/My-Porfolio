// Mobile Menu
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("active"));
});

// Download CV (Demo)
document.getElementById("downloadCV").addEventListener("click", (e) => {
  e.preventDefault();
  alert("CV download link add karo (PDF file) 😄");
});

// WhatsApp Button
const whatsappNumber = "923001234567"; // apna number yahan add karo
const whatsappMessage = encodeURIComponent("Hi! I want to hire you for a website.");

document.getElementById("whatsappBtn").href =
  `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

// Contact Form
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  msg.textContent = `Thanks ${name}! Your message has been sent successfully 💜`;

  form.reset();
});

// Scroll Reveal
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll(){
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if(top < windowHeight - 80){
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
