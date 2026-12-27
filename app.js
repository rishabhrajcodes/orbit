const visual = document.querySelector(".hero-visual");
const hero = document.querySelector(".hero");

if (
  visual &&
  hero &&
  matchMedia("(pointer: fine)").matches &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  hero.addEventListener("pointermove", (e) => {
    const rect = hero.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 64;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 64;

    visual.style.transform = `translate(${x}px, ${y}px)`;
  });

  hero.addEventListener("pointerleave", () => {
    visual.style.transform = "translate(0, 0)";
  });
}

const typed = document.querySelector("#typed");
const word = "next. ";

if (typed && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let i = 0;
  typed.textContent = "";

  function typeWord() {
    typed.textContent = word.slice(0, ++i);

    if (i < word.length) {
      setTimeout(typeWord, 130);
    }
  }

  setTimeout(typeWord, 1000);
}
