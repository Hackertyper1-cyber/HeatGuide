// Injection of Original Configuration Layer Object directly into Tailwind execution context
tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            "colors": {
                "on-primary-fixed-variant": "#6e3900",
                "secondary-container": "#fcd400",
                "on-surface-variant": "#564334",
                "on-secondary-container": "#6e5c00",
                "on-error-container": "#93000a",
                "surface-variant": "#e4e2e1",
                "background": "#fbf9f8",
                "on-tertiary": "#ffffff",
                "surface-container-highest": "#e4e2e1",
                "primary-fixed": "#ffdcc3",
                "error-container": "#ffdad6",
                "primary": "#904d00",
                "surface-dim": "#dcd9d9",
                "on-tertiary-fixed-variant": "#872000",
                "on-secondary-fixed": "#221b00",
                "surface-container-low": "#f6f3f2",
                "on-primary-fixed": "#2f1500",
                "on-tertiary-container": "#791c00",
                "surface-tint": "#904d00",
                "outline": "#897362",
                "surface-container-high": "#eae8e7",
                "on-tertiary-fixed": "#3b0900",
                "on-secondary-fixed-variant": "#544600",
                "secondary": "#705d00",
                "surface-bright": "#fbf9f8",
                "on-secondary": "#ffffff",
                "secondary-fixed": "#ffe16d",
                "surface-container": "#f0eded",
                "on-background": "#1b1c1c",
                "inverse-on-surface": "#f3f0f0",
                "error": "#ba1a1a",
                "on-error": "#ffffff",
                "inverse-surface": "#303030",
                "tertiary-fixed-dim": "#ffb5a0",
                "tertiary-container": "#ff8968",
                "on-primary": "#ffffff",
                "tertiary": "#b12d00",
                "surface-container-lowest": "#ffffff",
                "tertiary-fixed": "#ffdbd1",
                "surface": "#fbf9f8",
                "on-surface": "#1b1c1c",
                "inverse-primary": "#ffb77d",
                "on-primary-container": "#623200",
                "primary-fixed-dim": "#ffb77d",
                "secondary-fixed-dim": "#e9c400",
                "primary-container": "#ff8c00",
                "outline-variant": "#ddc1ae"
            },
            "borderRadius": {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
            "spacing": {
                "xs": "4px",
                "base": "8px",
                "container-max": "1200px",
                "sm": "12px",
                "lg": "24px",
                "xl": "32px",
                "md": "16px",
                "gutter": "16px"
            },
            "fontFamily": {
                "headline-lg-mobile": ["Plus Jakarta Sans"],
                "display-lg": ["Plus Jakarta Sans"],
                "label-md": ["Inter"],
                "body-lg": ["Inter"],
                "headline-lg": ["Plus Jakarta Sans"],
                "headline-md": ["Plus Jakarta Sans"],
                "label-sm": ["Inter"],
                "body-md": ["Inter"]
            },
            "fontSize": {
                "headline-lg-mobile": ["28px", {"lineHeight": "36px", "fontWeight": "700"}],
                "display-lg": ["40px", {"lineHeight": "48px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                "label-md": ["14px", {"lineHeight": "20px", "letterSpacing": "0.01em", "fontWeight": "600"}],
                "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                "headline-lg": ["32px", {"lineHeight": "40px", "fontWeight": "700"}],
                "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "600"}],
                "label-sm": ["12px", {"lineHeight": "16px", "fontWeight": "500"}],
                "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}]
            }
        },
    },
};

