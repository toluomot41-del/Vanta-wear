// Product data
const products = [
    {
        id: 1,
        name: "Minimal Tee",
        price: 15000,
        image: "https://via.placeholder.com/400x500?text=Minimal+Tee",
        badge: null,
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 2,
        name: "Graphic Tee",
        price: 18000,
        image: "https://via.placeholder.com/400x500?text=Graphic+Tee",
        badge: "HOT",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 3,
        name: "Joggers",
        price: 20000,
        image: "https://via.placeholder.com/400x500?text=Joggers",
        badge: null,
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 4,
        name: "Oversized Hoodie",
        price: 25000,
        image: "https://via.placeholder.com/400x500?text=Oversized+Hoodie",
        badge: "NEW",
        sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
        id: 5,
        name: "Classic Cap",
        price: 8000,
        image: "https://via.placeholder.com/400x500?text=Classic+Cap",
        badge: null,
        sizes: ["One Size"]
    },
    {
        id: 6,
        name: "Premium Jacket",
        price: 35000,
        image: "https://via.placeholder.com/400x500?text=Premium+Jacket",
        badge: "LIMITED",
        sizes: ["S", "M", "L", "XL"]
    }
];

// Render products on page load
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});

function renderProducts() {
    const productGrid = document.getElementById('product-grid');
    productGrid.innerHTML = '';

    products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';
        
        let badgeHTML = '';
        if (product.badge) {
            badgeHTML = `<span class="badge">${product.badge}</span>`;
        }

        productDiv.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h3>${product.name}${badgeHTML}</h3>
            <p>₦${product.price.toLocaleString()}</p>
            <div class="product-controls">
                <select id="size${product.id}">
                    ${product.sizes.map(size => `<option value="${size}">${size}</option>`).join('')}
                </select>
                <button class="btn" onclick="addToCart(${product.id}, '${product.name}', ${product.price})">Add to Cart</button>
            </div>
        `;

        productGrid.appendChild(productDiv);
    });
}

function addToCart(productId, name, price) {
    const sizeSelectId = `size${productId}`;
    const size = document.getElementById(sizeSelectId).value;
    
    const cartItem = {
        id: Date.now(),
        productId: productId,
        name: name,
        price: price,
        size: size
    };

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(cartItem);
    localStorage.setItem('cart', JSON.stringify(cart));
    
    renderCart();
    showNotification(`${name} added to cart!`);
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #25d366;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 10000;
        font-size: 14px;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}
