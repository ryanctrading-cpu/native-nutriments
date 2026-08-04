// ============================================
// Native Nutriments - Main JavaScript
// ============================================

// ============================================
// Mobile Menu Toggle
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });
    }

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.main-nav') && navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
        }
    });
});

// ============================================
// Hero Slideshow
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        // Handle wraparound
        if (index >= slides.length) index = 0;
        if (index < 0) index = slides.length - 1;

        // Update slides
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === index) slide.classList.add('active');
        });

        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.remove('active');
            if (i === index) dot.classList.add('active');
        });

        currentSlide = index;
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function startSlideshow() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function stopSlideshow() {
        clearInterval(slideInterval);
    }

    // Initialize slideshow
    if (slides.length > 0) {
        startSlideshow();

        // Click on dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', function() {
                stopSlideshow();
                showSlide(index);
                startSlideshow();
            });
        });

        // Pause on hover
        const slideshowContainer = document.querySelector('.slideshow-container');
        if (slideshowContainer) {
            slideshowContainer.addEventListener('mouseenter', stopSlideshow);
            slideshowContainer.addEventListener('mouseleave', startSlideshow);
        }
    }
});

// ============================================
// Featured Oils Display
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const featuredContainer = document.getElementById('featured-oils');

    if (featuredContainer && typeof essentialOils !== 'undefined') {
        // Display first 4 oils as featured
        const featuredOils = ['lavender', 'sacred-frankincense', 'peppermint', 'tea-tree'];

        featuredOils.forEach(oilId => {
            const oil = essentialOils.find(o => o.id === oilId);
            if (oil && nnHasPrice(oil)) {
                const card = createProductCard(oil);
                featuredContainer.appendChild(card);
            }
        });
    }
});

// ============================================
// Visibility filter
// An oil shows on the site only if it has at least one real price.
// Matches Sandra's price-form rule: blank/removed oils are left off the site.
// (Hidden here, not deleted — restoring one is just adding a price.)
// ============================================
function nnHasPrice(oil) {
    const p = oil && oil.prices;
    return !!p && ((p['5ml'] > 0) || (p['15ml'] > 0) || (p['special'] > 0));
}
function nnVisibleOils() {
    return (typeof essentialOils !== 'undefined') ? essentialOils.filter(nnHasPrice) : [];
}

// ============================================
// Featured Promo Carousel (endless scroll)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const track = document.getElementById('promo-track');
    if (!track || typeof essentialOils === 'undefined') return;

    // Top ~24 visible oils for the marquee. Duplicated once so the -50% CSS loop is seamless.
    const promoOils = nnVisibleOils().slice(0, 24);
    const tags = ['Featured', 'Popular', 'Top Rated', 'Fresh Pick'];

    function promoCard(oil, i) {
        const a = document.createElement('a');
        a.className = 'promo-card';
        a.href = `product.html?id=${oil.id}`;
        a.innerHTML = `
            <img src="${oil.image}" alt="${oil.name} essential oil" loading="lazy"
                 onerror="this.onerror=null;this.src='images/logo.jpg'">
            <div class="promo-name">${oil.name}</div>
            <span class="promo-tag">${tags[i % tags.length]}</span>
        `;
        return a;
    }

    // Two identical passes -> the CSS keyframe translates by -50% for a gapless loop.
    for (let pass = 0; pass < 2; pass++) {
        promoOils.forEach((oil, i) => track.appendChild(promoCard(oil, i)));
    }

    // Scale the scroll time to the number of cards so speed stays comfortable.
    track.style.animationDuration = (promoOils.length * 2.6) + 's';
});

