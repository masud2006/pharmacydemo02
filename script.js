// script.js - Interactive Functionality for CurePharma BD
// Updated to support new sections: Category Buttons, Our Services, About Us, WhatsApp Integration

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initHeroSlider();
    initMobileMenu();
    initCartSystem();
    initSmoothScrolling();
});

// Hero Slider Functionality
function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    let currentSlide = 0;
    let slideInterval;
    
    // Function to show a specific slide
    function showSlide(index) {
        // Hide all slides
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Remove active class from all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show the selected slide
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }
    
    // Function to show next slide
    function nextSlide() {
        let nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    }
    
    // Function to show previous slide
    function prevSlide() {
        let prevIndex = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prevIndex);
    }
    
    // Event listeners for next/previous buttons
    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }
    
    // Event listeners for dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            resetSlideInterval();
        });
    });
    
    // Auto slide functionality
    function startSlideInterval() {
        slideInterval = setInterval(nextSlide, 5000);
    }
    
    function resetSlideInterval() {
        clearInterval(slideInterval);
        startSlideInterval();
    }
    
    // Start auto sliding
    startSlideInterval();
    
    // Pause auto sliding on hover
    const heroSlider = document.querySelector('.hero-slider');
    if (heroSlider) {
        heroSlider.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        heroSlider.addEventListener('mouseleave', () => {
            startSlideInterval();
        });
    }
}

// Mobile Menu Toggle
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileMenuBtn.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Close mobile menu when clicking on a nav link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
    }
}

