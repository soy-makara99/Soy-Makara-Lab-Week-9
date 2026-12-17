// Generate a random hexadecimal color
function getRandomHexColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function changeColor() {
    const color = getRandomHexColor();
    document.body.style.backgroundColor = color;
    result.textContent = color;
}

const result = document.getElementById("result-color");
const button = document.querySelector("button");
button.addEventListener("click", changeColor);
