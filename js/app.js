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