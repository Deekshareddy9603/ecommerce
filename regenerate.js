const fs = require('fs');

const originalDash = fs.readFileSync('dashboard.html', 'utf8');

// Function to replace active state in sidebar
function updateSidebarActive(html, activeVar) {
    const navItems = [
        { href: 'dashboard.html', id: 'active_dashboard' },
        { href: 'admin-orders.html', id: 'active_orders' },
        { href: 'admin-products.html', id: 'active_products' },
        { href: 'admin-customers.html', id: 'active_customers' },
        { href: 'admin-analytics.html', id: 'active_analytics' },
        { href: 'admin-invoices.html', id: 'active_invoices' },
        { href: 'admin-settings.html', id: 'active_settings' }
    ];

    let newHtml = html;
    newHtml = newHtml.replace('<a href="dashboard.html" class="nav-item active">', '<a href="dashboard.html" class="nav-item ">');
    
    const targetHref = navItems.find(n => n.id === activeVar).href;
    newHtml = newHtml.replace('<a href="' + targetHref + '" class="nav-item ">', '<a href="' + targetHref + '" class="nav-item active">');
    
    return newHtml;
}

const pages = [
  { file: 'admin-orders.html', var: 'active_orders', title: 'Order Management', 
    content: `
            <div class="flex items-center gap-3 mb-2">
                <i class="fas fa-box text-2xl text-slate-800"></i>
                <h1 class="text-3xl font-black text-slate-900 tracking-tight">Order Management</h1>
            </div>
            <p class="text-sm text-slate-500 mb-8">Manage incoming orders, update shipping statuses, and process returns.</p>
            
            <div class="panel-card overflow-x-auto">
                <div class="flex justify-between items-center mb-6">
                    <div class="flex gap-2">
                        <button class="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-lg shadow-md shadow-slate-200 hover:bg-slate-800 transition-colors">All Orders</button>
                        <button class="px-4 py-2 bg-white text-slate-600 border border-slate-200 text-xs font-bold rounded-lg hover:bg-slate-50 transition-colors">Pending</button>
                        <button class="px-4 py-2 bg-white text-slate-600 border border-slate-200 text-xs font-bold rounded-lg hover:bg-slate-50 transition-colors">Shipped</button>
                    </div>
                </div>
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="text-[11px] uppercase text-slate-400 border-b border-slate-200">
                            <th class="pb-3 pr-4">Order ID</th>
                            <th class="pb-3 px-4">Customer</th>
                            <th class="pb-3 px-4">Date</th>
                            <th class="pb-3 px-4">Status</th>
                            <th class="pb-3 px-4">Total</th>
                            <th class="pb-3 pl-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="text-sm text-slate-700">
                        <tr class="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                            <td class="py-4 pr-4 font-bold text-slate-900">#ORD-9082</td>
                            <td class="py-4 px-4 text-slate-600">Alicia Vance</td>
                            <td class="py-4 px-4 text-slate-500 text-xs">Mar 25, 2026</td>
                            <td class="py-4 px-4"><span class="px-2 py-1 bg-amber-100 text-amber-700 text-[10px] font-bold rounded flex items-center w-max gap-1"><div class="w-1.5 h-1.5 rounded-full bg-amber-500"></div> Pending</span></td>
                            <td class="py-4 px-4 font-bold text-slate-900">$2,450.00</td>
                            <td class="py-4 pl-4 text-blue-600 hover:text-blue-800 cursor-pointer font-bold text-[11px]">Manage <i class="fas fa-chevron-right ml-1 text-[9px]"></i></td>
                        </tr>
                        <tr class="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                            <td class="py-4 pr-4 font-bold text-slate-900">#ORD-9081</td>
                            <td class="py-4 px-4 text-slate-600">Marcus Sterling</td>
                            <td class="py-4 px-4 text-slate-500 text-xs">Mar 24, 2026</td>
                            <td class="py-4 px-4"><span class="px-2 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded flex items-center w-max gap-1"><div class="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Shipped</span></td>
                            <td class="py-4 px-4 font-bold text-slate-900">$120.50</td>
                            <td class="py-4 pl-4 text-blue-600 hover:text-blue-800 cursor-pointer font-bold text-[11px]">Manage <i class="fas fa-chevron-right ml-1 text-[9px]"></i></td>
                        </tr>
                        <tr class="hover:bg-slate-50 transition-colors">
                            <td class="py-4 pr-4 font-bold text-slate-900">#ORD-9080</td>
                            <td class="py-4 px-4 text-slate-600">Elena Rodriguez</td>
                            <td class="py-4 px-4 text-slate-500 text-xs">Mar 22, 2026</td>
                            <td class="py-4 px-4"><span class="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded flex items-center w-max gap-1"><div class="w-1.5 h-1.5 rounded-full bg-slate-500"></div> Delivered</span></td>
                            <td class="py-4 px-4 font-bold text-slate-900">$890.20</td>
                            <td class="py-4 pl-4 text-blue-600 hover:text-blue-800 cursor-pointer font-bold text-[11px]">Manage <i class="fas fa-chevron-right ml-1 text-[9px]"></i></td>
                        </tr>
                    </tbody>
                </table>
            </div>
    `
  },
  { file: 'admin-products.html', var: 'active_products', title: 'Products & Inventory', 
    content: `
            <div class="flex items-center gap-3 mb-2">
                <i class="fas fa-tags text-2xl text-slate-800"></i>
                <h1 class="text-3xl font-black text-slate-900 tracking-tight">Products & Inventory</h1>
            </div>
            <p class="text-sm text-slate-500 mb-8">Add new items, adjust stock levels, and organize your product catalog.</p>
            
            <div class="panel-card overflow-x-auto">
                <div class="flex justify-between items-center mb-6">
                    <button class="px-4 py-2 bg-[#0a0f1c] text-white text-xs font-bold rounded-lg shadow-md shadow-slate-200 hover:bg-slate-800 transition-colors"><i class="fas fa-plus mr-2"></i>Add Product</button>
                </div>
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="text-[11px] uppercase text-slate-400 border-b border-slate-200">
                            <th class="pb-3 pr-4">Product Name</th>
                            <th class="pb-3 px-4">SKU</th>
                            <th class="pb-3 px-4">Price</th>
                            <th class="pb-3 px-4">Stock</th>
                            <th class="pb-3 px-4">Status</th>
                            <th class="pb-3 pl-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="text-sm text-slate-700">
                        <tr class="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                            <td class="py-4 pr-4 font-bold text-slate-900 flex items-center gap-3">
                                <div class="w-10 h-10 bg-slate-200 rounded-lg flex items-center justify-center text-slate-400"><i class="fas fa-tshirt"></i></div>
                                Midnight Blue Hoodie
                            </td>
                            <td class="py-4 px-4 text-slate-500 text-xs">SKU-81920</td>
                            <td class="py-4 px-4 font-bold text-slate-900">$65.00</td>
                            <td class="py-4 px-4 font-bold text-slate-700">240</td>
                            <td class="py-4 px-4"><span class="px-2 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded">In Stock</span></td>
                            <td class="py-4 pl-4 text-blue-600 hover:text-blue-800 cursor-pointer font-bold text-[11px]">Edit <i class="fas fa-edit ml-1"></i></td>
                        </tr>
                        <tr class="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                            <td class="py-4 pr-4 font-bold text-slate-900 flex items-center gap-3">
                                <div class="w-10 h-10 bg-slate-200 rounded-lg flex items-center justify-center text-slate-400"><i class="fas fa-tshirt"></i></div>
                                Classic Raw Denim
                            </td>
                            <td class="py-4 px-4 text-slate-500 text-xs">SKU-81921</td>
                            <td class="py-4 px-4 font-bold text-slate-900">$120.00</td>
                            <td class="py-4 px-4 font-bold text-amber-600">8</td>
                            <td class="py-4 px-4"><span class="px-2 py-1 bg-amber-100 text-amber-700 text-[10px] font-bold rounded">Low Stock</span></td>
                            <td class="py-4 pl-4 text-blue-600 hover:text-blue-800 cursor-pointer font-bold text-[11px]">Edit <i class="fas fa-edit ml-1"></i></td>
                        </tr>
                        <tr class="hover:bg-slate-50 transition-colors">
                            <td class="py-4 pr-4 font-bold text-slate-900 flex items-center gap-3">
                                <div class="w-10 h-10 bg-slate-200 rounded-lg flex items-center justify-center text-slate-400"><i class="fas fa-tshirt"></i></div>
                                Summer White T-Shirt
                            </td>
                            <td class="py-4 px-4 text-slate-500 text-xs">SKU-81922</td>
                            <td class="py-4 px-4 font-bold text-slate-900">$25.00</td>
                            <td class="py-4 px-4 font-bold text-rose-600">0</td>
                            <td class="py-4 px-4"><span class="px-2 py-1 bg-rose-100 text-rose-700 text-[10px] font-bold rounded">Out of Stock</span></td>
                            <td class="py-4 pl-4 text-blue-600 hover:text-blue-800 cursor-pointer font-bold text-[11px]">Edit <i class="fas fa-edit ml-1"></i></td>
                        </tr>
                    </tbody>
                </table>
            </div>
    `
  },
  { file: 'admin-customers.html', var: 'active_customers', title: 'Customers', 
    content: `
            <div class="flex items-center gap-3 mb-2">
                <i class="fas fa-users text-2xl text-slate-800"></i>
                <h1 class="text-3xl font-black text-slate-900 tracking-tight">Customer Database</h1>
            </div>
            <p class="text-sm text-slate-500 mb-8">Manage user profiles, viewing purchasing history, and edit account states.</p>
            
            <div class="panel-card overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="text-[11px] uppercase text-slate-400 border-b border-slate-200">
                            <th class="pb-3 pr-4">User Details</th>
                            <th class="pb-3 px-4">Account Tier</th>
                            <th class="pb-3 px-4">Total Spent</th>
                            <th class="pb-3 px-4">Last Login</th>
                            <th class="pb-3 pl-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="text-sm text-slate-700">
                        <tr class="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                            <td class="py-4 pr-4">
                                <div class="font-bold text-slate-900">Alicia Vance</div>
                                <div class="text-[11px] text-slate-500">alicia.vance@example.com</div>
                            </td>
                            <td class="py-4 px-4"><span class="px-2 py-1 bg-purple-100 text-purple-700 text-[10px] font-bold rounded">VIP Gold</span></td>
                            <td class="py-4 px-4 font-bold text-slate-900">$2,450.00</td>
                            <td class="py-4 px-4 text-slate-500 text-xs">2 hours ago</td>
                            <td class="py-4 pl-4 text-blue-600 hover:text-blue-800 cursor-pointer font-bold text-[11px]">View Profile <i class="fas fa-chevron-right ml-1 text-[9px]"></i></td>
                        </tr>
                        <tr class="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                            <td class="py-4 pr-4">
                                <div class="font-bold text-slate-900">Marcus Sterling</div>
                                <div class="text-[11px] text-slate-500">m.sterling99@example.com</div>
                            </td>
                            <td class="py-4 px-4"><span class="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded">Standard</span></td>
                            <td class="py-4 px-4 font-bold text-slate-900">$120.50</td>
                            <td class="py-4 px-4 text-slate-500 text-xs">1 day ago</td>
                            <td class="py-4 pl-4 text-blue-600 hover:text-blue-800 cursor-pointer font-bold text-[11px]">View Profile <i class="fas fa-chevron-right ml-1 text-[9px]"></i></td>
                        </tr>
                        <tr class="hover:bg-slate-50 transition-colors">
                            <td class="py-4 pr-4">
                                <div class="font-bold text-slate-900">Elena Rodriguez</div>
                                <div class="text-[11px] text-slate-500">elena.r@example.com</div>
                            </td>
                            <td class="py-4 px-4"><span class="px-2 py-1 bg-amber-100 text-amber-700 text-[10px] font-bold rounded">Premium</span></td>
                            <td class="py-4 px-4 font-bold text-slate-900">$890.20</td>
                            <td class="py-4 px-4 text-slate-500 text-xs">3 days ago</td>
                            <td class="py-4 pl-4 text-blue-600 hover:text-blue-800 cursor-pointer font-bold text-[11px]">View Profile <i class="fas fa-chevron-right ml-1 text-[9px]"></i></td>
                        </tr>
                    </tbody>
                </table>
            </div>
    `
  },
  { file: 'admin-analytics.html', var: 'active_analytics', title: 'Analytics & Reports', 
    content: `
            <div class="flex items-center gap-3 mb-2">
                <i class="fas fa-chart-line text-2xl text-slate-800"></i>
                <h1 class="text-3xl font-black text-slate-900 tracking-tight">Analytics & Reports</h1>
            </div>
            <p class="text-sm text-slate-500 mb-8">In-depth statistical reporting on customer traffic and sales performance.</p>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div class="metric-card bg-gradient-to-br from-slate-900 to-slate-800 text-white border-0 shadow-lg shadow-slate-300">
                    <h4 class="text-slate-400 text-xs font-bold uppercase mb-2">Weekly Traffic</h4>
                    <h2 class="text-4xl font-black mb-1">45.2K</h2>
                    <p class="text-emerald-400 text-[11px] font-bold"><i class="fas fa-arrow-up mr-1"></i> 18% vs last week</p>
                </div>
                <div class="metric-card border-t-4 border-t-purple-500">
                    <h4 class="text-slate-500 text-xs font-bold uppercase mb-2">Conversion Rate</h4>
                    <h2 class="text-4xl font-black text-slate-900 mb-1">4.2%</h2>
                    <p class="text-emerald-500 text-[11px] font-bold"><i class="fas fa-arrow-up mr-1"></i> 0.5% vs last month</p>
                </div>
                <div class="metric-card border-t-4 border-t-rose-500">
                    <h4 class="text-slate-500 text-xs font-bold uppercase mb-2">Cart Abandonment</h4>
                    <h2 class="text-4xl font-black text-slate-900 mb-1">62%</h2>
                    <p class="text-rose-500 text-[11px] font-bold"><i class="fas fa-arrow-up mr-1"></i> 3% increase (Action Needed)</p>
                </div>
            </div>

            <div class="panel-card flex flex-col justify-center items-center">
                <h3 class="w-full text-left font-bold text-slate-800 mb-6">7-Day Sales Volume</h3>
                <div class="flex items-end gap-2 h-44 w-full opacity-90 mx-auto px-4">
                    <div class="flex-1 bg-blue-200 hover:bg-blue-300 transition-colors rounded-t-lg relative group" style="height: 40%">
                        <div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">$1,200</div>
                    </div>
                    <div class="flex-1 bg-blue-300 hover:bg-blue-400 transition-colors rounded-t-lg relative group" style="height: 60%">
                        <div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">$1,800</div>
                    </div>
                    <div class="flex-1 bg-blue-200 hover:bg-blue-300 transition-colors rounded-t-lg relative group" style="height: 50%">
                        <div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">$1,500</div>
                    </div>
                    <div class="flex-1 bg-blue-500 hover:bg-blue-600 transition-colors rounded-t-lg relative group" style="height: 80%">
                        <div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">$2,400</div>
                    </div>
                    <div class="flex-1 bg-blue-600 hover:bg-blue-700 transition-colors rounded-t-lg flex items-start justify-center pt-3 text-white font-bold text-xs relative group" style="height: 100%">
                        Peak
                        <div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">$3,000</div>
                    </div>
                    <div class="flex-1 bg-blue-400 hover:bg-blue-500 transition-colors rounded-t-lg relative group" style="height: 70%">
                        <div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">$2,100</div>
                    </div>
                    <div class="flex-1 bg-blue-300 hover:bg-blue-400 transition-colors rounded-t-lg relative group" style="height: 45%">
                        <div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">$1,350</div>
                    </div>
                </div>
                <div class="flex w-full justify-between text-[10px] uppercase font-bold text-slate-400 mt-3 px-4">
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                    <span>Sun</span>
                </div>
            </div>
    `
  },
  { file: 'admin-invoices.html', var: 'active_invoices', title: 'Invoices & Billing', 
    content: `
            <div class="flex items-center gap-3 mb-2">
                <i class="fas fa-file-invoice text-2xl text-slate-800"></i>
                <h1 class="text-3xl font-black text-slate-900 tracking-tight">Invoices & Billing</h1>
            </div>
            <p class="text-sm text-slate-500 mb-8">Maintain internal records of fulfilled orders, tax receipts, and ledger data.</p>
            
            <div class="panel-card overflow-hidden">
                <div class="flex border-b border-slate-100 mb-4 pt-2 pb-2">
                    <button class="text-sm font-bold text-blue-600 border-b-2 border-blue-600 pb-2 mr-6">All Invoices</button>
                    <button class="text-sm font-bold text-slate-400 hover:text-slate-600 pb-2 mr-6">Paid</button>
                    <button class="text-sm font-bold text-slate-400 hover:text-slate-600 pb-2">Pending</button>
                </div>
                
                <div class="space-y-3 mt-4">
                    <div class="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:shadow-md transition-shadow cursor-pointer">
                        <div class="flex items-center gap-4">
                            <div class="w-10 h-10 bg-slate-100 flex items-center justify-center rounded-lg text-slate-500"><i class="fas fa-receipt"></i></div>
                            <div>
                                <h4 class="font-bold text-slate-900 text-sm">INV-2026-8041</h4>
                                <p class="text-[11px] text-slate-500">Billed to: Marcus Sterling</p>
                            </div>
                        </div>
                        <div class="text-right flex items-center gap-6">
                            <div class="text-right">
                                <h4 class="font-bold text-slate-900 text-sm">$120.50</h4>
                                <p class="text-[11px] font-bold text-emerald-500">Paid • Mar 25</p>
                            </div>
                            <button class="w-8 h-8 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-400 flex items-center justify-center transition-colors"><i class="fas fa-download"></i></button>
                        </div>
                    </div>
                    
                    <div class="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:shadow-md transition-shadow cursor-pointer">
                        <div class="flex items-center gap-4">
                            <div class="w-10 h-10 bg-slate-100 flex items-center justify-center rounded-lg text-slate-500"><i class="fas fa-receipt"></i></div>
                            <div>
                                <h4 class="font-bold text-slate-900 text-sm">INV-2026-8040</h4>
                                <p class="text-[11px] text-slate-500">Billed to: Alicia Vance</p>
                            </div>
                        </div>
                        <div class="text-right flex items-center gap-6">
                            <div class="text-right">
                                <h4 class="font-bold text-slate-900 text-sm">$2,450.00</h4>
                                <p class="text-[11px] font-bold text-amber-500">Pending • Mar 24</p>
                            </div>
                            <button class="w-8 h-8 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-400 flex items-center justify-center transition-colors"><i class="fas fa-download"></i></button>
                        </div>
                    </div>
                    
                    <div class="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:shadow-md transition-shadow cursor-pointer">
                        <div class="flex items-center gap-4">
                            <div class="w-10 h-10 bg-slate-100 flex items-center justify-center rounded-lg text-slate-500"><i class="fas fa-receipt"></i></div>
                            <div>
                                <h4 class="font-bold text-slate-900 text-sm">INV-2026-8039</h4>
                                <p class="text-[11px] text-slate-500">Billed to: Elena Rodriguez</p>
                            </div>
                        </div>
                        <div class="text-right flex items-center gap-6">
                            <div class="text-right">
                                <h4 class="font-bold text-slate-900 text-sm">$890.20</h4>
                                <p class="text-[11px] font-bold text-emerald-500">Paid • Mar 21</p>
                            </div>
                            <button class="w-8 h-8 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-400 flex items-center justify-center transition-colors"><i class="fas fa-download"></i></button>
                        </div>
                    </div>
                </div>
            </div>
    `
  },
  { file: 'admin-settings.html', var: 'active_settings', title: 'Store Configuration', 
    content: `
            <div class="flex items-center gap-3 mb-2">
                <i class="fas fa-cog text-2xl text-slate-800"></i>
                <h1 class="text-3xl font-black text-slate-900 tracking-tight">Store Configuration</h1>
            </div>
            <p class="text-sm text-slate-500 mb-8">Override foundational layout protocols, tax constraints, and store behavior.</p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="panel-card">
                    <h3 class="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4">Core Preferences</h3>
                    <div class="space-y-5">
                        <div>
                            <label class="block text-[11px] font-bold text-slate-500 uppercase mb-1">Store Name</label>
                            <input type="text" value="Stackly E-commerce" class="w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 font-bold text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                        </div>
                        <div>
                            <label class="block text-[11px] font-bold text-slate-500 uppercase mb-1">Support Email Contact</label>
                            <input type="email" value="support@stacklystore.com" class="w-full text-sm border border-slate-200 rounded-lg px-3 py-2.5 font-bold text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                        </div>
                        <div class="flex items-center justify-between pt-2">
                            <div>
                                <label class="text-[11px] font-bold text-slate-800 uppercase block">Maintenance Mode</label>
                                <span class="text-[10px] text-slate-500">Disables store frontend for visitors</span>
                            </div>
                            <div class="w-12 h-6 bg-slate-200 rounded-full relative cursor-pointer hover:bg-slate-300 transition-colors">
                                <div class="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5 shadow"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="panel-card">
                    <h3 class="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4">Payment Gateways</h3>
                    <div class="space-y-4">
                        <div class="flex items-center justify-between p-3 border border-slate-200 rounded-lg bg-slate-50">
                            <div class="flex items-center gap-3">
                                <i class="fab fa-stripe text-[#635BFF] text-3xl"></i>
                                <div>
                                    <span class="text-sm font-bold text-slate-800 block">Stripe Checkout</span>
                                    <span class="text-[10px] text-slate-500">Credit cards & Apple Pay</span>
                                </div>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" value="" class="sr-only peer" checked>
                                <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500"></div>
                            </label>
                        </div>
                        <div class="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                            <div class="flex items-center gap-3">
                                <i class="fab fa-paypal text-[#003087] text-3xl"></i>
                                <div>
                                    <span class="text-sm font-bold text-slate-800 block">PayPal Direct</span>
                                    <span class="text-[10px] text-slate-500">Global PayPal balances</span>
                                </div>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" value="" class="sr-only peer">
                                <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500"></div>
                            </label>
                        </div>
                        <button class="w-full text-sm font-bold text-blue-600 py-3 border-2 border-dashed border-blue-200 rounded-lg hover:bg-blue-50 transition-colors">+ View All Integrations</button>
                    </div>
                </div>
            </div>
            <div class="mt-6 flex justify-end">
                <button class="bg-[#0a0f1c] text-white px-8 py-3 rounded-xl shadow-lg font-bold hover:bg-slate-800 transition-colors">Save All Configurations</button>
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
    finalHtml = updateSidebarActive(finalHtml, page.var);
    
    fs.writeFileSync(page.file, finalHtml);
    console.log('Successfully wrote ' + page.file);
});
