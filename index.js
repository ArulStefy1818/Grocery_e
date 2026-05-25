/* ================= ADVANCED LOADER JS ================= */

window.addEventListener("load", () => {

  const loader =
  document.querySelector(".loader-wrapper");

  /* PREVENT SCROLL WHILE LOADING */

  document.body.style.overflow = "hidden";

  /* LOADER HIDE */

  setTimeout(() => {

    loader.style.opacity = "0";

    loader.style.visibility = "hidden";

    loader.style.transition =
    "all 1s ease";

    /* ENABLE SCROLL */

    document.body.style.overflow = "auto";

  }, 2000);

});

/* ================= OPTIONAL DOT EFFECT ================= */

const dots =
document.querySelectorAll(".dots span");

dots.forEach((dot, index) => {

  dot.addEventListener("animationiteration", () => {

    dot.style.transform =
    "scale(1.3)";

    setTimeout(() => {

      dot.style.transform =
      "scale(1)";

    }, 150);

  });

});

/* ================= CART SYSTEM ================= */

const addButtons =
document.querySelectorAll(".add-cart-btn");

const plusButtons =
document.querySelectorAll(".plus");

const minusButtons =
document.querySelectorAll(".minus");

/* CART */

let cartCount = 0;

/* CART TEXT */

const cartText =
document.querySelector(
".icon-box:last-child span"
);

/* ================= ADD BUTTON ================= */

addButtons.forEach((button)=>{

  button.addEventListener("click",()=>{

    /* HIDE ADD BUTTON */

    button.style.display = "none";

    /* SHOW QUANTITY BOX */

    const qtyBox =
    button.parentElement.querySelector(".qty-box");

    qtyBox.classList.remove("hidden");

    /* DEFAULT QTY */

    const qty =
    qtyBox.querySelector(".qty");

    qty.innerText = 1;

    /* UPDATE CART */

    cartCount++;

    updateCart();

  });

});

/* ================= PLUS BUTTON ================= */

plusButtons.forEach((button)=>{

  button.addEventListener("click",()=>{

    const qtyElement =
    button.parentElement.querySelector(".qty");

    let qty =
    parseInt(qtyElement.innerText);

    qty++;

    qtyElement.innerText = qty;

    /* UPDATE CART */

    cartCount++;

    updateCart();

    /* ANIMATION */

    button.parentElement.classList.add("active-cart");

    setTimeout(()=>{

      button.parentElement.classList.remove("active-cart");

    },300);

  });

});

/* ================= MINUS BUTTON ================= */

minusButtons.forEach((button)=>{

  button.addEventListener("click",()=>{

    const qtyBox =
    button.parentElement;

    const qtyElement =
    qtyBox.querySelector(".qty");

    let qty =
    parseInt(qtyElement.innerText);

    /* DECREASE */

    if(qty > 1){

      qty--;

      qtyElement.innerText = qty;

      cartCount--;

    }

    /* REMOVE ITEM */

    else{

      qtyBox.classList.add("hidden");

      const addButton =
      qtyBox.parentElement.querySelector(
      ".add-cart-btn"
      );

      addButton.style.display = "block";

      cartCount--;

    }

    /* FIX NEGATIVE */

    if(cartCount < 0){

      cartCount = 0;
    }

    /* UPDATE CART */

    updateCart();

  });

});

/* ================= UPDATE CART ================= */

function updateCart(){

  cartText.innerText =
  `Cart (${cartCount})`;

}

/* ================= SEARCH FILTER ================= */

const searchInput =
document.querySelector(".search-box input");

const products =
document.querySelectorAll(".product-card");

searchInput.addEventListener("keyup",()=>{

  let value =
  searchInput.value.toLowerCase();

  products.forEach((product)=>{

    let title =
    product.querySelector("h3")
    .innerText
    .toLowerCase();

    if(title.includes(value)){

      product.style.display = "block";
    }

    else{

      product.style.display = "none";
    }

  });

});

 

