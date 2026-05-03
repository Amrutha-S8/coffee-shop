let cart = [];
let menuItems = [];

async function loadMenuItems() {
    try {
        const response = await fetch('/api/menu');
        menuItems = await response.json();
        displayMenuItems();
    } catch (error) {
        console.error('Error loading menu:', error);
    }
}

function displayMenuItems() {
    const container = document.getElementById('menuItems');
    container.innerHTML = menuItems.map(item => `
        <div class="menu-item-order">
            <img src="${item.image}" alt="${item.name}">
            <div class="item-details">
                <h4>${item.name}</h4>
                <p>${item.description}</p>
                <span class="price">₹${item.price}</span>
            </div>
            <button onclick="addToCart(${item.id})" class="btn-add">Add</button>
        </div>
    `).join('');
}

function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    const existing = cart.find(c => c.id === itemId);
    
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    updateOrderSummary();
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateOrderSummary();
}

function updateOrderSummary() {
    const container = document.getElementById('orderItems');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    container.innerHTML = cart.map(item => `
        <div class="order-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>₹${item.price * item.quantity}</span>
            <button onclick="removeFromCart(${item.id})" class="btn-remove">Remove</button>
        </div>
    `).join('');
    
    document.getElementById('totalAmount').textContent = total;
}

document.getElementById('orderForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    if (cart.length === 0) {
        alert('Please add items to your order');
        return;
    }
    
    const orderData = {
        customerName: document.getElementById('customerName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        items: cart.map(item => ({
            menuItemId: item.id,
            name: item.name,
            quantity: item.quantity,
            price: item.price
        })),
        totalAmount: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        paymentMethod: document.getElementById('paymentMethod').value
    };
    
    try {
        const response = await fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });
        
        const result = await response.json();
        const messageDiv = document.getElementById('orderMessage');
        
        if (response.ok) {
            messageDiv.textContent = result.message + ' Order ID: ' + result.order.id;
            messageDiv.className = 'form-message success';
            cart = [];
            updateOrderSummary();
            this.reset();
        } else {
            messageDiv.textContent = result.message;
            messageDiv.className = 'form-message error';
        }
    } catch (error) {
        document.getElementById('orderMessage').textContent = 'Error placing order';
        document.getElementById('orderMessage').className = 'form-message error';
    }
});

loadMenuItems();
