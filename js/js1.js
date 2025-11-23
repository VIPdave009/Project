let cart = []; // Initialize the cart array

// Function to add an item to the cart
function addToCart(productName, price) {
    const cartItem = { name: productName, price: price };

    // Get current cart from localStorage (if any)
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Add the new item to the cart
    cart.push(cartItem);

    // Save the updated cart back to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));

    // Update the cart count and display the cart
    updateCart();
}

// Function to update the cart count and contents
function updateCart() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    // Update cart count if the element exists on the page
    const cartCountEl = document.getElementById("cart-count");
    if (cartCountEl) {
        cartCountEl.textContent = cart.length;
    }

    // Update cart total if the element exists on the page
    const cartTotalEl = document.getElementById("cart-total");
    if (cartTotalEl) {
        const cartTotal = cart.reduce((total, item) => total + item.price, 0).toFixed(2);
        cartTotalEl.textContent = `Total: PHP ${cartTotal}`;
    }

    // Update cart items list if the container exists on the page
    const cartItemsContainer = document.getElementById('cart-items');
    if (cartItemsContainer) {
        cartItemsContainer.innerHTML = '';
        cart.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.textContent = `${item.name} - PHP ${item.price}`;
            cartItemsContainer.appendChild(itemDiv);
        });
    }
}

// Function to toggle the cart sidebar (open/close)
function toggleCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    if (cartSidebar.style.right === "0px") {
        cartSidebar.style.right = "-400px"; // Close the cart
    } else {
        cartSidebar.style.right = "0px"; // Open the cart
    }
}

// Function to toggle the mobile navigation menu
function toggleMenu() {
    const header = document.querySelector('header');
    if (!header) return;
    const isOpen = header.classList.toggle('nav-open');
    const btn = document.querySelector('.menu-toggle');
    if (btn) btn.setAttribute('aria-expanded', String(isOpen));
}

// Function to close the cart sidebar
function closeCart() {
    document.getElementById('cart-sidebar').style.right = "-400px";
}

// Function to initialize the cart on page load
function initCart() {
    updateCart(); // Update cart items and cart count on page load
}

// Function to show the order confirmation popup
function placeOrder() {
    document.getElementById('order-popup').style.display = 'flex'; // Show popup
}

// Function to confirm the order and update tree count
function confirmOrder() {
    // Clear the cart from localStorage

    // Read the cart from localStorage so we can increment trees by the number of items ordered
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const itemsOrdered = cart.length || 0;

    // Remove the cart after counting items
    localStorage.removeItem('cart');

    // Increment tree count and store it in localStorage (robust parsing)
    let treeCount = parseInt(localStorage.getItem('treeCount'), 10);
    if (isNaN(treeCount)) treeCount = 0;

    // If there were items ordered, add that many trees; otherwise increment by 1 for the order
    treeCount += (itemsOrdered > 0) ? itemsOrdered : 1;

    // Save the updated tree count to localStorage as a string
    localStorage.setItem('treeCount', String(treeCount));

    // Close the cart sidebar
    closeCart();

    // Hide the order confirmation popup
    closePopup();

    // Redirect to the home page after the order
    window.location.href = "index.html";
}

// Function to close the order confirmation popup
function closePopup() {
    document.getElementById('order-popup').style.display = 'none';
}
// Function to update the tree count on the homepage (index.html)
function updateTreeCount() {
    let treeCount = parseInt(localStorage.getItem('treeCount'), 10);
    if (isNaN(treeCount)) treeCount = 0; // Default to 0 when missing or invalid

    const el = document.getElementById("tree-count");
    if (el) {
        el.textContent = `Tree plant Count: ${treeCount}`; // Update the tree count on the page
    }
}

// Consolidating everything inside one `window.onload` function
window.onload = function() {
    initCart(); // Initialize cart
    updateTreeCount(); // Update tree count on the home page
};

// Close mobile menu helper
function closeMenu() {
    const header = document.querySelector('header');
    if (!header) return;
    header.classList.remove('nav-open');
    const btn = document.querySelector('.menu-toggle');
    if (btn) btn.setAttribute('aria-expanded', 'false');
}

// Attach link listeners after DOM is ready to close the menu when navigating
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('header nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // close the mobile menu if open
            closeMenu();
        });
    });
});

