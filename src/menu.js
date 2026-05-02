
export default function menu(){
    const menudiv = document.createElement("div");

    const header1 = document.createElement("h1");
    header1.textContent = "Menu";

    const header2 = document.createElement("h2");
    header2.textContent = "Beverages";

    const divcontent = document.querySelector("div#content");

    const menuCard = document.createElement("div");
    menuCard.classList.add("menu-card");

    const itemName = document.createElement("h3");
    itemName.textContent = "Honey Tea";

    const itemPrice = document.createElement("p");
    itemPrice.textContent = "$2";

    menuCard.appendChild(itemName);
    menuCard.appendChild(itemPrice);

    menudiv.appendChild(header1);
    menudiv.appendChild(header2);
    menudiv.appendChild(menuCard);

    divcontent.appendChild(menudiv);
}