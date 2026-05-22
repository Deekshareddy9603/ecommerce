const fs = require('fs');

const originalDash = fs.readFileSync('c:\\Users\\Admin\\Desktop\\e- com shop\\dashboard.html', 'utf8');

let newSidebar = `
        <div class="flex-1 mt-6 space-y-2 overflow-y-auto pr-4">
            <a href="dashboard.html" class="nav-item {{active_dashboard}}">
                <i class="fas fa-home text-blue-500"></i>
                <span>Main Display</span>
            </a>
            <a href="admin-orders.html" class="nav-item {{active_orders}}">
                <i class="fas fa-box text-sky-500"></i>
                <span>Order Management</span>
            </a>
            <a href="admin-products.html" class="nav-item {{active_products}}">
                <i class="fas fa-tags text-yellow-500"></i>
                <span>Products & Inventory</span>
            </a>
            <a href="admin-customers.html" class="nav-item {{active_customers}}">
                <i class="fas fa-users text-rose-500"></i>
                <span>Customers</span>
            </a>
            <a href="admin-analytics.html" class="nav-item {{active_analytics}}">
                <i class="fas fa-chart-line text-emerald-500"></i>
                <span>Analytics & Reports</span>
            </a>
            <a href="admin-invoices.html" class="nav-item {{active_invoices}}">
                <i class="fas fa-file-invoice text-amber-500"></i>
                <span>Invoices & Billing</span>
            </a>
            <a href="admin-settings.html" class="nav-item {{active_settings}}">
                <i class="fas fa-cog text-slate-400"></i>
                <span>Store Configuration</span>
            </a>
        </div>
`;

