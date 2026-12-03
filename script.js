console.log("JavaScript is running!");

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

const projectFilters = document.querySelector("#projects");
const projects = document.querySelectorAll(".project-card");

projectFilters.addEventListener("change", () => {
  const selectedCategories = [
    ...document.querySelectorAll('input[name="category"]:checked'),
  ].map((input) => input.value);

  const selectedTools = [
    ...document.querySelectorAll('input[name="tool"]:checked'),
  ].map((input) => input.value);

  const selectedTypes = [
    ...document.querySelectorAll('input[name="type"]:checked'),
  ].map((input) => input.value);

  projects.forEach((project) => {
    const categoryMatch =
      selectedCategories.length === 0 ||
      selectedCategories.includes(project.dataset.category);

    const projectTools = project.dataset.tools.split(" ");

    const toolMatch =
      selectedTools.length === 0 ||
      selectedTools.some((tool) => projectTools.includes(tool));

    const typeMatch =
      selectedTypes.length === 0 ||
      selectedTypes.includes(project.dataset.type);

    project.hidden = !(categoryMatch && toolMatch && typeMatch);
  });
});
