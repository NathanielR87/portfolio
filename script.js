/* Portfolio interactions — no dependencies. */
(function () {
  "use strict";

  document.getElementById("year").textContent = new Date().getFullYear();

  /* Scroll-spy: highlight the nav link for the section in view. */
  var links = Array.prototype.slice.call(
    document.querySelectorAll('.nav__links a[href^="#"]')
  );
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute("href") === "#" + e.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* Demo / poster viewer: CareerOS runs in an iframe on this page;
     the LifeLight poster opens as an image. Esc closes. */
  var viewer = document.getElementById("viewer");
  var title = document.getElementById("viewerTitle");
  var openLink = document.getElementById("viewerOpen");
  var closeBtn = document.getElementById("viewerClose");
  var frame = document.getElementById("viewerFrame");
  var img = document.getElementById("viewerImg");
  var lastFocus = null;

  function show(kind, src, label) {
    lastFocus = document.activeElement;
    title.textContent = label;
    if (kind === "demo") {
      frame.src = src;
      frame.hidden = false;
      img.hidden = true;
      img.removeAttribute("src");
      openLink.href = src;
      openLink.style.display = "";
    } else {
      img.src = src;
      img.alt = label;
      img.hidden = false;
      frame.hidden = true;
      frame.removeAttribute("src");
      frame.src = "about:blank";
      openLink.href = src;
      openLink.style.display = "";
    }
    viewer.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }
  function hide() {
    viewer.hidden = true;
    document.body.style.overflow = "";
    frame.removeAttribute("src");
    img.removeAttribute("src");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.querySelectorAll("[data-demo]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      show("demo", btn.getAttribute("data-demo"), btn.getAttribute("data-title") || "Live demo");
    });
  });
  document.querySelectorAll("[data-poster]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      show("poster", btn.getAttribute("data-poster"), btn.getAttribute("data-title") || "Poster");
    });
  });
  closeBtn.addEventListener("click", hide);
  viewer.addEventListener("click", function (e) {
    if (e.target === viewer) hide();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !viewer.hidden) hide();
  });

  /* Song of the day: deterministic pick from the playlist by date,
     played with Spotify's own embed. */
  try {
    var songs = window.SONGS || [];
    if (songs.length) {
      var now = new Date();
      var day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
      var pick = songs[day % songs.length];
      document.getElementById("songTitle").textContent = pick.title;
      var embed = document.createElement("iframe");
      embed.title = "Song of the day: " + pick.title;
      embed.loading = "lazy";
      embed.allow = "encrypted-media";
      embed.src = "https://open.spotify.com/embed/track/" + pick.id + "?utm_source=generator";
      document.getElementById("songPlayer").appendChild(embed);
    } else {
      document.getElementById("songTitle").textContent = "Playlist coming soon.";
    }
  } catch (err) {
    document.getElementById("songTitle").textContent = "Playlist unavailable.";
  }
})();
