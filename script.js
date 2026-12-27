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

function setupCopyButton(buttonId, attrName, fallbackIcon) {
  const btn = document.getElementById(buttonId);
  if (!btn) return;

  const defaultLabel = btn.innerHTML;

  btn.addEventListener("click", async () => {
    const value = btn.getAttribute(attrName);
    try {
      await navigator.clipboard.writeText(value);
      btn.innerHTML =
        '<i class="bi bi-check-lg" aria-hidden="true"></i> Copied!';
      setTimeout(() => {
        btn.innerHTML = defaultLabel;
      }, 2000);
    } catch {
      btn.innerHTML = `<i class="bi ${fallbackIcon}" aria-hidden="true"></i> ${value}`;
    }
  });
}

setupCopyButton("copyEmailBtn", "data-email", "bi-envelope");
setupCopyButton("copyPhoneBtn", "data-phone", "bi-telephone");
