// Toggle Dark/Light Theme

function toggleTheme() {
    document.body.classList.toggle("theme-dark");
    document.body.classList.toggle("theme-light");

    const button = document.querySelector(".theme-toggle");
    if (document.body.classList.contains("theme-dark")) {
        button.textContent = "☀️ Light Mode";
    } else {
        button.textContent = "🌙 Dark Mode";
    }
}