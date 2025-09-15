let cart = [];
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartPreview = document.getElementById("cart-preview");
const successMessage = document.getElementById("success-message");

// Add to Cart
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = parseInt(button.dataset.price);
    cart.push({ name, price });
    renderCart();
  });
});

// Remove item
function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

// Render Cart
function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `${item.name} - KSh ${item.price.toLocaleString()} <button class="remove-btn" onclick="removeItem(${index})">Remove</button>`;
    cartItems.appendChild(li);
    total += item.price;
  });

  cartTotal.textContent = total.toLocaleString();
  cartPreview.textContent = cart.length > 0 ? `You ordered: ${cart.map(i => i.name).join(", ")}` : "No items in cart yet.";
}

// Checkout
document.getElementById("checkout-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  const name = document.getElementById("name").value;
  const mpesaNum = document.getElementById("mpesa-number").value;
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (confirm(`Are you sure you want to send KSh ${total.toLocaleString()} to 0718788430 from your number ${mpesaNum}?`)) {
    successMessage.textContent = `✅ ${name}, you have successfully purchased: ${cart.map(i => i.name).join(", ")}. Please pay KSh ${total.toLocaleString()} to 0718788430 via Mpesa.`;
    cart = [];
    renderCart();
    e.target.reset();
  }
});
