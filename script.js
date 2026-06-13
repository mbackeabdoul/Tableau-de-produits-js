let products = [
    {
        id: 1,
        name: "Product 1",
        price: 10.99,
        category: "Category A",
        stock: 20,
        disponible:false
    },
    {
        id: 2,
        name: "Product 2",
        price: 15000,
        category: "Category B",
        stock: 10,
        disponible: true 
    },
    {
        id: 3,
        name: "Product 3",
        price: 8.99,
        category: "Category A",
        stock: 5,
        disponible: true 
    },
    {
        id: 4,
        name: "Product 4",
        price: 12.99,
        category: "Category C",
        stock: 0,
        disponible: false 
    },
    {
        id: 5,
        name: "Product 5",
        price: 20.99,
        category: "Category B",
        stock: 15,
        disponible: true 
    }
];

const tbody = document.querySelector("tbody");
const input = document.querySelector("input");
const small = document.querySelector("small");
const tfooter = document.querySelector("tfoot");
const inputMin = document.getElementById("inputMin");
const inputMax = document.getElementById("inputMax")
small.textContent = `Nombre de produits trouvés : ${products.length}`;


function filtrerPrix() {
    const min = Number(inputMin.value);
    const max = Number(inputMax.value);

    const filtreProduits = products.filter(product => {
        if (inputMin.value && inputMax.value) {
            return product.price >= min && product.price <= max;
        }
        if (inputMin.value) {
            return product.price >= min;
        }
        if (inputMax.value) {
            return product.price <= max;
        }
        return true;
    });

    displayProducts(filtreProduits);
}

        inputMin.addEventListener("input", filtrerPrix);
        inputMax.addEventListener("input", filtrerPrix);
        input.addEventListener("input", () => {
        const searchTerm = input.value.trim().toLowerCase();
        const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm) ||
        product.id.toString().includes(searchTerm) ||
        product.price.toString().includes(searchTerm) ||
        product.stock.toString().includes(searchTerm)
    );
    displayProducts(filteredProducts);
});


function supprimer(id){
  if (confirm("Tu veux supprimer ?")){
    const ligneRouge = document.getElementById(`ligne-${id}`);
    if (ligneRouge) {
       ligneRouge.style.background = "red";
        ligneRouge.style.transition = "opacity 1s";
    }
    setTimeout(() => {
      products = products.filter(product => product.id !== id);
      displayProducts(products);
    },1000);
  } 
}
function modifier(id) {
  let produit = null;
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      produit = products[i];
    }
  }
  const ligne = document.getElementById(`ligne-${id}`);
  ligne.innerHTML = `
    <td>${produit.id}</td>
    <td><input type="text"id="modifNom"value="${produit.name}"></td>
    <td><input type="text"id="modifCategorie"value="${produit.category}"></td>
    <td><input type="number" id="modifStock"value="${produit.stock}"></td>
    <td><input type="number"id="modifPrix"value="${produit.price}"></td>
    <td>${produit.disponible ? "Dispo" : "Non Dispo"}</td>
    <td></td>
    <td>
      <button onclick="valider(${id})">Valider</button>
      <button onclick="annulerModif()">Annuler</button>
    </td>
  `;
}

function valider(id) {
  const nom = document.getElementById("modifNom").value.trim();
  const categorie = document.getElementById("modifCategorie").value.trim();
  const stock = document.getElementById("modifStock").value;
  const prix = document.getElementById("modifPrix").value;
  for (let i = 0; i < products.length; i++){
      if(products[i].id === id) {
      products[i].name = nom;
      products[i].category = categorie;
      products[i].stock = Number(stock);
      products[i].price = Number(prix);
    }
  }
  displayProducts(products);
}

function annulerModif() {
  displayProducts(products);
}

