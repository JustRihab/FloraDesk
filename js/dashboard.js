const totalReferences = document.getElementById("total-references");
const totalStock = document.getElementById("total-stock");
const valeurStock = document.getElementById("valeur-stock");

export function renderDashboard(plants) {
    const nombreReference = plants.length;
    const quantiteTotale = plants.reduce((total, plante) => {
        return total + plante.quantity;
    }, 0);
    const valeurTotale = plants.reduce((total, plante) => {
        return total + (plante.quantity * plante.price);
    }, 0);
    totalReferences.textContent = nombreReference;
    totalStock.textContent =quantiteTotale;
    valeurStock.textContent = valeurTotale.toFixed(2) + " DH";
}