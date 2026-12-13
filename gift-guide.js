(() => {
  const guide = document.getElementById("gift-guide");
  const releases = window.LUXTON_2027?.RELEASES;
  if (!guide || !releases?.length) return;

  // The calendar stores same-month ranges as “February 12–14”.
  // Compare UTC dates to the native date field so a visitor’s time zone never shifts a day.
  const windows = releases.map(release => {
    const { month, daySort, label } = release.pickupDelivery;
    const start = Date.UTC(2027, month - 1, Math.floor(daySort));
    const end = Date.UTC(2027, month - 1, Number(label.match(/\d+$/)[0]));
    return { release, start, end };
  }).sort((a, b) => a.start - b.start);

  guide.innerHTML = `
    <form class="gift-form">
      <label for="gift-date">Choose a date in 2027</label>
      <div class="gift-controls">
        <input id="gift-date" type="date" min="2027-01-01" max="2027-12-31" required>
        <button type="submit">Find flowers</button>
      </div>
    </form>
    <div class="gift-results">
      <p class="gift-message" role="status"></p>
      <div class="gift-options"></div>
    </div>`;
  guide.hidden = false;
  const date = guide.querySelector("#gift-date");
  const message = guide.querySelector(".gift-message");
  const options = guide.querySelector(".gift-options");

  function showOption({ release }, timing) {
    const link = document.createElement("a");
    link.href = "#" + release.id;
    link.className = "gift-option";
    const image = document.createElement("img");
    image.src = "assets/thumbs/" + release.id + ".webp";
    image.width = 156;
    image.height = release.kind === "signature" ? 208 : 234;
    image.alt = "";
    const details = document.createElement("div");
    for (const [tag, text] of [
      ["small", timing],
      ["strong", release.title],
      ["span", "Pickup " + release.pickupDelivery.label],
      ["span", "Preorders open " + release.preordersOpen.label]
    ]) {
      const line = document.createElement(tag);
      line.textContent = text;
      details.append(line);
    }
    link.append(image, details);
    options.append(link);
  }

  date.addEventListener("input", () => {
    message.textContent = "";
    options.replaceChildren();
  });

  guide.querySelector("form").addEventListener("submit", event => {
    event.preventDefault();
    const day = date.valueAsNumber;
    const selected = date.valueAsDate.toLocaleDateString("en-US", {
      month: "long", day: "numeric", timeZone: "UTC"
    });
    options.replaceChildren();
    const match = windows.find(({ start, end }) => start <= day && day <= end);
    if (match) {
      message.textContent = selected + " falls within the pickup dates for " + match.release.title + ".";
      showOption(match, "On your date");
      return;
    }
    const earlier = windows.filter(({ end }) => end < day).pop();
    const later = windows.find(({ start }) => start > day);
    message.textContent = "No pickup is scheduled for " + selected + ". " +
      (earlier && later ? "Here are the nearest dates." : "Here’s the closest pickup window.");
    if (earlier) showOption(earlier, "Earlier");
    if (later) showOption(later, "Later");
  });
})();
