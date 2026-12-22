// Keep the rendered site-home URL on the title, including after instant navigation.
(() => {
  function install() {
    const logo = document.querySelector("header.md-header a.md-header__button.md-logo");
    if (!logo || logo.dataset.wormhole) return;
    const title = document.querySelector("header.md-header .md-header__title > .md-header__ellipsis");
    if (!title || title.closest("a, button") || title.querySelector("a, button")) return;
    const home = document.createElement("a");
    home.className = title.className + " koa-docs-home";
    home.href = logo.href;
    home.title = "The kOA Initiative — Home";
    home.setAttribute("aria-label", home.title);
    while (title.firstChild) home.appendChild(title.firstChild);
    title.replaceWith(home);
    logo.href = "http://127.0.0.1:47653/";
    logo.target = "_blank";
    logo.rel = "noopener noreferrer";
    logo.dataset.wormhole = "true";
    logo.title = "Open Wormhole";
    logo.setAttribute("aria-label", logo.title);
  }
  if (typeof document$ !== "undefined") document$.subscribe(install);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install, {once: true});
  else install();
})();
