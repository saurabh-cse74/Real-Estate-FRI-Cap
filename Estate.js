// Replace this with your actual FRI Capitals backend API endpoint
const API_URL = 'https://api.fricapitals.com/v1/properties'; 

// Fallback mock data in case the API is offline during development
const mockPropertyData = [
    { 
        id: 1, 
        title: 'Premium High-Rise Apartment', 
        price: '₹ 2.5 Cr', 
        location: 'Sector 150, Noida, UP', 
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
        beds: 4,
        baths: 4,
        sqft: '3,200',
        description: 'Ultra-luxury smart apartment with panoramic views, world-class amenities, and private elevator access.'
    },
    { 
        id: 2, 
        title: 'Independent Luxury Villa', 
        price: '₹ 3.8 Cr', 
        location: 'Raj Nagar Extension, Ghaziabad, UP', 
        image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=600&q=80',
        beds: 5,
        baths: 6,
        sqft: '5,500',
        description: 'Sprawling independent villa featuring a private garden, modern architecture, and premium security in a gated community.'
    },
    { 
        id: 3, 
        title: 'Premium Residential Complex', 
        price: '₹ 4.5 Cr', 
        location: 'Gomti Nagar, Lucknow, UP', 
        image: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=600&q=80',
        beds: 12,
        baths: 12,
        sqft: '10,000',
        description: 'Fully leased multi-family residential property situated in Lucknow\'s most premium hub, yielding strong annual cash flows.'
    },
    { 
        id: 4, 
        title: 'Heritage View Estate', 
        price: '₹ 3.1 Cr', 
        location: 'Cantonment, Varanasi, UP', 
        image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80',
        beds: 6,
        baths: 5,
        sqft: '4,800',
        description: 'A beautiful blend of heritage architecture and modern luxury, located in the serene cantonment area with lush green surroundings.'
    },
    {
        id: 12,
        title: 'Classic City Residence',
        price: '₹ 55,000 / month',
        location: 'Lanka, Varanasi, UP',
        image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=600&q=80',
        beds: 3,
        baths: 2,
        sqft: '1,450',
        description: 'Spacious flat in the heart of Lanka with modern amenities and quick access to local markets and schools.'
    },
    {
        id: 13,
        title: 'Suburban Villa Near Banaras Hindu University',
        price: '₹ 65,000 / month',
        location: 'BH U Road, Varanasi, UP',
        image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80',
        beds: 4,
        baths: 4,
        sqft: '2,200',
        description: 'Luxury villa just outside the city core, offering a tranquil setting near BHU with greenery and premium comfort.'
    },
    { 
        id: 5, 
        title: 'Modern Duplex Penthouse', 
        price: '₹ 1.9 Cr', 
        location: 'Pallavpuram, Meerut, UP', 
        image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=600&q=80',
        beds: 4,
        baths: 4,
        sqft: '2,800',
        description: 'Contemporary duplex penthouse offering spacious terraces, high-end interiors, and excellent connectivity to major expressways.'
    },
    { 
        id: 6, 
        title: 'Golf Course Facing Mansion', 
        price: '₹ 5.2 Cr', 
        location: 'Sector 128, Noida, UP', 
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
        beds: 6,
        baths: 6,
        sqft: '7,200',
        description: 'Exquisite mansion with direct views of an 18-hole golf course, private pool, and imported marble flooring.'
    },
    { 
        id: 7, 
        title: 'Premium Smart Apartment', 
        price: '₹ 1.8 Cr', 
        location: 'Indirapuram, Ghaziabad, UP', 
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80',
        beds: 3,
        baths: 3,
        sqft: '2,100',
        description: 'Fully automated smart home with premium woodwork, close to shopping malls and upcoming metro stations.'
    },
    { 
        id: 8, 
        title: 'City Center Penthouse', 
        price: '₹ 3.5 Cr', 
        location: 'Hazratganj, Lucknow, UP', 
        image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
        beds: 4,
        baths: 5,
        sqft: '4,000',
        description: 'Exclusive penthouse located in the heart of Lucknow. Features a private terrace garden and high-end security.'
    },
    { 
        id: 9, 
        title: 'River View Luxury Flat', 
        price: '₹ 2.2 Cr', 
        location: 'Lanka, Varanasi, UP', 
        image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=600&q=80',
        beds: 3,
        baths: 3,
        sqft: '2,400',
        description: 'Premium apartment near the university with serene river views and world-class clubhouse amenities.'
    },
    { 
        id: 10, 
        title: 'Elite Independent Floor', 
        price: '₹ 1.5 Cr', 
        location: 'Defense Colony, Meerut, UP', 
        image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=600&q=80',
        beds: 3,
        baths: 3,
        sqft: '1,800',
        description: 'Vastu-compliant independent floor in a highly secure, elite neighborhood with easy access to city centers.'
    }
];