// Localized Clean Stock Food Database Engine (Strictly food photos)
const foodDatabase = [
    {
        name: "Chicken",
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80",
        reheat: "To preserve crispy skin texture and prevent rubbery chicken, avoid microwave use. Place chicken onto a wire rack inside a baking pan in a preheated oven or air fryer at 375°F (190°C) for 8-10 minutes until sizzling.",
        cook: "Marinate chicken thoroughly with minced garlic, cracked black pepper, olive oil, and herbs. Roast completely inside a preheated oven chamber at 400°F (200°C) for 25-30 minutes, checking that the internal temperature reaches 165°F."
    },
    {
        name: "Jollof Rice",
        image: "https://images.unsplash.com/photo-1613292443284-8d10ef9383fe?auto=format&fit=crop&w=800&q=80",
        reheat: "Sprinkle 1-2 tablespoons of water or chicken stock over the rice grains to restore internal moisture. Cover the container loosely with a damp paper towel. Microwave on medium power for 2-3 minutes, stirring halfway through.",
        cook: "Sauté sliced onions and tomato paste blend in hot cooking oil until darkened. Stir in ground ginger, garlic, chili, and aromatic spices. Pour in rich broth, add washed long-grain rice inside, seal tightly with foil, and steam on minimal heat for 30 minutes."
    },
    {
        name: "Tea",
        image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=800&q=80",
        reheat: "Pour cold brewed tea into a saucepan and heat over low heat on the stovetop until simmering. If using a microwave, warm it on medium power for 1 minute in a microwave-safe mug to prevent scalding or flavor distortion.",
        cook: "Bring fresh filtered water to a boil (approximately 200°F/93°C for black tea, or 175°F/80°C for green tea). Pour directly over your tea bag or loose tea leaves inside a mug, and steep undisturbed for 3-5 minutes before straining."
    },
    {
        name: "Coffee",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
        reheat: "Avoid boiling leftover coffee as it triggers bitterness. Heat slowly on a stovetop over low flame parameters, or microwave at 60% power for 60-90 seconds. Stop immediately once steam rises.",
        cook: "Grind fresh coffee beans to a medium consistency. Place grounds into a drip filter or french press. Pour clean, near-boiling water (around 195°F–205°F) over the grounds uniformly and let brew for 4 complete minutes before serving."
    },
    {
        name: "Pizza",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
        reheat: "Place standard single slices flat down directly into a dry, heavy nonstick skillet pan over medium-high heat. Cover the pan completely with a lid for 2-3 minutes. This traps steam to melt the cheese while keeping the bottom crust crisp.",
        cook: "Roll classic yeast dough flat across a baking stone or sheet, glaze seasoned tomato passata smoothly, and distribute fresh high-moisture mozzarella cheese layers. Bake inside a scorching hot oven chamber at 450°F (230°C) for roughly 12-15 minutes."
    },
    {
        name: "Oat",
        image: "https://images.unsplash.com/photo-1517686469429-8faf88b9f7af?auto=format&fit=crop&w=800&q=80",
        reheat: "Oats thicken substantially when chilled. Mix in an additional 2-3 tablespoons of fresh milk or water. Microwave on high power settings for 1 minute, then stir thoroughly to regain a smooth, velvety porridge consistency.",
        cook: "Combine 1 cup of rolled oats with 2 cups of water or milk in a small pot over medium heat. Bring to a boil, then immediately turn down to a low simmer. Cook for 5 minutes, stirring frequently with a spatula until thick and creamy."
    }
];

// Primary Search Parser and Content Generator Engine
function executeSearch(query) {
    const resultsContainer = document.getElementById('search-results-dynamic');
    if (!query || query.trim() === "") return;

    // Advanced case-insensitive lookup
    const matchedFood = foodDatabase.find(food => 
        food.name.toLowerCase().includes(query.toLowerCase())
    );

    if (matchedFood) {
        resultsContainer.innerHTML = `
            <div class="bg-surface-container-lowest rounded-3xl overflow-hidden border border-outline-variant/20 shadow-lg transition-all">
                <div class="h-64 md:h-96 relative w-full">
                    <img class="w-full h-full object-cover" src="${matchedFood.image}" alt="${matchedFood.name}">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
                        <h3 class="text-white font-headline-lg text-4xl">${matchedFood.name}</h3>
                    </div>
                </div>
                
                <div class="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div class="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10">
                        <div class="flex items-center gap-3 mb-4 text-primary">
                            <span class="material-symbols-outlined font-bold text-3xl">microwave</span>
                            <h4 class="font-headline-md text-xl font-semibold">How to Reheat / Preheat</h4>
                        </div>
                        <p class="text-on-surface-variant font-body-md leading-relaxed">${matchedFood.reheat}</p>
                    </div>

                    <div class="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10">
                        <div class="flex items-center gap-3 mb-4 text-secondary">
                            <span class="material-symbols-outlined font-bold text-3xl">skillet</span>
                            <h4 class="font-headline-md text-xl font-semibold">How to Cook Fresh</h4>
                        </div>
                        <p class="text-on-surface-variant font-body-md leading-relaxed">${matchedFood.cook}</p>
                    </div>
                </div>
            </div>
        `;
    } else {
        resultsContainer.innerHTML = `
            <div class="bg-surface-container-lowest rounded-3xl overflow-hidden border border-outline-variant/20 p-8 text-center text-on-surface-variant">
                <span class="material-symbols-outlined text-error text-5xl mb-4">gpp_maybe</span>
                <p class="font-body-lg">Sorry, we couldn't find precise parameters matching "${query}". Try searching for Jollof Rice, Chicken, Tea, Coffee, Pizza, or Oat.</p>
            </div>
        `;
    }
}

