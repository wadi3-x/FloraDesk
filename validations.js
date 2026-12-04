
function validerPlante() {

    let name = document.getElementById("nom").value.trim();
    let category = document.getElementById("categories").value.trim();
    let scientificName = document.getElementById("scientificName").value.trim();
    let quantity = document.getElementById("qte").value;
    let prix = document.getElementById("prix").value;

    if (!name || !category || !scientificName || !quantity || !prix) {
        alert("Veuillez remplir tous les champs obligatoires");
        return false;
    }

    if (!/^[A-Za-zÀ-ÿ' -]{2,50}$/.test(name)) {
        alert("Nom invalide");
        return false;
    }

    if (!/^[A-Za-zÀ-ÿ' -]{2,50}$/.test(category)) {
        alert("Catégorie invalide");
        return false;
    }

    if (!/^[A-Za-zÀ-ÿ .'-]{2,60}$/.test(scientificName)) {
        alert("Nom scientifique invalide");
        return false;
    }

    if (!/^(0|[1-9]\d{0,3})$/.test(quantity)) {
        alert("Quantité invalide");
        return false;
    }

    if (!/^\d{1,6}(\.\d{1,2})?$/.test(prix)) {
        alert("Prix invalide");
        return false;
    }

    return true;
}
