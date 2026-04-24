// Payment and checkout functions

function checkout() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const email = prompt("Enter your email address:");
    if (!email || !validateEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    // Initialize Paystack payment
    const handler = PaystackPop.setup({
        key: 'pk_test_YOUR_PAYSTACK_PUBLIC_KEY', // Replace with your actual Paystack public key
        email: email,
        amount: total * 100, // Paystack expects amount in kobo (1 Naira = 100 kobo)
        currency: 'NGN',
        ref: 'VANTA_' + Math.floor((Math.random() * 1000000000) + 1),
        onClose: function() {
            alert('Payment window closed.');
        },
        callback: function(response) {
            // Verify payment on your server, then clear cart
            alert('Payment successful! Reference: ' + response.reference);
            localStorage.removeItem('cart');
            renderCart();
            // Optionally redirect to order confirmation page
            // window.location.href = '/order-confirmation.html?ref=' + response.reference;
        }
    });
    
    handler.openIframe();
}

function orderWhatsApp() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    let message = "Hello! I'd like to place an order:%0A%0A";
    let total = 0;

    cart.forEach(item => {
        message += `• ${item.name} (${item.size}) - ₦${item.price.toLocaleString()}%0A`;
        total += item.price;
    });

    message += `%0ATotal: ₦${total.toLocaleString()}%0A%0APlease confirm availability and delivery details.`;

    // WhatsApp Business number - Replace with your actual WhatsApp number
    const whatsappNumber = '2349139214379';
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;

    window.open(whatsappLink, '_blank');
}

// Countdown timer
function initCountdown() {
    const countDownDate = new Date().getTime() + (3 * 24 * 60 * 60 * 1000); // 3 days from now
    
    const countdownInterval = setInterval(function() {
        const now = new Date().getTime();
        const distance = countDownDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const countdownElement = document.getElementById('countdown');
        
        if (distance < 0) {
            clearInterval(countdownInterval);
            countdownElement.innerHTML = "🔥 DROP LIVE 🔥";
            countdownElement.style.color = '#ff6b6b';
        } else {
            countdownElement.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        }
    }, 1000);
}

// Email validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Initialize countdown on page load
document.addEventListener('DOMContentLoaded', () => {
    initCountdown();
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
