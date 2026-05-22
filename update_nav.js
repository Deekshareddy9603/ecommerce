const fs = require('fs');

const files = [
    'about.html',
    'products.html',
    'service.html',
    'contact.html',
    'cart.html',
    'checkout.html',
    'Admin Dashboard _ Stackly E-commerce.html',
    'privacy.html',
    'signin.html',
    'signup.html',
    'user-dashboard.html'
];

files.forEach(file => {
    if (!fs.existsSync(file)) return;
    let content = fs.readFileSync(file, 'utf8');

    // ONLY replace inside <nav> block
    const navMatch = content.match(/<nav>[\s\S]*?<\/nav>/);
    if (navMatch) {
        let navBlock = navMatch[0];
        
        // Remove Sign In from nav-links
        navBlock = navBlock.replace(/<li><a href="signin\.html".*?>Sign In<\/a><\/li>/, '');
        
        // Add nav-actions
        if (navBlock.includes('<div class="mobile-toggle">')) {
            navBlock = navBlock.replace(/<\/ul>\s*<div class="mobile-toggle">[\s\S]*?<\/div>/,
                `</ul>\n        <div class="nav-actions">\n            <a href="signin.html" class="nav-signin-btn">Sign In</a>\n            <div class="mobile-toggle">\n                <span></span><span></span><span></span>\n            </div>\n        </div>`);
        } else {
            navBlock = navBlock.replace(/<\/ul>\s*<\/nav>/,
                `</ul>\n        <div class="nav-actions">\n            <a href="signin.html" class="nav-signin-btn">Sign In</a>\n            <div class="mobile-toggle">\n                <span></span><span></span><span></span>\n            </div>\n        </div>\n    </nav>`);
        }
        
        content = content.replace(/<nav>[\s\S]*?<\/nav>/, navBlock);
        fs.writeFileSync(file, content);
        console.log('Fixed', file);
    }
});