// Mock data for Capital Markets
const mockMarketData = [
    { id: 1, title: 'Equities', description: 'Invest in shares of publicly traded companies to build long-term wealth through capital appreciation and dividends.', icon: '📈', risk: 'Moderate to High', instruments: 'Stocks, ETFs, Mutual Funds', detailedInfo: 'Our equities division leverages deep industry research to identify undervalued companies with strong growth potential. We actively manage portfolios to maximize risk-adjusted returns and ensure long-term stability.' },
    { id: 2, title: 'Fixed Income', description: 'Government and corporate bonds providing steady, predictable returns to preserve capital and generate reliable yield.', icon: '🏦', risk: 'Low to Moderate', instruments: 'Treasury Bonds, Corporate Bonds, CDs', detailedInfo: 'Fixed income strategies at FRI Capitals focus on capital preservation and steady cash flow. We construct diversified bond portfolios resilient to interest rate fluctuations and inflation.' },
    { id: 3, title: 'Private Equity', description: 'Direct investment into private companies with high growth potential, offering exclusive access to pre-IPO opportunities.', icon: '🤝', risk: 'High', instruments: 'Venture Capital, Buyouts, Growth Capital', detailedInfo: 'Gain access to exclusive, pre-IPO opportunities. We partner with visionary founders and established enterprises to drive operational improvements and exceptional value creation.' },
    { id: 4, title: 'Derivatives', description: 'Advanced financial contracts for strategic hedging and speculation, utilizing leverage to maximize potential market movements.', icon: '🔄', risk: 'Very High', instruments: 'Options, Futures, Swaps', detailedInfo: 'Designed for sophisticated investors, our derivatives desk employs advanced quantitative models for strategic hedging and yield enhancement in highly volatile markets.' }
];

let allProperties = [];

// Initialize application once the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    fetchProperties();
    renderMarkets();

    // Event Listeners for AI Search
    document.getElementById('ai-search-input').addEventListener('input', performAiSearch);
    document.getElementById('ai-beds-filter').addEventListener('change', performAiSearch);
});

/**
 * Fetches property data from the API and passes it to the rendering function.
 */
async function fetchProperties() {
    const container = document.getElementById('property-container');

    try {
        // --- REAL API CALL (Uncomment when your backend is ready) ---
        // const response = await fetch(API_URL);
        // if (!response.ok) throw new Error('Network response was not ok');
        // const properties = await response.json();
        
        // --- SIMULATED API CALL (For immediate testing) ---
        const properties = await new Promise((resolve) => {
            setTimeout(() => resolve(mockPropertyData), 1000); // 1 second artificial delay
        });

        allProperties = properties;
        filterByCity('All');

    } catch (error) {
        console.error("Error fetching properties from FRI Capitals API:", error);
        container.innerHTML = `
            <div class="error">
                <h3>Oops! Something went wrong.</h3>
                <p>We are unable to load the properties at this time. Please try again later.</p>
            </div>
        `;
    }
}

/**
 * Dynamically generates HTML for each property and injects it into the DOM.
 */
function renderProperties(properties, container) {
    // Clear out the loading spinner
    container.innerHTML = ''; 

    properties.forEach(property => {
        // Create an empty div element for the card
        const card = document.createElement('div');
        card.className = 'property-card';

        // Using template literals to map API JSON properties to HTML
        card.innerHTML = `
            <img src="${property.image}" alt="${property.title}" class="property-image" loading="lazy">
            <div class="property-info">
                <div class="property-price">${property.price}</div>
                <h3 class="property-title">${property.title}</h3>
                <p class="property-location">📍 ${property.location}</p>
                <div class="property-specs">
                    <span>🛏️ ${property.beds} Beds</span>
                    <span>🛁 ${property.baths} Baths</span>
                    <span>📐 ${property.sqft} SqFt</span>
                </div>
                <p class="property-desc">${property.description}</p>
                <a href="#property-${property.id}" class="btn">View Details</a>
            </div>
        `;

        // Append the constructed card to our grid container
        container.appendChild(card);
    });
}

