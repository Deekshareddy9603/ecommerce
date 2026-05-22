const fs = require('fs');

const originalDash = fs.readFileSync('user-dashboard.html', 'utf8');

// Function to replace active state in sidebar
function updateSidebarActive(html, activeFile) {
    const navItems = [
        { href: 'user-dashboard.html' },
        { href: 'user-orders.html' },
        { href: 'user-wishlist.html' },
        { href: 'user-rewards.html' },
        { href: 'user-payments.html' },
        { href: 'user-settings.html' }
    ];

    let newHtml = html;
    newHtml = newHtml.replace('<a href="user-dashboard.html" class="nav-item active">', '<a href="user-dashboard.html" class="nav-item ">');
    
    newHtml = newHtml.replace('<a href="' + activeFile + '" class="nav-item ">', '<a href="' + activeFile + '" class="nav-item active">');
    
    return newHtml;
}

const pages = [
  { file: 'user-orders.html', 
    content: `
            <div class="flex items-center gap-3 mb-2">
                <i class="fas fa-box-open text-2xl text-slate-800"></i>
                <h1 class="text-3xl font-black text-slate-900 tracking-tight">My Orders</h1>
            </div>
            <p class="text-sm text-slate-500 mb-8">Track, return, or buy items again from your past purchases.</p>
            
            <div class="panel-card mt-6 border-0 p-0 shadow-lg shadow-slate-200">
                <!-- Order 1 -->
                <div class="rounded-xl overflow-hidden mb-6">
                    <div class="bg-slate-50 border-b border-slate-200 px-6 py-4 flex flex-wrap justify-between items-center text-sm">
                        <div class="flex gap-8">
                            <div>
                                <p class="text-[11px] font-bold text-slate-500 uppercase">Order Placed</p>
                                <p class="font-semibold text-slate-800">March 22, 2026</p>
                            </div>
                            <div>
                                <p class="text-[11px] font-bold text-slate-500 uppercase">Total</p>
                                <p class="font-semibold text-slate-800">$145.00</p>
                            </div>
                            <div>
                                <p class="text-[11px] font-bold text-slate-500 uppercase">Ship To</p>
                                <p class="font-semibold text-blue-600 hover:underline cursor-pointer">John Customer <i class="fas fa-chevron-down text-[10px] ml-1"></i></p>
                            </div>
                        </div>
                        <div class="text-right mt-2 md:mt-0">
                            <p class="text-[11px] font-bold text-slate-500 uppercase">Order # 8493</p>
                            <div class="flex gap-3 text-blue-600 font-bold text-xs mt-1">
                                <a href="#" class="hover:underline">View Details</a>
                                <span class="text-slate-300">|</span>
                                <a href="#" class="hover:underline">Invoice</a>
                            </div>
                        </div>
                    </div>
                    <div class="p-6 bg-white">
                        <h3 class="font-black text-lg text-emerald-600 mb-1">Arriving March 28</h3>
                        <p class="text-sm text-slate-600 mb-4">Package was dispatched from our facility in NY.</p>
                        
                        <div class="flex gap-6 items-center">
                            <div class="w-20 h-20 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 text-3xl shrink-0"><i class="fas fa-gamepad"></i></div>
                            <div class="flex-1">
                                <h4 class="font-bold text-slate-800">NexGen Console Wireless Controller</h4>
                                <p class="text-xs text-slate-500 mt-1">Color: Midnight Black</p>
                                <p class="text-xs text-slate-500">Qty: 1</p>
                                
                                <div class="mt-3 flex gap-3">
                                    <button class="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition-colors shadow">Track Package</button>
                                    <button class="px-4 py-2 bg-white text-slate-700 border border-slate-200 text-xs font-bold rounded-lg hover:bg-slate-50 transition-colors">Return Item</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    `
  },
  { file: 'user-wishlist.html', 
    content: `
            <div class="flex items-center gap-3 mb-2">
                <i class="fas fa-heart text-2xl text-slate-800"></i>
                <h1 class="text-3xl font-black text-slate-900 tracking-tight">My Wishlist</h1>
            </div>
            <p class="text-sm text-slate-500 mb-8">Items you've saved for later. Prices drop often, so keep watching!</p>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <!-- Product 1 -->
                <div class="panel-card flex flex-col items-center text-center group cursor-pointer border border-transparent hover:border-blue-200 hover:shadow-lg transition-all p-6">
                    <div class="w-full flex justify-end mb-2">
                        <button class="text-rose-500 hover:text-rose-600 transition-colors"><i class="fas fa-heart text-xl"></i></button>
                    </div>
                    <div class="w-32 h-32 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 text-4xl mb-4 group-hover:scale-105 transition-transform"><i class="fas fa-glasses"></i></div>
                    <h3 class="font-bold text-slate-900 text-sm mb-1">Vision Pro Shades</h3>
                    <div class="flex items-center gap-2 mb-4">
                        <span class="font-black text-lg text-slate-900">$85.00</span>
                        <span class="text-xs line-through text-slate-400">$120.00</span>
                    </div>
                    <button class="w-full py-2.5 bg-blue-600 text-white text-sm font-bold rounded-lg shadow-md shadow-blue-200 hover:bg-blue-700 transition-colors mt-auto">Add to Cart</button>
                </div>
                
                <!-- Product 2 -->
                <div class="panel-card flex flex-col items-center text-center group cursor-pointer border border-transparent hover:border-blue-200 hover:shadow-lg transition-all p-6">
                    <div class="w-full flex justify-end mb-2">
                        <button class="text-rose-500 hover:text-rose-600 transition-colors"><i class="fas fa-heart text-xl"></i></button>
                    </div>
                    <div class="w-32 h-32 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 text-4xl mb-4 group-hover:scale-105 transition-transform"><i class="fas fa-headphones"></i></div>
                    <h3 class="font-bold text-slate-900 text-sm mb-1">Studio Noise Cancelers</h3>
                    <div class="flex items-center gap-2 mb-4">
                        <span class="font-black text-lg text-slate-900">$299.00</span>
                    </div>
                    <button class="w-full py-2.5 bg-slate-900 text-white text-sm font-bold rounded-lg shadow-md hover:bg-slate-800 transition-colors mt-auto">Add to Cart</button>
                </div>
            </div>
    `
  },
  { file: 'user-rewards.html', 
    content: `
            <div class="flex items-center gap-3 mb-2">
                <i class="fas fa-star text-2xl text-slate-800"></i>
                <h1 class="text-3xl font-black text-slate-900 tracking-tight">Reward Points</h1>
            </div>
            <p class="text-sm text-slate-500 mb-8">Earn points on every purchase and redeem them for exclusive discounts.</p>
            
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div class="lg:col-span-1">
                    <div class="panel-card bg-gradient-to-br from-indigo-900 to-indigo-800 text-white border-0 shadow-xl shadow-indigo-200 text-center">
                        <i class="fas fa-crown text-amber-400 text-4xl mb-3"></i>
                        <h3 class="text-xs font-bold uppercase tracking-wider text-indigo-300">VIP Gold Tier</h3>
                        <h2 class="text-5xl font-black my-4">2,450</h2>
                        <p class="text-sm text-indigo-200 mb-6">Available Points</p>
                        
                        <div class="w-full bg-indigo-950 rounded-full h-2 mb-2">
                            <div class="bg-amber-400 h-2 rounded-full" style="width: 75%"></div>
                        </div>
                        <p class="text-[10px] text-indigo-300">550 points away from Platinum</p>
                    </div>
                </div>
                
                <div class="lg:col-span-2 space-y-4">
                    <h3 class="font-bold text-slate-800">Recent Activity</h3>
                    <div class="panel-card p-0 overflow-hidden">
                        <div class="flex items-center justify-between p-4 border-b border-slate-100">
                            <div class="flex items-center gap-4">
                                <div class="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600"><i class="fas fa-plus"></i></div>
                                <div>
                                    <h4 class="font-bold text-sm text-slate-900">Purchase #8401</h4>
                                    <p class="text-[11px] text-slate-500">March 14, 2026</p>
                                </div>
                            </div>
                            <span class="font-black text-emerald-600">+450 pts</span>
                        </div>
                        <div class="flex items-center justify-between p-4 border-b border-slate-100">
                            <div class="flex items-center gap-4">
                                <div class="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-600"><i class="fas fa-minus"></i></div>
                                <div>
                                    <h4 class="font-bold text-sm text-slate-900">Redeemed $10 Off Coupon</h4>
                                    <p class="text-[11px] text-slate-500">February 1, 2026</p>
                                </div>
                            </div>
                            <span class="font-black text-rose-600">-1000 pts</span>
                        </div>
                    </div>
                </div>
            </div>
    `
  },
  { file: 'user-payments.html', 
    content: `
            <div class="flex items-center gap-3 mb-2">
                <i class="fas fa-credit-card text-2xl text-slate-800"></i>
                <h1 class="text-3xl font-black text-slate-900 tracking-tight">Payment Methods</h1>
            </div>
            <p class="text-sm text-slate-500 mb-8">Manage your saved cards, billing addresses, and digital wallets.</p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Card 1 -->
                <div class="panel-card bg-gradient-to-br from-slate-900 to-slate-800 border-0 text-white p-6 relative overflow-hidden group">
                    <div class="absolute -right-10 -bottom-10 opacity-10">
                        <i class="fab fa-cc-visa text-9xl"></i>
                    </div>
                    <div class="flex justify-between items-start mb-8 relative z-10">
                        <i class="fab fa-cc-visa text-4xl text-white"></i>
                        <span class="px-2 py-1 bg-white bg-opacity-20 text-white text-[10px] font-bold rounded">Default</span>
                    </div>
                    <div class="relative z-10">
                        <p class="font-mono text-lg tracking-widest mb-2">**** **** **** 4242</p>
                        <div class="flex justify-between items-end text-sm">
                            <div>
                                <p class="text-[10px] uppercase text-slate-400 font-bold">Card Holder</p>
                                <p class="font-semibold">John Customer</p>
                            </div>
                            <div>
                                <p class="text-[10px] uppercase text-slate-400 font-bold">Expires</p>
                                <p class="font-semibold">12/28</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Add New -->
                <div class="panel-card border-2 border-dashed border-slate-200 flex flex-col justify-center items-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors group">
                    <div class="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 text-xl mb-3 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors"><i class="fas fa-plus"></i></div>
                    <h3 class="font-bold text-slate-800">Add New Payment Method</h3>
                    <p class="text-[11px] text-slate-500 mt-1">Credit, Debit, or PayPal</p>
                </div>
            </div>
    `
  },
  { file: 'user-settings.html', 
    content: `
            <div class="flex items-center gap-3 mb-2">
                <i class="fas fa-user-cog text-2xl text-slate-800"></i>
                <h1 class="text-3xl font-black text-slate-900 tracking-tight">Settings & Privacy</h1>
            </div>
            <p class="text-sm text-slate-500 mb-8">Update your personal details, secure your account, and manage your data.</p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Profile Settings -->
                <div class="panel-card">
                    <h3 class="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4">Personal Information</h3>
                    <div class="space-y-4">
                        <div>
                            <label class="block text-[11px] font-bold text-slate-500 uppercase mb-1">Full Name</label>
                            <input type="text" value="John Customer" class="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-blue-500 transition-colors">
                        </div>
                        <div>
                            <label class="block text-[11px] font-bold text-slate-500 uppercase mb-1">Email Address</label>
                            <input type="email" value="john.doe@example.com" class="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-blue-500 transition-colors">
                        </div>
                        <div>
                            <label class="block text-[11px] font-bold text-slate-500 uppercase mb-1">Phone Number</label>
                            <input type="tel" value="+1 (555) 000-0000" class="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-blue-500 transition-colors">
                        </div>
                        <button class="w-full bg-slate-900 text-white font-bold text-sm py-2.5 rounded-lg hover:bg-slate-800 transition-colors mt-2">Update Profile</button>
                    </div>
                </div>

                <!-- Security & Privacy -->
                <div class="panel-card">
                    <h3 class="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4">Security</h3>
                    <div class="space-y-4">
                        <div class="flex items-center justify-between">
                            <div>
                                <h4 class="font-bold text-sm text-slate-800">Two-Factor Authentication</h4>
                                <p class="text-xs text-slate-500">Adds an extra layer of security</p>
                            </div>
                            <button class="border border-slate-200 text-slate-600 text-[11px] font-bold px-3 py-1.5 rounded-lg hover:bg-slate-50">Enable</button>
                        </div>
                        <div class="flex items-center justify-between">
                            <div>
                                <h4 class="font-bold text-sm text-slate-800">Password</h4>
                                <p class="text-xs text-slate-500">Last changed 3 months ago</p>
                            </div>
                            <button class="border border-slate-200 text-slate-600 text-[11px] font-bold px-3 py-1.5 rounded-lg hover:bg-slate-50">Change</button>
                        </div>
                    </div>

                    <h3 class="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4 mt-6">Privacy</h3>
                    <div class="space-y-3">
                        <div class="flex items-center justify-between">
                            <div>
                                <h4 class="font-bold text-sm text-slate-800">Data Sharing</h4>
                                <p class="text-[11px] text-slate-500">Share analytics with partners</p>
                            </div>
                            <div class="w-10 h-5 bg-blue-500 rounded-full relative cursor-pointer hover:bg-blue-600 transition-colors">
                                <div class="w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5 shadow"></div>
                            </div>
                        </div>
                        <div class="flex items-center justify-between pt-2">
                            <span class="text-[11px] font-bold text-rose-500 cursor-pointer hover:underline">Delete Account</span>
                        </div>
                    </div>
                </div>
            </div>
    `
  }
];

const splitStart = '<div class="p-8 max-w-7xl mx-auto">';
const splitParts = originalDash.split(splitStart);
const prefix = splitParts[0] + splitStart;
const suffixHtml = splitParts[1];
const suffixParts = suffixHtml.split('</main>');
let suffix = '';
for(let i=1; i<suffixParts.length; i++) {
    suffix += '</main>' + suffixParts[i];
}

pages.forEach(page => {
    let newContent = '\n' + page.content + '\n        </div>\n    ';
    let finalHtml = prefix + newContent + suffix;
    finalHtml = updateSidebarActive(finalHtml, page.file);
    
    fs.writeFileSync(page.file, finalHtml);
    console.log('Successfully wrote ' + page.file);
});
