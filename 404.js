/* ================= 404 PAGE JS ================= */

/* PAGE LOAD ANIMATION */

window.addEventListener("load", () => {

  const content =
  document.querySelector(".error-content");

  content.style.opacity = "0";
  content.style.transform = "scale(0.8)";

  setTimeout(() => {

    content.style.transition =
    "all 1s ease";

    content.style.opacity = "1";
    content.style.transform =
    "scale(1)";

  }, 200);

});

/* ================= FLOATING EFFECT ================= */

const errorNumber =
document.querySelector(".error-content h1");

let float = 0;

setInterval(() => {

  float += 0.05;

  errorNumber.style.transform =
  `translateY(${Math.sin(float) * 8}px)`;

}, 20);

/* ================= BUTTON RIPPLE EFFECT ================= */

const buttons =
document.querySelectorAll(".btn-group a");

buttons.forEach(button => {

  button.addEventListener("mouseenter", () => {

    button.style.boxShadow =
    "0 0 25px rgba(255,255,255,0.4)";

  });

  button.addEventListener("mouseleave", () => {

    button.style.boxShadow = "none";

  });

});

/* ================= RANDOM GLOW EFFECT ================= */

const glows =
document.querySelectorAll(".glow");

setInterval(() => {

  glows.forEach(glow => {

    const randomScale =
    1 + Math.random() * 0.2;

    glow.style.transform =
    `scale(${randomScale})`;

  });

}, 2000);

/* ================= AUTO REDIRECT OPTIONAL ================= */

/*

setTimeout(() => {

  window.location.href = "index.html";

}, 10000);

*/

/* Uncomment above code for auto redirect after 10 seconds */