let cart = JSON.parse(localStorage.getItem('cart')) || [];

function displayCart() {
    const container = document.getElementById('cartPageItems');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (cart.length === 0) {
        container.innerHTML = '<p class="empty-cart">Your cart is empty. <a href="index.html#menu">Go to Menu</a></p>';
        document.getElementById('cartSubtotal').textContent = '₹0';
        document.getElementById('cartPageTotal').textContent = '₹0';
        return;
    }
    
    container.innerHTML = cart.map(item => `
        <div class="cart-page-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-page-item-details">
                <h3>${item.name}</h3>
                <p class="item-category">${item.category}</p>
                <p class="item-price">₹${item.price}</p>
            </div>
            <div class="cart-page-quantity">
                <button onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <div class="cart-page-item-total">₹${item.price * item.quantity}</div>
            <button class="remove-btn" onclick="removeItem(${item.id})"><i class="fas fa-trash"></i></button>
        </div>
    `).join('');
    
    document.getElementById('cartSubtotal').textContent = '₹' + total;
    document.getElementById('cartPageTotal').textContent = '₹' + total;
}

function updateQuantity(itemId, change) {
    const item = cart.find(i => i.id === itemId);
    if (!item) return;
    
    item.quantity += change;
    if (item.quantity <= 0) {
        removeItem(itemId);
    } else {
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
    }
}

function removeItem(itemId) {
    cart = cart.filter(i => i.id !== itemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
}

document.getElementById('checkoutPageForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const orderData = {
        items: cart.map(item => ({
            menuItem: item.id,
            name: item.name,
            quantity: item.quantity,
            price: item.price
        })),
        customerName: document.getElementById('pageCustomerName').value,
        customerEmail: document.getElementById('pageCustomerEmail').value,
        customerPhone: document.getElementById('pageCustomerPhone').value,
        deliveryAddress: document.getElementById('pageCustomerAddress').value,
        totalAmount: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    };
    
    try {
        const response = await fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });
        
        if (response.ok) {
            alert('Order placed successfully!');
            localStorage.removeItem('cart');
            window.location.href = 'index.html';
        } else {
            alert('Error placing order');
        }
    } catch (error) {
        alert('Error placing order');
    }
});

displayCart();
