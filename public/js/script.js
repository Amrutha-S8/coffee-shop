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
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(i => i.id === itemId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartButton();
    showNotification('Added to cart!');
}

function updateCartButton() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let cartBtn = document.getElementById('viewCartBtn');
    
    if (cartCount > 0) {
        if (!cartBtn) {
            cartBtn = document.createElement('a');
            cartBtn.id = 'viewCartBtn';
            cartBtn.className = 'view-cart-btn';
            cartBtn.href = 'cart.html';
            document.body.appendChild(cartBtn);
        }
        cartBtn.innerHTML = `
            <div class="cart-btn-left">
                <span class="cart-item-count">${cartCount} item${cartCount > 1 ? 's' : ''}</span>
                <span>View Cart</span>
            </div>
            <span>₹${cartTotal}</span>
        `;
        cartBtn.style.display = 'flex';
    } else if (cartBtn) {
        cartBtn.style.display = 'none';
    }
}

function setupCategoryFilters() {
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const category = this.dataset.category;
            if (category === 'all') {
                displayMenu(allMenuItems);
            } else {
                const filtered = allMenuItems.filter(item => item.category === category);
                displayMenu(filtered);
            }
        });
    });
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = 'position:fixed;top:100px;right:20px;background:#28a745;color:white;padding:15px 25px;border-radius:5px;z-index:9999;';
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
}

async function loadGallery() {
    try {
        const response = await fetch('/api/gallery');
        const images = await response.json();
        const grid = document.getElementById('galleryGrid');
        if (!grid) return;
        grid.innerHTML = images.map(img => `
            <div class="gallery-item">
                <img src="${img.image}" alt="${img.title}">
                <div class="gallery-item-overlay">
                    <h3>${img.title}</h3>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading gallery:', error);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    loadMenu();
    loadGallery();
    updateCartButton();
});
