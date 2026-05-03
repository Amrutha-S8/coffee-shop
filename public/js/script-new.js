// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

let cart = [];
let allMenuItems = [];

async function loadMenu() {
    try {
        const response = await fetch('/api/menu');
        const items = await response.json();
        allMenuItems = items;
        displayMenu(items);
        setupCategoryFilters();
    } catch (error) {
        console.error('Error loading menu:', error);
    }
}

function displayMenu(items) {
    const grid = document.getElementById('menuGrid');
    if (!grid) return;
    
    grid.innerHTML = items.map(item => `
        <div class="menu-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="menu-item-content">
                <div class="menu-item-category">${item.category}</div>
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="menu-item-footer">
                    <span class="menu-item-price">₹${item.price}</span>
                    <button class="btn-add-cart" onclick="addToCart(${item.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
}

function addToCart(itemId) {
    const item = allMenuItems.find(i => i.id === itemId);
    if (!item) return;
    
    const existingItem = cart.find(i => i.id === itemId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    updateCartButton();
    showNotification('Added to cart!');
}
