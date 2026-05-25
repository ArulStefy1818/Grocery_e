// ==========================
// ADMIN EMAIL DISPLAY
// ==========================

const user =
JSON.parse(localStorage.getItem("loggedInUser"));

if(user){

  document.getElementById("adminEmail").innerText =
  user.email;

}

// ==========================
// COUNTER ANIMATION
// ==========================

function counter(id, start, end, speed){

  let obj = document.getElementById(id);

  let current = start;

  let increment = Math.ceil(end / speed);

  let timer = setInterval(() => {

    current += increment;

    if(current >= end){

      current = end;

      clearInterval(timer);

    }

    if(id === "revenue"){

      obj.innerText = "₹" + current + "K";

    }

    else{

      obj.innerText = current;

    }

  },20);

}

// START COUNTERS

counter("orders",0,1245,100);

counter("revenue",0,85,80);

counter("customers",0,532,90);

counter("products",0,186,70);


// Product page
// ==============================
// ADMIN EMAIL DISPLAY
// ==============================

const adminEmail =
  document.getElementById("adminEmail");

const loggedInUser =
  JSON.parse(localStorage.getItem("loggedInUser"));

if (loggedInUser) {

  adminEmail.innerText = loggedInUser.email;

}

// ==============================
// ADD PRODUCT BUTTON
// ==============================


// ==============================
// EDIT PRODUCT
// ==============================

// ==============================
// EDIT PRODUCT
// ==============================

const editButtons =
  document.querySelectorAll(".edit-btn");

editButtons.forEach((btn) => {

  btn.addEventListener("click", () => {

    const productCard =
      btn.closest(".product-card");

    // PRODUCT NAME
    const productNameElement =
      productCard.querySelector("h3");

    // PRODUCT PRICE
    const productPriceElement =
      productCard.querySelector(".price");

    // CURRENT VALUES
    const currentName =
      productNameElement.innerText;

    const currentPrice =
      productPriceElement.innerText;

    // NEW VALUES
    const newName =
      prompt("Edit Product Name", currentName);

    const newPrice =
      prompt("Edit Product Price", currentPrice);

    // UPDATE NAME
    if (newName !== null && newName !== "") {

      productNameElement.innerText = newName;

    }

    // UPDATE PRICE
    if (newPrice !== null && newPrice !== "") {

      productPriceElement.innerText = newPrice;

    }

    alert("Product Updated Successfully");

  });

});

// ==============================
// DELETE PRODUCT
// ==============================

const deleteButtons =
  document.querySelectorAll(".delete-btn");

deleteButtons.forEach((btn) => {

  btn.addEventListener("click", () => {

    const confirmDelete =
      confirm("Are you sure you want to delete this product?");

    if (confirmDelete) {

      const productCard =
        btn.closest(".product-card");

      productCard.remove();

      alert("Product Deleted");

    }

  });

});

// ==============================
// PRODUCT CARD ANIMATION
// ==============================

const productCards =
  document.querySelectorAll(".product-card");

window.addEventListener("scroll", () => {

  productCards.forEach((card) => {

    const cardTop =
      card.getBoundingClientRect().top;

    if (cardTop < window.innerHeight - 100) {

      card.style.opacity = "1";

      card.style.transform =
        "translateY(0px)";

    }

  });

});


// Customer page
// =========================
// CUSTOMER DATA
// =========================

let customers = [
  {
    name: "Rahul Kumar",
    email: "rahul@gmail.com",
    orders: 12,
    amount: 8500,
    status: "active"
  },
  {
    name: "Anitha Mary",
    email: "anitha@gmail.com",
    orders: 5,
    amount: 3200,
    status: "inactive"
  },
  {
    name: "John Peter",
    email: "john@gmail.com",
    orders: 20,
    amount: 15700,
    status: "active"
  }
];

// =========================
// RENDER FUNCTION
// =========================

function renderCustomers() {
  const grid = document.getElementById("customersGrid");

  grid.innerHTML = "";

  customers.forEach((c, index) => {
    grid.innerHTML += `
      <div class="customer-card">

        <div class="customer-top">
          <div class="customer-icon">
            <i class="fa-solid fa-user"></i>
          </div>

          <span class="customer-status ${c.status}">
            ${c.status}
          </span>
        </div>

        <div class="customer-details">
          <h3>${c.name}</h3>
          <p class="customer-email">${c.email}</p>

          <div class="customer-info">
            <span>🛒 ${c.orders} Orders</span>
            <span>₹${c.amount}</span>
          </div>
        </div>

        <div class="customer-actions">
          <button class="customer-edit-btn" onclick="editCustomer(${index})">
            Edit
          </button>

          <button class="customer-delete-btn" onclick="deleteCustomer(${index})">
            Remove
          </button>
        </div>

      </div>
    `;
  });
}

// =========================
// DELETE FUNCTION
// =========================

function deleteCustomer(index) {
  const confirmDelete = confirm("Are you sure you want to delete this customer?");

  if (confirmDelete) {
    customers.splice(index, 1);
    renderCustomers();
  }
}

// =========================
// EDIT FUNCTION (FIXED)
// =========================

function editCustomer(index) {
  const customer = customers[index];

  const newName = prompt("Edit Name:", customer.name);
  const newEmail = prompt("Edit Email:", customer.email);
  const newOrders = prompt("Edit Orders:", customer.orders);
  const newAmount = prompt("Edit Amount:", customer.amount);

  if (newName && newEmail && newOrders && newAmount) {
    customers[index] = {
      ...customer,
      name: newName,
      email: newEmail,
      orders: Number(newOrders),
      amount: Number(newAmount)
    };

    renderCustomers();
  }
}

// =========================
// INITIAL LOAD
// =========================

renderCustomers();