/* ================= HERO AUTO SLIDER ================= */

const banners =
document.querySelectorAll(".banner");

let currentBanner = 0;

setInterval(()=>{

  banners.forEach((banner)=>{

    banner.style.opacity = "0.5";

  });

  banners[currentBanner].style.opacity = "1";

  currentBanner++;

  if(currentBanner >= banners.length){

    currentBanner = 0;
  }

},3000);

/* ================= PAGE LOAD ANIMATION ================= */

window.addEventListener("load",()=>{

  document.body.classList.add("loaded");

});

/* ================= SMOOTH SCROLL ================= */

document.documentElement.style.scrollBehavior =
"smooth";

 

let cart = JSON.parse(localStorage.getItem("cart")) || {};

/* ================= SAVE CART ================= */

function saveCart() {

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  updateCartUI();

}

/* ================= UPDATE HEADER ================= */

function updateCartUI() {

  let count = 0;

  Object.values(cart).forEach(item => {

    count += item.qty;

  });

  const cartText =
  document.querySelector(
    ".icon-box:last-child span"
  );

  if(cartText){

    cartText.innerText =
    `Cart (${count})`;

  }

}

/* ================= ADD TO CART ================= */

function addToCart(name, price, image) {

  if(cart[name]){

    cart[name].qty += 1;

  }

  else{

    cart[name] = {

      price: price,
      qty: 1,
      image: image

    };

  }

  saveCart();

}

/* ================= INCREASE ================= */

function increaseQty(name){

  if(cart[name]){

    cart[name].qty++;

    saveCart();

    renderCart();

  }

}

/* ================= DECREASE ================= */

function decreaseQty(name){

  if(cart[name]){

    cart[name].qty--;

    if(cart[name].qty <= 0){

      delete cart[name];

    }

    saveCart();

    renderCart();

  }

}

/* ================= REMOVE ================= */

function removeItem(name){

  delete cart[name];

  saveCart();

  renderCart();

}
/* ================= LOCATION DROPDOWN TOGGLE ================= */

function toggleLocation(){
  const dropdown = document.getElementById("locationDropdown");

  if(!dropdown) return;

  if(dropdown.style.display === "block"){
    dropdown.style.display = "none";
  } else {
    dropdown.style.display = "block";
  }
}

/* ================= SET LOCATION ================= */

/* ================= SAFE SEARCH FILTER ================= */

const searchBox = document.querySelector(".search-box input");

