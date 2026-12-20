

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
    let html = "";
    for (let i = 0; i < coffees.length; i++) {
      html += createCoffeeCard(coffees[i]);
    }
    document.getElementById("coffee-grid").innerHTML = html;
    showMessage("coffee-message", coffees.length + " cafés à la carte.", false);
  } catch (error) {
    console.log(error);
    showMessage("coffee-message", "Impossible de charger les cafés pour le moment.", true);
  }
}

loadCoffees("hot");
