// Add your actual hosted application address here.
const portalUrl = "";

document.getElementById("openPortal").addEventListener("click", () => {
  if (portalUrl) {
    window.location.assign(portalUrl);
  } else {
    document.getElementById("message").textContent =
      "This is a demo. The Sadhana application link will be added here.";
  }
});