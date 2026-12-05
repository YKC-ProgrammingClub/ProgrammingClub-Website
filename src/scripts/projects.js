const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("project-search");
const projectsGrid = document.getElementById("projects-grid");

let activeFilter = "all";
let searchQuery = "";

function updateProjects() {
  if (!projectsGrid) return;

  const cards = projectsGrid.querySelectorAll(".card");

  cards.forEach((card) => {
    const isInProgress = card.querySelector(".badge-progress") !== null;
    const status = isInProgress ? "in-progress" : "completed";

    const matchesStatus = activeFilter === "all" || status === activeFilter;
    const cardText = card.textContent.toLowerCase();
    const matchesSearch = cardText.includes(searchQuery);

    card.hidden = !(matchesStatus && matchesSearch);
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    activeFilter = btn.dataset.filter || "all";
    updateProjects();
  });
});

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    updateProjects();
  });
}