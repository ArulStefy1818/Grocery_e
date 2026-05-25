// ==========================
// LOAD CART
// ==========================

let cart = JSON.parse(localStorage.getItem("cart")) || {};

// ==========================
// RENDER CART ITEMS
// ==========================

// ==========================
// RENDER CART
// ==========================

function renderCart() {

  const cartContainer =
  document.getElementById("cart-items");

  const totalElement =
  document.getElementById("total");

  cartContainer.innerHTML = "";

  let total = 0;

  // EMPTY CART

  if (Object.keys(cart).length === 0) {

    cartContainer.innerHTML = `

      <div class="empty-cart">

        <h2>Your Cart is Empty 🛒</h2>

      </div>

    `;

    totalElement.innerText = "0";

    return;
  }

  // SHOW ITEMS

  Object.entries(cart).forEach(([name, item]) => {

    total += item.price * item.qty;

    cartContainer.innerHTML += `

      <div class="cart-item">

        <img
          src="${item.image}"
          class="cart-img"
        >

        <div class="cart-details">

          <h3>${name}</h3>

          <p>₹${item.price}</p>

          <div class="qty-controls">

            <button onclick="decreaseQty('${name}')">
              -
            </button>

            <span>${item.qty}</span>

            <button onclick="increaseQty('${name}')">
              +
            </button>

          </div>

          <h4>
            ₹${item.price * item.qty}
          </h4>

          <button
            class="remove-btn"
            onclick="removeItem('${name}')">

            Remove

          </button>

        </div>

      </div>

    `;
  });

  // TOTAL

  totalElement.innerText = total;

}
  function renderCart() {

  const cartContainer =
  document.getElementById("cart-items");

  const totalElement =
  document.getElementById("total");

  cartContainer.innerHTML = "";

  let total = 0;

  if (Object.keys(cart).length === 0) {

    cartContainer.innerHTML = `
      <div class="empty">
        Your cart is empty 🛒
      </div>
    `;

    totalElement.innerText = "0";

    return;
  }

  Object.entries(cart).forEach(([name, item]) => {

    total += item.price * item.qty;

    cartContainer.innerHTML += `

      <div class="cart-item">

        <div class="item-left">

          <img src="${item.image}" alt="${name}">

          <div>
            <h3>${name}</h3>
            <small>₹${item.price}</small>
          </div>

        </div>

        <div class="item-right">

          <button onclick="decreaseQty('${name}')">−</button>

          <span>${item.qty}</span>

          <button onclick="increaseQty('${name}')">+</button>

          <span class="price">
            ₹${item.price * item.qty}
          </span>

          <button class="remove-btn"
          onclick="removeItem('${name}')">
            Remove
          </button>

        </div>

      </div>
    `;
  });

  totalElement.innerText = total;
}

// ==========================
// SAVE CART
// ==========================

function saveCart() {

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  renderCart();
}

// ==========================
// INCREASE QTY
// ==========================

function increaseQty(name) {

  if (cart[name]) {

    cart[name].qty += 1;

    saveCart();

  }

}

// ==========================
// DECREASE QTY
// ==========================

function decreaseQty(name) {

  if (cart[name]) {

    cart[name].qty -= 1;

    if (cart[name].qty <= 0) {

      delete cart[name];

    }

    saveCart();

  }

}

// ==========================
// REMOVE ITEM
// ==========================

function removeItem(name) {

  delete cart[name];

  saveCart();

}

// ==========================
// CHECKOUT
// ==========================

function checkout() {

  if (Object.keys(cart).length === 0) {

    alert("Cart is empty!");

    return;

  }

  alert("Order placed successfully 🚀");

  localStorage.removeItem("cart");

  cart = {};

  renderCart();

  window.location.href = "404.html";

}

// ==========================
// GO BACK
// ==========================

function goBack() {

  window.location.href = "index.html";

}

// ==========================
// PAGE LOAD
// ==========================

window.onload = renderCart;