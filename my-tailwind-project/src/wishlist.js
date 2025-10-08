const wishlistItemsContainer = document.getElementById("wishlistItems");

// Load wishlist from localStorage
const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

if(wishlist.length === 0){
  wishlistItemsContainer.innerHTML = "<p class='text-gray-500 text-sm col-span-full'>No items in wishlist</p>";
} else {
  wishlist.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("bg-white", "p-3", "rounded-lg", "shadow");

    div.innerHTML = `
      <img src="${item.image}" class="w-full h-90 object-cover rounded mb-2">
      <h3 class="font-bold text-gray-800 mb-1">${item.name}</h3>
      <p class="text-red-600 font-bold">$${item.price}</p>
      <button class="removeBtn mt-2 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600">Remove</button>
    `;

    // Remove button functionality
    div.querySelector(".removeBtn").addEventListener("click", () => {
      const index = wishlist.findIndex(i => i.id === item.id);
      if(index > -1){
        wishlist.splice(index, 1);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        div.remove();
      }
    });

    wishlistItemsContainer.appendChild(div);
  });
}
