// pour recettes


function displayRecipe(recipe) {
    document.title = recipe.strMeal + " Les carnets de Mamie";//nav
  document.getElementById("recipe-name").innerHTML = recipe.strMeal;
  document.getElementById("recipe-image").src = recipe.strMealThumb;
  document.getElementById("recipe-image").alt = "Photo du plat : " + recipe.strMeal;
  document.getElementById("recipe-tags").innerHTML =
    "<li>" + recipe.strCategory + "</li><li>" + recipe.strArea + "</li>";

  let ingredientsHtml = "";// recup quantité
  for (let i = 1; i <= 20; i++) {
    const name = recipe["strIngredient" + i];
    const measure = recipe["strMeasure" + i];
    if (name !== null && name !== "") {
      ingredientsHtml += `<li><strong>${measure}</strong> ${name}</li>`;
    }
  }
  document.getElementById("ingredient-list").innerHTML = ingredientsHtml;
  document.getElementById("instructions").innerHTML = recipe.strInstructions;
  if (recipe.strYoutube) {
    document.getElementById("video-link").innerHTML =
      `<a href="${recipe.strYoutube}">Voir la recette en vidéo (YouTube, en anglais)</a>`;
  }
  showMessage("recipe-message", "", false);
  document.getElementById("recipe").hidden = false;
}


async function loadCoffeeSuggestion() {
  try {
    const coffees = await getCoffees("hot");
    const coffee = coffees[randomIndex(coffees.length)];
    document.getElementById("coffee-suggestion").innerHTML = `
      <img src="${coffee.image}" alt="">
      <h3>${coffee.title}</h3>
      <p>${coffee.description}</p>
    `;
  } catch (error) {
    console.log(error);
    document.getElementById("coffee-suggestion").innerHTML = "Impossible de charger le café pour le moment.";
  }
}


async function loadRecipe() {
  const recipeId = getUrlValue("id");// lis id
  if (recipeId === "") {
    showMessage("recipe-message", "Aucune recette choisie. Retournez aux recettes pour en choisir une.", true);
    return;
  }

  try {
    const recipe = await getRecipeById(recipeId);// recup recette dans api
    if (recipe === undefined) {
      showMessage("recipe-message", "Cette recette est introuvable.", true);
    } else {
      displayRecipe(recipe);
      loadCoffeeSuggestion();
    }
  } catch (error) {

    console.log(error);
    showMessage("recipe-message", "Impossible de charger la recette.", true);
  }
}

// Lance immédiatement le chargement de la recette dès l'ouverture de la page
loadRecipe();
