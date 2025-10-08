document.addEventListener('DOMContentLoaded', () => {

  // ================== Hamburger Menu ==================
  const hamburger = document.getElementById('Hamburger');
  const navMenu = document.getElementById('Menu');
  const closeMenu = document.getElementById('CloseMenu');

  if (hamburger && navMenu && closeMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.remove('-translate-x-full');
    });

    closeMenu.addEventListener('click', () => {
      navMenu.classList.add('-translate-x-full');
    });

    document.addEventListener('click', (e) => {
      if (
        !navMenu.classList.contains('-translate-x-full') &&
        !navMenu.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        navMenu.classList.add('-translate-x-full');
      }
    });
  } else {
    console.log('Hamburger navigation JS: Some elements not found');
  }

  // ================== Cart Badge ==================
  const cartCount = document.getElementById("cartCount");

  // Load cart from localStorage
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Update cart badge
  function updateCartCount() {
    if(cartCount) {
      cartCount.textContent = cart.length;
    }
  }

  // Add product to cart example
  function addToCart(product) {
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
  }

  // Initial cart badge update
  updateCartCount();

});

// ================== Search Modal with Live Search ==================
const searchBtn = document.getElementById('searchBtnright');
const searchModal = document.getElementById('searchModalright');
const closeSearch = document.getElementById('closeSearchright');

if (searchBtn && searchModal && closeSearch) {
    const searchInput = searchModal.querySelector('input[type="text"]');
    const searchResultsContainer = searchModal.querySelector('div.grid');

    // Sample products array (you can replace this with your actual products)
    const products = [
        { name: 'Analogue Resin Strap', sku: 'PD0016', price: 108, image: './imgs/1g.png', link: 'order.html' },
        { name: 'Ridley High Waist', sku: 'PD0016', price: 208, image: './imgs/2b.png', link: 'order.html' },
        { name: 'Blush Beanie', sku: 'PD0016', price: 48, image: './imgs/3g.png', link: 'order.html' },
        { name: 'Mercury Tee', sku: 'PD0016', price: 48, image: './imgs/4g.png', link: 'order.html' },
        { name: 'La Boheme Rose Gold', sku: 'PD0016', price: 48, image: './imgs/5b.png', link: 'order.html' }
    ];

    // Open modal
    searchBtn.addEventListener('click', () => {
        searchModal.classList.remove('hidden');
        searchModal.classList.add('flex');
        searchInput.value = '';
        renderSearchResults(products); // show all products initially
    });

    // Close modal
    closeSearch.addEventListener('click', () => {
        searchModal.classList.add('hidden');
        searchModal.classList.remove('flex');
    });

    // Close modal clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            searchModal.classList.add('hidden');
            searchModal.classList.remove('flex');
        }
    });

    // Live search
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();
        if(query === '') {
            renderSearchResults(products);
        } else {
            const filtered = products.filter(p => p.name.toLowerCase().includes(query));
            renderSearchResults(filtered);
        }
    });

    // Render search results
    function renderSearchResults(list) {
        searchResultsContainer.innerHTML = '';

        if(list.length === 0) {
            searchResultsContainer.innerHTML = `
                <p class="text-center text-red-500 col-span-full mt-4 font-semibold">Oops, out of stock</p>
            `;
            return;
        }

        list.forEach(product => {
            const a = document.createElement('a');
            a.href = product.link;
            a.innerHTML = `
            <div class="flex gap-3 items-center border border-gray-100 p-2 rounded cursor-pointer hover:bg-gray-50 transition-colors">
                <img src="${product.image}" alt="Product Image" class="w-16 h-20 object-cover rounded">
                <div>
                    <p class="font-semibold text-sm">${product.name}</p>
                    <p class="text-xs text-gray-500">SKU: ${product.sku}</p>
                    <p class="text-red-500 font-bold">$${product.price.toFixed(2)}</p>
                </div>
            </div>
            `;
            searchResultsContainer.appendChild(a);
        });
    }
}

//phone pay
const checkoutBtn = document.getElementById('checkoutBtn');

checkoutBtn.addEventListener('click', () => {
    // Example UPI link for PhonePe / GPay
    // Replace 'merchant-upi-id' with your UPI ID and 'amount' with the total
    const upiId = '8@axl';
    const amount = 50; // replace with total from your cart dynamically if needed
    const name = 'My Store';
    const transactionNote = 'Purchase from My Store';

    // Construct UPI link
    const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(name)}&am=${amount}&tn=${encodeURIComponent(transactionNote)}&cu=INR`;

    // Open UPI app
    window.location.href = upiLink;
});



