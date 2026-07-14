/* ============================================================
   Portfolio interactions — vanilla JS, no dependencies.
   ============================================================ */
(function () {
    "use strict";

    /* ---------- 1. Theme toggle (persisted) ---------- */
    const root = document.documentElement;
    const toggle = document.getElementById("themeToggle");
    const icon = toggle.querySelector(".theme-toggle__icon");

    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(stored || (prefersDark ? "dark" : "light"));

    toggle.addEventListener("click", function () {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        setTheme(next);
        localStorage.setItem("theme", next);
    });

    function setTheme(mode) {
        root.setAttribute("data-theme", mode);
        icon.textContent = mode === "dark" ? "☾" : "☀︎";
    }

    /* ---------- 2. Typewriter tagline ----------
       EDIT: change these phrases to describe yourself. */
    const phrases = [
        "software engineer.",
        "data engineer.",
        "AI tinkerer.",
        "VR builder.",
        "published researcher.",
        "lifelong learner."
    ];
    const el = document.getElementById("typewriter");
    let pi = 0, ci = 0, deleting = false;

    function type() {
        const word = phrases[pi];
        el.textContent = word.slice(0, ci);

        if (!deleting && ci < word.length) {
            ci++;
            setTimeout(type, 90);
        } else if (deleting && ci > 0) {
            ci--;
            setTimeout(type, 45);
        } else {
            if (!deleting) {
                deleting = true;
                setTimeout(type, 1400);
            } else {
                deleting = false;
                pi = (pi + 1) % phrases.length;
                setTimeout(type, 250);
            }
        }
    }
    type();

    /* ---------- 3. Cursor-following hero glow ---------- */
    const hero = document.getElementById("hero");
    const glow = document.getElementById("heroGlow");
    if (hero && glow && window.matchMedia("(pointer: fine)").matches) {
        hero.addEventListener("pointermove", function (e) {
            const r = hero.getBoundingClientRect();
            glow.style.left = (e.clientX - r.left) + "px";
            glow.style.top = (e.clientY - r.top) + "px";
            glow.style.opacity = "0.32";
        });
        hero.addEventListener("pointerleave", function () {
            glow.style.opacity = "0.22";
        });
    }

    /* ---------- 4. Scroll-reveal + skill bars ---------- */
    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");

            // Fill any skill bars inside this element
            entry.target.querySelectorAll(".skill__fill").forEach(function (fill) {
                fill.style.width = fill.dataset.level + "%";
            });
            revealObserver.unobserve(entry.target);
        });
    }, { threshold: 0.15 });

    document.querySelectorAll(".reveal").forEach(function (n) { revealObserver.observe(n); });

    /* ---------- 4b. Project modal (click a hexagon to read the full text) ---------- */
    const projModal = document.getElementById("projModal");
    if (projModal) {
        const pmThumb = document.getElementById("pmThumb");
        const pmTitle = document.getElementById("pmTitle");
        const pmDesc = document.getElementById("pmDesc");
        const pmTags = document.getElementById("pmTags");
        const pmLink = document.getElementById("pmLink");
        const pmClose = document.getElementById("projModalClose");

        function openProject(card) {
            const thumb = card.querySelector(".project__thumb");
            pmThumb.innerHTML = "";
            if (thumb) {
                const clone = thumb.cloneNode(true);
                clone.removeAttribute("style");
                clone.setAttribute("style", thumb.getAttribute("style") || "");
                pmThumb.appendChild(clone);
            }
            pmTitle.textContent = card.querySelector(".project__title").textContent;
            pmDesc.textContent = card.querySelector(".project__desc").textContent;
            const tags = card.querySelector(".project__tags");
            pmTags.innerHTML = tags ? tags.innerHTML : "";
            const link = card.querySelector(".project__link");
            if (link) {
                pmLink.href = link.href;
                pmLink.textContent = link.textContent;
                pmLink.style.display = "";
            } else {
                pmLink.style.display = "none";
            }
            projModal.hidden = false;
            document.body.classList.add("lightbox-open");
            pmClose.focus();
        }
        function closeProject() {
            projModal.hidden = true;
            document.body.classList.remove("lightbox-open");
        }
        document.querySelectorAll(".project").forEach(function (card) {
            card.style.cursor = "pointer";
            card.addEventListener("click", function () { openProject(card); });
            // Links inside the hexagon still work directly without opening the modal
            const link = card.querySelector(".project__link");
            if (link) link.addEventListener("click", function (e) { e.stopPropagation(); });
        });
        pmClose.addEventListener("click", closeProject);
        projModal.addEventListener("click", function (e) {
            if (!e.target.closest(".lightbox__panel")) closeProject();
        });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && !projModal.hidden) closeProject();
        });
    }

    /* ---------- 4c. Certificate lightbox (PDF popup, same page) ---------- */
    const certModal = document.getElementById("certModal");
    if (certModal) {
        const certFrame = document.getElementById("certFrame");
        const certClose = document.getElementById("certModalClose");
        function closeCert() {
            certModal.hidden = true;
            certFrame.src = "";
            document.body.classList.remove("lightbox-open");
        }
        document.querySelectorAll('.sidecard__list a[href$=".pdf"]').forEach(function (a) {
            a.addEventListener("click", function (e) {
                e.preventDefault();
                certFrame.src = a.getAttribute("href");
                certModal.hidden = false;
                document.body.classList.add("lightbox-open");
                certClose.focus();
            });
        });
        certClose.addEventListener("click", closeCert);
        certModal.addEventListener("click", function (e) {
            if (e.target === certModal) closeCert();
        });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && !certModal.hidden) closeCert();
        });
    }

    /* ---------- 5. Project filters ---------- */
    const filters = document.querySelectorAll(".filter");
    const projects = document.querySelectorAll(".project");
    filters.forEach(function (btn) {
        btn.addEventListener("click", function () {
            filters.forEach(function (f) { f.classList.remove("is-active"); });
            btn.classList.add("is-active");
            const cat = btn.dataset.filter;
            projects.forEach(function (p) {
                const show = cat === "all" || p.dataset.category === cat;
                p.classList.toggle("is-hidden", !show);
            });
        });
    });

    /* ---------- 6. Active nav link on scroll ---------- */
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav__links a");
    const navObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach(function (link) {
                link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
            });
        });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { navObserver.observe(s); });

    /* ---------- 7. Footer year ---------- */
    document.getElementById("year").textContent = new Date().getFullYear();

    /* ---------- 8. Song of the Day (Spotify) ----------
       Each visitor gets their OWN random pick, locked for the whole calendar
       day: the same song persists across reloads and clicks today, and a new
       random one is chosen tomorrow. Stored per-browser via localStorage —
       no backend, no login, no mood picking.

       The track list lives in songs.js (generated from the playlist export)
       and is exposed as window.SONGS. To refresh it, regenerate songs.js. */
    const SONGS = window.SONGS || [];
    const DAILY_KEY = "songOfTheDay";

    function dailySong() {
        if (!SONGS.length) return null;
        const today = new Date().toDateString(); // local calendar day, e.g. "Sat Jul 05 2026"

        // Reuse this browser's pick if we already chose one for today.
        let saved = null;
        try { saved = JSON.parse(localStorage.getItem(DAILY_KEY) || "null"); } catch (e) { saved = null; }
        if (saved && saved.date === today) {
            const found = SONGS.find(function (s) { return s.id === saved.id; });
            if (found) return found;
        }

        // Otherwise pick a fresh random track and lock it in for the rest of the day.
        const pick = SONGS[Math.floor(Math.random() * SONGS.length)];
        try { localStorage.setItem(DAILY_KEY, JSON.stringify({ date: today, id: pick.id })); } catch (e) {}
        return pick;
    }

    const resultBox = document.getElementById("vibeResult");
    const revealBtn = document.getElementById("vibeReveal");

    if (resultBox && revealBtn) {
        revealBtn.addEventListener("click", function () {
            const pick = dailySong();
            if (!pick) {
                resultBox.innerHTML = '<p class="vibe__hint">No songs loaded — check songs.js!</p>';
                return;
            }
            const today = new Date().toLocaleDateString(undefined, { month: "long", day: "numeric" });
            resultBox.innerHTML =
                '<iframe class="vibe__player" title="' + pick.title + '" ' +
                'src="https://open.spotify.com/embed/track/' + pick.id + '?utm_source=generator" ' +
                'width="100%" height="152" frameborder="0" loading="lazy" ' +
                'allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>' +
                '<p class="vibe__caption">🎵 ' + pick.title + ' · ' + today + '</p>';
            revealBtn.textContent = "🎧 Today's pick";
        });
    }

    /* ---------- 9. Little console easter eggs ---------- */
    console.log("%cThanks for peeking under the hood! 👋", "font-size:14px;font-weight:bold;color:#c47d08;");
    console.log("%c🐝 Bzzz. You found the hive.", "font-size:12px;color:#c47d08;");
    console.log("%cEyes up, Guardian. 🌑", "font-size:12px;color:#8a8578;");
    console.log("%c...and yes, the red one is an E30. ❤️", "font-size:12px;color:#c8102e;");
})();