if (searchBox) {

  const productSections =
  document.querySelectorAll(".products-section");

  searchBox.addEventListener("keyup", () => {

    let value =
    searchBox.value.toLowerCase().trim();

    productSections.forEach((section) => {

      const cards =
      section.querySelectorAll(".product-card");

      let visibleCount = 0;

      cards.forEach((card) => {

        const title =
        card.querySelector("h3")
        .innerText
        .toLowerCase();

        const category =
        section.querySelector(".section-title")
        .innerText
        .toLowerCase();

        if (
          title.includes(value) ||
          category.includes(value)
        ) {

          card.style.display = "block";

          visibleCount++;

        }

        else {

          card.style.display = "none";

        }

      });

      /* SHOW / HIDE SECTION */

      if (visibleCount > 0 || value === "") {

        section.style.display = "block";

      }

      else {

        section.style.display = "none";

      }

    });

  });

  /* ================= SEARCH REDIRECT ================= */

  searchBox.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {

      let value =
      searchBox.value.toLowerCase().trim();

      /* VEGETABLES */

      if (
        value.includes("vegetable") ||
        value.includes("tomato") ||
        value.includes("onion") ||
        value.includes("cauliflower") ||
        value.includes("Beetroot") ||
        value.includes("Lady Finger") ||
        value.includes("Mushroo") ||
        value.includes("Potato") ||
        value.includes("Bottle Gourd") ||
        value.includes("Cabbage") ||
        value.includes("Brinjal") ||
        value.includes("carrot")
      ) {

        window.location.href =
        "vegetables.html";

      }

      /* FRUITS */

      else if (
        value.includes("fruit") ||
        value.includes("apple") ||
        value.includes("banana") ||
        value.includes("babu orange") ||
        value.includes("pomagranate") ||
        value.includes("watermelon") ||
        value.includes("Guva thai") ||
        value.includes("sapota") ||
        value.includes("avocado") ||
        value.includes("grapes") ||
        value.includes("mango")
      ) {

        window.location.href =
        "fruits.html";

      }

      /* DAIRY */

      else if (
        value.includes("milk") ||
        value.includes("milk bread") ||
        value.includes("ghee") ||
        value.includes("cheese") ||
        value.includes("curd") ||
        value.includes("cake") ||
        value.includes("wheat bread") ||
        value.includes("butter") ||
        value.includes("paneer")
      ) {

        window.location.href =
        "dairy.html";

      }

      /* MEAT */

      else if (
        value.includes("chicken") ||
        value.includes("fish") ||
        value.includes("Egg") ||
        value.includes("mutton")
      ) {

        window.location.href =
        "meat.html";

      }

      /* CLEANING */

      else if (
        value.includes("rin") ||
        value.includes("vim") ||
        value.includes("Fab") ||
        value.includes("Tide") ||
        value.includes("Odanil") ||
        value.includes("wheel") ||
        value.includes("surf excel") ||
        value.includes("Lizol") ||
        value.includes("Harpic") ||
        value.includes("kichrn cleaning spray") ||
        value.includes("exo") ||
        value.includes("comfort")
      ) {

        window.location.href =
        "cleaning.html";

      }

      /* SNACKS */

      else if (
        value.includes("lays") ||
        value.includes("bingo") ||
        value.includes("sprite") ||
        value.includes("kurkure") ||
        value.includes("aloo bhujia") ||
        value.includes("maaza mango juice") ||
        value.includes("nescafe cold coffee") ||
        value.includes("coca cola")
      ) {

        window.location.href =
        "snacks.html";

      }

      /* ELECTRONICS */

      else if (
        value.includes("earbuds") ||
        value.includes("watch") ||
        value.includes("LED light") ||
        value.includes("charging cable") ||
        value.includes("iron box")
      ) {

        window.location.href =
        "electronics.html";

      }

      /* Fashion */

      else if (
        value.includes("Silver Jewellery") ||
        value.includes("shirt") ||
        value.includes("hand bag") ||
        value.includes("men shoe") ||
        value.includes("heels") ||        
        value.includes("sunglasses")
      ) {

        window.location.href =
        "fashion.html";

      }

      /* Atta */

      else if (
        value.includes("Aashirvaad atta") ||
        value.includes("toor dal") ||
        value.includes("urad dal") ||        
        value.includes("Moong dal")
      ) {

        window.location.href =
        "atta.html";

      }

      /* ABOUT */

      else if (
        value.includes("about")
      ) {

        window.location.href =
        "about.html";

      }

      /* CONTACT */

      else if (
        value.includes("contact")
      ) {

        window.location.href =
        "Contact.html";

      }

      else {

        alert("No matching product found");

      }

    }

  });

}

/* ================= FILTER LOCATION SEARCH ================= */

