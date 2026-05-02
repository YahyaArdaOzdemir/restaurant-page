

export default function about(){
    const aboutdiv = document.createElement("div");
    const divcontent = document.querySelector("div#content");

    aboutdiv.textContent = "Welcome to this restaurant app";

    divcontent.appendChild(aboutdiv);
}