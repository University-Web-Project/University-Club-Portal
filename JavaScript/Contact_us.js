document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const topicInput = document.getElementById("topic");
  const messageInput = document.getElementById("message");
  const successBanner = document.getElementById("formSuccess");
  const yearSpan = document.getElementById("currentYear");

  if (!form || !fullNameInput || !emailInput || !topicInput || !messageInput) {
    return;
  }

  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  const setFieldError = (inputEl, errorId, message) => {
    const errorEl = document.getElementById(errorId);
    if (message) {
      inputEl.classList.add("invalid");
      if (errorEl) errorEl.textContent = message;
      return false;
    }
    inputEl.classList.remove("invalid");
    if (errorEl) errorEl.textContent = "";
    return true;
  };

  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  [fullNameInput, emailInput, topicInput, messageInput].forEach((el) => {
    el.addEventListener("input", () => {
      if (successBanner) successBanner.hidden = true;
      el.classList.remove("invalid");
      const errorEl = document.getElementById(`${el.id}Error`);
      if (errorEl) errorEl.textContent = "";
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const isNameValid = setFieldError(
      fullNameInput,
      "fullNameError",
      fullNameInput.value.trim().length < 2 ? "Please enter your full name." : ""
    );

    const isEmailValid = setFieldError(
      emailInput,
      "emailError",
      !isValidEmail(emailInput.value) ? "Please enter a valid email address." : ""
    );

    const isTopicValid = setFieldError(
      topicInput,
      "topicError",
      !topicInput.value ? "Please choose an inquiry topic." : ""
    );

    const isMessageValid = setFieldError(
      messageInput,
      "messageError",
      messageInput.value.trim().length < 10
        ? "Please write a message of at least 10 characters."
        : ""
    );

    const allValid = isNameValid && isEmailValid && isTopicValid && isMessageValid;

    if (!allValid) {
      if (successBanner) successBanner.hidden = true;
      return;
    }

    try {
      const submissions = JSON.parse(localStorage.getItem("nexus_contact_messages") || "[]");
      const list = Array.isArray(submissions) ? submissions : [];
      list.push({
        fullName: fullNameInput.value.trim(),
        email: emailInput.value.trim(),
        academicId: document.getElementById("academicId")?.value.trim() || "",
        topic: topicInput.value,
        message: messageInput.value.trim(),
        submittedAt: new Date().toISOString()
      });
      localStorage.setItem("nexus_contact_messages", JSON.stringify(list));
    } catch {
      // Ignore storage quota or private mode errors
    }

    form.reset();
    if (successBanner) {
      successBanner.hidden = false;
    }
  });
});
