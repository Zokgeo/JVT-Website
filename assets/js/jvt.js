// JVT Industries — small progressive enhancements. Everything works without this file.
(() => {
  // Keep the copyright year current.
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  // Close the mobile menu after a link inside it is followed.
  const menu = document.getElementById("mobile-menu");
  if (menu && typeof menu.hidePopover === "function") {
    menu.addEventListener("click", (e) => {
      if (e.target.closest("a")) menu.hidePopover();
    });
  }

  // YouTube facades: load the player only when someone asks to play.
  document.querySelectorAll("a.yt[data-yt]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const id = encodeURIComponent(link.dataset.yt);
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
      iframe.title = link.dataset.title || "YouTube video";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      link.replaceWith(iframe);
      iframe.focus();
    });
  });

  // Projects filter: announce the result for screen reader users.
  const filter = document.querySelector("[data-filter]");
  const status = document.querySelector("[data-filter-status]");
  if (filter && status) {
    filter.addEventListener("change", (e) => {
      const input = e.target;
      const n = Number(input.dataset.count);
      status.textContent = input.value === "all"
        ? `Showing all ${n} projects`
        : `Showing ${n} ${n === 1 ? "project" : "projects"} in ${input.dataset.name}`;
    });
  }

  // Project photo gallery.
  const dialog = document.getElementById("gallery");
  if (dialog && typeof dialog.showModal === "function") {
    const title = dialog.querySelector("#gallery-title");
    const sub = dialog.querySelector("[data-gallery-sub]");
    const box = dialog.querySelector("[data-gallery-images]");

    document.querySelectorAll("a.project-open").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const name = link.textContent.trim();
        const card = link.closest(".project");
        const sources = (link.dataset.images || link.getAttribute("href")).split("|");
        title.textContent = name;
        sub.textContent = card?.querySelector(".project-address")?.textContent ?? "";
        box.replaceChildren(...sources.map((src, i) => {
          const img = new Image();
          img.src = src;
          img.alt = sources.length > 1 ? `${name}, photo ${i + 1} of ${sources.length}` : name;
          img.decoding = "async";
          return img;
        }));
        dialog.showModal();
        dialog.scrollTop = 0;
      });
    });

    dialog.querySelector("[data-gallery-close]")?.addEventListener("click", () => dialog.close());
    // Close when the backdrop is clicked (browsers without closedby support).
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }
})();
