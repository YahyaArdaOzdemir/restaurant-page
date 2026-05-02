

export default function home() {
const header1 = document.createElement("h1");
header1.textContent = "Restaurant page stuff";

const img1 = document.createElement("img");
img1.src = "https://placehold.co/600x400";
img1.alt = "placeholder image";

const p1 = document.createElement("p");
p1.textContent = "Some text about how wonderful the restaurant is.";

const divcontent = document.querySelector("div#content");
const homediv = document.createElement("div");

homediv.appendChild(header1);
homediv.appendChild(img1);
homediv.appendChild(p1);

divcontent.appendChild(homediv);
};