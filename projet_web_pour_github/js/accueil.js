// accueil = recette au hasard + caf au hasard 
let allDesserts = [];

function showRandomDesserts() {//choisi 3 au hard//
  const first = randomIndex(allDesserts.length);
  let second = randomIndex(allDesserts.length);
  while (second === first) {
    second = randomIndex(allDesserts.length);
  }
  let third = randomIndex(allDesserts.length);
  while (third === first || third === second) {
    third = randomIndex(allDesserts.length);
  }
  displayRecipeCards("fournee-grid", [allDesserts[first], allDesserts[second], allDesserts[third]]);
}

async function loadDesserts() {
  try {
    allDesserts = await getRecipesByCategory("Dessert");
    showMessage("fournee-message", "", false);
    showRandomDesserts();
  } catch (error) {
    console.log(error);
    showMessage("fournee-message", "Oups, impossible de charger les recettes pour le moment. Réessayez dans un instant.", true);
  }
}

async function loadCoffeeOfTheDay() {// pareil pour coffee//
  try {
    const allDrinks = await getCoffees("hot");
    const notCoffees = ["Orange Juice", "Frozen Lemonade", "Lemonade"];
    const coffees = [];
    for (let i = 0; i < allDrinks.length; i++) {
      if (!notCoffees.includes(allDrinks[i].title)) {
        coffees.push(allDrinks[i]);
      }
    }
    const first = randomIndex(coffees.length);
    let second = randomIndex(coffees.length);
    while (second === first) {
      second = randomIndex(coffees.length);
    }
    let third = randomIndex(coffees.length);
    while (third === first || third === second) {
      third = randomIndex(coffees.length);
    }
    showMessage("cafe-message", "", false);
    document.getElementById("cafe-grid").innerHTML =
      createCoffeeCard(coffees[first]) +
      createCoffeeCard(coffees[second]) +
      createCoffeeCard(coffees[third]);
  } catch (error) {
    console.log(error);
    showMessage("cafe-message", "Impossible de charger le café pour le moment.", true);
  }
}

loadDesserts();
loadCoffeeOfTheDay();
