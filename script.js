// ===== LOAD CART FROM STORAGE =====
let cart = JSON.parse(localStorage.getItem("cart")) || [];


// ===== UPDATE CART COUNT IN NAVBAR =====
function updateCartCount() {
  const count = document.getElementById("cartCount");
  if (count) count.textContent = cart.length;
}

updateCartCount();


// ===== ADD TO CART BUTTON =====
const addBtn = document.getElementById("addCart");

if (addBtn) {

  addBtn.addEventListener("click", () => {

    const product = {
      name: "Leather Tote",
      price: "$1,250",
      image: "https://picsum.photos/300?1"
    };

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert("Added to cart 🛒");

  });

}


// ===== DISPLAY ITEMS ON CART PAGE =====
const cartContainer = document.getElementById("cartItems");

if (cartContainer) {

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty.</p>";
  } else {

    cart.forEach(item => {

      const div = document.createElement("div");

      div.style.marginBottom = "20px";

      div.innerHTML = `
        <img src="${item.image}" width="120">
        <h3>${item.name}</h3>
        <p>${item.price}</p>
      `;

      cartContainer.appendChild(div);

    });

  }
}