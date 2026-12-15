
const cups = document.querySelectorAll(".cup");
const shops = document.querySelectorAll(".shop");

function showShop(id) {
  cups.forEach((cup) => cup.setAttribute("aria-pressed", String(cup.dataset.shop === id)));
  shops.forEach((shop) => { shop.hidden = shop.id !== id; });
}

cups.forEach((cup) => {
  cup.addEventListener("click", () => {
    showShop(cup.dataset.shop);
    history.replaceState(null, "", "#" + cup.dataset.shop);
  });
});

const fromLink = location.hash.slice(1);
const known = Array.from(cups).some((cup) => cup.dataset.shop === fromLink);
showShop(known ? fromLink : "sorate");
