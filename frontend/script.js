// =============================
// PRODUCT DATA (Simulated DB)
// =============================

const products = [
  {
    id: 1,
    name: "Professional Cricket Bat",
    price: 2499,
  }, 
  {
    id: 2,
    name: "Training Football",
    price: 1199,
  },
  {
    id: 3,
    name: "Running Sports Shoes",
    price: 3299,
  },
  {
    id: 4,
    name: "Badminton Racket",
    price: 1899,
  },
  {
    id: 5,
    name: "Complete Fitness video Guide",
    price: 499,
  },
  {
    id: 6,
    name: "Boxing Guide for MMA selection",
    price: 499,
  },
  {
    id: 7,
    name: "Archery Set",
    price: 5899,
  }
];

// =============================
// CART SYSTEM (Local Storage)
// =============================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
  const cartElement = document.querySelector(".nav-cart");
  cartElement.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Cart (${cart.length})`;
}

function addToCart(productName) {
  const product = products.find(p => p.name === productName);

  if (product) {

    cart.push(product);
    saveCart();
    updateCartCount();

    // SEND PRODUCT TO BACKEND
    fetch("http://localhost:5000/cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(product)
    });

    alert(product.name + " added to cart!");
  }
}


// =============================
// ATTACH ADD TO CART BUTTONS
// =============================

document.querySelectorAll(".product-card").forEach(card => {
  const title = card.querySelector("h3").innerText;
  const button = card.querySelector("button");

  if (button.innerText.includes("Add")) {
    button.addEventListener("click", () => {
      addToCart(title);
    });
  }
});

// =============================
// SEARCH FUNCTIONALITY
// =============================

const searchInput = document.querySelector(".nav-search input");

searchInput.addEventListener("input", function () {
  const value = this.value.toLowerCase();

  document.querySelectorAll(".product-card").forEach(card => {
    const title = card.querySelector("h3").innerText.toLowerCase();

    if (title.includes(value)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

// =============================
// DELIVERY LOGIC
// =============================

const deliveryText = document.querySelector(".nav-address .bold");

function changeDelivery(country) {
  deliveryText.innerText = country;
  alert("Delivery location changed to " + country);
}

// Example: Change delivery after 5 sec (demo)
setTimeout(() => {
  changeDelivery("India");
}, 2000);

// =============================
// INITIAL LOAD
// =============================

updateCartCount();