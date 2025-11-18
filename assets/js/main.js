document.addEventListener("DOMContentLoaded", function () {
  // =========================
  // Mobile menu
  // =========================
  var burger = document.querySelector(".burger__btn");
  var navbar = document.querySelector(".navbar");

  if (burger && navbar) {
    // Создаём контейнер мобильного меню, если его нет в разметке
    var existingMobileMenu = document.querySelector(".mobile-menu");
    if (!existingMobileMenu) {
      var mobileMenu = document.createElement("div");
      mobileMenu.className = "mobile-menu";
      mobileMenu.innerHTML =
        '<div class="mobile-menu__overlay"></div>' +
        '<div class="mobile-menu__panel">' +
        '  <div class="mobile-menu__inner">' +
        '    <div class="mobile-menu__logo"></div>' +
        '    <nav class="mobile-menu__nav">' +
        '      <ul class="mobile-menu__list"></ul>' +
        "    </nav>" +
        "  </div>" +
        "</div>";
      document.body.appendChild(mobileMenu);
      existingMobileMenu = mobileMenu;
    }

    var mobileMenuRoot = existingMobileMenu;
    var overlay = mobileMenuRoot.querySelector(".mobile-menu__overlay");
    var mobileMenuPanel = mobileMenuRoot.querySelector(".mobile-menu__panel");
    var mobileMenuInner = mobileMenuRoot.querySelector(".mobile-menu__inner");
    var mobileMenuLogoWrap = mobileMenuRoot.querySelector(".mobile-menu__logo");
    var mobileMenuList = mobileMenuRoot.querySelector(".mobile-menu__list");

    // Клонируем логотип из хедера в меню
    var headerLogo =
      document.querySelector("header .logo") ||
      document.querySelector("header .navbar__logo");
    if (headerLogo && mobileMenuLogoWrap) {
      var clonedLogo = headerLogo.cloneNode(true);
      mobileMenuLogoWrap.appendChild(clonedLogo);
    }

    // Заполняем мобильное меню пунктами из основного navbar (кроме бургер-кнопки)
    if (mobileMenuList) {
      mobileMenuList.innerHTML = "";
      var items = navbar.querySelectorAll("a.navbar__item");
      items.forEach(function (link) {
        // На всякий случай игнорируем ссылки внутри .burger__btn
        if (link.closest(".burger__btn")) return;

        var li = document.createElement("li");
        var cloned = link.cloneNode(true);
        li.appendChild(cloned);
        mobileMenuList.appendChild(li);
      });
    }

    var toggleMenu = function () {
      var isOpen = mobileMenuRoot.classList.contains("mobile-menu--open");
      if (isOpen) {
        mobileMenuRoot.classList.remove("mobile-menu--open");
        burger.classList.remove("burger__btn--active");
        document.body.classList.remove("menu-open");
      } else {
        mobileMenuRoot.classList.add("mobile-menu--open");
        burger.classList.add("burger__btn--active");
        document.body.classList.add("menu-open");
      }
    };

    burger.addEventListener("click", function () {
      toggleMenu();
    });

    if (overlay) {
      overlay.addEventListener("click", function () {
        toggleMenu();
      });
    }

    if (mobileMenuList) {
      // Закрываем меню при клике по любому пункту
      mobileMenuList.addEventListener("click", function (event) {
        var target = event.target;
        if (target.tagName.toLowerCase() === "a") {
          toggleMenu();
        }
      });
    }

    // Если вернулись на десктопную ширину — принудительно закрываем меню
    window.addEventListener("resize", function () {
      if (
        window.innerWidth > 1000 &&
        mobileMenuRoot.classList.contains("mobile-menu--open")
      ) {
        mobileMenuRoot.classList.remove("mobile-menu--open");
        burger.classList.remove("burger__btn--active");
        document.body.classList.remove("menu-open");
      }
    });
  }

  // =========================
  // FAQ accordion
  // =========================
  var faqTabs = document.querySelectorAll(".faq__tab");

  if (faqTabs.length) {
    var closeTab = function (tab) {
      var answer = tab.querySelector(".answer");
      if (!answer) return;
      tab.classList.remove("faq__tab--open");
      answer.style.maxHeight = "0px";
    };

    var openTab = function (tab) {
      var answer = tab.querySelector(".answer");
      if (!answer) return;
      tab.classList.add("faq__tab--open");
      // Высота по контенту для плавной анимации
      answer.style.maxHeight = answer.scrollHeight + "px";
    };

    faqTabs.forEach(function (tab, index) {
      var header = tab.querySelector(".faq__header");
      var answer = tab.querySelector(".answer");
      if (!header || !answer) return;

      // Стартовое состояние: всё свернуто
      answer.style.maxHeight = "0px";

      header.addEventListener("click", function () {
        var isOpen = tab.classList.contains("faq__tab--open");

        // Если надо, чтобы одновременно был открыт только один элемент
        faqTabs.forEach(function (other) {
          if (other !== tab) {
            closeTab(other);
          }
        });

        if (isOpen) {
          closeTab(tab);
        } else {
          openTab(tab);
        }
      });

      // По желанию: открываем первый вопрос при загрузке
      if (index === 0) {
        openTab(tab);
      }
    });

    // Пересчитываем высоту открытых ответов при ресайзе
    window.addEventListener("resize", function () {
      faqTabs.forEach(function (tab) {
        if (tab.classList.contains("faq__tab--open")) {
          var answer = tab.querySelector(".answer");
          if (!answer) return;
          answer.style.maxHeight = answer.scrollHeight + "px";
        }
      });
    });
  }

  // =========================
  // Fade-in on scroll
  // =========================
  const fadeEls = document.querySelectorAll(".fade-in");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          // Если не нужно повторное появление — отключаем наблюдение:
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2, // 20% видимости — элемент "активируется"
    }
  );

  fadeEls.forEach((el) => observer.observe(el));
});
