

const SHELVES = {
  "tous":      { label: "Tous les desserts", category: "Dessert" },
  "gateaux":   { label: "Gâteaux",           searchWord: "cake",    onlyDesserts: true },
  "tartes":    { label: "Tartes",            searchWord: "tart",    onlyDesserts: true },
  "tourtes":   { label: "Tourtes et pies",   searchWord: "pie",     onlyDesserts: true },
  "crumbles":  { label: "Crumbles",          searchWord: "crumble", onlyDesserts: true },
  "pains":     { label: "Pains",             searchWord: "bread",   onlyDesserts: false },
  "petit-dej": { label: "Petit-déjeuner",    category: "Breakfast" }
};


function highlightShelfButton(selectedId) {
  for (const id in SHELVES) {
    if (id === selectedId) {
      document.getElementById("button-" + id).className = "button selected";
    } else {
      document.getElementById("button-" + id).className = "button light";
    }
  }
}

function showResults(title, recipes) {
  document.getElementById("titre-resultats").innerHTML = title;
  displayRecipeCards("results-grid", recipes);

  if (recipes.length === 0) {
    showMessage("results-message", "Rien trouvé de ce côté-là. Essayez un autre thème ou un autre mot.", false);
  } else {
    showMessage("results-message", recipes.length + " recette(s) trouvée(s).", false);
  }
}


function keepSweetRecipes(recipes, breakfastToo) {
  const result = [];
  for (let i = 0; i < recipes.length; i++) {
    const category = recipes[i].strCategory;
    if (category === "Dessert" || (breakfastToo && category === "Breakfast")) {
      result.push(recipes[i]);
    }
  }
  return result;
}

async function loadShelf(shelfId) {

  
  if (SHELVES[shelfId] === undefined) {
    shelfId = "tous";
  }
  const shelf = SHELVES[shelfId];

  highlightShelfButton(shelfId);
  document.getElementById("titre-resultats").innerHTML = shelf.label;
  document.getElementById("results-grid").innerHTML = "";
  showMessage("results-message", "Chargement…", false);

  try {
    let recipes = [];
    if (shelf.category !== undefined) {
      recipes = await getRecipesByCategory(shelf.category);
    } else {
      recipes = await searchRecipesByName(shelf.searchWord);
      if (shelf.onlyDesserts) {
        recipes = keepSweetRecipes(recipes, false);
      }
    }
    showResults(shelf.label, recipes);
  } catch (error) {
    console.log(error);
    showMessage("results-message", "Impossible de charger ce rayon. Vérifiez votre connexion.", true);
  }
}

async function searchFromForm() {
  const word = document.getElementById("search-input").value;
  highlightShelfButton("");
  document.getElementById("results-grid").innerHTML = "";
  showMessage("results-message", "Recherche en cours…", false);

  try {
    const recipes = await searchRecipesByName(word);
    showResults("Résultats pour « " + word + " »", keepSweetRecipes(recipes, true));
  } catch (error) {
    console.log(error);
    showMessage("results-message", "La recherche a échoué. Vérifiez votre connexion.", true);
  }
}


let shelfFromUrl = getUrlValue("rayon");
if (shelfFromUrl === "") {
  shelfFromUrl = "tous";
}
loadShelf(shelfFromUrl);
