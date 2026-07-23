// たか志ま建物サービス - main.js

document.addEventListener("DOMContentLoaded", () => {
  // モバイルメニューの開閉
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      menuToggle.classList.toggle("active", isOpen);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // お問い合わせフォーム送信（サーバー未接続のためデモ表示）
  const form = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");

  if (form && formNote) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      formNote.textContent = "送信ありがとうございます。担当者より折り返しご連絡いたします。";
      form.reset();
    });
  }

  // スクロールでヘッダーに影を付与
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => {
      header.style.boxShadow = window.scrollY > 10 ? "0 4px 16px rgba(22,69,58,0.12)" : "none";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
});
