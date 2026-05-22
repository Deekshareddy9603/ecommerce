document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar selection animation
    const navLinks = document.querySelectorAll('.nav-links a');
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

    // 2. Button redirection logic (as requested)
    // All buttons redirect to 404 UNLESS they are specifically sign-in or dashboard related
    const buttons = document.querySelectorAll('button, .btn');
    
    buttons.forEach(btn => {
        // Exclude sign-in and dashboard related links/buttons
        const link = btn.getAttribute('href') || (btn.closest('a') ? btn.closest('a').getAttribute('href') : null);
        
        if (link && !link.includes('signin.html') && !link.includes('signup.html') && !link.includes('dashboard.html') && !link.includes('index.html') && !link.includes('about.html') && !link.includes('products.html') && !link.includes('service.html') && !link.includes('contact.html')) {
            // Already a proper navigation link
        } else if (btn.tagName === 'BUTTON' || (link && !link.includes('.html'))) {
            // Check if it's already a valid page link from the requirements
            const validPages = ['index.html', 'about.html', 'products.html', 'service.html', 'contact.html', 'signin.html', 'signup.html', 'dashboard.html'];
            const isPageLink = validPages.some(page => link && link.includes(page));
            
            if (!isPageLink) {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    window.location.href = '404.html';
                });
            }
        }
    });

    // 3. Mobile Navigation Toggle (Simple for mobile responsiveness)
    const mobileToggle = document.querySelector('.mobile-toggle');
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            document.querySelector('.nav-links').classList.toggle('active');
        });
    }

    // 4. Role Selection Logic for Dashboard
    const roleSelect = document.getElementById('role-select');
    const dashboardContent = document.getElementById('dashboard-view');
    
    if (roleSelect && dashboardContent) {
        roleSelect.addEventListener('change', (e) => {
            const role = e.target.value;
            updateDashboard(role);
        });
    }

    function updateDashboard(role) {
        if (role === 'admin') {
            dashboardContent.innerHTML = `
                <div class="card p-6 rounded-2xl shadow-lg mt-8 bg-blue-50 border border-blue-200">
                    <h2 class="text-2xl font-bold text-blue-800 mb-4">Admin Command Center</h2>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div class="p-4 bg-white rounded-xl shadow-sm border border-blue-100">
                            <h3 class="font-bold text-lg mb-2">Total Sales</h3>
                            <p class="text-3xl text-indigo-600">$45,280.00</p>
                        </div>
                        <div class="p-4 bg-white rounded-xl shadow-sm border border-blue-100">
                            <h3 class="font-bold text-lg mb-2">Active Users</h3>
                            <p class="text-3xl text-indigo-600">1,204</p>
                        </div>
                        <div class="p-4 bg-white rounded-xl shadow-sm border border-blue-100">
                            <h3 class="font-bold text-lg mb-2">Inventory Alerts</h3>
                            <p class="text-3xl text-rose-500">12 Low</p>
                        </div>
                    </div>
                </div>
            `;
        } else {
            dashboardContent.innerHTML = `
                <div class="card p-6 rounded-2xl shadow-lg mt-8 bg-emerald-50 border border-emerald-200">
                    <h2 class="text-2xl font-bold text-emerald-800 mb-4">Customer Dashboard</h2>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div class="p-4 bg-white rounded-xl shadow-sm border border-emerald-100">
                            <h3 class="font-bold text-lg mb-2">My Orders</h3>
                            <p class="text-3xl text-emerald-600">5 Recent</p>
                        </div>
                        <div class="p-4 bg-white rounded-xl shadow-sm border border-emerald-100">
                            <h3 class="font-bold text-lg mb-2">Reward Points</h3>
                            <p class="text-3xl text-emerald-600">1,250 PTS</p>
                        </div>
                        <div class="p-4 bg-white rounded-xl shadow-sm border border-emerald-100">
                            <h3 class="font-bold text-lg mb-2">Wishlist</h3>
                            <p class="text-3xl text-indigo-600">8 Items</p>
                        </div>
                    </div>
                </div>
            `;
        }
    }
});
