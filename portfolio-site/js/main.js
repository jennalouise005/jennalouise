// Footer year
document.getElementById("year")?.appendChild(document.createTextNode(new Date().getFullYear()));

// Mobile nav toggle
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

// Work page filtering
const chips = document.querySelectorAll(".chip");
const cards = document.querySelectorAll("#workGrid .card");

function setActiveChip(clicked) {
  chips.forEach(c => c.classList.remove("is-active"));
  clicked.classList.add("is-active");
}

function filterCards(filter) {
  cards.forEach(card => {
    const tags = (card.getAttribute("data-tags") || "").split(" ");
    const show = filter === "all" || tags.includes(filter);
    card.style.display = show ? "" : "none";
  });
}

chips.forEach(chip => {
  chip.addEventListener("click", () => {
    const filter = chip.getAttribute("data-filter");
    setActiveChip(chip);
    filterCards(filter);
  });
});
