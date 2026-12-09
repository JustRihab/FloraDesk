import { renderPlants } from "./render.js";
import { validerNom, validerCategorie, validerExposition, validerQuantite,validerPrix, validerImage  } from "./validation.js";
import { renderDashboard } from "./dashboard.js";
import { chercherVille, chercherMeteo } from "./weather.js";

const sidebarOverlay = document.getElementById("sidebar-overlay");
const sideBar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menu-btn");
let plants = []; 
const formPlante = document.getElementById("form-plante");
const nomPlante = document.getElementById("nom-plante");
const categoriePlante = document.getElementById("categorie-plante");
const expositionPlante = document.getElementById("exposition-plante");
const quantitePlante = document.getElementById("quantite-plante");
const prixPlante = document.getElementById("prix-plante");
const imagePlante = document.getElementById("image-plante");
const nomErreur = document.getElementById("nom-erreur");
const categorieErreur = document.getElementById("categorie-erreur");
const expositionErreur = document.getElementById("exposition-erreur");
const quantiteErreur = document.getElementById("quantite-erreur");
const prixErreur = document.getElementById("prix-erreur");
const imageErreur = document.getElementById("image-erreur");
const sectionAjouterPlante = document.getElementById("ajouter-plante");
const lienAjouterPlante = document.querySelector('a[href="#ajouter-plante"]');
const annulerAjout = document.getElementById("annuler-ajout");
let idPlanteAModifier = null;
const btnEnregistrer = document.getElementById("btn-enregistrer");
const titreFormulaire = document.getElementById("titre-formulaire");
const villeMeteo = document.getElementById("ville-meteo");
const btnRechercherMeteo = document.getElementById("rechercher-meteo");
const resultatMeteo = document.getElementById("resultat-meteo");
const recherchePlante = document.getElementById("recherche-plante");
const filtreCategorie = document.getElementById("filtre-categorie");
const triPlantes = document.getElementById("tri-plantes");
const messageVide = document.getElementById("message-vide");
const messageErreurChargement = document.getElementById("message-erreur-chargement");

function afficherPlantes(resultat) {
    renderPlants(resultat, modifierPlante, supprimerPlante);
    if (plants.length === 0) {
        messageVide.textContent = "Aucune plante disponible.";
        messageVide.classList.remove("hidden");
    }
    else if (resultat.length === 0) {
        messageVide.textContent = "Aucun résultat trouvé.";
        messageVide.classList.remove("hidden");
    }
    else {
        messageVide.classList.add("hidden");
    }
}

function filtrerEtTrierPlantes() {
    const texte = recherchePlante.value.trim().toLowerCase();
    const categorie = filtreCategorie.value;
    const tri = triPlantes.value;
    let resultat = plants.filter(plante => {
        return plante.name.toLowerCase().includes(texte) || (plante.scientificName || "").toLowerCase().includes(texte);
    });
    if (categorie !== "") {
        resultat = resultat.filter(plante => {
            return plante.category === categorie;
        });
    }
    if (tri === "nom-asc") {
        resultat.sort((a, b) => a.name.localeCompare(b.name));
    }
    else if (tri === "nom-desc") {
        resultat.sort((a, b) => b.name.localeCompare(a.name));
    }
    else if (tri === "prix-asc") {
        resultat.sort((a, b) => a.price - b.price);
    }
    else if (tri === "prix-desc") {
        resultat.sort((a, b) => b.price - a.price);
    }
    else if (tri === "quantite") {
        resultat.sort((a, b) => a.quantity - b.quantity);
    }
    afficherPlantes(resultat);
}

function modifierPlante(id) {
    const plante = plants.find(pl => pl.id === id);
    if (!plante) {
        return;
    }
    nomPlante.value = plante.name;
    categoriePlante.value = plante.category;
    expositionPlante.value = plante.exposition;
    quantitePlante.value = plante.quantity;
    prixPlante.value = plante.price;
    imagePlante.value = plante.image;
    idPlanteAModifier = id;
    btnEnregistrer.textContent = "Enregistrer les modifications";
    titreFormulaire.textContent = "Modifier une plante";
    sectionAjouterPlante.classList.remove("hidden");
}

