/* AHLGoKits — Lightweight Interactive Script */
(function () {
  "use strict";

  // Mobile navigation toggle
  var menuBtn = document.getElementById("menu-toggle");
  var navLinks = document.getElementById("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Category filter
  var filterBtns = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll(".product-card");
  var countEl = document.getElementById("catalog-count");

  function applyFilter(category) {
    var visible = 0;
    cards.forEach(function (card) {
      var cats = (card.getAttribute("data-categories") || "").split(" ");
      var show = category === "all" || cats.indexOf(category) !== -1;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (countEl) {
      countEl.textContent = "Showing " + visible + " of " + cards.length + " verified 2027 digital kits & bundles";
    }
  }

  if (filterBtns.length && cards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        applyFilter(btn.getAttribute("data-filter") || "all");
      });
    });
  }

  // Accessible FAQ accordion
  var faqTriggers = document.querySelectorAll(".faq-trigger");
  faqTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var expanded = trigger.getAttribute("aria-expanded") === "true";
      var panelId = trigger.getAttribute("aria-controls");
      var panel = panelId ? document.getElementById(panelId) : null;
      trigger.setAttribute("aria-expanded", String(!expanded));
      if (panel) {
        panel.hidden = expanded;
      }
    });
  });

  // Central checkout wiring (window.AHL_CHECKOUT_CONFIG from checkout-config.js)
  (function () {
    var cfg = window.AHL_CHECKOUT_CONFIG;
    if (!cfg || !cfg.products) return;
    var mode = cfg.mode || "etsy_fallback";
    var needPayhip = false;
    document.querySelectorAll("a[data-checkout-key]").forEach(function (a) {
      var key = a.getAttribute("data-checkout-key");
      if (key === "store") { if (cfg.storeUrl) a.href = cfg.storeUrl; return; }
      var p = cfg.products[key];
      if (!p) return;
      if (mode === "payhip_embedded" && p.payhipProductKey) {
        a.href = "https://payhip.com/b/" + p.payhipProductKey;
        a.classList.add((cfg.payhip && cfg.payhip.buttonClass) || "payhip-buy-button");
        a.setAttribute("data-product", p.payhipProductKey);
        a.setAttribute("data-theme", (cfg.payhip && cfg.payhip.theme) || "none");
        a.removeAttribute("target");
        needPayhip = true;
      } else if ((mode === "stripe_payment_links" || mode === "stripe_direct") && /^https:\/\/(buy|checkout)\.stripe\.com\//.test((cfg.stripeLinks && cfg.stripeLinks[key]) || p.stripeLink || "")) {
        a.href = (cfg.stripeLinks && cfg.stripeLinks[key]) || p.stripeLink;
        a.removeAttribute("target");
      } else if (p.fallbackUrl) {
        a.href = p.fallbackUrl;
      }
    });
    if (needPayhip && cfg.payhip && cfg.payhip.scriptUrl) {
      var s = document.createElement("script");
      s.src = cfg.payhip.scriptUrl;
      s.async = true;
      document.body.appendChild(s);
    }
  })();
})();
(function () {
  var cfg = window.AHL_CHECKOUT_CONFIG;
  var links = (cfg && cfg.socialLinks) || {};
  document.querySelectorAll("a[data-social-key]").forEach(function (a) {
    var key = a.getAttribute("data-social-key");
    var s = links[key];
    var li = a.closest ? a.closest("li") : a.parentElement;
    if (s && /^https:\/\//.test(s.url || "")) {
      a.href = s.url; a.target = "_blank"; a.rel = "noopener noreferrer";
      a.removeAttribute("aria-disabled"); a.removeAttribute("role");
      var t = "AHLGoKits on " + (s.label || "");
      a.title = t; a.setAttribute("aria-label", t); a.classList.add("is-live");
      if (li) {
        li.removeAttribute("hidden");
        li.style.removeProperty("display");
        li.removeAttribute("aria-hidden");
        li.setAttribute("data-channel-status", "live");
      }
    } else if (li) {
      li.hidden = true;
      li.style.display = "none";
      li.setAttribute("aria-hidden", "true");
      li.setAttribute("data-channel-status", "pending");
    }
  });
})();

(function () {
  // Secondary marketplace option (t2402u): small "Prefer Etsy?" link under each direct-checkout button.
  var cfg = window.AHL_CHECKOUT_CONFIG;
  if (!cfg || !cfg.products) return;
  var map = {};
  Object.keys(cfg.products).forEach(function (k) {
    var p = cfg.products[k];
    var stripe = (cfg.stripeLinks && cfg.stripeLinks[k]) || p.stripeLink || "";
    if (stripe && /^https:\/\/www\.etsy\.com\/listing\/\d+$/.test(p.fallbackUrl || "")) map[stripe] = p.fallbackUrl;
  });
  document.querySelectorAll('a[href^="https://buy.stripe.com/"]').forEach(function (a) {
    var etsy = map[a.getAttribute("href")];
    if (!etsy || a.getAttribute("data-etsy-alt") === "1") return;
    a.setAttribute("data-etsy-alt", "1");
    var wrap = document.createElement("div");
    wrap.className = "etsy-alt";
    var e = document.createElement("a");
    e.href = etsy; e.target = "_blank"; e.rel = "noopener noreferrer";
    e.className = "btn btn-etsy";
    e.textContent = "Prefer Etsy? Buy on Etsy";
    wrap.appendChild(e);
    var footer = a.closest ? a.closest(".card-footer") : null;
    var anchor = footer || a;
    anchor.parentNode.insertBefore(wrap, anchor.nextSibling);
  });
})();
