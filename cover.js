(() => {
  if (document.querySelector("#gift-guide form")) {
    document.getElementById("by-date").hidden = false;
    document.querySelector(".by-date-link").hidden = false;
  }

  const hero = document.querySelector(".vbg-custom-hero");
  const frame = hero.querySelector("picture");
  const controls = hero.querySelector(".cover-controls");
  const caption = controls.querySelector("[aria-live]");
  const counter = controls.querySelector(".cover-position");
  const photos = [
    [frame.querySelector("img"), caption.textContent],
    ...["love-letter", "ranunculus-edit", "all-because-of-her"].map(id => {
      const article = document.getElementById(id);
      return [article.querySelector("img"), article.querySelector("h3").textContent];
    })
  ];
  let current = 0;
  let requested = 0;
  controls.hidden = false;
  frame.classList.add("browsable");

  async function move(step) {
    const index = requested = (requested + step + photos.length) % photos.length;
    const [source, title] = photos[index];
    const next = source.cloneNode();
    next.loading = "eager";
    next.className = index ? "cover-study" : "";
    try {
      await next.decode();
    } catch {
      if (requested === index) {
        requested = current;
        caption.textContent = "Photo unavailable";
      }
      return;
    }
    if (requested !== index) return;
    current = index;
    frame.replaceChildren(next);
    caption.textContent = title;
    counter.textContent = "0" + (index + 1) + " / 0" + photos.length;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      next.animate([{opacity: .7}, {opacity: 1}], {duration: 260, easing: "ease-out"});
    }
  }

  controls.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => move(Number(button.dataset.direction)));
  });
  controls.addEventListener("keydown", event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  });
  let start;
  frame.addEventListener("pointerdown", event => {
    start = event.isPrimary && event.pointerType === "touch" ? event : null;
  });
  frame.addEventListener("pointercancel", () => { start = null; });
  frame.addEventListener("pointerup", event => {
    if (!start || start.pointerId !== event.pointerId) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
  });
})();
