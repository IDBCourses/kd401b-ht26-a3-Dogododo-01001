const link = document.querySelector("#palette");
const button = document.querySelector("#theme");

console.log(link);
console.log(button);

button.addEventListener("click", () => {
  const isDark = link.getAttribute("href") === "dark.css";

  if (isDark) {
    link.setAttribute("href", "light.css");
    button.textContent = "Dark Mode";
  } else {
    link.setAttribute("href", "dark.css");
    button.textContent = "Light Mode";
  }
});

//Reading mode toggle
const readingLink = document.querySelector("#reading-mode");
const readingButton = document.querySelector("#reading-toggle");

readingButton.addEventListener("click", () => {
  const isReading = !readingLink.disabled;

  readingLink.disabled = isReading;

  readingButton.textContent = isReading ? "Reading Mode" : "Normal Mode";

  readingButton.setAttribute("aria-pressed", String(!isReading));
});