function supprimerPlante(id) {
    const reponse = confirm("Voulez-vous vraiment supprimer cette plante ?");
    if (reponse) {
        plants = plants.filter(pl => pl.id !== id);
        renderDashboard(plants);
        filtrerEtTrierPlantes();
    }
}

async function chargerPlantes() {
    try {
        const response =  await fetch("./plants.json");
        if (!response.ok) {
            throw new Error("Impossible de charger le fichier plants.json.");
        }
        const data = await response.json();
        plants = data.plants;
        renderDashboard(plants);
        filtrerEtTrierPlantes();
    }
    catch (error){
        messageErreurChargement.textContent = "Erreur lors du chargement des plantes. Veuillez réessayer.";
        messageErreurChargement.classList.remove("hidden");
    }
}
chargerPlantes();

menuBtn.addEventListener("click", () => {
    sideBar.classList.toggle("-translate-x-full");
    sidebarOverlay.classList.toggle("hidden");
    if (sideBar.classList.contains("-translate-x-full")) {
        menuBtn.textContent = "☰";
    }
    else {
        menuBtn.textContent = "✕";
    }
});

sidebarOverlay.addEventListener("click", () => {
    sideBar.classList.add("-translate-x-full");
    sidebarOverlay.classList.add("hidden");
    menuBtn.textContent = "☰";
});

lienAjouterPlante.addEventListener("click", () => {
    idPlanteAModifier = null;
    formPlante.reset();
    titreFormulaire.textContent = "Ajouter une plante";
    btnEnregistrer.textContent = "Ajouter";
    sectionAjouterPlante.classList.remove("hidden");
});

annulerAjout.addEventListener("click", () => {
    formPlante.reset();
    idPlanteAModifier = null;
    titreFormulaire.textContent = "Ajouter une plante";
    btnEnregistrer.textContent = "Ajouter";
    sectionAjouterPlante.classList.add("hidden");
});

nomPlante.addEventListener("input", () => {
    if (validerNom(nomPlante.value)) {
        nomErreur.textContent = "";
        nomPlante.setAttribute("aria-invalid", "false");
    }
    else {
        nomErreur.textContent = "Veuillez saisir un nom valide (2 caractères minimum).";
        nomPlante.setAttribute("aria-invalid", "true");
    }
});

categoriePlante.addEventListener("change", () => {
    if (validerCategorie(categoriePlante.value)) {
        categorieErreur.textContent = "";
        categoriePlante.setAttribute("aria-invalid", "false");
    }
    else {
        categorieErreur.textContent = "Veuillez saisir une catégorie.";
        categoriePlante.setAttribute("aria-invalid", "true");
    }
});

expositionPlante.addEventListener("input", () => {
    if (validerExposition(expositionPlante.value)) {
        expositionErreur.textContent = "";
        expositionPlante.setAttribute("aria-invalid", "false");
    }
    else {
        expositionErreur.textContent = "Veuillez renseigner une exposition.";
        expositionPlante.setAttribute("aria-invalid", "true");
    }
});

quantitePlante.addEventListener("input", () => {
    if (validerQuantite(quantitePlante.value)) {
        quantiteErreur.textContent = "";
        quantitePlante.setAttribute("aria-invalid", "false");
    }
    else {
        quantiteErreur.textContent = "Veuillez saisir une quantité entière positive ou nulle.";
        quantitePlante.setAttribute("aria-invalid", "true");
    }
});

prixPlante.addEventListener("input", () => {
    if (validerPrix(prixPlante.value)) {
        prixErreur.textContent = "";
        prixPlante.setAttribute("aria-invalid", "false");
    }
    else {
        prixErreur.textContent = "Veuillez saisir un prix supérieur à 0.";
        prixPlante.setAttribute("aria-invalid", "true");
    }
});

imagePlante.addEventListener("input", () => {
    if (validerImage(imagePlante.value)) {
        imageErreur.textContent = "";
        imagePlante.setAttribute("aria-invalid", "false");
    }
    else {
        imageErreur.textContent = "Veuillez saisir une URL valide.";
        imagePlante.setAttribute("aria-invalid", "true");
    }
});