function filterLocation(value){
  const items = document.querySelectorAll("#locationList li");

  items.forEach((item)=>{
    const text = item.innerText.toLowerCase();

    if(text.includes(value.toLowerCase())){
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}

/* ================= CLOSE WHEN CLICK OUTSIDE ================= */

document.addEventListener("click", function(e){

  const box = document.querySelector(".location-box");
  const dropdown = document.getElementById("locationDropdown");

  if(!box || !dropdown) return;

  if(!box.contains(e.target) && !dropdown.contains(e.target)){
    dropdown.style.display = "none";
  }

});

/* ================= LOAD SAVED LOCATION ================= */

window.addEventListener("load", ()=>{

  const saved = localStorage.getItem("selectedLocation");

  if(saved){
    const selected = document.getElementById("selected-location");

    if(selected){
      selected.innerText = saved;
    }
  }

});

 
/* ==========================
   CONTACT FORM VALIDATION
========================== */

const form = document.getElementById("contactForm");

if (form) {

  // SUCCESS MESSAGE
  const successMsg = document.createElement("p");

  successMsg.className = "success-message";

  form.appendChild(successMsg);

  form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");

    const nameError = name.nextElementSibling;
    const emailError = email.nextElementSibling;
    const subjectError = subject.nextElementSibling;
    const messageError = message.nextElementSibling;

    let isValid = true;

    /* CLEAR ERRORS */

    document.querySelectorAll(".error").forEach(error => {
      error.innerText = "";
    });

    successMsg.innerText = "";

    /* ================= NAME VALIDATION ================= */

    // ONLY ALPHABETS + SPACES
    const namePattern = /^[A-Za-z\s]+$/;

    if (name.value.trim() === "") {

      nameError.innerText = "Name is required";

      isValid = false;

    }

    else if (!namePattern.test(name.value.trim())) {

      nameError.innerText =
      "Name should contain only alphabets";

      isValid = false;

    }

    /* ================= EMAIL VALIDATION ================= */

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() === "") {

      emailError.innerText =
      "Email is required";

      isValid = false;

    }

    else if (!emailPattern.test(email.value.trim())) {

      emailError.innerText =
      "Enter valid email";

      isValid = false;

    }

    /* ================= SUBJECT VALIDATION ================= */

    if (subject.value.trim() === "") {

      subjectError.innerText =
      "Subject is required";

      isValid = false;

    }

    /* ================= MESSAGE VALIDATION ================= */

    if (message.value.trim() === "") {

      messageError.innerText =
      "Message is required";

      isValid = false;

    }

    /* ================= SUCCESS ================= */

    /* ================= SUCCESS ================= */

if (isValid) {

  successMsg.innerText =
  "Message sent successfully!";

  successMsg.style.color = "green";

  successMsg.style.marginTop = "10px";

  form.reset();

  // REDIRECT TO 404 PAGE AFTER 2 SECONDS

  setTimeout(() => {

    window.location.href = "404.html";

  }, 2000);

}

  });

}// ==========================
// SCROLL ANIMATION
// ==========================

const elements = document.querySelectorAll(".scroll-animate");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.2,
  }
);

elements.forEach((el) => observer.observe(el));

/* ================= MOBILE MENU ================= */

/* ================= OPEN LEFT MENU ================= */

const hamburger =
document.getElementById("hamburger");

const menuBar =
document.getElementById("menuBar");

const closeMenu =
document.getElementById("closeMenu");

const overlay =
document.getElementById("menuOverlay");

/* OPEN */

hamburger.addEventListener("click",()=>{

  menuBar.classList.add("active");

  overlay.classList.add("active");

  document.body.style.overflow = "hidden";

});

/* CLOSE */

function closeMobileMenu(){

  menuBar.classList.remove("active");

  overlay.classList.remove("active");

  document.body.style.overflow = "auto";

}

closeMenu.addEventListener(
"click",
closeMobileMenu
);

overlay.addEventListener(
"click",
closeMobileMenu
);


function handleSearch() {

  const input = document.getElementById("searchInput");
  const error = document.getElementById("searchError");

  const value = input.value.trim();

  if (value === "") {
    error.style.display = "block";
    error.innerText = "⚠️ Please enter something to search!";
    return;
  }

  error.style.display = "none";

  // Example action (you can change this)
  alert("Searching for: " + value);

  // OR redirect:
  // window.location.href = "search.html?q=" + value;
}