/**
 * Dynamically generates HTML for capital market offerings and injects it into the DOM.
 */
function renderMarkets() {
    const container = document.getElementById('market-container');
    container.innerHTML = ''; // Clear container

    mockMarketData.forEach(market => {
        const card = document.createElement('div');
        card.className = 'market-card';

        card.innerHTML = `
            <div class="market-icon">${market.icon}</div>
            <h3 class="property-title">${market.title}</h3>
            <p class="market-desc">${market.description}</p>
            <div class="market-details">
                <p><strong>Risk Profile:</strong> ${market.risk}</p>
                <p><strong>Key Instruments:</strong> ${market.instruments}</p>
            </div>
            <button onclick="openMarketModal(${market.id})" class="btn">Learn More</button>
        `;

        container.appendChild(card);
    });
}

/**
 * Opens the modal with detailed information about a specific capital market.
 */
function openMarketModal(id) {
    const market = mockMarketData.find(m => m.id === id);
    if (!market) return;
    
    document.getElementById('modal-title').textContent = market.title;
    document.getElementById('modal-body').innerHTML = `
        <div class="market-icon" style="font-size: 4rem; margin-bottom: 1rem;">${market.icon}</div>
        <p><strong>Risk Profile:</strong> ${market.risk}</p>
        <p><strong>Key Instruments:</strong> ${market.instruments}</p>
        <p style="margin-top: 1.5rem; text-align: left;">${market.detailedInfo}</p>
    `;
    
    document.getElementById('market-modal').style.display = 'flex';
}

/**
 * Closes the capital market modal.
 */
function closeMarketModal() {
    document.getElementById('market-modal').style.display = 'none';
}

/**
 * Opens the consultation modal for WhatsApp expert advice.
 */
