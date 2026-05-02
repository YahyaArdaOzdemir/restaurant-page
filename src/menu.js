
export default function menu(){
    const menudiv = document.createElement("div");

    const header1 = document.createElement("h1");
    header1.textContent = "Menu";

    const header2 = document.createElement("h2");
    header2.textContent = "Beverages";

    const divcontent = document.querySelector("div#content");

    menudiv.appendChild(header1);
    menudiv.appendChild(header2);

    divcontent.appendChild(menudiv);
}