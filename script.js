// Typing Effect
const text = ["Python Developer", "Machine Learning Enthusiast", "Web Developer"];
let index = 0;
let charCount = 0;

function typing() {
    let output = document.getElementById("typing-text");

    if (charCount < text[index].length) {
        output.innerHTML += text[index].charAt(charCount);
        charCount++;
        setTimeout(typing, 80);
    } else {
        setTimeout(() => {
            output.innerHTML = "";
            charCount = 0;
            index = (index + 1) % text.length;
            typing();
        }, 1000);
    }
}
typing();


// Dark/Light Mode
const toggle = document.getElementById("themeToggle");
const body = document.body;

if (localStorage.getItem("theme") === "light") {
    body.classList.add("light-mode");
    toggle.textContent = "🌙 Dark";
}

toggle.addEventListener("click", () => {
    body.classList.toggle("light-mode");

    if (body.classList.contains("light-mode")) {
        toggle.textContent = "🌙 Dark";
        localStorage.setItem("theme", "light");
    } else {
        toggle.textContent = "☀️ Light";
        localStorage.setItem("theme", "dark");
    }
});
