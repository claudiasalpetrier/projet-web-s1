//pour trouver dessert avec 2 ingred min, faut qu'on fasse 2 requête pcq la version gratuite de MealDB = filtre avec que un ingredient 


function keepCommonRecipes(listA, listB) {
  const common = [];
  for (let i = 0; i < listA.length; i++) {
    for (let j = 0; j < listB.length; j++) {
      if (listA[i].idMeal === listB[j].idMeal) {
        common.push(listA[i]);
      }
    }
  }
  return common; 
}
async function findRecipes() {
  const firstIngredient = document.getElementById("first-ingredient").value;
  const secondIngredient = document.getElementById("second-ingredient").value;
  document.getElementById("pantry-grid").innerHTML = "";//reset
  showMessage("pantry-message", "On cherche…", false);
  
  try {
    let recipes = await getRecipesByCategory("Dessert");// on recup tout
    const withFirst = await getRecipesByIngredient(firstIngredient);// que avec le premier
    recipes = keepCommonRecipes(recipes, withFirst);// dessert + ing1
    if (secondIngredient !== "") {
      const withSecond = await getRecipesByIngredient(secondIngredient);
      recipes = keepCommonRecipes(recipes, withSecond);
    }
    displayRecipeCards("pantry-grid", recipes);


    if (recipes.length === 0) {
      showMessage("pantry-message", "Aucun dessert avec ça. Essayez avec un seul ingrédient, ou un autre nom (ex : Apple au lieu de Apples).", false);
    } else {
      showMessage("pantry-message", "" + recipes.length + " recettes à essayer :", false);
    }
  } catch (error) {
    console.log(error);
    showMessage("pantry-message", "Impossible de chercher les recettes.", true);
  }
}
