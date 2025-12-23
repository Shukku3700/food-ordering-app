document.addEventListener('DOMContentLoaded', async () => {
    const menuContainer = document.getElementById('menuContainer');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutButton = document.getElementById('checkoutButton');
    const errorMessage = document.getElementById('errorMessage');

    let cart = [];

    // Check if user is authenticated
    if (!TokenManager.isAuthenticated()) {
        window.location.href = 'login.html';
        return;
    }

    // Load menu items
    try {
        const menuItems = await API.food.getAllItems();
        displayMenuItems(menuItems);
    } catch (error) {
        if (errorMessage) {
            errorMessage.textContent = 'Failed to load menu items. Please try again later.';
            errorMessage.style.display = 'block';
        }
    }

    function displayMenuItems(items) {
        if (!menuContainer) return;

        menuContainer.innerHTML = items.map(item => `
            <div class="menu-item" data-id="${item.id}">
                <img src="${item.imageUrl}" alt="${item.name}" />
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="price">₹${item.price.toFixed(2)}</div>
                <button onclick="addToCart(${JSON.stringify(item)})">Add to Cart</button>
            </div>
        `).join('');
    }

    window.addToCart = (item) => {
        const existingItem = cart.find(i => i.id === item.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...item, quantity: 1 });
        }
        
        updateCartDisplay();
    };

    function updateCartDisplay() {
        if (!cartItems || !cartTotal) return;

        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <span>${item.name} x ${item.quantity}</span>
                <span>₹${(item.price * item.quantity).toFixed(2)}</span>
                <button onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `).join('');

        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `Total: ₹${total.toFixed(2)}`;
    }

    window.removeFromCart = (itemId) => {
        cart = cart.filter(item => item.id !== itemId);
        updateCartDisplay();
    };

    if (checkoutButton) {
        checkoutButton.addEventListener('click', async () => {
            if (cart.length === 0) {
                alert('Please add items to your cart before checking out');
                return;
            }

            try {
                const orderData = {
                    items: cart.map(item => ({
                        foodItemId: item.id,
                        quantity: item.quantity
                    }))
                };

                await API.orders.placeOrder(orderData);
                
                // Clear cart after successful order
                cart = [];
                updateCartDisplay();
                
                alert('Order placed successfully!');
            } catch (error) {
                alert(error.message || 'Failed to place order. Please try again.');
            }
        });
    }
});