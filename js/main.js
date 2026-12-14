// =========================================================
// pdubz portfolio - shared script (all optional: the site works without it)
// 1) Clock in the status bar + number keys 1/2/3 switch pages.
// 2) Welcome page: short boot text, then the menu. Plays once per tab.
// =========================================================

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- 1. Status bar ----------
  var clock = document.querySelector(".statusbar .clock");
  function tick() {
    var d = new Date();
    var hh = String(d.getHours()).padStart(2, "0");
    var mm = String(d.getMinutes()).padStart(2, "0");
    var date = d.toLocaleDateString(undefined, { day: "2-digit", month: "short", year: "numeric" });
    clock.textContent = hh + ":" + mm + "  " + date;
  }
  if (clock) { tick(); setInterval(tick, 15000); }

  var tabs = document.querySelectorAll("[data-key]");
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].getAttribute("data-key") === e.key) { window.location.href = tabs[i].href; return; }
    }
  });

  // ---------- 2. Boot text (welcome page only) ----------
  var boot = document.getElementById("boot");
  var menuBox = document.getElementById("menu-box");
  var skipBtn = document.getElementById("skip");
  if (!boot || !menuBox) return;

  // [style, green part, rest]
  var lines = [
    ["ok", "[  OK  ]", " Reached target network.target."],
    ["ok", "[  OK  ]", " Mounted home.mount - /home."],
    ["ok", "[  OK  ]", " Started sshd.service."],
    ["",   "",         ""],
    ["",   "",         "pdubz login: visitor"]
  ];

  // Text is built with DOM nodes, never innerHTML.
  function addLine(l, cut) {
    var full = l[1] + l[2];
    var shown = cut === null ? full : full.slice(0, cut);
    if (l[0] === "ok") {
      var span = document.createElement("span");
      span.className = "ok";
      span.textContent = shown.slice(0, l[1].length);
      boot.appendChild(span);
      boot.appendChild(document.createTextNode(shown.slice(l[1].length)));
    } else {
      boot.appendChild(document.createTextNode(shown));
    }
    if (cut === null) boot.appendChild(document.createTextNode("\n"));
  }
  function render(upto, partial) {
    boot.textContent = "";
    for (var i = 0; i < upto && i < lines.length; i++) addLine(lines[i], null);
    if (partial && upto < lines.length) addLine(lines[upto], partial);
  }

  var seen = false;
  try { seen = sessionStorage.getItem("bootSeen") === "1"; } catch (e) {}

  var done = false;
  function finish() {
    done = true;
    render(lines.length, 0);
    menuBox.classList.remove("hidden");
    if (skipBtn) skipBtn.classList.add("hidden");
    try { sessionStorage.setItem("bootSeen", "1"); } catch (e) {}
  }

  if (reduceMotion || seen) {
    finish();
  } else {
    // The menu is visible in the HTML by default, so the page still works
    // if this script never loads. Hide it only while the boot text types.
    menuBox.classList.add("hidden");
    if (skipBtn) skipBtn.classList.remove("hidden");
    var li = 0, ci = 0;
    (function step() {
      if (done) return;
      if (li >= lines.length) { finish(); return; }
      var len = (lines[li][1] + lines[li][2]).length;
      if (ci < len) { ci = Math.min(ci + 2, len); render(li, ci); setTimeout(step, 14); }
      else { li++; ci = 0; render(li, 0); setTimeout(step, 140); }
    })();
    if (skipBtn) skipBtn.addEventListener("click", function () { if (!done) finish(); });
    document.addEventListener("keydown", function (e) {
      if (!done && (e.key === "Enter" || e.key === "Escape" || e.key === " ")) { e.preventDefault(); finish(); }
    });
  }

  // Arrow keys move through the menu.
  var items = menuBox.querySelectorAll(".menu a");
  document.addEventListener("keydown", function (e) {
    if (!done || !items.length) return;
    var idx = Array.prototype.indexOf.call(items, document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); items[(idx + 1) % items.length].focus(); }
    if (e.key === "ArrowUp") { e.preventDefault(); items[(idx - 1 + items.length) % items.length].focus(); }
  });
})();
