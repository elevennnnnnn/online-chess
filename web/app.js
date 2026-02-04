const btn = document.getElementById("btn");
const out = document.getElementById("out");

btn.addEventListener("click", () => {
    out.textContent = `Clicked at ${new Date().toLocaleTimeString()}`;

})

