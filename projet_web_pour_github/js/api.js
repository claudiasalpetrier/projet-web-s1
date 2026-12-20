// tout ce qui est api
//on fait tout ici et apres on appelle dans les autres fichiers ok
const MEALDB_URL = "https://www.themealdb.com/api/json/v1/1";
const COFFEE_URL = "https://api.sampleapis.com/coffee";

//va chercher sur Internet et les mets Js
async function fetchJson(url) {
  const request = await fetch(url);      
  const data = await request.json();     
  console.log("données reçues :", data); 
  return data;                          
}

//Recettes

async function getMeals(path) {
  const data = await fetchJson(MEALDB_URL + path);
  if (data.meals === null) {                      
    return [];                                    
  }
  return data.meals;                              
}

//pour recup dessert /cat
async function getRecipesByCategory(category) {
  return await getMeals("/filter.php?c=" + category);
}

// cherche recette avec mot
async function searchRecipesByName(word) {
  return await getMeals("/search.php?s=" + word);
}

//cherche recette avec igreedient et on supp les espaxes
async function getRecipesByIngredient(ingredient) {
  return await getMeals("/filter.php?i=" + ingredient.replaceAll(" ", "_"));
}

// recup recette avec id recette
async function getRecipeById(id) {
  const meals = await getMeals("/lookup.php?i=" + id);
  return meals[0];
}

//Cafés
// Rrecup /cat
async function getCoffees(type) {
  return await fetchJson(COFFEE_URL + "/" + type);
}

// recette du jour au hasard
function randomIndex(length) {
  return Math.floor(Math.random() * length);
}

// Affiche ou efface un message d'information/erreur dans un élément HTML
function showMessage(elementId, text, isError) {
  const element = document.getElementById(elementId); 
  element.innerHTML = text;                           
  if (isError) {
    element.className = "message error";              
  } else {
    element.className = "message";             
  }
}



function createRecipeCard(recipe) {
  return `
    <li>
      <article class="card">
        <a href="recette.html?id=${recipe.idMeal}">
          <img src="${recipe.strMealThumb}" alt="">
          <h3 lang="en">${recipe.strMeal}</h3>      
        </a>
      </article>
    </li>
  `;
}


function createCoffeeCard(coffee) {
  let ingredientsHtml = "";
  for (let i = 0; i < coffee.ingredients.length; i++) {
    ingredientsHtml += `<li>${coffee.ingredients[i]}</li>`;
  }
  return `
    <li>
      <article class="card" lang="en">
        <img src="${coffee.image}" alt="">
        <h3>${coffee.title}</h3>
        <p>${coffee.description}</p>
        <ul>${ingredientsHtml}</ul>
      </article>
    </li>
  `;
}

function displayRecipeCards(gridId, recipes) {
  let html = "";
  for (let i = 0; i < recipes.length; i++) {
    html += createRecipeCard(recipes[i]);
  }
  document.getElementById(gridId).innerHTML = html;
}



function getUrlValue(name) {
  return window.location.search.replace("?" + name + "=", "");
}
//recette.html?id=52772  getUrlValue(id) donne 52772
