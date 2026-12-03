export function validerNom(nom) {
    const regexNom = /^[\p{L}\p{M}\s'-]{2,}$/u;
    if (!regexNom.test(nom.trim())) {
        return false;
    }
    else {
        return true;
    }
}

export function validerCategorie(categorie) {
    if (categorie.trim() === "") {
        return false;
    }
    else {
        return true;
    }
}

export function validerExposition(exposition) {
    if (exposition.trim() === "") {
        return false;
    }
    else {
        return true;
    }
}

export function validerQuantite(quantite) {
    if (quantite.trim() === "" || !Number.isInteger(Number(quantite)) || Number(quantite) < 0) {
        return false;
    }
    else {
        return true;
    }
}

export function validerPrix(prix) {
    if (prix.trim() === "" || isNaN(Number(prix)) || Number(prix) <= 0) {
        return false;       
    }
    else {
        return true;
    }
}

export function validerImage(image) {
    if (image.trim() === "") {
        return true;
    }
    else {
        const regexImg = /^https?:\/\/.+\..+$/;
        if (!regexImg.test(image.trim())) {
            return false;
        }
        else {
            return true;
        }
    }
}