document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryCards = document.querySelectorAll(".gallery-card");
    const lightbox = document.getElementById("lightboxModal");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxDesc = document.getElementById("lightboxDesc");
    const closeLightboxBtn = document.getElementById("closeLightbox");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const selectedCategory = btn.getAttribute("data-filter");

            filterButtons.forEach((item) => item.classList.remove("active"));
            btn.classList.add("active");

            galleryCards.forEach((card) => {
                const cardCategory = card.getAttribute("data-category");
                const shouldShow = selectedCategory === "all" || cardCategory === selectedCategory;
                card.style.display = shouldShow ? "block" : "none";
            });
        });
    });

    galleryCards.forEach((card) => {
        card.addEventListener("click", () => {
            const imgEl = card.querySelector(".gallery-img");
            const titleEl = card.querySelector("h3");
            const descEl = card.querySelector("p");

            if (!lightbox || !imgEl || !titleEl || !descEl) return;

            lightboxImg.src = imgEl.getAttribute("src") || "";
            lightboxImg.alt = imgEl.getAttribute("alt") || titleEl.textContent;
            lightboxTitle.textContent = titleEl.textContent;
            lightboxDesc.textContent = descEl.textContent;
            lightbox.classList.add("open");
            lightbox.setAttribute("aria-hidden", "false");
        });
    });

    const closeModal = () => {
        if (!lightbox) return;
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
    };

    if (closeLightboxBtn) {
        closeLightboxBtn.addEventListener("click", closeModal);
    }

    if (lightbox) {
        lightbox.addEventListener("click", (event) => {
            if (event.target === lightbox) {
                closeModal();
            }
        });
    }

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeModal();
        }
    });
});
              
