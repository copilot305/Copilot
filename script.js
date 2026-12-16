const addressBar = document.querySelector(".address-bar");
const addressInput = document.getElementById("addressInput");
const addressForm = document.getElementById("addressForm");
const heroSearch = document.getElementById("heroSearch");
const heroInput = document.getElementById("heroInput");
const menuButton = document.getElementById("menuButton");
const menuPopover = document.getElementById("menuPopover");
const reloadButton = document.getElementById("reloadButton");
const bookmarkButton = document.querySelector(".bookmark-button");
const tabs = document.querySelector(".tabs");

addressInput.addEventListener("focus", () => {
  if (addressInput.value === "Search or enter address") {
    addressInput.value = "";
  }
  addressInput.select();
});

addressInput.addEventListener("blur", () => {
  if (!addressInput.value.trim()) {
    addressInput.value = "Search or enter address";
  }
});

addressForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = addressInput.value.trim();
  if (!query || query === "Search or enter address") return;
  addressInput.blur();
  addressInput.value = query.includes(".") ? query : `Search: ${query}`;
});

heroSearch.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = heroInput.value.trim();
  if (!query) return;
  addressInput.value = `Search: ${query}`;
  heroInput.value = "";
});

menuButton.addEventListener("click", (event) => {
  event.stopPropagation();
  menuPopover.classList.toggle("open");
});

document.addEventListener("click", (event) => {
  if (!menuPopover.contains(event.target)) {
    menuPopover.classList.remove("open");
  }
});

reloadButton.addEventListener("click", () => {
  reloadButton.animate(
    [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
    { duration: 500, easing: "ease-in-out" }
  );
});

bookmarkButton.addEventListener("click", () => {
  bookmarkButton.classList.toggle("saved");
  const icon = bookmarkButton.querySelector("svg");
  icon.style.fill = bookmarkButton.classList.contains("saved") ? "#7f9d95" : "none";
});

document.querySelector(".new-tab").addEventListener("click", () => {
  const active = tabs.querySelector(".tab.active");
  if (active) active.classList.remove("active");
  const tab = document.createElement("button");
  tab.className = "tab active";
  tab.innerHTML = '<span class="tab-icon">A</span><span class="tab-title">New tab</span><span class="tab-close" aria-label="Close tab">×</span>';
  tabs.insertBefore(tab, tabs.querySelector(".new-tab"));
});

tabs.addEventListener("click", (event) => {
  const tab = event.target.closest(".tab");
  if (!tab) return;
  if (event.target.closest(".tab-close")) {
    if (tab.classList.contains("active") && tabs.querySelectorAll(".tab").length > 1) {
      const next = tab.previousElementSibling || tab.nextElementSibling;
      if (next?.classList.contains("tab")) next.classList.add("active");
    }
    tab.remove();
    if (!tabs.querySelector(".tab")) {
      document.querySelector(".new-tab").click();
    }
    return;
  }
  tabs.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
  tab.classList.add("active");
});
