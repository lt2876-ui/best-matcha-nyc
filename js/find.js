const PICKS = {
  sorate: { name: "Sorate", why: "A whisked bowl at a small counter, and Flatiron offers tastings and ceremonies if you want to learn." },
  twelve: { name: "12 Matcha", why: "Single-region Uji tea and filtered water, for tasting the matcha itself." },
  rok: { name: "rōk", why: "Creamy layered drinks, open into the evening." },
  blank: { name: "Blank Street", why: "Quick to order in the app, with sweet and fruity options." },
  rhythm: { name: "Rhythm Zero", why: "A room worth sitting in, with yuzu and blueberry matcha." }
};

function choosePick({ taste, plan, when }) {

  if (when === "late") return "rok";
  if (plan === "go") return taste === "pure" ? "sorate" : "blank";
  if (plan === "learn") return taste === "pure" ? "sorate" : "twelve";
  if (taste === "pure") return "twelve";
  return taste === "fruity" ? "rhythm" : "rok";
}

const form = document.querySelector("#finder");

function updatePick() {
  const answers = Object.fromEntries(new FormData(form));
  const id = choosePick(answers);
  let why = PICKS[id].why;
  if (answers.when === "late") why += " It is the pick for any late visit.";
  document.querySelector("#pick-name").textContent = PICKS[id].name;
  document.querySelector("#pick-why").textContent = why;
  document.querySelector("#pick-link").href = "index.html#" + id;
}

form.addEventListener("change", updatePick);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  updatePick();
  document.querySelector(".result").scrollIntoView({ block: "nearest" });
});
updatePick();


function load(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function save(key, value) {
  try { localStorage.setItem(key, value); } catch { /* scores just won't persist */ }
}

document.querySelectorAll(".score").forEach((row) => {
  const slider = row.querySelector("input");
  const output = row.querySelector("output");
  const show = () => { output.textContent = slider.value === "0" ? "Not yet" : slider.value + " / 10"; };
  slider.value = load(slider.id) || 0;
  show();
  slider.addEventListener("input", () => { show(); save(slider.id, slider.value); });
});
