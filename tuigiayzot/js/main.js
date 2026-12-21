document.addEventListener("DOMContentLoaded", () => {
  // 1. Toggle mobile menu
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");

  if (header && menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isOpen = header.classList.toggle("is-menu-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Đóng menu" : "Mở menu");
    });

    header.querySelectorAll(".header__drawer-link").forEach((link) => {
      link.addEventListener("click", () => {
        header.classList.remove("is-menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Mở menu");
      });
    });
  }

  // 2. Active state cho filter tabs theo từng section
  document.querySelectorAll(".tabs").forEach((tabGroup) => {
    const tabs = tabGroup.querySelectorAll(".tab-pill");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("is-active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");
      });
    });
  });

  // 3. Toggle bookmark icon (lưu sản phẩm / bài viết)
  document.querySelectorAll(".bookmark-btn").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const saved = btn.classList.toggle("is-saved");
      btn.setAttribute("aria-pressed", String(saved));
    });
  });

  // 4. Kiểm tra số điện thoại form báo giá (chỉ demo phía client)
  const quoteForm = document.getElementById("quoteForm");
  const quotePhone = document.getElementById("quotePhone");
  const quoteFeedback = document.getElementById("quoteFeedback");

  if (quoteForm && quotePhone && quoteFeedback) {
    quoteForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const value = quotePhone.value.trim();
      const isValidPhone = /^[0-9+\s()-]{8,15}$/.test(value);

      if (!isValidPhone) {
        quoteFeedback.textContent = "Vui lòng nhập số điện thoại hợp lệ.";
        quotePhone.focus();
        return;
      }

      quoteFeedback.textContent =
        "Đã nhận số điện thoại. ZOT sẽ liên hệ báo giá sớm nhất!";
      quoteForm.reset();
    });
  }
});
