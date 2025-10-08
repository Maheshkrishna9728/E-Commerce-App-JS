const closeBtn = document.getElementById('closeBtn');
const popup = document.getElementById('popup');

// Close when clicking the X button
closeBtn.addEventListener('click', () => {
  popup.style.display = 'none';
});

// Close when clicking outside the popup box
popup.addEventListener('click', (e) => {
  if (e.target === popup) {   // only if background (overlay) clicked
    popup.style.display = 'none';
  }
});


//subscribe only with correct email pattern.........................>
const email=document.getElementById('email');
const SUBSCRIBE=document.getElementById('SUBSCRIBE');
SUBSCRIBE.addEventListener('click', () => {
  const emailValue = email.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // simple regex

  if (emailPattern.test(emailValue)) {
    popup.style.display = 'none'; // hides popup
  } else {
    alert('Please enter a valid email');
  }
});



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
  navMenu.classList.add('-translate-x-full');
});
// Close menu when clicking outside
document.addEventListener('click', (e) => {
  // If menu is open AND click is outside navMenu & hamburger
  if (!navMenu.classList.contains('-translate-x-full') &&
      !navMenu.contains(e.target) &&
      !hamburger.contains(e.target)) {
    navMenu.classList.add('-translate-x-full');
  }
});












