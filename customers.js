const user = JSON.parse(localStorage.getItem("loggedInUser"));
  if(user){
    document.getElementById("userEmail").innerText = user.email;
  }

  // ==========================
// REMOVE WISHLIST ITEM
// ==========================

// Select all remove buttons
const removeButtons = document.querySelectorAll(".remove-btn");

// Loop through each button
removeButtons.forEach((btn) => {
  btn.addEventListener("click", function () {

    // Get parent card
    const card = this.closest(".wishlist-card");

    // Optional: fade out animation
    card.style.transition = "0.4s ease";
    card.style.opacity = "0";
    card.style.transform = "scale(0.8)";

    // Remove after animation
    setTimeout(() => {
      card.remove();
    }, 400);

  });
});