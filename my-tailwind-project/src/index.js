const closeBtn = document.getElementById('closeBtn');
const popup = document.getElementById('popup');
const mainHeader = document.getElementById('mainHeaderSection'); // Get the main header section
const SUBSCRIBE = document.getElementById('SUBSCRIBE');
const email = document.getElementById('email');

// Function to close the popup
function closePopup() {
  popup.style.display = 'none';
  // Re-enable pointer events on the header when the popup closes
  mainHeader.classList.remove('pointer-events-none');
}

// Function to open the popup (It's open by default, but this is good practice)
function openPopup() {
  popup.style.display = 'flex'; // Use 'flex' since you use 'flex' in your Tailwind classes
  // Disable pointer events on the header while the popup is open
  mainHeader.classList.add('pointer-events-none');
}

// Initially, if the popup is visible, disable header interactions (assuming it starts visible)
if (popup.style.display !== 'none') {
    mainHeader.classList.add('pointer-events-none');
}


// 1. Close when clicking the X button
closeBtn.addEventListener('click', closePopup);

// 2. Close when clicking outside the popup box
popup.addEventListener('click', (e) => {
  if (e.target === popup) {   // only if background (overlay) clicked
    closePopup();
  }
});


// 3. Subscribe logic
SUBSCRIBE.addEventListener('click', () => {
  const emailValue = email.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // simple regex

  if (emailPattern.test(emailValue)) {
    closePopup(); // hides popup
  } else {
    alert('Please enter a valid email');
  }
});

// Since the popup is visible by default in your HTML, 
// you can run openPopup() after the other code to ensure 
// the header is blocked right away.
// openPopup(); // You don't need this if it's visible in HTML, 
               // but it's here for reference if you change its default state.



//Carousol------------------------------------->
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const slideImages = document.querySelectorAll('#slides img');

let indx = 0;

// Initially show only the first image
slideImages.forEach((img, i) => {
  img.style.position = 'absolute';
  img.style.top = 0;
  img.style.left = 0;
  img.style.width = '100%';
  img.style.transition = 'opacity 0.5s ease';
  img.style.opacity = i === 0 ? 1 : 0;
});

function showSlide() {
  slideImages.forEach((img, i) => {
    img.style.opacity = i === indx ? 1 : 0; // fade current image
  });
}

// Arrow events
prev.addEventListener('click', () => {
  indx = (indx - 1 + slideImages.length) % slideImages.length;
  showSlide();
});

next.addEventListener('click', () => {
  indx = (indx + 1) % slideImages.length;
  showSlide();
});

// Auto-slide every 3 seconds
setInterval(() => {
  indx = (indx + 1) % slideImages.length;
  showSlide();
}, 3000);



//Hamberger menu------------------------------------------>
const hamburger = document.getElementById('Hamburger');
const navMenu = document.getElementById('Menu');
const closeMenu = document.getElementById('CloseMenu');

// Open menu
hamburger.addEventListener('click', () => {
  navMenu.classList.remove('-translate-x-full');
});

// Close menu
closeMenu.addEventListener('click', () => {
  navMenu.classList.add('-translate-x-24');
});
// Close menu when clicking outside
document.addEventListener('click', (e) => {
  // If menu is open AND click is outside navMenu & hamburger
  if (!navMenu.classList.contains('-translate-x-24') &&
      !navMenu.contains(e.target) &&
      !hamburger.contains(e.target)) {
    navMenu.classList.add('-translate-x-full');
  }
});



//wishlist

document.addEventListener('DOMContentLoaded', () => {
  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.style.position = 'fixed';
  toast.style.top = '20px';                // changed from bottom to top
  toast.style.left = '50%';
  toast.style.transform = 'translateX(-50%)';
  toast.style.background = '#333';
  toast.style.color = '#fff';
  toast.style.padding = '10px 20px';
  toast.style.borderRadius = '5px';
  toast.style.opacity = '0';
  toast.style.transition = 'opacity 0.3s';
  toast.style.zIndex = '9999';             // make sure it’s on top
  document.body.appendChild(toast);

  function showToast(message) {
    toast.textContent = message;
    toast.style.opacity = '1';
    setTimeout(() => {
      toast.style.opacity = '0';
    }, 3000);
  }

  document.querySelectorAll('.product-card button[aria-label="Add to wishlist"]').forEach(button => {
    const productCard = button.closest('.product-card');

    // Check if already in wishlist on load and mark heart
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const productId = productCard.dataset.id;
    if (wishlist.some(item => item.id === productId)) {
      button.classList.add('added'); // for styling red heart
    }

    button.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      const product = {
        id: productCard.dataset.id,
        name: productCard.dataset.name,
        price: parseFloat(productCard.dataset.price),
        image: productCard.dataset.image
      };

      let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

      // Toggle wishlist
      if (!wishlist.some(item => item.id === product.id)) {
        wishlist.push(product);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        button.classList.add('added'); // make heart red
        showToast(`${product.name} added to wishlist ❤️`);
      } else {
        // remove from wishlist
        wishlist = wishlist.filter(item => item.id !== product.id);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        button.classList.remove('added'); // remove red heart
        showToast(`${product.name} removed from wishlist 💔`);
      }
    });
  });
});
