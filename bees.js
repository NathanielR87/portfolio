/* ============================================================
   bees.js — honeycomb layout engine 🍯
   Positions .hex / .project children in an interlocking honeycomb
   (pointy-top hexagons). Fills the container edge-to-edge.
   Call again on resize or after filtering.
   ============================================================ */
(function () {
    "use strict";

    window.layoutHoneycomb = function (container, targetSize) {
        if (!container) return;
        var target = targetSize || 225;
        var all = [].slice.call(container.children);
        var items = all.filter(function (el) { return !el.classList.contains("is-hidden"); });
        all.forEach(function (el) {
            el.style.display = el.classList.contains("is-hidden") ? "none" : "";
        });
        if (!items.length) { container.style.height = "0px"; return; }

        var W = container.clientWidth;
        var gap = 10;

        // Choose a column count near the target size, then stretch hexes to
        // fill the full row width (including the half-hex offset overhang).
        var cols = Math.max(1, Math.round(W / (target + gap) - 0.5));
        if (items.length < cols) cols = items.length;
        var hexW = Math.floor((W - gap * cols) / (cols + 0.5));
        if (cols === 1) hexW = Math.min(W, target * 1.6);
        var hexH = Math.round(hexW * 1.1547);
        var stepY = Math.round(hexH * 0.75) + gap;

        items.forEach(function (el, i) {
            var row = Math.floor(i / cols);
            var col = i % cols;
            var x = col * (hexW + gap) + (row % 2 ? Math.round((hexW + gap) / 2) : 0);
            el.style.width = hexW + "px";
            el.style.height = hexH + "px";
            el.style.transform = "translate(" + x + "px," + (row * stepY) + "px)";
        });
        var rows = Math.ceil(items.length / cols);
        container.style.height = ((rows - 1) * stepY + hexH + 14) + "px";
    };

    /* Auto-wire the projects grid on the main page */
    function layoutProjects() {
        var grid = document.getElementById("projects-grid");
        if (grid) window.layoutHoneycomb(grid, 360);
    }
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", layoutProjects);
    } else {
        layoutProjects();
    }
    window.addEventListener("resize", layoutProjects);
    // Re-run once assets/fonts settle
    window.addEventListener("load", layoutProjects);
})();
