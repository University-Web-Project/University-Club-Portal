document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("activitySearch");
  const cards = Array.from(document.querySelectorAll(".activity-card"));
  const counterEl = document.getElementById("activitiesCount");
  const emptyStateEl = document.getElementById("emptyState");

  const modal = document.getElementById("activityModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalOkBtn = document.getElementById("modalOkBtn");
  const detailsButtons = document.querySelectorAll(".details-btn");

  let activeCategory = "all";

  function updateActivitiesView() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const cardCategory = card.dataset.category || "";
      const cardText = card.textContent.toLowerCase();

      const matchesCategory = activeCategory === "all" || cardCategory === activeCategory;
      const matchesSearch = !query || cardText.includes(query);

      const shouldShow = matchesCategory && matchesSearch;
      card.hidden = !shouldShow;

      if (shouldShow) {
        visibleCount += 1;
      }
    });

    if (counterEl) {
      counterEl.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "activity" : "activities"}`;
    }

    if (emptyStateEl) {
      emptyStateEl.hidden = visibleCount > 0;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category || "all";
      updateActivitiesView();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", updateActivitiesView);
  }

  function openModal(title, description) {
    if (!modal) return;
    modalTitle.textContent = title;
    modalDescription.textContent = description;
    modal.hidden = false;
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
  }

  detailsButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".activity-card");
      const title = btn.dataset.activity || card?.querySelector(".card-heading")?.textContent || "Activity";
      const desc =
        card?.querySelector(".card-text")?.textContent ||
        "Join this NEXUS Tech Club activity to collaborate and practice hands-on skills.";
      const schedule = card?.querySelector(".caption-info")?.textContent || "";

      openModal(
        title,
        `${desc}${schedule ? ` Schedule & Location: ${schedule}.` : ""}`
      );
    });
  });

  closeModalBtn?.addEventListener("click", closeModal);
  modalOkBtn?.addEventListener("click", closeModal);

  modal?.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });

  updateActivitiesView();
});
      
