
const divs = document.querySelectorAll('.cuadro');

divs.forEach(div => {
    div.addEventListener('click', () => {
        div.style.backgroundColor = 'black';
    });
});


let currentColor = "";


const keyDiv = document.getElementById("key");


document.addEventListener("keydown", (event) => {
    const letra = event.key.toLowerCase();

   
    if (letra === "a") {
        currentColor = "pink";
        keyDiv.style.backgroundColor = currentColor;
    } else if (letra === "s") {
        currentColor = "orange";
        keyDiv.style.backgroundColor = currentColor;
    } else if (letra === "d") {
        currentColor = "skyblue";
        keyDiv.style.backgroundColor = currentColor;
    }

  
    if (letra === "q" || letra === "w" || letra === "e") {
        const nuevoDiv = document.createElement("div");
        nuevoDiv.style.width = "200px";
        nuevoDiv.style.height = "200px";
        nuevoDiv.style.margin = "10px auto";
        nuevoDiv.style.border = "2px solid black";

        if (letra === "q") nuevoDiv.style.backgroundColor = "purple";
        if (letra === "w") nuevoDiv.style.backgroundColor = "gray";
        if (letra === "e") nuevoDiv.style.backgroundColor = "brown";

        document.body.appendChild(nuevoDiv);
    }
});
