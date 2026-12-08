const listePlantes = document.getElementById("liste-plantes");

export function renderPlants(plants, modifierPlante, supprimerPlante) {
    listePlantes.textContent = "";
    plants.forEach(plante => {
        const card = document.createElement("div");
        const image = document.createElement("img");
        const nom = document.createElement("h1");
        const nomScientific = document.createElement("h2");
        const categorie = document.createElement("p");
        const expo = document.createElement("p");
        const arrosage = document.createElement("p");
        const quantite = document.createElement("p");
        const prix = document.createElement("p");
        const actions = document.createElement("div");
        const modifierBtn = document.createElement("button");
        const supprimerBtn = document.createElement("button");
        const badgeStock = document.createElement("p");
        card.className = "card-plant bg-[#F4F3E9] rounded-2xl shadow-sm m-4 p-4 hover:shadow-md transition flex flex-col h-full";
        image.src = plante.image;
        image.className = "rounded-2xl w-full h-48 object-cover";
        image.alt = plante.name;
        nom.className = "text-3xl font-bold font-serif text-green-800 mt-2";
        nom.textContent = plante.name;
        nomScientific.className = "text-2xl font-semibold text-amber-400 italic";
        nomScientific.textContent = plante.scientificName;
        categorie.textContent = plante.category;
        categorie.className = "text-xl font-medium text-gray-700";
        expo.textContent = plante.exposition;
        expo.className = "text-xl text-gray-700 font-medium";
        arrosage.textContent = plante.watering;
        arrosage.className = "text-xl text-gray-700 font-medium";
        quantite.textContent = "Quantité : " + plante.quantity;
        quantite.className = "text-xl font-medium  text-gray-700";
        prix.textContent = "Prix : " + plante.price + " DH";
        prix.className = "text-xl font-bold text-green-700";
        actions.className = "flex items-center gap-2 mt-auto pt-4 flex-wrap";
        modifierBtn.textContent = "🖋️Modifier";
        modifierBtn.type = "button";
        modifierBtn.className = "bg-amber-950 rounded-2xl text-white p-4 hover:bg-amber-900 transition";
        supprimerBtn.textContent = "🗑️Supprimer";
        supprimerBtn.type = "button";
        supprimerBtn.className = "bg-red-700 rounded-2xl text-white p-4 hover:bg-red-600 transition";
        if (plante.quantity <= 5) {
            badgeStock.textContent = "Stock critique";
            badgeStock.className = "bg-red-100 text-red-700 border border-red-200 rounded-full py-1 px-3 text-sm font-semibold w-fit mt-4";
        }
        else {
            badgeStock.textContent = "Stock normal";
            badgeStock.className = "bg-green-100 text-green-700 border border-green-200 rounded-full py-1 px-3 text-sm font-semibold w-fit mt-4";
            
        }
        modifierBtn.addEventListener("click", () => {
            modifierPlante(plante.id);
        });
        supprimerBtn.addEventListener("click", () => {
            supprimerPlante(plante.id);
        });
        actions.append(modifierBtn, supprimerBtn);
        card.append(image, nom, nomScientific, categorie, expo, arrosage, quantite, prix, badgeStock, actions);
        listePlantes.appendChild(card);
    });
} 