formPlante.addEventListener("submit", (event) => {
    event.preventDefault();
    nomPlante.dispatchEvent(new Event("input"));
    categoriePlante.dispatchEvent(new Event("change"));
    expositionPlante.dispatchEvent(new Event("input"));
    quantitePlante.dispatchEvent(new Event("input"));
    prixPlante.dispatchEvent(new Event("input"));
    imagePlante.dispatchEvent(new Event("input"));
    const nomValide = validerNom(nomPlante.value);
    const categorieValide = validerCategorie(categoriePlante.value);
    const expositionValide = validerExposition(expositionPlante.value);
    const quantiteValide = validerQuantite(quantitePlante.value);
    const prixValide = validerPrix(prixPlante.value);
    const imageValide = validerImage(imagePlante.value);
    if (!nomValide || !categorieValide || !expositionValide || !quantiteValide || !prixValide || !imageValide) {
        return;
    }
    if (idPlanteAModifier === null) {
        const newplant = {
            id: Date.now(),
            name: nomPlante.value,
            scientificName: "",
            category: categoriePlante.value,
            exposition: expositionPlante.value,
            watering: "",
            quantity: Number(quantitePlante.value),
            price: Number(prixPlante.value),
            image: imagePlante.value
        };
        plants.push(newplant);
    }
    else {
        const plante = plants.find(pl => pl.id === idPlanteAModifier);
        plante.name = nomPlante.value;
        plante.category = categoriePlante.value;
        plante.exposition = expositionPlante.value;
        plante.quantity = Number(quantitePlante.value);
        plante.price = Number(prixPlante.value);
        plante.image = imagePlante.value;
    }
    renderDashboard(plants);
    filtrerEtTrierPlantes();
    formPlante.reset();
    idPlanteAModifier = null;
    btnEnregistrer.textContent = "Ajouter";
    sectionAjouterPlante.classList.add("hidden");
});

btnRechercherMeteo.addEventListener("click", async () => {
    resultatMeteo.innerHTML = `<p class="text-center text-blue-700">🔃 Chargement de la météo...</p>`;
    try {
        const ville = await chercherVille(villeMeteo.value);
        const meteo = await chercherMeteo(ville.latitude, ville.longitude);
        let conseil = "";
        if (meteo.precipitation > 0) {
            conseil = "Des précipitations sont en cours. Réduisez l'arrosage extérieur.";
        }
        else if (meteo.temperature_2m >= 30) {
            conseil = "Forte chaleur. Surveillez les besoins en eau des plantes.";
        }
        else {
            conseil = "Conditions modérées. Adaptez l'arrosage selon les besoins des plantes.";
        }
        resultatMeteo.innerHTML = `<div class="flex flex-col">
                                     <h2 class="text-2xl font-bold text-green-800">Météo pour ${ville.name}, ${ville.country}</h2>
                                     <p class="text-xl font-semibold">Température 🌡️: ${meteo.temperature_2m} °C</p>
                                     <p class="text-xl font-semibold">Précipitations 🌧️: ${meteo.precipitation} mm</p>
                                     <p class="text-xl font-semibold">Vitesse du vent 🍃: ${meteo.wind_speed_10m} km/h</p>
                                     <p class="text-xl text-green-700 font-semibold">Conseil ✨: ${conseil}</p>
                                 </div>`;
    }  
    catch (error) {
        resultatMeteo.innerHTML = `<p class="text-center text-red-700">${error.message}</p>`;
    } 
}); 

recherchePlante.addEventListener("input", filtrerEtTrierPlantes);
filtreCategorie.addEventListener("change", filtrerEtTrierPlantes);
triPlantes.addEventListener("change", filtrerEtTrierPlantes);

//garder les prix > 50 
const arr = [];
plants.forEach(pl => pl.filter(plants.price > 50){
   return arr.push(pl);
});

arr.forEach(function render(plante) {
    const pl = document.createElement("div");
    const nom ;
    
});
