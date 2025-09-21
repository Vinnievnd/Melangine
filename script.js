// Handle Login
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      // Simple mock login (replace with real backend auth later)
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      if (username && password) {
        window.location.href = "order.html"; // Redirect on success
      } else {
        alert("Invalid login credentials!");
      }
    });
  }
});

// Order Page Logic
let quantity = 1;
let pricePerLiter = 42;
let deliveryFee = 150;

function updateSummary() {
  const total = (quantity * pricePerLiter + deliveryFee).toFixed(2);
  document.getElementById("quantity").innerText = quantity;
  document.getElementById("summary").innerText = `Whole Milk (${quantity} liter${quantity > 1 ? "s" : ""}) - $${(quantity * pricePerLiter).toFixed(2)}`;
  document.getElementById("total").innerText = `$${total}`;
}

function updateQuantity(amount) {
  quantity = Math.max(1, quantity + amount);
  updateSummary();
}

function submitOrder() {
  const phone = document.getElementById("phone").value;
  if (!phone) {
    alert("Please enter a phone number for STK Push.");
    return;
  }

  // Example call to your backend API (hosted on Vercel)
  fetch("/api/stkpush", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      phone,
      amount: (quantity * pricePerLiter + deliveryFee).toFixed(2),
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      alert("STK Push sent. Please check your phone.");
    })
    .catch((err) => {
      console.error(err);
      alert("Error sending STK Push.");
    });
}

// Initialize summary on load
if (document.getElementById("summary")) {
  updateSummary();
}
