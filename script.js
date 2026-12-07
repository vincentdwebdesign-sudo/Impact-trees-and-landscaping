
// Mobile navigation, smooth section links, and a truthful static-form interaction.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const form = document.getElementById("estimate-form");
const formNote = document.getElementById("form-note");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const summary = [
      "Impact Trees & Landscaping — walkthrough request",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Email: ${data.get("email") || "Not provided"}`,
      `Service: ${data.get("service")}`,
      `Property details: ${data.get("details") || "Not provided"}`
    ].join("\n");

    // The static GitHub Pages site has no server to receive or store submissions.
    // Copy the request summary locally so the visitor can share it when calling.
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(summary).then(() => {
        formNote.textContent = "Your request summary was copied to your clipboard. Please call (808) 319-1262 to arrange your walkthrough. This site does not transmit or store form submissions.";
      }).catch(() => {
        formNote.textContent = "Your details are ready on this page. Please call (808) 319-1262 to arrange your walkthrough. This site does not transmit or store form submissions.";
      });
    } else {
      formNote.textContent = "Your details are ready on this page. Please call (808) 319-1262 to arrange your walkthrough. This site does not transmit or store form submissions.";
    }
  });
}
