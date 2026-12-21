let allCoffees = [];

async function loadCoffees(type) {
  if (type === "hot") {
    document.getElementById("button-hot").className = "button selected";
    document.getElementById("button-iced").className = "button light";
    document.getElementById("titre-carte").innerHTML = "Cafés chauds";
  } else {
    document.getElementById("button-hot").className = "button light";
    document.getElementById("button-iced").className = "button selected";
    document.getElementById("titre-carte").innerHTML = "Cafés glacés";
  }

  document.getElementById("coffee-grid").innerHTML = "";
  showMessage("coffee-message", "Un instant, le café arrive…", false);

  try {
  const coffees = await getCoffees(type);
  //on enleve lemonde... car pas des cafes
  const notCoffees = ["Orange Juice", "Frozen Lemonade", "Lemonade"];
  allCoffees = [];
  for (let i = 0; i < coffees.length; i++) {
    if (!notCoffees.includes(coffees[i].title)) {
      allCoffees.push(coffees[i]);
    }
  }
  searchCoffees();
  } catch (error) {
    console.log(error);
    showMessage("coffee-message", "Impossible de charger les cafés pour le moment.", true);
  }
}

function searchCoffees() {
  const name = document.getElementById("coffee-name").value.toLowerCase();
  const ingredient = document.getElementById("coffee-ingredient").value.toLowerCase();
  let html = "";
  let count = 0;

  for (let i = 0; i < allCoffees.length; i++) {
    if (allCoffees[i].title.toLowerCase().includes(name) &&
    allCoffees[i].ingredients.join(" ").toLowerCase().includes(ingredient)) {
      html += createCoffeeCard(allCoffees[i]);
      count++;
    }
  }

  document.getElementById("coffee-grid").innerHTML = html;
  if (count === 0) {
  showMessage("coffee-message", "Aucun café ne correspond à votre recherche.", false);
  } else {
    showMessage("coffee-message", count + " cafés à la carte.", false);
  }
}
loadCoffees("hot");
