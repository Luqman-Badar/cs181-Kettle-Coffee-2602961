// Kettle Coffee - app.js
// ==========================================
// Menu cards (loaded from data/items.json)
// ==========================================
const menuGrid = document.querySelector('#menu-grid');
const menuStatus = document.querySelector('#menu-status');
let allItems = []; // all the menu items will be stored here

// Make one card for one menu item
const createCard = (item) => {
  const card = document.createElement('article');
  card.className = 'card';

  const image = document.createElement('img');
  image.src = item.image;
  image.alt = `Illustration of ${item.name}`;
  image.width = 200;
  image.height = 200;

  const body = document.createElement('div');
  body.className = 'card-body';

  const title = document.createElement('h3');
  title.textContent = item.name;

  const description = document.createElement('p');
  description.textContent = item.description;

  const meta = document.createElement('div');
  meta.className = 'card-meta';

  const category = document.createElement('span');
  category.className = 'tag';
  category.textContent = item.category;

  const price = document.createElement('strong');
  price.textContent = `Rs. ${item.price}`;

  meta.append(category, price);
  body.append(title, description, meta);
  card.append(image, body);
  return card;
};

// Show a list of items on the page
function showItems(items) {
  menuGrid.textContent = ''; // remove the old cards
  for (const item of items) {
    menuGrid.append(createCard(item));
  }
  menuStatus.textContent = `Showing ${items.length} item(s)`;
}

// Load the JSON file and show the cards
async function loadItems() {
  try {
    const response = await fetch('data/items.json');
    allItems = await response.json();
    showItems(allItems);
  } catch (error) {
    menuStatus.textContent = 'Sorry, the menu could not be loaded.';
  }
}

if (menuGrid) {
  loadItems();
}
// ==========================================
// Search and category buttons
// ==========================================
const searchBox = document.querySelector('#search');
const filterButtons = document.querySelectorAll('.filter-btn');
let activeCategory = 'all';

// Keep only the items that match the category and the search text
function applyFilters() {
  const text = searchBox.value.trim().toLowerCase();

  const result = allItems.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesText = item.name.toLowerCase().includes(text);
    return matchesCategory && matchesText;
  });

  showItems(result);
}

if (searchBox) {
  searchBox.addEventListener('input', applyFilters);
}

for (const button of filterButtons) {
  button.addEventListener('click', () => {
    activeCategory = button.dataset.category;

    // highlight only the button that was clicked
    for (const other of filterButtons) {
      other.classList.remove('active');
    }
    button.classList.add('active');

    applyFilters();
  });
}
// ==========================================
// Contact form validation
// ==========================================
const contactForm = document.querySelector('#contact-form');

if (contactForm) {
  const formMessage = document.querySelector('#form-message');

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault(); // stop the form from being sent

    const name = document.querySelector('#name').value.trim();
    const email = document.querySelector('#email').value.trim();
    const topic = document.querySelector('#topic').value;
    const message = document.querySelector('#message').value.trim();

    let errors = '';

    if (name === '') {
      errors += 'Please enter your name. ';
    }

    // a simple email check: there must be an @ and a dot after it
    const atPosition = email.indexOf('@');
    const dotPosition = email.lastIndexOf('.');
    if (atPosition < 1 || dotPosition < atPosition + 2 || dotPosition === email.length - 1) {
      errors += 'Please enter a valid email. ';
    }

    if (topic === '') {
      errors += 'Please choose a topic. ';
    }

    if (message === '') {
      errors += 'Please write a message. ';
    }

    if (errors !== '') {
      formMessage.className = 'form-message error';
      formMessage.textContent = errors;
    } else {
      formMessage.className = 'form-message success';
      formMessage.textContent = `Thank you, ${name}! We have received your message.`;
      contactForm.reset();
    }
  });
}
// ==========================================
// Mobile menu button
// ==========================================
const menuBtn = document.querySelector('#menu-btn');
const mainNav = document.querySelector('#main-nav');

menuBtn.addEventListener('click', () => {
  mainNav.classList.toggle('open'); // show or hide the menu
});
// ==========================================
// Dark mode button (remembered with localStorage)
// ==========================================
const themeBtn = document.querySelector('#theme-btn');

function applyTheme(theme) {
  if (theme === 'dark') {
    document.body.classList.add('dark');
  } else {
    document.body.classList.remove('dark');
  }
}

// When the page opens, use the saved choice (dark is the default)
applyTheme(localStorage.getItem('theme') || 'dark');

themeBtn.addEventListener('click', () => {
  let newTheme = 'dark';
  if (document.body.classList.contains('dark')) {
    newTheme = 'light';
  }
  localStorage.setItem('theme', newTheme);
  applyTheme(newTheme);
});
// ==========================================
// Footer year and back to top button
// ==========================================
document.querySelector('#year').textContent = new Date().getFullYear();

const topBtn = document.querySelector('#top-btn');

// show the button only after scrolling down
window.addEventListener('scroll', () => {
  topBtn.hidden = window.scrollY < 300;
});

topBtn.addEventListener('click', () => {
  window.scrollTo(0, 0);
});

