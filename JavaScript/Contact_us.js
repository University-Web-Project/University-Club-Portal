document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "nexus_saved_activities_v1";

  const yearSpan = document.getElementById("currentYear");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("activitySearch");
  const cards = Array.from(document.querySelectorAll(".activity-card"));
  const emptyState = document.getElementById("emptyActivitiesState");

  const modal = document.getElementById("activityModal");
  const modalTitle = document.getElementById("modalActivityTitle");
  const modalTrack = document.getElementById("modalActivityTrack");
  const modalDesc = document.getElementById("modalActivityDesc");
  const modalConfirmBtn = document.getElementById("confirmJoinActivity");
  const modalCloseBtn = document.getElementById("closeActivityModal");
  const modalFeedback = document.getElementById("modalFeedback");

  if (!form || !fullNameInput || !emailInput || !topicInput || !messageInput) {
    return;
  }

  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  const getSavedIds = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const setSavedIds = (ids) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // Ignore storage quota or private mode errors
    }
  };

  let activeCategory = "all";
  let searchQuery = "";
  let selectedCard = null;

  const syncSavedButtons = () => {
    const savedIds = new Set(getSavedIds());
    cards.forEach((card) => {
      const id = card.dataset.activityId || "";
      const saveBtn = card.querySelector(".save-activity-btn");
      if (!saveBtn || !id) return;

      const isSaved = savedIds.has(id);
      saveBtn.setAttribute("aria-pressed", String(isSaved));
      saveBtn.textContent = isSaved ? "Saved ✓" : "Save";
      saveBtn.classList.toggle("is-saved", isSaved);
    });
  };

  const applyFilters = () => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const category = (card.dataset.category || "all").toLowerCase();
      const textContent = (card.textContent || "").toLowerCase();

      const matchesCategory = activeCategory === "all" || category === activeCategory;
      const matchesSearch = !normalizedQuery || textContent.includes(normalizedQuery);
      const shouldShow = matchesCategory && matchesSearch;

      card.hidden = !shouldShow;
      if (shouldShow) {
        visibleCount += 1;
      }
    });

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = (btn.dataset.filter || "all").toLowerCase();
      filterButtons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle("active", isCurrent);
        b.setAttribute("aria-pressed", String(isCurrent));
      });
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      searchQuery = event.target.value || "";
      applyFilters();
    });
  }

  const openModalForCard = (card) => {
    if (!modal || !card) return;
    selectedCard = card;

    const titleEl = card.querySelector(".activity-heading");
    const trackEl = card.querySelector(".activity-label");
    const descEl = card.querySelector(".activity-text");

    if (modalTitle) modalTitle.textContent = titleEl ? titleEl.textContent.trim() : "Activity Details";
    if (modalTrack) modalTrack.textContent = trackEl ? trackEl.textContent.trim() : "NEXUS Track";
    if (modalDesc) modalDesc.textContent = descEl ? descEl.textContent.trim() : "";
    if (modalFeedback) {
      modalFeedback.hidden = true;
      modalFeedback.textContent = "";
    }

    modal.hidden = false;
    document.body.classList.add("modal-open");
    if (modalConfirmBtn) modalConfirmBtn.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    selectedCard = null;
  };

  cards.forEach((card) => {
    const saveBtn = card.querySelector(".save-activity-btn");
    if (saveBtn) {
      saveBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        const id = card.dataset.activityId;
        if (!id) return;

        const current = new Set(getSavedIds());
        if (current.has(id)) {
          current.delete(id);
        } else {
          current.add(id);
        }
        setSavedIds(Array.from(current));
        syncSavedButtons();
      });
    }

    const detailsBtn = card.querySelector(".details-activity-btn");
    if (detailsBtn) {
      detailsBtn.addEventListener("click", () => openModalForCard(card));
    }

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && event.target === card) {
        openModalForCard(card);
      }
    });
  });

  if (modalConfirmBtn) {
    modalConfirmBtn.addEventListener("click", () => {
      if (!selectedCard || !modalFeedback) return;
      const activityName = selectedCard.dataset.activityTitle ||
        selectedCard.querySelector(".activity-heading")?.textContent?.trim() ||
        "this activity";
      modalFeedback.textContent = `Interest recorded for "${activityName}". Check Join Us or Contact Us for schedule updates.`;
      modalFeedback.hidden = false;
    });
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });

  syncSavedButtons();
  applyFilters();
});
