// Mock Data for Spare Parts
const products = [
    { id: 1, name: "Filtre à Air Haute Performance", ref: "REF-FA-001", img: "images/filtre-air.jpg" },
    { id: 2, name: "Plaquettes de Frein Série Lourd", ref: "REF-FR-023", img: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop&q=80" },
    { id: 3, name: "Amortisseur de Cabine", ref: "REF-AM-045", img: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&h=400&fit=crop&q=80" },
    { id: 4, name: "Optique de Phare LED", ref: "REF-OP-012", img: "https://images.unsplash.com/photo-1591543620767-582b2e76369e?w=600&h=400&fit=crop&q=80" },
    { id: 5, name: "Démarreur 24V Premium", ref: "REF-DE-089", img: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&h=400&fit=crop&q=80" },
    { id: 6, name: "Alternateur Heavy Duty", ref: "REF-AL-034", img: "https://images.unsplash.com/photo-1580894894513-541e068a3e2b?w=600&h=400&fit=crop&q=80" },
    { id: 7, name: "Kit d'Embrayage Complet", ref: "REF-EM-112", img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop&q=80" },
    { id: 8, name: "Pompe à Eau Renforcée", ref: "REF-PE-077", img: "https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?w=600&h=400&fit=crop&q=80" }
];

let cart = [];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const searchInput = document.getElementById('search-input');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeModal = document.getElementById('close-modal');
const cartCount = document.getElementById('cart-count');
const cartItemsContainer = document.getElementById('cart-items');
const sendWhatsappBtn = document.getElementById('send-whatsapp');
const sendEmailBtn = document.getElementById('send-email');
const heroCtaBtn = document.getElementById('hero-cta-btn');
const navSignupLink = document.getElementById('nav-signup-link');
const navLogoutBtn = document.getElementById('nav-logout-btn');
const searchBarContainer = document.querySelector('.search-bar');

const mainNavbar = document.getElementById('main-navbar');
const heroSection = document.querySelector('.hero');

// Auth State
const isLoggedIn = localStorage.getItem('fpl_loggedIn') === 'true';

// Navbar updates
if (isLoggedIn) {
    if(mainNavbar) mainNavbar.style.display = 'flex';
    if(navSignupLink) navSignupLink.style.display = 'none';
    if(navLogoutBtn) navLogoutBtn.style.display = 'block';
    if(searchBarContainer) searchBarContainer.style.display = 'block';
    
    // Adjust hero padding if navbar is visible
    if(heroSection) heroSection.style.paddingTop = '120px';
} else {
    if(mainNavbar) mainNavbar.style.display = 'none';
    if(heroSection) heroSection.style.paddingTop = '60px';
}

if(navLogoutBtn) {
    navLogoutBtn.addEventListener('click', () => {
        localStorage.removeItem('fpl_loggedIn');
        window.location.reload();
    });
}

// Hero CTA
if(heroCtaBtn) {
    heroCtaBtn.addEventListener('click', () => {
        if (isLoggedIn) {
            document.getElementById('catalog').scrollIntoView({behavior: 'smooth'});
        } else {
            window.location.href = 'inscription.html';
        }
    });
}

// Render Products
function renderProducts(items) {
    productsGrid.innerHTML = '';
    
    if (!isLoggedIn) {
        if(searchBarContainer) searchBarContainer.style.display = 'none';
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 4rem 2rem; background: rgba(30, 41, 59, 0.5); border: 1px solid var(--border); border-radius: 12px;">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="color:var(--text-muted); margin-bottom:1rem;"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">Catalogue réservé aux membres</h3>
                <p style="color: var(--text-muted); margin-bottom: 2rem; max-width: 500px; margin-left: auto; margin-right: auto;">Inscrivez-vous gratuitement pour accéder à notre catalogue complet de plus de 5000 pièces et demander des devis instantanés.</p>
                <a href="inscription.html" style="display:inline-block; padding: 14px 28px; background: var(--accent); color: white; text-decoration: none; border-radius: 8px; font-weight: 600; transition: all 0.3s;">Créer mon compte</a>
            </div>
        `;
        return;
    }

    if (items.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color: var(--text-muted);">Aucune pièce trouvée pour cette recherche.</p>';
        return;
    }

    items.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img class="product-img" src="${product.img}" alt="${product.name}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'; " />
            <div class="product-img-fallback" style="display:none; height:220px; background:linear-gradient(45deg, #1e293b, #334155); align-items:center; justify-content:center; color:var(--text-muted); font-size:0.9rem;">
                <span>Image non disponible</span>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-buttons">
                    <button class="product-btn-whatsapp" onclick="sendProductWhatsApp(${product.id})">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                        WhatsApp
                    </button>
                    <button class="product-btn-devis" onclick="addToCart(${product.id})">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                        Ajouter au panier
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

// Search Functionality
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(term) || p.ref.toLowerCase().includes(term)
    );
    renderProducts(filtered);
});

// Cart Logic
window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.product.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ product, quantity: 1 });
    }
    
    updateCartUI();
    
    // Quick feedback animation
    if (cartBtn) {
        cartBtn.style.transform = 'scale(1.1)';
        cartBtn.style.borderColor = 'var(--accent)';
        setTimeout(() => {
            cartBtn.style.transform = 'scale(1)';
            cartBtn.style.borderColor = 'var(--border)';
        }, 200);
    }
}

// WhatsApp for a single product
window.sendProductWhatsApp = function(productId) {
    const product = products.find(p => p.id === productId);
    const phoneNumber = "33600000000";
    const message = `Bonjour Fouta Poids Lourds,%0A%0AJe suis intéressé par la pièce suivante :%0A%0A- ${product.name} (Réf: ${product.ref})%0A%0AMerci de me recontacter pour la disponibilité et le prix.`;
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}

window.removeFromCart = function(productId) {
    cart = cart.filter(item => item.product.id !== productId);
    updateCartUI();
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
    
    cartItemsContainer.innerHTML = '';
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Votre liste est vide. Ajoutez des pièces depuis le catalogue.</p>';
    } else {
        cart.forEach(item => {
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <div>
                    <strong>${item.product.name}</strong><br>
                    <small class="product-ref" style="font-size: 0.8rem; padding: 2px 6px;">${item.product.ref}</small>
                </div>
                <div style="display:flex; align-items:center; gap: 15px;">
                    <span style="font-weight:600;">x${item.quantity}</span>
                    <button style="background:transparent; border:1px solid #ef4444; color:#ef4444; padding:4px 8px; border-radius:4px; cursor:pointer; font-size:0.8rem;" onclick="removeFromCart(${item.product.id})">Retirer</button>
                </div>
            `;
            cartItemsContainer.appendChild(div);
        });
    }
}

// Modal Toggle
if (cartBtn) {
    cartBtn.addEventListener('click', () => cartModal.classList.add('active'));
}
if (closeModal) {
    closeModal.addEventListener('click', () => cartModal.classList.remove('active'));
}
window.addEventListener('click', (e) => {
    if (e.target === cartModal) cartModal.classList.remove('active');
});

// Send Order Handlers
function generateOrderText() {
    let message = "Bonjour Fouta Poids Lourds,%0A%0AJe souhaite obtenir un devis et connaitre la disponibilité pour les pièces suivantes :%0A%0A";
    cart.forEach(item => {
        message += `- ${item.product.name} (Réf: ${item.product.ref}) | Quantité: ${item.quantity}%0A`;
    });
    message += "%0AMerci de me recontacter.";
    return message;
}

sendWhatsappBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Votre liste de devis est vide !");
        return;
    }
    // Numéro fictif pour l'exemple, à remplacer par le vrai numéro
    const phoneNumber = "33600000000"; 
    window.open(`https://wa.me/${phoneNumber}?text=${generateOrderText()}`, '_blank');
});

sendEmailBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Votre liste de devis est vide !");
        return;
    }
    const email = "contact@foutapoidslourds.com";
    const subject = "Demande de Devis - Pièces Détachées";
    window.open(`mailto:${email}?subject=${subject}&body=${generateOrderText()}`);
});

// Initial Render
renderProducts(products);
updateCartUI();
