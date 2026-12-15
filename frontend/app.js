const API_BASE = "https://with-python.onrender.com";

const form = document.querySelector("#greet-form");
const nameInput = document.querySelector("#name");
const result = document.querySelector("#result");
const button = form.querySelector("button");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const url = new URL("/api/greeting", API_BASE);
  url.searchParams.set("name", name);

  button.disabled = true;
  result.classList.remove("error");
  result.textContent = "Calling the API…";

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Request failed (${response.status})`);
    }
    const data = await response.json();
    result.textContent = data.message;
  } catch (error) {
    result.classList.add("error");
    result.textContent =
      error instanceof TypeError
        ? "Could not reach the API at with-python.onrender.com."
        : error.message;
  } finally {
    button.disabled = false;
  }
});