function openConsultationModal(event) {
    if (event) event.preventDefault();
    document.getElementById('consultation-modal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

/**
 * Closes the consultation modal.
 */
function closeConsultationModal() {
    document.getElementById('consultation-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close the modal when the user clicks anywhere outside of the modal content
window.onclick = function(event) {
    const marketModal = document.getElementById('market-modal');
    const consultationModal = document.getElementById('consultation-modal');

    if (event.target === marketModal) {
        marketModal.style.display = 'none';
    }

    if (event.target === consultationModal) {
        consultationModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
};

/**
 * Switches between Real Estate and Capital Markets tabs.
 * @param {string} tabId - The ID of the section to show ('properties' or 'markets')
 */
function switchTab(tabId) {
    // 1. Reset and Apply Button Styles
    document.getElementById('btn-properties').classList.remove('active');
    document.getElementById('btn-markets').classList.remove('active');
    document.getElementById(`btn-${tabId}`).classList.add('active');

    // 2. Hide all sections, then show the selected one
    document.getElementById('properties').style.display = 'none';
    document.getElementById('markets').style.display = 'none';
    
    document.getElementById(tabId).style.display = 'block';
}

/**
 * Opens the AI Search Modal.
 */
function openSearchModal() {
    document.getElementById('ai-search-modal').style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

/**
 * Opens the consultation modal for WhatsApp contact and advice.
 */
function openConsultationModal(event) {
    if (event) event.preventDefault();
    document.getElementById('consultation-modal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

/**
 * Closes the consultation modal.
 */
function closeConsultationModal() {
    document.getElementById('consultation-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

/**
 * Closes the AI Search Modal.
 */
function closeSearchModal() {
    document.getElementById('ai-search-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

/**
 * Filters the properties by the selected city folder/tab
 * @param {string} city - The city to filter by
 */
function filterByCity(city) {
    // Update UI active state on buttons
    const buttons = document.querySelectorAll('.city-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent === city || (city === 'All' && btn.textContent === 'All Cities')) {
            btn.classList.add('active');
        }
    });

    const container = document.getElementById('property-container');
    const priceBanner = document.getElementById('price-banner');
    const startingPrices = {
        All: 'Flats start from ₹40K in Varanasi and vary by city and locality for Noida, Ghaziabad, Lucknow, and Meerut.',
        Noida: 'Noida listings start from premium prices and vary by location. Luxury flats typically begin above ₹1.8 Cr.',
        Ghaziabad: 'Ghaziabad listings start from ₹1.5 Cr for prime locations, with rental-style flats from higher monthly rates.',
        Lucknow: 'Lucknow listings start from ₹55K/month in central areas and move higher for premium estates.',
        Varanasi: 'Varanasi flats start from ₹40K/month for city and Ganga-adjacent locations.',
        Meerut: 'Meerut listings start from ₹1.5 Cr in elite suburbs and vary by location.'
    };

    if (priceBanner) {
        priceBanner.textContent = startingPrices[city] || startingPrices.All;
    }

    if (city === 'All') {
        renderProperties(allProperties, container);
    } else {
        const filtered = allProperties.filter(p => p.location.includes(city));
        renderProperties(filtered, container);
    }
}

/**
 * Performs a multi-factor search on properties and renders the results in the modal.
 */
function performAiSearch() {
    const searchTerm = document.getElementById('ai-search-input').value.toLowerCase().trim();
    const minBeds = parseInt(document.getElementById('ai-beds-filter').value, 10);
    const resultsContainer = document.getElementById('ai-results-container');

    const filteredProperties = mockPropertyData.filter(property => {
        // 1. Bed Filter
        const bedsMatch = property.beds >= minBeds;

        // 2. Search Term Filter (checks title, location, and description)
        let searchMatch = true;
        if (searchTerm) {
            const searchCorpus = `${property.title} ${property.location} ${property.description}`.toLowerCase();
            searchMatch = searchCorpus.includes(searchTerm);
        }

        return bedsMatch && searchMatch;
    });

    // Render the results
    resultsContainer.innerHTML = ''; // Clear previous results

    if (filteredProperties.length === 0) {
        resultsContainer.innerHTML = `<p class="ai-placeholder">No properties match your criteria.</p>`;
        return;
    }

    // We can reuse the renderProperties function, but target the new container
    renderProperties(filteredProperties, resultsContainer);
}

/**
 * Initializes Google Identity Services (Sign-In)
 */
function initGoogleAuth() {
    if (typeof google === 'undefined') {
        setTimeout(initGoogleAuth, 100);
        return;
    }
    
    google.accounts.id.initialize({
        // IMPORTANT: Replace this with your actual Google Client ID
        client_id: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com',
        callback: handleCredentialResponse
    });
    
    renderAuthUI();
}

/**
 * Handles the JWT credential response from Google login
 */
function handleCredentialResponse(response) {
    // Decode the JWT to extract user information robustly
    const base64Url = response.credential.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(c => {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    
    const payload = JSON.parse(jsonPayload);
    
    // Set user state
    currentUser = {
        name: payload.name,
        picture: payload.picture,
        email: payload.email
    };
    
    // --- API INTEGRATION POINT ---
    // Send the response.credential (JWT) to your backend API to securely authenticate:
    /*
    fetch('https://api.fricapitals.com/v1/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: response.credential })
    })
    .then(res => res.json())
    .then(data => console.log('Successfully authenticated with backend:', data))
    .catch(error => console.error('Authentication error:', error));
    */

    renderAuthUI();
}

/**
 * Handles user logout
 */
function handleLogout() {
    google.accounts.id.disableAutoSelect();
    currentUser = null;
    renderAuthUI();
    
    // --- API INTEGRATION POINT ---
    // Optional: If your backend relies on server-side session management
    // fetch('https://api.fricapitals.com/v1/auth/logout', { method: 'POST' });
}

/**
 * Renders the Authentication UI (Login button or User Profile)
 */
function renderAuthUI() {
    const container = document.getElementById('auth-container');
    if (!container) return;

    if (currentUser) {
        container.innerHTML = `
            <div class="user-profile">
                <img src="${currentUser.picture}" alt="Profile" class="profile-pic">
                <span class="user-name">${currentUser.name}</span>
                <button onclick="handleLogout()" class="logout-btn">Logout</button>
            </div>
        `;
    } else {
        container.innerHTML = '';
        google.accounts.id.renderButton(
            container,
            { theme: 'outline', size: 'medium' }
        );
    }
}
