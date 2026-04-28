const externalLinks = document.querySelectorAll('a[target="_blank"]');

externalLinks.forEach((link) => {
  link.addEventListener("click", () => {
    link.setAttribute("rel", "noopener noreferrer");
  });
});
