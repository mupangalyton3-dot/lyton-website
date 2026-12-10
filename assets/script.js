/* =========================================================
   LYTON MUPANGA — WEBSITE INTERACTIONS
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* MOBILE NAVIGATION */

  const menuButton = document.querySelector(".menu");
  const navigation = document.querySelector(".header nav");

  if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

      const isOpen = navigation.classList.toggle("open");

      menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuButton.textContent = isOpen ? "×" : "☰";

    });

    navigation.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        navigation.classList.remove("open");

        menuButton.setAttribute(
          "aria-expanded",
          "false"
        );

        menuButton.textContent = "☰";

      });

    });

    document.addEventListener("click", event => {

      if (
        !navigation.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {

        navigation.classList.remove("open");

        menuButton.setAttribute(
          "aria-expanded",
          "false"
        );

        menuButton.textContent = "☰";

      }

    });

  }


  /* COPYRIGHT YEAR */

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  /* MEDIA GALLERY VIEWER */

  const viewer = document.querySelector(".viewer");
  const viewerImage = viewer?.querySelector("img");
  const closeButton = viewer?.querySelector(".close");

  if (viewer && viewerImage) {

    document.querySelectorAll(".gallery button[data-image]")
      .forEach(button => {

        button.addEventListener("click", () => {

          const imagePath = button.dataset.image;

          viewerImage.src = imagePath;

          viewerImage.alt =
            button.querySelector("img")?.alt || "Expanded photograph";

          if (typeof viewer.showModal === "function") {
            viewer.showModal();
          }

        });

      });

    closeButton?.addEventListener("click", () => {
      viewer.close();
    });

    viewer.addEventListener("click", event => {

      if (event.target === viewer) {
        viewer.close();
      }

    });

    viewer.addEventListener("close", () => {
      viewerImage.removeAttribute("src");
    });

  }


  /* CONTACT FORM — URL PREFILL */

  const topicSelect = document.querySelector("#topic");

  if (topicSelect) {

    const parameters = new URLSearchParams(
      window.location.search
    );

    const requestedTopic = parameters.get("topic");

    if (requestedTopic) {

      const matchingOption = Array.from(
        topicSelect.options
      ).find(option =>
        option.text.trim().toLowerCase() ===
        requestedTopic.trim().toLowerCase()
      );

      if (matchingOption) {
        topicSelect.value = matchingOption.value;
      }

    }

  }

});
