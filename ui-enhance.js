/* ELS UI motion and navigation.
   Uses GSAP when the CDN is available and keeps a reduced-motion fallback. */
(function () {
  "use strict";

  const root = document.documentElement;
  const shell = document.querySelector(".app-shell");
  const sidebar = document.getElementById("app-sidebar");
  const workspace = document.querySelector(".workspace");
  const expandToggle = document.getElementById("sidebar-expand-toggle");
  const nav = document.getElementById("tab-nav");
  const mobileToggle = document.getElementById("nav-toggle");
  const mobileToggleLabel = document.getElementById("nav-toggle-label");
  const backdrop = document.getElementById("sidebar-backdrop");
  if (!shell || !sidebar || !nav) return;

  const gsap = window.gsap && typeof window.gsap.to === "function" ? window.gsap : null;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktopQuery = window.matchMedia("(min-width: 981px)");
  const canAnimate = Boolean(gsap && !reduceMotion);
  if (canAnimate) root.classList.add("has-gsap");

  const tabs = () => Array.from(nav.querySelectorAll(".tab-btn"));
  const expandableLabels = () => Array.from(sidebar.querySelectorAll(
    ".sidebar-brand-text, .sidebar-section-label, .tab-label, .tab-pill, .sidebar-expand-label, .sidebar-action-label, .sidebar-chat-history, #mood-label, #lang-code"
  ));

  function syncTabs() {
    const active = nav.querySelector(".tab-btn.active");
    tabs().forEach((tab) => {
      const selected = tab === active;
      const label = tab.querySelector(".tab-label")?.textContent?.trim() || "Open section";
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      tab.title = label;
      tab.setAttribute("aria-label", label);
    });
    if (mobileToggleLabel) {
      mobileToggleLabel.textContent = active?.querySelector(".tab-label")?.textContent?.trim() || "Menu";
    }
  }

  function updateExpandState(expanded) {
    if (expandToggle) {
      expandToggle.setAttribute("aria-expanded", String(expanded));
      expandToggle.setAttribute("aria-label", expanded ? "Collapse sidebar" : "Expand sidebar");
      expandToggle.title = expanded ? "Collapse sidebar" : "Expand sidebar";
    }
  }

  let sidebarExpanded = shell.classList.contains("sidebar-expanded");

  function setSidebarExpanded(expanded) {
    if (sidebarExpanded === expanded) {
      updateExpandState(expanded);
      return;
    }
    sidebarExpanded = expanded;
    updateExpandState(expanded);

    if (!canAnimate || !desktopQuery.matches) {
      shell.classList.toggle("sidebar-expanded", expanded);
      return;
    }

    const labels = expandableLabels();
    const currentWidth = sidebar.getBoundingClientRect().width;
    const currentMargin = workspace
      ? (Number.parseFloat(window.getComputedStyle(workspace).marginLeft) || 72)
      : 72;

    gsap.killTweensOf([sidebar, workspace, ...labels]);

    if (expanded) {
      shell.classList.add("sidebar-expanded");
      gsap.fromTo(sidebar,
        { width: currentWidth },
        { width: 246, duration: 0.42, ease: "power3.out", overwrite: true, clearProps: "width" }
      );
      if (workspace) {
        gsap.fromTo(workspace,
          { marginLeft: currentMargin },
          { marginLeft: 246, duration: 0.42, ease: "power3.out", overwrite: true, clearProps: "marginLeft" }
        );
      }
      gsap.fromTo(labels,
        { autoAlpha: 0, x: -7 },
        { autoAlpha: 1, x: 0, duration: 0.24, stagger: 0.018, delay: 0.08, ease: "power2.out", overwrite: true, clearProps: "transform" }
      );
    } else {
      gsap.to(labels, {
        autoAlpha: 0,
        x: -7,
        duration: 0.14,
        stagger: 0.006,
        ease: "power1.out",
        overwrite: true
      });
      gsap.to(sidebar, {
        width: 72,
        duration: 0.38,
        ease: "power3.inOut",
        overwrite: true,
        onComplete: () => {
          if (!sidebarExpanded) {
            shell.classList.remove("sidebar-expanded");
            gsap.set(sidebar, { clearProps: "width" });
          }
        }
      });
      if (workspace) {
        gsap.to(workspace, {
          marginLeft: 72,
          duration: 0.38,
          ease: "power3.inOut",
          overwrite: true,
          onComplete: () => {
            if (!sidebarExpanded) gsap.set(workspace, { clearProps: "marginLeft" });
          }
        });
      }
    }
  }

  updateExpandState(false);
  if (expandToggle) {
    expandToggle.addEventListener("click", () => {
      setSidebarExpanded(!shell.classList.contains("sidebar-expanded"));
    });
  }

  // Keep the compact rail readable: every icon gets a tooltip and keyboard label.
  syncTabs();
  const navObserver = new MutationObserver(syncTabs);
  navObserver.observe(nav, {
    attributes: true,
    subtree: true,
    attributeFilter: ["class"],
    characterData: true,
    childList: true
  });

  nav.addEventListener("keydown", (event) => {
    const list = tabs();
    const index = list.indexOf(document.activeElement);
    if (index < 0) return;
    let next = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = list[(index + 1) % list.length];
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = list[(index - 1 + list.length) % list.length];
    if (event.key === "Home") next = list[0];
    if (event.key === "End") next = list[list.length - 1];
    if (next) {
      event.preventDefault();
      next.focus();
      next.click();
    }
  });

  // GSAP panel entrance replaces the old IntersectionObserver reveal effects.
  if (canAnimate) {
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      if (panel.classList.contains("active") && !panel.hidden) {
        gsap.fromTo(Array.from(panel.children),
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.42, stagger: 0.045, ease: "power2.out", clearProps: "transform" }
        );
      }
    });
    const panelObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        if (record.type !== "attributes") return;
        const panel = record.target;
        if (!panel.classList.contains("tab-panel") || !panel.classList.contains("active") || panel.hidden) return;
        gsap.fromTo(Array.from(panel.children),
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.38, stagger: 0.04, ease: "power2.out", overwrite: true, clearProps: "transform" }
        );
      });
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panelObserver.observe(panel, { attributes: true, attributeFilter: ["class", "hidden"] });
    });

    gsap.fromTo(sidebar,
      { autoAlpha: 0, x: -8 },
      { autoAlpha: 1, x: 0, duration: 0.42, ease: "power2.out", clearProps: "transform" }
    );
  }

  // Mobile drawer: animate only the drawer and backdrop; keep nav interaction native.
  function setMobileOpen(open) {
    const isOpen = sidebar.classList.contains("is-open");
    if (isOpen === open) return;
    if (mobileToggle) {
      mobileToggle.setAttribute("aria-expanded", String(open));
      mobileToggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    }

    if (!canAnimate) {
      sidebar.classList.toggle("is-open", open);
      backdrop?.classList.toggle("is-open", open);
      document.body.classList.toggle("sidebar-open", open);
      return;
    }

    gsap.killTweensOf([sidebar, backdrop]);
    if (open) {
      sidebar.classList.add("is-open");
      backdrop?.classList.add("is-open");
      document.body.classList.add("sidebar-open");
      gsap.fromTo(sidebar,
        { xPercent: -108, autoAlpha: 0 },
        { xPercent: 0, autoAlpha: 1, duration: 0.34, ease: "power3.out", overwrite: true }
      );
      if (backdrop) gsap.fromTo(backdrop, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.22, ease: "power2.out" });
    } else {
      gsap.to(sidebar, {
        xPercent: -108,
        autoAlpha: 0,
        duration: 0.25,
        ease: "power2.in",
        overwrite: true,
        onComplete: () => {
          sidebar.classList.remove("is-open");
          document.body.classList.remove("sidebar-open");
        }
      });
      if (backdrop) {
        gsap.to(backdrop, {
          autoAlpha: 0,
          duration: 0.18,
          ease: "power1.out",
          onComplete: () => backdrop.classList.remove("is-open")
        });
      }
    }
  }

  mobileToggle?.addEventListener("click", () => {
    setMobileOpen(!sidebar.classList.contains("is-open"));
  });
  backdrop?.addEventListener("click", () => setMobileOpen(false));
  nav.addEventListener("click", (event) => {
    if (event.target.closest(".tab-btn")) setMobileOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMobileOpen(false);
      if (shell.classList.contains("sidebar-expanded")) setSidebarExpanded(false);
    }
  });

  const handleBreakpoint = (event) => {
    if (event.matches) {
      setMobileOpen(false);
      setSidebarExpanded(false);
    }
  };
  if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", handleBreakpoint);
  else desktopQuery.addListener(handleBreakpoint);

  if (canAnimate) {
    nav.querySelectorAll(".tab-btn").forEach((tab) => {
      const icon = tab.querySelector(".tab-icon");
      if (!icon) return;
      tab.addEventListener("pointerenter", () => gsap.to(icon, { scale: 1.07, duration: 0.18, ease: "power2.out", overwrite: true }));
      tab.addEventListener("pointerleave", () => gsap.to(icon, { scale: 1, duration: 0.22, ease: "power2.out", overwrite: true }));
    });
  }
})();
