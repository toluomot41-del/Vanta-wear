// Cart management
function renderCart() {
    const cartItemsList = document.getElementById('cart-items');
    const totalElement = document.getElementById('total');
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    cartItemsList.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<li style="text-align: center; padding: 10px; color: #666;">Cart is empty</li>';
        totalElement.textContent = '0';
        return;
    }

    cart.forEach((item, index) => {
        const li = document.createElement('li');
        li.style.display = 'flex';
        li.style.justifyContent = 'space-between';
        li.style.alignItems = 'center';
        
        li.innerHTML = `
            <span>${item.name} (${item.size})<br><small style="color: #888;">₦${item.price.toLocaleString()}</small></span>
            <button onclick="removeFromCart(${index})" style="background: #ff6b6b; border: none; color: white; padding: 3px 8px; cursor: pointer; font-size: 11px; border-radius: 3px;">Remove</button>
        `;
        cartItemsList.appendChild(li);
        total += item.price;
    });

    totalElement.textContent = total.toLocaleString();
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const removedItem = cart[index];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    showNotification(`${removedItem.name} removed from cart`);
}

function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        localStorage.removeItem('cart');
        renderCart();
        showNotification('Cart cleared');
    }
}

// Load cart on page load
document.addEventListener('DOMContentLoaded', () => {
    renderCart();
});