const pages = [
  { file: 'dashboard.html', var: 'active_dashboard', title: 'Main Display', content: null },
  { file: 'admin-orders.html', var: 'active_orders', title: 'Order Management', content: null }, // Keep existing orders logic below
  { file: 'admin-products.html', var: 'active_products', title: 'Products & Inventory', content: null }, // Keep existing products logic below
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
                            <td class="py-4 px-4 text-slate-500">2 hours ago</td>
                            <td class="py-4 pl-4 text-blue-600 hover:text-blue-800 cursor-pointer font-bold text-[11px]">View <i class="fas fa-chevron-right ml-1 text-[9px]"></i></td>
                        </tr>
                        <tr class="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                            <td class="py-4 pr-4">
                                <div class="font-bold text-slate-900">Marcus Sterling</div>
                                <div class="text-[11px] text-slate-500">m.sterling99@example.com</div>
                            </td>
                            <td class="py-4 px-4"><span class="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded">Standard</span></td>
                            <td class="py-4 px-4 font-bold text-slate-900">$120.50</td>
                            <td class="py-4 px-4 text-slate-500">1 day ago</td>
                            <td class="py-4 pl-4 text-blue-600 hover:text-blue-800 cursor-pointer font-bold text-[11px]">View <i class="fas fa-chevron-right ml-1 text-[9px]"></i></td>
                        </tr>
                        <tr class="hover:bg-slate-50 transition-colors">
                            <td class="py-4 pr-4">
                                <div class="font-bold text-slate-900">Elena Rodriguez</div>
                                <div class="text-[11px] text-slate-500">elena.r@example.com</div>
                            </td>
                            <td class="py-4 px-4"><span class="px-2 py-1 bg-amber-100 text-amber-700 text-[10px] font-bold rounded">Premium</span></td>
                            <td class="py-4 px-4 font-bold text-slate-900">$890.20</td>
                            <td class="py-4 px-4 text-slate-500">3 days ago</td>
                            <td class="py-4 pl-4 text-blue-600 hover:text-blue-800 cursor-pointer font-bold text-[11px]">View <i class="fas fa-chevron-right ml-1 text-[9px]"></i></td>
                        </tr>
                    </tbody>
                </table>
            </div>
    `
  },
  { file: 'admin-analytics.html', var: 'active_analytics', title: 'Analytics & Reports', 
    content: `
            <div class="flex items-center gap-3 mb-2">
                <i class="fas fa-chart-pie text-2xl text-slate-800"></i>
                <h1 class="text-3xl font-black text-slate-900 tracking-tight">Global Analytics</h1>
            </div>
            <p class="text-sm text-slate-500 mb-8">In-depth statistical reporting on customer traffic and sales performance.</p>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div class="metric-card bg-gradient-to-br from-slate-900 to-slate-800 text-white border-0 shadow-lg shadow-slate-300">
                    <h4 class="text-slate-300 text-xs font-bold uppercase mb-2">Weekly Traffic</h4>
                    <h2 class="text-4xl font-black">45.2K</h2>
                    <p class="text-emerald-400 text-[11px] font-bold mt-2"><i class="fas fa-caret-up mr-1"></i> 18% vs last week</p>
                </div>
                <div class="metric-card border-t-4 border-t-purple-500">
                    <h4 class="text-slate-500 text-xs font-bold uppercase mb-2">Conversion Rate</h4>
                    <h2 class="text-4xl font-black text-slate-900">4.2%</h2>
                    <p class="text-emerald-500 text-[11px] font-bold mt-2"><i class="fas fa-caret-up mr-1"></i> 0.5% vs last week</p>
                </div>
                <div class="metric-card border-t-4 border-t-rose-500">
                    <h4 class="text-slate-500 text-xs font-bold uppercase mb-2">Cart Abandonment</h4>
                    <h2 class="text-4xl font-black text-slate-900">62%</h2>
                    <p class="text-rose-500 text-[11px] font-bold mt-2"><i class="fas fa-caret-up mr-1"></i> 3% increase (Investigate)</p>
                </div>
            </div>

            <div class="panel-card h-64 flex flex-col justify-center items-center border border-slate-200 bg-slate-50">
                <div class="flex items-end gap-2 h-32 w-full max-w-lg mx-auto opacity-70">
                    <div class="w-full bg-blue-300 rounded-t-sm" style="height: 40%"></div>
                    <div class="w-full bg-blue-400 rounded-t-sm" style="height: 60%"></div>
                    <div class="w-full bg-blue-300 rounded-t-sm" style="height: 50%"></div>
                    <div class="w-full bg-blue-500 rounded-t-sm" style="height: 80%"></div>
                    <div class="w-full bg-blue-600 rounded-t-sm flex items-start justify-center pt-2 text-white font-bold text-xs" style="height: 100%">Peak</div>
                    <div class="w-full bg-blue-400 rounded-t-sm" style="height: 70%"></div>
                    <div class="w-full bg-blue-300 rounded-t-sm" style="height: 45%"></div>
                </div>
                <p class="text-xs font-bold text-slate-400 mt-6 uppercase tracking-widest">7-Day Sales Volume</p>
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
            
            <div class="panel-card">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="font-bold text-slate-800">Recent Transactions</h3>
                    <button class="text-xs font-bold text-blue-600 hover:underline">Download CSV</button>
                </div>
                <div class="space-y-4">
                    <div class="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:shadow-md transition-shadow cursor-pointer">
                        <div class="flex items-center gap-4">
                            <div class="w-10 h-10 bg-slate-100 flex items-center justify-center rounded-lg text-slate-600"><i class="fas fa-receipt"></i></div>
                            <div>
                                <h4 class="font-bold text-slate-900 text-sm">INV-2026-8041</h4>
                                <p class="text-[11px] text-slate-500">Billed to: Marcus Sterling</p>
                            </div>
                        </div>
                        <div class="text-right">
                            <h4 class="font-bold text-slate-900 text-sm">$120.50</h4>
                            <p class="text-[11px] font-bold text-emerald-500">Paid • Mar 25</p>
                        </div>
                    </div>
                    <div class="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:shadow-md transition-shadow cursor-pointer">
                        <div class="flex items-center gap-4">
                            <div class="w-10 h-10 bg-slate-100 flex items-center justify-center rounded-lg text-slate-600"><i class="fas fa-receipt"></i></div>
                            <div>
                                <h4 class="font-bold text-slate-900 text-sm">INV-2026-8040</h4>
                                <p class="text-[11px] text-slate-500">Billed to: Alicia Vance</p>
                            </div>
                        </div>
                        <div class="text-right">
                            <h4 class="font-bold text-slate-900 text-sm">$640.00</h4>
                            <p class="text-[11px] font-bold text-emerald-500">Paid • Mar 24</p>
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
                <h1 class="text-3xl font-black text-slate-900 tracking-tight">Global Capabilities</h1>
            </div>
            <p class="text-sm text-slate-500 mb-8">Override foundational layout protocols, tax constraints, and store behavior.</p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="panel-card">
                    <h3 class="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4">Core Preferences</h3>
                    <div class="space-y-4">
                        <div>
                            <label class="block text-[11px] font-bold text-slate-500 uppercase mb-1">Store Name</label>
                            <input type="text" value="Stackly E-commerce" class="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 font-bold text-slate-800 focus:outline-none focus:border-blue-500">
                        </div>
                        <div>
                            <label class="block text-[11px] font-bold text-slate-500 uppercase mb-1">Support Email Contact</label>
                            <input type="email" value="support@stacklystore.com" class="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 font-bold text-slate-800 focus:outline-none focus:border-blue-500">
                        </div>
                        <div class="flex items-center justify-between pt-2">
                            <label class="text-[11px] font-bold text-slate-500 uppercase">Maintenance Mode</label>
                            <div class="w-12 h-6 bg-slate-200 rounded-full relative cursor-pointer"><div class="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5 shadow"></div></div>
                        </div>
                    </div>
                </div>

                <div class="panel-card">
                    <h3 class="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4">Payment Gateways</h3>
                    <div class="space-y-4">
                        <div class="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                            <div class="flex items-center gap-3">
                                <i class="fab fa-stripe text-indigo-500 text-2xl"></i>
                                <span class="text-sm font-bold text-slate-800">Stripe Checkout</span>
                            </div>
                            <span class="text-[10px] font-bold bg-emerald-100 text-emerald-600 px-2 py-1 rounded">Active</span>
                        </div>
                        <div class="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                            <div class="flex items-center gap-3">
                                <i class="fab fa-paypal text-blue-600 text-2xl"></i>
                                <span class="text-sm font-bold text-slate-800">PayPal Direct</span>
                            </div>
                            <span class="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-1 rounded">Disabled</span>
                        </div>
                        <button class="w-full text-sm font-bold text-blue-600 py-2 border-2 border-dashed border-blue-200 rounded-lg hover:bg-blue-50 transition-colors">+ Add Gateway</button>
                    </div>
                </div>
            </div>
            <button class="mt-6 bg-[#0a0f1c] text-white px-8 py-4 rounded-xl shadow-lg font-bold hover:bg-slate-800 transition-colors">Save All Configurations</button>
    `
  }
];

const dashboardOriginalContentRegex = /<div class="p-8 max-w-7xl mx-auto">[\s\S]*?<\/main>/;

pages.forEach(page => {
    let originalHtml = '';
    // Use the actual file if it already exists to preserve existing contents where we aren't injecting new content
    try {
        originalHtml = fs.readFileSync('c:\\\\Users\\\\Admin\\\\Desktop\\\\e- com shop\\\\' + page.file, 'utf8');
    } catch {
        originalHtml = originalDash;
    }

    if (page.content !== null) {
        let newContent = `
        <div class="p-8 max-w-7xl mx-auto">
            \${page.content}
        </div>
    </main>`;
        let finalHtml = originalHtml.replace(dashboardOriginalContentRegex, newContent);
        fs.writeFileSync('c:\\\\Users\\\\Admin\\\\Desktop\\\\e- com shop\\\\' + page.file, finalHtml);
    } 
});
