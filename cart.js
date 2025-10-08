// ================= Shared Cart Badge Logic =================

// Update cart count badge
function updateCartCount() {
  const cartCount = document.getElementById("cartCount");
  if (cartCount) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartCount.textContent = cart.length;
  }
}

// Load cart count immediately when page loads
document.addEventListener("DOMContentLoaded", updateCartCount);

// Export function globally so other pages can call it
window.updateCartCount = updateCartCount;
