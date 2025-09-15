// Add to Cart
document.addEventListener("DOMContentLoaded", function () {
  let buttons = document.querySelectorAll(".add-to-cart");

  buttons.forEach(button => {
    button.addEventListener("click", function () {
      let name = this.dataset.name;
      let price = parseFloat(this.dataset.price);

      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      // Check if item exists
      let existing = cart.find(item => item.name === name);
      if (existing) {
        existing.quantity++;
      } else {
        cart.push({ name: name, price: price, quantity: 1 });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      alert(name + " added to cart!");
    });
  });

  // Show cart items in cart.html
  if (document.getElementById("cart-items")) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartItems = document.getElementById("cart-items");
    let cartTotal = 0;

    cart.forEach(item => {
      let row = document.createElement("tr");
      let total = item.price * item.quantity;
      cartTotal += total;

      row.innerHTML = `
        <td>${item.name}</td>
        <td>${item.price}</td>
        <td>${item.quantity}</td>
        <td>${total}</td>
      `;
      cartItems.appendChild(row);
    });

    document.getElementById("cart-total").innerText = "Total: $" + cartTotal;
  }
});
