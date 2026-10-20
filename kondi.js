// Globális állapotok
let isLoggedIn = false;
let userName = "";
let cart = [];

// Adatbázis szimuláció
const products = [
    { id: 1, name: "100% Whey Protein (2kg)", price: 19900, image: "https://via.placeholder.com/200?text=Feherje" },
    { id: 2, name: "FitTech Shaker (700ml)", price: 1990, image: "https://via.placeholder.com/200?text=Shaker" },
    { id: 3, name: "Súlyemelő Bőröv", price: 7990, image: "https://via.placeholder.com/200?text=Ovv" },
    { id: 4, name: "Multivitamin Complex", price: 4290, image: "https://via.placeholder.com/200?text=Vitamin" }
];

const galleryImages = [
    "https://via.placeholder.com/400x300?text=Terem+1",
    "https://via.placeholder.com/400x300?text=Terem+2",
    "https://via.placeholder.com/400x300?text=Szemelyi+Edzo",
    "https://via.placeholder.com/400x300?text=Geppark"
];

// Oldal betöltésekor lefuto dolgok
window.onload = function() {
    loadProducts();
    loadGallery();
};

// TAB VÁLTÁS LOGIKA
function showTab(tabName) {
    // Összes tab elrejtése
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.add('hidden'));

    // Kiválasztott tab megjelenítése
    const selectedTab = document.getElementById('tab-' + tabName);
    if (selectedTab) {
        selectedTab.classList.remove('hidden');
    }

    // Navigációs gombok frissítése
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    const activeButton = document.getElementById('btn-' + tabName);
    if (activeButton) {
        activeButton.classList.add('active');
    }
}

function scrollToSection(sectionId) {
    showTab('home');
    const el = document.getElementById(sectionId);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
    }
}

// BEJELENTKEZÉS LOGIKA
function openLoginModal() {
    document.getElementById('login-modal').classList.remove('hidden');
}

function closeLoginModal() {
    document.getElementById('login-modal').classList.add('hidden');
}

function handleLogin(e) {
    e.preventDefault();
    const nameInput = document.getElementById('user-name-input').value;

    if (nameInput) {
        isLoggedIn = true;
        userName = nameInput;

        // UI frissítés
        document.getElementById('login-container').innerHTML = `
            <span>Szia, <strong>${userName}</strong>!</span>
        `;

        // Webshop feloldása
        document.getElementById('webshop-locked').classList.add('hidden');
        document.getElementById('webshop-content').classList.remove('hidden');

        closeLoginModal();
        alert('Sikeres belépés!');
    }
}

// WEBSHOP ÉS GALÉRIA BETÖLTÉSE
function loadProducts() {
    const container = document.getElementById('products-grid');
    container.innerHTML = '';

    products.forEach(p => {
        container.innerHTML += `
            <div class="card product-card">
                <img src="${p.image}" alt="${p.name}">
                <h3>${p.name}</h3>
                <p class="price">${p.price.toLocaleString()} Ft</p>
                <button class="btn-primary" onclick="addToCart('${p.name}', ${p.price})">Kosárba</button>
            </div>
        `;
    });
}

function loadGallery() {
    const container = document.getElementById('gallery-grid');
    container.innerHTML = '';

    galleryImages.forEach(imgUrl => {
        container.innerHTML += `
            <div class="card">
                <img src="${imgUrl}" alt="Galéria kép">
            </div>
        `;
    });
}

// KOSÁR LOGIKA
function addToCart(title, price) {
    cart.push({ title: title, price: price });
    updateCartUI();
    alert(`${title} hozzáadva a kosárhoz!`);
}

function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;

    const container = document.getElementById('cart-items');
    container.innerHTML = '';

    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = '<p>A kosár üres.</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            container.innerHTML += `
                <div class="cart-item">
                    <span>${item.title}</span>
                    <strong>${item.price.toLocaleString()} Ft</strong>
                </div>
            `;
        });
    }

    document.getElementById('cart-total').innerText = total.toLocaleString() + ' Ft';
}

function openCart() {
    document.getElementById('cart-modal').classList.remove('hidden');
}

function closeCart() {
    document.getElementById('cart-modal').classList.add('hidden');
}

function checkout() {
    if (cart.length === 0) {
        alert('A kosarad üres!');
        return;
    }

    alert('Köszönjük a rendelést!');
    cart = [];
    updateCartUI();
    closeCart();
}