//affichage initial de tous les produits
displayProducts(products);  
function displayProducts(productsToDisplay) {
    let prixTotal = 0;
    let montantTotal = 0;
    tbody.innerHTML = "";
    tfooter.innerHTML = "";
    small.textContent = `Nombre de produits trouvés : ${productsToDisplay.length}`;
    productsToDisplay.forEach(product => {
        prixTotal += product.stock;
        montantTotal += product.price * product.stock;
        tbody.innerHTML += `
            <tr id="ligne-${product.id}">
                <td style="text-align:center;">${product.id}</td>
                <td style="text-align:center;">${product.name}</td>
                <td style="text-align:center;">${product.category}</td>
                <td style="text-align:center;">${product.stock}</td>
                <td style="text-align:center;">${product.price.toFixed(2)}</td>
                <td >${product.disponible ? "Dispo" : "Non Dispo"}</td>
                <td style="text-align:center;">${(product.price * product.stock).toFixed(2)}</td>
                <td style="text-align:center;">
                <button onclick="supprimer(${product.id})">Supprimer</button></td>
            </tr>
        `;
    });
    const lignes = document.querySelectorAll("tbody tr");
    for (let i = 0; i < lignes.length; i++) {
        lignes[i].addEventListener("dblclick", function() {
            const id = Number(this.id.replace("ligne-", ""));
            modifier(id);
        });
    }


    tfooter.innerHTML = `
         <tr>
            <th> Total Stocks </th>
            <td style="text-align:center;"> ${prixTotal}</td>
          </tr>
          <tr>
            <th> Montant Total </th>
            <td style="text-align:center;">${montantTotal.toFixed(2)}</td>
         </tr>
    `;
}
  function activerBoutonAjouter() {
  const buttons = document.querySelector("th button");
  buttons.addEventListener("click", () => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
        <td></td>
        <td><input type="text" id="Nom"></td>
        <td><input type="text" id="Categories"></td>
        <td><input type="number" id="Stocks" ></td>
        <td><input type="number" id="Prix"></td>
        <td id="Disponible">
       <select>
        <option value="true">Oui</option>
        <option value="false">Non</option>
        </select>
        </td>
        <td> </td>
        <td style="display : flex; gap:10px;">
        <button id="ajout">Ajouter</button>
         <button id="annuler">Annuler</button>
        </td>
    `;
    tbody.prepend(tr);
    document.getElementById("ajout").addEventListener("click", ajouterProduits);
    document.getElementById("annuler").addEventListener("click", annuler);

},
{
  once:true 
})
};

activerBoutonAjouter ();


function ajouterProduits() {
  const nom = document.getElementById("Nom").value.trim();
  const categorie = document.getElementById("Categories").value.trim();
  const stocks= document.getElementById("Stocks").value;
  const prix = document.getElementById("Prix").value;
  const afficheErreur = document.getElementById("afficheErreur");

  if (nom === "") {
    afficheErreur.textContent = "Le nom c'est obligatoire";
    return;
  }

  if (categorie === "") {
    afficheErreur.textContent = "Le categorie c'st obligatoire";
    return;
  }

  if (prix === "") {
    afficheErreur.textContent = "Le prix c'est obligatoire";
    return;
  }

  if (stocks === "") {
    afficheErreur.textContent = "Le stock c'est obligatoire";
    return;
  }

  afficheErreur.textContent = "";
    products.unshift({
    id:products.length + 1,
    name:nom,
    category: categorie,
    stock:Number(stocks),
    price:Number(prix),
    disponible:document.getElementById("Disponible").value === "true"
  });

  displayProducts(products);
  activerBoutonAjouter();
}

function annuler() {
    tbody.removeChild(tbody.firstChild);

}
document.getElementById("triId").addEventListener("click", () => {
  const produitsTries = [...products].sort((a, b) => {
    if (a.id > b.id) return 1;
    if (a.id < b.id) return -1;
    return 0;
  });
  displayProducts(produitsTries);
});

document.getElementById("triNom").addEventListener("click", () => {
  const produitsTries = [...products].sort((a, b) => {
    if (a.name > b.name) return 1;
    if (a.name < b.name) return -1;
    return 0;
  });
  displayProducts(produitsTries);
});

document.getElementById("triCategorie").addEventListener("click", () => {
  const produitsTries = [...products].sort((a, b) => {
    if (a.category > b.category) return 1;
    if (a.category < b.category) return -1;
    return 0;
  });
  displayProducts(produitsTries);
});

document.getElementById("triStock").addEventListener("click", () => {
  const produitsTries = [...products].sort((a, b) => {
    if (a.stock > b.stock) return 1;
    if (a.stock < b.stock) return -1;
    return 0;
  });
  displayProducts(produitsTries);
});

document.getElementById("triPrix").addEventListener("click", () => {
  const produitsTries = [...products].sort((a, b) => {
    if (a.price > b.price) return 1;
    if (a.price < b.price) return -1;
    return 0;
  });
  displayProducts(produitsTries);
});