// ============================================
// Product Card Creation
// ============================================
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            <div class="product-image-placeholder">${getPlantEmoji(product.name)}</div>
            <img class="product-photo" src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='images/logo.jpg';this.classList.add('img-fallback')">
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-scientific">${product.scientificName}</p>
            <a href="product.html?id=${product.id}" class="btn btn-outline btn-small">View Details</a>
        </div>
    `;
    return card;
}

// ============================================
// Plant Emoji Helper (for placeholder images)
// ============================================
function getPlantEmoji(name) {
    const emojiMap = {
        'Lavender': '💜',
        'Sacred Frankincense': '🌿',
        'Lemon': '🍋',
        'Lime': '💚',
        'Mandarin': '🍊',
        'Orange': '🍊',
        'Grapefruit': '🍊',
        'Clary Sage': '🌿',
        'Sweet Basil': '🌿',
        'Turmeric': '🌾',
        'Cedarwood': '🌲',
        'Peppermint': '🌿',
        'Patchouli': '🍂',
        'Jasmine': '🌸',
        'Geranium': '🌺',
        'Wintergreen': '🌿',
        'Eucalyptus': '🌿',
        'Fennel Seed': '🌾',
        'Carrot Seed': '🥕',
        'Galbanum': '🌿',
        'Oregano': '🌿',
        'Anise': '⭐',
        'Rosemary': '🌿',
        'Birch Bark': '🌳',
        'Ginger': '🫚',
        'Thyme': '🌿',
        'Helichrysum': '🌼',
        'Red Myrtle': '🌿',
        'Black Pepper': '⚫',
        'Ylang Ylang Complete': '🌸',
        'Roman Chamomile': '🌼',
        'Citronella': '🌿',
        'Tea Tree': '🌿',
        'Black Cumin': '🌑',
        'Marjoram': '🌿',
        'Cypress': '🌲',
        'Tangerine': '🍊',
        'Blue Spruce': '🌲',
        'Hyssop': '🌿',
        'Sandalwood': '🪵',
        'Angelica Root': '🌿',
        'Valerian': '🌿',
        'Melissa': '🌿',
        'Goldenrod': '🌻',
        'Bergamot': '🍊',
        'Clove Bud': '🌿',
        'Sacred Basil': '🌿',
        'Balsam Fir': '🌲',
        'Black Spruce': '🌲',
        'Erigeron': '🌿',
        'Dalmatian Sage': '🌿'
    };
    return emojiMap[name] || '🌿';
}

// ============================================
// Products Page - Display All Oils
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const productsGrid = document.getElementById('products-grid');

    if (productsGrid && typeof essentialOils !== 'undefined') {
        displayProducts(nnVisibleOils());
    }
});

function displayProducts(products) {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    productsGrid.innerHTML = '';
    products.forEach(product => {
        const card = createProductCard(product);
        productsGrid.appendChild(card);
    });
}

// ============================================
// Search Functionality
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');

    if (searchInput && typeof essentialOils !== 'undefined') {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            const filtered = nnVisibleOils().filter(oil =>
                oil.name.toLowerCase().includes(query) ||
                oil.scientificName.toLowerCase().includes(query)
            );
            displayProducts(filtered);
        });

        if (searchBtn) {
            searchBtn.addEventListener('click', function() {
                const query = searchInput.value.toLowerCase();
                const filtered = nnVisibleOils().filter(oil =>
                    oil.name.toLowerCase().includes(query) ||
                    oil.scientificName.toLowerCase().includes(query)
                );
                displayProducts(filtered);
            });
        }
    }
});

// ============================================
// Alphabetical Filter
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active from all
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const letter = this.dataset.letter;

            if (typeof essentialOils !== 'undefined') {
                if (letter === 'all') {
                    displayProducts(nnVisibleOils());
                } else {
                    const filtered = nnVisibleOils().filter(oil =>
                        oil.name.charAt(0).toLowerCase() === letter.toLowerCase()
                    );
                    displayProducts(filtered);
                }
            }
        });
    });
});

// ============================================
// Product Detail Page
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const productDetailContainer = document.getElementById('product-detail');

    if (productDetailContainer && typeof essentialOils !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');

        if (productId) {
            const product = essentialOils.find(o => o.id === productId);
            if (product) {
                displayProductDetail(product);
            }
        }
    }
});

function displayProductDetail(product) {
    const container = document.getElementById('product-detail');
    if (!container) return;

    container.innerHTML = `
        <div class="product-detail-grid">
            <div class="product-gallery">
                <div class="product-gallery-placeholder">${getPlantEmoji(product.name)}</div>
                <img class="product-photo" src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='images/logo.jpg';this.classList.add('img-fallback')">
            </div>
            <div class="product-details">
                <h1>${product.name}</h1>
                <p class="scientific-name">${product.scientificName}</p>

                <div class="product-tabs">
                    <div class="tab-buttons">
                        <button class="tab-btn active" data-tab="description">Description</button>
                        <button class="tab-btn" data-tab="benefits">Benefits</button>
                        <button class="tab-btn" data-tab="uses">How to Use</button>
                    </div>

                    <div class="tab-content active" id="description">
                        <p>${product.description}</p>
                    </div>

                    <div class="tab-content" id="benefits">
                        <ul class="benefits-list">
                            ${product.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
                        </ul>
                    </div>

                    <div class="tab-content" id="uses">
                        <p>${product.uses}</p>
                    </div>
                </div>

                <div class="order-section">
                    <h3>Select Size</h3>
                    <div class="size-options">
                        <div class="size-option" data-size="5ml">
                            <span class="size">5ml Bottle</span>
                            <span class="price ${product.prices['5ml'] === 0 ? 'pending' : ''}">
                                ${product.prices['5ml'] === 0 ? 'Price Coming Soon' : '$' + product.prices['5ml'].toFixed(2)}
                            </span>
                        </div>
                        <div class="size-option" data-size="15ml">
                            <span class="size">15ml Bottle</span>
                            <span class="price ${product.prices['15ml'] === 0 ? 'pending' : ''}">
                                ${product.prices['15ml'] === 0 ? 'Price Coming Soon' : '$' + product.prices['15ml'].toFixed(2)}
                            </span>
                        </div>
                        <div class="size-option" data-size="special">
                            <span class="size">Special Order</span>
                            <span class="price pending">Contact Us</span>
                        </div>
                    </div>
                    <button class="btn btn-gold add-to-cart-btn" id="add-to-cart">Add to Cart</button>
                </div>
            </div>
        </div>
    `;

    // Tab functionality
    const tabBtns = container.querySelectorAll('.tab-btn');
    const tabContents = container.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.dataset.tab;

            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Size selection
    const sizeOptions = container.querySelectorAll('.size-option');
    sizeOptions.forEach(option => {
        option.addEventListener('click', function() {
            sizeOptions.forEach(o => o.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
    // Default-select the first size so a single "Add to Cart" click always works
    // (otherwise the first click just fires the "select a size" alert and nothing is added).
    if (sizeOptions.length > 0) {
        sizeOptions[0].classList.add('selected');
    }

    // Add to cart
    const addToCartBtn = container.querySelector('#add-to-cart');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            const selectedSize = container.querySelector('.size-option.selected');
            if (!selectedSize) {
                alert('Please select a size first');
                return;
            }

            const size = selectedSize.dataset.size;
            addToCart(product, size);
        });
    }
}

// ============================================
// Shopping Cart
// ============================================
let cart = JSON.parse(localStorage.getItem('nativeNutrimentsCart')) || [];

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    // Update every cart badge on the page, not just the first one.
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = count;
    });
}

function saveCart() {
    localStorage.setItem('nativeNutrimentsCart', JSON.stringify(cart));
    updateCartCount();
}

function addToCart(product, size) {
    const existingItem = cart.find(item => item.id === product.id && item.size === size);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            scientificName: product.scientificName,
            size: size,
            price: product.prices[size] || 0,
            quantity: 1
        });
    }

    saveCart();
    showNotification('Added to cart!');
}

function removeFromCart(productId, size) {
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    saveCart();
    displayCart();
}

function updateQuantity(productId, size, change) {
    const item = cart.find(item => item.id === productId && item.size === size);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId, size);
        } else {
            saveCart();
            displayCart();
        }
    }
}

function displayCart() {
    const cartContainer = document.getElementById('cart-container');
    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="cart-empty">
                <h2>Your Cart is Empty</h2>
                <p>Browse our essential oils and add some items to your cart.</p>
                <a href="oils.html" class="btn btn-primary">Shop Essential Oils</a>
            </div>
        `;
        return;
    }

    let cartHTML = '<div class="cart-items">';
    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        cartHTML += `
            <div class="cart-item">
                <div class="cart-item-image">${getPlantEmoji(item.name)}</div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.size} bottle</p>
                </div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateQuantity('${item.id}', '${item.size}', -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity('${item.id}', '${item.size}', 1)">+</button>
                </div>
                <div class="cart-item-price">
                    ${item.price === 0 ? 'TBD' : '$' + itemTotal.toFixed(2)}
                </div>
            </div>
        `;
    });

    cartHTML += '</div>';

    cartHTML += `
        <div class="cart-summary">
            <h3>Order Summary</h3>
            <div class="summary-row">
                <span>Subtotal</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
            </div>
            <div class="summary-row total">
                <span>Total Donation</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <button class="btn btn-gold checkout-btn" onclick="proceedToCheckout()">Proceed to Donation</button>
            <p style="text-align: center; margin-top: 1rem; font-size: 0.85rem; color: var(--text-light);">
                Donations accepted via Cash App
            </p>
        </div>
    `;

    cartContainer.innerHTML = cartHTML;
}

function proceedToCheckout() {
    // Cash App donation placeholder
    alert('Cash App donation details will be provided here. Please contact us to complete your order.');
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', updateCartCount);

// ============================================
// Dynamic copyright year (keeps the footer current)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const year = new Date().getFullYear();
    document.querySelectorAll('.footer-bottom p').forEach(p => {
        if (/©|20\d\d/.test(p.textContent) && p.textContent.includes('All rights reserved')) {
            p.textContent = p.textContent.replace(/20\d\d/, year);
        }
    });
});

// ============================================
// Cart Page Display
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    displayCart();
});

// ============================================
// Notification System
// ============================================
function showNotification(message) {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: var(--sage-dark);
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);
