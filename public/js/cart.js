// Cart functionality
let cart = [];

function addToCart(item) {
    const existingItem = cart.find(i => i.id === item.id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    updateCartUI();
    showNotification('Item added to cart!');
}

function updateCartUI() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartBadge = document.getElementById('cartBadge');
    if (cartBadge) {
        cartBadge.textContent = cartCount;
        cartBadge.style.display = cartCount > 0 ? 'block' : 'none';
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Order Now functionality
function handleOrderNow() {
    if (cart.length === 0) {
        showNotification('Please add items to cart first!');
        return;
    }
    
    const orderModal = document.getElementById('orderModal');
    if (orderModal) {
        orderModal.style.display = 'block';
        displayCartItems();
    }
}

function displayCartItems() {
    const cartItemsDiv = document.getElementById('cartItems');
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (cartItemsDiv) {
        cartItemsDiv.innerHTML = cart.map(item => `
            <div class="cart-item">
                <span>${item.name} x ${item.quantity}</span>
                <span>₹${item.price * item.quantity}</span>
            </div>
        `).join('') + `
            <div class="cart-total">
                <strong>Total: ₹${totalAmount}</strong>
            </div>
        `;
    }
}

// Submit order
async function submitOrder(e) {
    e.preventDefault();
    
    const orderData = {
        customerName: document.getElementById('orderName').value,
        email: document.getElementById('orderEmail').value,
        phone: document.getElementById('orderPhone').value,
        deliveryAddress: document.getElementById('orderAddress').value,
        items: cart,
        totalAmount: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    };
    
    try {
        const response = await fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showNotification(`Order placed successfully! Order ID: ${result.order.orderId}`);
            cart = [];
            updateCartUI();
            document.getElementById('orderModal').style.display = 'none';
            document.getElementById('orderForm').reset();
        } else {
            showNotification('Error placing order: ' + result.message);
        }
    } catch (error) {
        showNotification('Error placing order. Please try again.');
    }
}

// Add to existing script.js
