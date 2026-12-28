(function () {
  var el = document.getElementById("cd"),
    t = new Date("2026-12-13T08:00:00+05:30").getTime();
  function tick() {
    if (!el) return;
    var d = t - Date.now();
    if (d <= 0) {
      el.textContent = "Held on 13 December 2026";
      return;
    }
    var D = Math.floor(d / 864e5),
      H = Math.floor((d % 864e5) / 36e5),
      M = Math.floor((d % 36e5) / 6e4);
    el.textContent =
      "Starts in " + D + " days, " + H + " hours, " + M + " minutes";
  }
  tick();
  setInterval(tick, 30000);
  var b = document.getElementById("copy"),
    bl = b.querySelector("span") || b;
  b.addEventListener("click", function () {
    var n = document.getElementById("acc").textContent;
    try {
      navigator.clipboard.writeText(n).then(
        function () {
          bl.textContent = "Copied";
        },
        function () {
          bl.textContent = "Copy failed, select the number";
        },
      );
    } catch (e) {
      bl.textContent = "Copy failed, select the number";
    }
    setTimeout(function () {
      bl.textContent = "Copy account number";
    }, 2500);
  });
  var mb = document.getElementById("menu-btn"),
    nv = document.getElementById("main-nav");
  if (mb && nv) {
    function closeNav() {
      nv.classList.remove("open");
      mb.setAttribute("aria-expanded", "false");
    }
    mb.addEventListener("click", function () {
      var open = nv.classList.toggle("open");
      mb.setAttribute("aria-expanded", String(open));
    });
    nv.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeNav);
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest("header")) closeNav();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }
})();
