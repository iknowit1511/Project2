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

// Trang Giới thiệu: Mở rộng / thu gọn đoạn mô tả
const expandWrap = document.getElementById("storyExpand");
const expandBtn = document.getElementById("storyExpandBtn");

if (expandWrap && expandBtn) {
  expandBtn.addEventListener("click", () => {
    const isOpen = expandWrap.classList.toggle("is-open");
    expandBtn.textContent = isOpen ? "Thu gọn" : "Xem thêm bài viết";
  });
}

// Trang Giới thiệu: Chuyển active trên thanh tab đáy Hero
const aboutTabLinks = document.querySelectorAll(".about-tabs__link");
aboutTabLinks.forEach((link) => {
  link.addEventListener("click", () => {
    aboutTabLinks.forEach((item) => item.classList.remove("is-active"));
    link.classList.add("is-active");
  });
});

// =========================================================
// TRANG CHI TIẾT SẢN PHẨM (detail.html)
// =========================================================

// 1. Chuyển ảnh chính khi bấm thumbnail
const detailMainImg = document.getElementById("detailMainImg");
const detailThumbs = document.querySelectorAll(".detail-thumb");

if (detailMainImg && detailThumbs.length) {
  detailThumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      const nextSrc = thumb.dataset.src;
      if (nextSrc) {
        detailMainImg.src = nextSrc;
      }
      detailThumbs.forEach((btn) => btn.classList.remove("is-active"));
      thumb.classList.add("is-active");
    });
  });
}

// 2. Chuyển chế độ "Tôi đã có file" / "Cần hỗ trợ thiết kế"
const fileToggles = document.querySelectorAll(".file-toggle");
const fileCheckPanel = document.getElementById("fileCheckPanel");
const designSupportPanel = document.getElementById("designSupportPanel");

if (fileToggles.length) {
  fileToggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.fileMode;
      fileToggles.forEach((item) => {
        const isCurrent = item === btn;
        item.classList.toggle("is-active", isCurrent);
        item.setAttribute("aria-pressed", String(isCurrent));
      });

      if (fileCheckPanel && designSupportPanel) {
        fileCheckPanel.hidden = mode !== "has-file";
        designSupportPanel.hidden = mode !== "need-design";
      }
    });
  });
}

// 3. Tăng / giảm số lượng & cập nhật tổng giá
const qtyInput = document.getElementById("qtyInput");
const qtyMinus = document.getElementById("qtyMinus");
const qtyPlus = document.getElementById("qtyPlus");
const detailPrice = document.getElementById("detailPrice");

if (qtyInput && detailPrice) {
  const unitPrice = Number(detailPrice.dataset.unitPrice) || 12000;

  const syncPrice = () => {
    const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
    qtyInput.value = qty;
    detailPrice.textContent = (qty * unitPrice).toLocaleString("vi-VN");
  };

  if (qtyMinus) {
    qtyMinus.addEventListener("click", () => {
      qtyInput.value = Math.max(1, (parseInt(qtyInput.value, 10) || 1) - 1);
      syncPrice();
    });
  }

  if (qtyPlus) {
    qtyPlus.addEventListener("click", () => {
      qtyInput.value = Math.min(9999, (parseInt(qtyInput.value, 10) || 1) + 1);
      syncPrice();
    });
  }

  qtyInput.addEventListener("input", syncPrice);
}

// 4. Thêm vào giỏ hàng trên trang chi tiết
const addToCartBtn = document.getElementById("addToCartBtn");
const cartCountEl = document.getElementById("cartCount");

if (addToCartBtn && cartCountEl) {
  const defaultLabel =
    addToCartBtn.querySelector("span")?.textContent || "Thêm vào giỏ hàng";

  addToCartBtn.addEventListener("click", () => {
    const currentCount = parseInt(cartCountEl.textContent, 10) || 0;
    const qty = qtyInput ? Math.max(1, parseInt(qtyInput.value, 10) || 1) : 1;
    cartCountEl.textContent = String(currentCount + qty);

    const labelEl = addToCartBtn.querySelector("span");
    if (labelEl) {
      labelEl.textContent = "Đã thêm vào giỏ hàng";
      setTimeout(() => {
        labelEl.textContent = defaultLabel;
      }, 1500);
    }
  });
}
