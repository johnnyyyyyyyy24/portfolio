// Dynamic footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Project filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");
    projectCards.forEach((card) => {
      const category = card.getAttribute("data-category");
      if (filter === "all" || category === filter) {
        card.classList.remove("d-none");
      } else {
        card.classList.add("d-none");
      }
    });
  });
});

// Copy email button
// Copy email button
const copyEmailBtn = document.getElementById("copyEmailBtn");

if (copyEmailBtn) {
  const defaultLabel = copyEmailBtn.innerHTML;

  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.getAttribute("data-email");
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.innerHTML =
        '<i class="bi bi-check-lg" aria-hidden="true"></i> Copied!';
      setTimeout(() => {
        copyEmailBtn.innerHTML = defaultLabel;
      }, 2000);
    } catch {
      copyEmailBtn.innerHTML = `<i class="bi bi-envelope" aria-hidden="true"></i> ${email}`;
    }
  });
}
