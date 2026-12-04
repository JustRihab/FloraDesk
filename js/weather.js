export async function chercherVille(ville) {
    const URL = `https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=fr`;
    let response;
    try {
        response = await fetch(URL);
    }
    catch (error) {
        throw new Error("Erreur de connexion. Vérifiez votre connexion Internet.");
    }
    if (!response.ok) {
        throw new Error("Impossible de rechercher la ville. Vérifiez votre connexion.");
    }
    const data = await response.json();
    if (!data.results || data.results.length === 0) {
        throw new Error("ville introuvable");
    }
    else {
        return data.results[0];
    }
}

export async function chercherMeteo(latitude, longitude) {
    const URL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m`;
    let response;
    try {
        response = await fetch(URL);
    }
    catch (error) {
        throw new Error("Erreur de connexion. Vérifiez votre connexion Internet.");
    }
    if (!response.ok) {
        throw new Error("Impossible de récupérer les données météo. Vérifiez votre connexion.");
    }
    const data = await response.json();
    if (!data.current) {
        throw new Error("Données météo introuvables");
    }
    else {
        return data.current;
    }  
}