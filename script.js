// JavaScript source code
// Simple animation: text color changes every second
let colors = ["red", "green", "blue", "purple", "orange"];
let i = 0;

function changeColor() {
    let text = document.getElementById("animateText");
    text.style.color = colors[i];
    i = (i + 1) % colors.length;
}

setInterval(changeColor, 1000); // changes color every second