// Segmented Control Tab Switcher Logic
function switchTab(mode) {
    const reheatBtn = document.getElementById('tab-reheat');
    const cookBtn = document.getElementById('tab-cook');
    
    if (mode === 'reheat') {
        reheatBtn.classList.add('bg-primary', 'text-on-primary', 'shadow-md');
        reheatBtn.classList.remove('text-on-surface-variant', 'hover:bg-surface-container-high');
        cookBtn.classList.remove('bg-primary', 'text-on-primary', 'shadow-md');
        cookBtn.classList.add('text-on-surface-variant', 'hover:bg-surface-container-high');
    } else {
        cookBtn.classList.add('bg-primary', 'text-on-primary', 'shadow-md');
        cookBtn.classList.remove('text-on-surface-variant', 'hover:bg-surface-container-high');
        reheatBtn.classList.remove('bg-primary', 'text-on-primary', 'shadow-md');
        reheatBtn.classList.add('text-on-surface-variant', 'hover:bg-surface-container-high');
    }
}

// Simple header background depth opacity modification scroll listener
window.addEventListener('scroll', () => {
    const nav = document.querySelector('header');
    if (window.scrollY > 20) {
        nav.classList.add('shadow-sm');
    } else {
        nav.classList.remove('shadow-sm');
    }
});

// Global Category / Grid Item Click Link Assist Helper
function quickSearch(foodName) {
    document.getElementById('nav-search-input').value = foodName;
    window.location.hash = 'search';
    executeSearch(foodName);
}

// App Router / Views Grouping Navigation Event Handling Engine
function handleRouting() {
    const hash = window.location.hash || '#home';
    const homeView = document.getElementById('home-view');
    const searchView = document.getElementById('search-view');
    
    // Desktop Nav Elements Update
    const desktopLinks = document.querySelectorAll('header nav a');
    desktopLinks.forEach(link => {
        link.classList.remove('text-primary', 'border-b-2', 'border-primary', 'pb-1');
        link.classList.add('text-on-surface-variant', 'hover:text-primary');
    });

    // Mobile Bottom Navigation Bar Tracking Accent Update
    const mobileLinks = document.querySelectorAll('nav.fixed a');
    mobileLinks.forEach(link => {
        link.classList.remove('bg-primary-container', 'text-on-primary-container', 'rounded-2xl', 'scale-95');
        link.classList.add('text-on-surface-variant');
    });

    if (hash === '#home') {
        homeView.classList.remove('hidden');
        searchView.classList.add('hidden');
        document.querySelector('header nav a[href="#home"]').classList.add('text-primary', 'border-b-2', 'border-primary', 'pb-1');
        document.querySelector('nav.fixed a[href="#home"]').classList.add('bg-primary-container', 'text-on-primary-container', 'rounded-2xl', 'scale-95');
        window.scrollTo(0, 0);
    } else if (hash === '#search') {
        homeView.classList.add('hidden');
        searchView.classList.remove('hidden');
        document.querySelector('header nav a[href="#search"]').classList.add('text-primary', 'border-b-2', 'border-primary', 'pb-1');
        document.querySelector('nav.fixed a[href="#search"]').classList.add('bg-primary-container', 'text-on-primary-container', 'rounded-2xl', 'scale-95');
        window.scrollTo(0, 0);
        
        // Auto run search visualization engine if values reside inside search input fields
        const navInputValue = document.getElementById('nav-search-input').value;
        if(navInputValue) executeSearch(navInputValue);
    } else if (hash === '#categories') {
        homeView.classList.remove('hidden');
        searchView.classList.add('hidden');
        document.querySelector('header nav a[href="#categories"]').classList.add('text-primary', 'border-b-2', 'border-primary', 'pb-1');
        document.querySelector('nav.fixed a[href="#categories"]').classList.add('bg-primary-container', 'text-on-primary-container', 'rounded-2xl', 'scale-95');
        const catSection = document.getElementById('categories-section');
        if(catSection) catSection.scrollIntoView({ behavior: 'smooth' });
    } else if (hash === '#favorites') {
        document.querySelector('nav.fixed a[href="#favorites"]').classList.add('bg-primary-container', 'text-on-primary-container', 'rounded-2xl', 'scale-95');
    }
}

// Bind Event Listeners Setup Initialization Block
document.addEventListener('DOMContentLoaded', () => {
    const navInput = document.getElementById('nav-search-input');
    const homeInput = document.getElementById('home-search-input');
    const homeBtn = document.getElementById('home-search-btn');

    // Centralized Search pipeline routing trigger execution flow
    const triggerSearchPipeline = (searchTerm) => {
        if(searchTerm && searchTerm.trim() !== "") {
            navInput.value = searchTerm;
            homeInput.value = searchTerm;
            window.location.hash = 'search';
            executeSearch(searchTerm);
        }
    };

    // Header Nav Input bindings
    navInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') triggerSearchPipeline(navInput.value);
    });

    // Home Hero view input bindings
    homeBtn.addEventListener('click', () => triggerSearchPipeline(homeInput.value));
    homeInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') triggerSearchPipeline(homeInput.value);
    });

    // System Startup Initial Router Processing
    handleRouting();
});

window.addEventListener('hashchange', handleRouting);