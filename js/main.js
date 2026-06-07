// Initialize basket from local storage or empty array
let inDaBasket = JSON.parse(localStorage.getItem("basket")) || [];

function saveBasket() {
  localStorage.setItem("basket", JSON.stringify(inDaBasket));
}

function addToBasket(name, price) {
  const item = inDaBasket.find((product) => product.name === name);
  if (item) {
    item.quantity++;
  } else {
    inDaBasket.push({ name, price: parseFloat(price), quantity: 1 });
  }
  saveBasket();
}

function removeFromBasket(name) {
  inDaBasket = inDaBasket.filter((product) => product.name !== name);
  saveBasket();
  updateBasketUI();
}

function updateBasketUI() {
  const basketItems = document.getElementById("basket-items");
  const basketTotal = document.getElementById("basket-total");
  const inDaBasketText = document.getElementById("inDaBasket");

  if (!basketItems || !basketTotal) return;

  //in case we have nothing in basket
  basketItems.innerHTML = "";
  let total = 0;

  //overall display for the items in basket
  if (inDaBasket.length === 0) {
    if (inDaBasketText) inDaBasketText.style.display = "block";
  } else {
    if (inDaBasketText) inDaBasketText.style.display = "none";

    inDaBasket.forEach((product) => {
      const li = document.createElement("li");
      li.style.marginBottom = "10px";
      li.textContent = `${product.name} - ${product.price} SEK x ${product.quantity} `;

      const removeButton = document.createElement("button");
      removeButton.textContent = "Remove";
      removeButton.style.marginLeft = "10px";
      removeButton.onclick = () => removeFromBasket(product.name);

      li.appendChild(removeButton);
      basketItems.appendChild(li);

      total += product.price * product.quantity;
    });
  }

  basketTotal.textContent = total;
}

// eventlistener connected to information
document.addEventListener("DOMContentLoaded", () => {
  const addButtons = document.querySelectorAll(".buttonToCart");
  addButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      const name = e.target.getAttribute("data-name");
      const price = e.target.getAttribute("data-price");
      if (name && price) {
        addToBasket(name, price);
      }
    });
  });

  updateBasketUI();
});
