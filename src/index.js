console.log("Let's get this over with.");

import "./style.css";

import home from "./home.js";
import about from "./about.js";
import menu from "./menu.js";

const divcontent = document.querySelector("div#content");
const aboutButton = document.querySelector("#about");
const homeButton = document.querySelector("#home");
const menuButton = document.querySelector("#menu");

menuButton.addEventListener("click", () => {
    divcontent.innerHTML = "";
    menu();
});
aboutButton.addEventListener("click", () => {
    divcontent.innerHTML = "";
    about();
});
homeButton.addEventListener("click", () => {
    divcontent.innerHTML = "";
    home();
});

home();
