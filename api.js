
let data;
let plants = [];
let indexModifier = null;
async function initialiser() {
 
  if (!localStorage.getItem("papa")) {
    try {
      const response = await fetch("plants.json");

      if (!response.ok) {
        throw new Error("Échec du chargement de plants.json");
      }

      data = await response.json();

      localStorage.setItem("papa", JSON.stringify(data));

      console.log("Projet démo initialisé");
    } catch (error) {
      console.error(error);
      return;
    }
  } else {
    data = JSON.parse(localStorage.getItem("papa"));
  }

  plants = data.plants;

  
  afficher();

  
  calculerStats();
}


function afficher(listePlants = plants) {
  const liste = document.getElementById("liste");

  liste.innerHTML = "";
  liste.className =
    "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4";

  listePlants.forEach((element, i) => {
    const card = document.createElement("div");

    card.className = "bg-white rounded-lg p-3 shadow";

    card.innerHTML = `
      <h3 class="text-sm font-semibold">${element.name}</h3>

      <img src="${element.image}" alt="${element.name}"
           class="w-full h-32 object-cover rounded">

      <p class="text-sm text-gray-400">
        ${element.scientificName || ""}
      </p>

      <p class="text-sm">${element.category || ""}</p>

      <p class="text-sm">Quantity: ${element.quantity}</p>

      <p class="text-sm">${element.price} DH</p>
     <div class="grid grid-cols-2 gap-[10px]">
      <button <button onclick="supprimer(${plants.indexOf(element)})" class="border bg- rounded-lg px-1 py-2 bg=[#FF0000]">
        Suppr
      </button>
<button onclick="modifier(${plants.indexOf(element)})"
class="border rounded-lg px-1 py-2">
Modifier
</button>
    `;

    liste.appendChild(card);
  });
}


function calculerStats() {
  let total = plants.length;
  let quantite = 0;
  let valeur = 0;

  for (let plant of plants) {
    quantite += Number(plant.quantity);
    valeur += Number(plant.price) * Number(plant.quantity);
  }

  document.getElementById("s-total").textContent = total;
  document.getElementById("s-qte").textContent = quantite;
  document.getElementById("s-val").textContent = valeur + " DH";
}


function supprimer(i) {
  plants.splice(i, 1);

  data.plants = plants;

  localStorage.setItem("papa", JSON.stringify(data));

  afficher();
  calculerStats();
}
const form = document.getElementById("form-plante");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    ajouter();
});

function ajouter() {
  
  let name = document.getElementById("nom").value;
  let price = document.getElementById("prix").value;
  let quantity = document.getElementById("qte").value;
 let scientificName = document.getElementById("scientificName").value;
 let category = document.getElementById("categories").value;
  let nouvellePlante =({
    name: name,
    price: Number(price),
    quantity: Number(quantity),
    category: category,
    scientificName : scientificName ,
    image: ""
  });

   if (indexModifier !== null) {

    nouvellePlante.image = plants[indexModifier].image;
    
    plants[indexModifier] = nouvellePlante;

    indexModifier = null;

    document.querySelector('#form-plante button[type="submit"]').textContent = "Ajouter";

  } else {

    plants.push(nouvellePlante);

  }
  

  data.plants = plants;

  localStorage.setItem("papa", JSON.stringify(data));

appliquerFiltres();
  document.getElementById("form-plante").reset();
  
  let total = data.plants.length;
  let quantite = 0;
  let valeur = 0;

  for (let plant of data.plants) {
    quantite += plant.quantity;
    valeur += plant.price * plant.quantity;
  }

  document.getElementById("s-total").textContent = total;
  document.getElementById("s-qte").textContent = quantite;
  document.getElementById("s-val").textContent = valeur + " DH";

  document.getElementById("nom").value = "";
  document.getElementById("prix").value = "";
  document.getElementById("qte").value = "";
  document.getElementById("scientificName").value="";
  document.getElementById("categories").value = "";
}


initialiser();






function appliquerFiltres() {

  const recherche = document.getElementById('search').value.toLowerCase();
  const categorie = document.getElementById('categoryFilter').value;
  const tri = document.getElementById('sortPlants').value;

 
  let resultat = plants.filter((item) => {

    const conditionNom = item.name.toLowerCase().includes(recherche);

    const conditionCategorie =
      categorie === "all" || item.category === categorie;

    return conditionNom && conditionCategorie;

  });

  resultat.sort((a, b) => {

    if (tri === "name-asc") {
      return a.name.localeCompare(b.name);
    }

    if (tri === "name-desc") {
      return b.name.localeCompare(a.name);
    }

    if (tri === "price-asc") {
      return a.price - b.price;
    }

    if (tri === "price-desc") {
      return b.price - a.price;
    }

    if (tri === "quantity-asc") {
      return a.quantity - b.quantity;
    }

    if (tri === "quantity-desc") {
      return b.quantity - a.quantity;
    }

  });

  afficher(resultat);
}
function appliquerFiltres() {

  const recherche = document.getElementById('search').value.toLowerCase();
  const categorie = document.getElementById('categoryFilter').value;
  const tri = document.getElementById('sortPlants').value;

 
  let resultat = plants.filter((item) => {

    const conditionNom = item.name.toLowerCase().includes(recherche);

    const conditionCategorie =
      categorie === "all" || item.category === categorie;

    return conditionNom && conditionCategorie;

  });

  resultat.sort((a, b) => {

    if (tri === "name-asc") {
      return a.name.localeCompare(b.name);
    }

    if (tri === "name-desc") {
      return b.name.localeCompare(a.name);
    }

    if (tri === "price-asc") {
      return a.price - b.price;
    }

    if (tri === "price-desc") {
      return b.price - a.price;
    }

    if (tri === "quantity-asc") {
      return a.quantity - b.quantity;
    }

    if (tri === "quantity-desc") {
      return b.quantity - a.quantity;
    }

  });

  afficher(resultat);
}

document.getElementById('search').addEventListener('input', () => {
  appliquerFiltres();
});

document.getElementById('categoryFilter').addEventListener('change', () => {
  appliquerFiltres();
});

document.getElementById('sortPlants').addEventListener('change', () => {
  appliquerFiltres();
});


document.getElementById('search').addEventListener('input', () => {
  appliquerFiltres();
});

document.getElementById('categoryFilter').addEventListener('change', () => {
  appliquerFiltres();
});

document.getElementById('sortPlants').addEventListener('change', () => {
  appliquerFiltres();
});
