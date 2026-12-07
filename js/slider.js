document.addEventListener("DOMContentLoaded", () => {
  const a = document.querySelectorAll(".toggle");
  a.forEach((e) => {
    e.addEventListener("click", function () {
      let slider = this.nextElementSibling;
      if (slider.style.height) {
        slider.style.height = null;
        e.classList.remove("highlight");
        e.setAttribute("aria-expanded", "false");
      } else {
        document.querySelectorAll(".toggle.highlight").forEach((f) => {
          f.classList.remove("highlight");
          f.nextElementSibling.style.height = null;
          f.setAttribute("aria-expanded", "false");
        });
        e.classList.add("highlight");
        e.setAttribute("aria-expanded", "true");
        slider.style.height = slider.scrollHeight + "px";
      }
    })
  })
})