// Cart System
function initCartSystem() {
    const cartIcon = document.getElementById('cartIcon');
    const cartSidebar = document.getElementById('cartSidebar');
    const closeCart = document.getElementById('closeCart');
    const cartOverlay = document.getElementById('cartOverlay');
    const continueShopping = document.getElementById('continueShopping');
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const totalPrice = document.getElementById('totalPrice');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    let cart = JSON.parse(localStorage.getItem('curepharma_cart')) || [];
    
    // Initialize cart display
    updateCartDisplay();
    
    // Open cart sidebar
    if (cartIcon) {
        cartIcon.addEventListener('click', openCart);
    }
    
    // Close cart sidebar
    if (closeCart) {
        closeCart.addEventListener('click', closeCartSidebar);
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCartSidebar);
    }
    
    if (continueShopping) {
        continueShopping.addEventListener('click', closeCartSidebar);
    }
    
    // Add to cart functionality
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            const productName = this.getAttribute('data-name');
            const productPrice = parseFloat(this.getAttribute('data-price'));
            
            addToCart(productId, productName, productPrice);
            
            // Add animation effect
            const btnRect = this.getBoundingClientRect();
            createAddToCartAnimation(btnRect.left + btnRect.width/2, btnRect.top + btnRect.height/2);
        });
    });
    
    // Checkout button
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                alert('Your cart is empty. Please add some products first.');
                return;
            }
            
            alert('Thank you for your order! This is a demo. In a real application, this would proceed to checkout.');
            // In a real app, you would redirect to checkout page
        });
    }
    
    // Function to add product to cart
    function addToCart(id, name, price) {
        // Check if product already exists in cart
        const existingItem = cart.find(item => item.id === id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: id,
                name: name,
                price: price,
                quantity: 1
            });
        }
        
        // Save to localStorage
        localStorage.setItem('curepharma_cart', JSON.stringify(cart));
        
        // Update cart display
        updateCartDisplay();
        
        // Show cart notification
        showCartNotification(name);
    }
    
    // Function to update cart display
    function updateCartDisplay() {
        // Update cart count
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        // Update cart items
        cartItems.innerHTML = '';
        
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-basket"></i>
                    <p>Your cart is empty</p>
                </div>
            `;
            totalPrice.textContent = '৳ 0.00';
            return;
        }
        
        let total = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">৳ ${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-item-actions">
                    <div class="cart-item-quantity">
                        <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn increase" data-id="${item.id}">+</button>
                    </div>
                    <button class="remove-item" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            
            cartItems.appendChild(cartItem);
        });
        
        // Update total price
        totalPrice.textContent = `৳ ${total.toFixed(2)}`;
        
        // Add event listeners to quantity buttons and remove buttons
        document.querySelectorAll('.decrease').forEach(button => {
            button.addEventListener('click', function() {
                updateQuantity(this.getAttribute('data-id'), -1);
            });
        });
        
        document.querySelectorAll('.increase').forEach(button => {
            button.addEventListener('click', function() {
                updateQuantity(this.getAttribute('data-id'), 1);
            });
        });
        
        document.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', function() {
                removeFromCart(this.getAttribute('data-id'));
            });
        });
    }
    
    // Function to update item quantity
    function updateQuantity(id, change) {
        const itemIndex = cart.findIndex(item => item.id === id);
        
        if (itemIndex !== -1) {
            cart[itemIndex].quantity += change;
            
            // Remove item if quantity is 0 or less
            if (cart[itemIndex].quantity <= 0) {
                cart.splice(itemIndex, 1);
            }
            
            // Save to localStorage
            localStorage.setItem('curepharma_cart', JSON.stringify(cart));
            
            // Update cart display
            updateCartDisplay();
        }
    }
    
    // Function to remove item from cart
    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        
        // Save to localStorage
        localStorage.setItem('curepharma_cart', JSON.stringify(cart));
        
        // Update cart display
        updateCartDisplay();
    }
    
    // Function to open cart sidebar
    function openCart() {
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // Function to close cart sidebar
    function closeCartSidebar() {
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // Function to show cart notification
    function showCartNotification(productName) {
        // Check if notification already exists
        let notification = document.querySelector('.cart-notification');
        
        if (notification) {
            notification.remove();
        }
        
        // Create notification
        notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${productName} added to cart</span>
        `;
        
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Hide and remove notification after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    // Function to create add to cart animation
    function createAddToCartAnimation(x, y) {
        const animation = document.createElement('div');
        animation.className = 'add-to-cart-animation';
        animation.innerHTML = '<i class="fas fa-cart-plus"></i>';
        
        // Position at the button click location
        animation.style.left = `${x}px`;
        animation.style.top = `${y}px`;
        
        document.body.appendChild(animation);
        
        // Animate to cart icon
        const cartIconRect = cartIcon.getBoundingClientRect();
        const targetX = cartIconRect.left + cartIconRect.width/2;
        const targetY = cartIconRect.top + cartIconRect.height/2;
        
        // Trigger animation
        setTimeout(() => {
            animation.style.left = `${targetX}px`;
            animation.style.top = `${targetY}px`;
            animation.style.opacity = '0';
            animation.style.transform = 'scale(0.5)';
        }, 10);
        
        // Remove animation element after animation completes
        setTimeout(() => {
            animation.remove();
        }, 1000);
    }
}

// Smooth Scrolling for Anchor Links (updated to handle category buttons gracefully)
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') return;
            
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                e.preventDefault();
                
                // Close mobile menu if open
                const mobileMenuBtn = document.getElementById('mobileMenuBtn');
                const navMenu = document.getElementById('navMenu');
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                }
                
                // Scroll to target
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Update active nav link only if the clicked element is a navigation link
                if (this.classList.contains('nav-link')) {
                    document.querySelectorAll('.nav-link').forEach(link => {
                        link.classList.remove('active');
                    });
                    this.classList.add('active');
                }
            }
        });
    });
}

// Add CSS for cart notification and animation
const style = document.createElement('style');
style.textContent = `
    .cart-notification {
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, var(--secondary-color), var(--secondary-dark));
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: var(--shadow-heavy);
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 2000;
        transform: translateX(150%);
        transition: transform 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        max-width: 300px;
    }
    
    .cart-notification.show {
        transform: translateX(0);
    }
    
    .add-to-cart-animation {
        position: fixed;
        width: 40px;
        height: 40px;
        background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
        color: white;
        border-radius: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 2000;
        pointer-events: none;
        transition: all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        transform: translate(-50%, -50%);
    }
`;
document.head.appendChild(style);