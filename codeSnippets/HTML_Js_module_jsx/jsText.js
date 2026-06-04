let headElement = document.getElementById("parentId");
let divElement = document.createElement("div");
headElement.appendChild(divElement);
divElement.classList.add("bgi");
let headingElement = document.createElement("h1");
divElement.appendChild(headingElement);
headingElement.classList.add("headingClass");
headingElement.textContent =
    "Hi Upendra Nath. Welcome to our React world.";
let paraElement = document.createElement("p");
divElement.appendChild(paraElement);
paraElement.classList.add("paraClass");
paraElement.textContent =
    "Let us change the world through out our life till next life";
