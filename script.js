// --- Global Data Loading ---
let allProducts = JSON.parse(localStorage.getItem('myProducts')) || [];
let currentData = [...allProducts];

/**
 * Page load hone par UI initialize karein
 */
window.onload = () => {
    refreshData();
};

/**
 * Data ko LocalStorage se taaza (fresh) karne ke liye function
 */
function refreshData() {
    allProducts = JSON.parse(localStorage.getItem('myProducts')) || [];
    currentData = [...allProducts];
    render(allProducts);
    updateCartBadge();
}

// Tab switching par data update karein (Admin se product dalte hi yahan dikhega)
window.onfocus = refreshData;

/**
 * Modern Render Function (Premium CSS Classes ke Saath)
 */
function render(data) {
    const grid = document.getElementById('productDisplay');
    
    if (!grid) {
        console.error("Error: 'productDisplay' ID wala container nahi mila!");
        return;
    }

    if (!data || data.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 50px; color: #888;">
                <i class="fa-solid fa-box-open" style="font-size: 40px; margin-bottom: 10px; color: #ccc;"></i>
                <h3>Koi product nahi mila!</h3>
                <p style="font-size: 14px;">Kripya Admin panel se naya product add karein.</p>
            </div>`;
        return;
    }

    grid.innerHTML = '';
    
    // Naye products ko sabse upar dikhane ke liye reverse()
    const displayData = [...data].reverse();

    displayData.forEach(p => {
        const originalPrice = Math.round(p.price * 1.4);
        
        /**
         * IMAGE FIX LOGIC:
         */
        let imgPath = p.mainImg || p.img || (p.gallery && p.gallery[0]) || 'https://via.placeholder.com/300?text=No+Image';

        // Naya Premium HTML Structure (CSS classes: product-card, img-wrapper, product-info, etc.)
        grid.innerHTML += `
            <div class="product-card" onclick="openProduct(${p.id})">
                
                <div class="img-wrapper">
                    <img src="${imgPath}" 
                         alt="${p.name}" 
                         onerror="this.src='https://via.placeholder.com/300?text=Image+Not+Available'">
                    
                    <div class="wishlist-icon" onclick="event.stopPropagation(); addToWishlist(${p.id})">
                        <i class="fa-regular fa-heart"></i>
                    </div>
                </div>

                <div class="product-info">
                    <p class="product-name">
                        ${p.name}
                    </p>
                    
                    <div class="price-container">
                        <span class="main-price">₹${p.price}</span>
                        <span class="old-price">₹${originalPrice}</span>
                        <span class="discount-badge">30% OFF</span>
                    </div>

                    <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 5px;">
                         <span class="rating-pill">
                            ${p.rating || '4.2'} <i class="fa-solid fa-star" style="font-size: 8px;"></i>
                        </span>
                        <span style="font-size: 11px; color: #888;">Free Delivery</span>
                    </div>
                    
                    <div style="margin-top: 8px; font-size: 10px; color: var(--primary); font-weight: 700; text-align: right;">
                        Trusted Ghaba
                    </div>
                </div>
            </div>`;
    });
}

// --- Logic Functions ---

function updateCartBadge() {
    const badge = document.getElementById('cartBadgeIndex');
    if (!badge) return;
    let cart = JSON.parse(localStorage.getItem('myCart')) || [];
    if (cart.length > 0) {
        badge.innerText = cart.length;
        badge.style.display = "block";
    } else {
        badge.style.display = "none";
    }
}

function searchProduct() {
    const val = document.getElementById('searchInput').value.toLowerCase();
    const filtered = allProducts.filter(p => 
        p.name.toLowerCase().includes(val) || 
        (p.category && p.category.toLowerCase().includes(val))
    );
    render(filtered);
}

function filterProducts(categoryName) {
    allProducts = JSON.parse(localStorage.getItem('myProducts')) || [];
    currentData = (categoryName === 'All') 
        ? [...allProducts] 
        : allProducts.filter(p => p.category === categoryName);
    render(currentData);
}

function sortProducts(type) {
    const sorted = [...currentData].sort((a, b) => 
        type === 'low' ? a.price - b.price : b.price - a.price
    );
    render(sorted);
}

function openProduct(id) {
    window.location.href = `details.html?id=${id}`; 
}

function addToWishlist(id) {
    alert("Product added to wishlist! ❤️");
}