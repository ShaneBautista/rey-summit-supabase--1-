(function () {
    'use strict';

    if (!document.body.matches('[data-page]') || !window.rsmApi) return;

    const pageFiles = {
        overview: 'admin_dashboard.html',
        sales: 'admin_sales.html',
        inventory: 'admin_inventory.html',
        forecasting: 'admin_forecasting.html',
        performance: 'admin_performance.html',
        gcash: 'admin_gcash.html',
        staff_accounts: 'staff_accounts.html',
    };
    const modules = {
        overview: 'Overview',
        sales: 'Sales',
        inventory: 'Inventory',
        forecasting: 'Forecasting',
        performance: 'Branch performance',
        gcash: 'GCash',
        staff_accounts: 'Staff accounts',
        branches: 'Branches',
    };
    const iconByType = {
        page: '▦',
        chart: '▥',
        kpi: '◉',
        form: '＋',
        record: '▤',
        branch: '⌖',
        section: '◈',
    };
    const staticResults = [];
    const add = (module, title, targetId, type, terms, extra) => {
        staticResults.push({
            module,
            title,
            targetId,
            type: type || 'section',
            terms: terms || [],
            ...(extra || {}),
        });
    };

    add('overview', 'Dashboard', 'overviewChartsTitle', 'page', ['overview', 'dashboard']);
    add('overview', 'Total Revenue', 'overviewMetricRevenue', 'kpi', ['revenue', 'sales amount', 'income', 'rev']);
    add('overview', 'Total Orders', 'overviewMetricOrders', 'kpi', ['orders', 'transactions']);
    add('overview', 'Products Sold', 'overviewMetricProductsSold', 'kpi', ['units sold', 'quantity sold']);
    add('overview', 'Low Stock Products', 'overviewMetricLowStock', 'kpi', ['low inventory', 'stock warning', 'restock soon']);
    add('overview', 'Completed Orders', 'overviewMetricCompletedOrders', 'kpi', ['delivered orders']);
    add('overview', 'Pending Payments', 'overviewMetricPendingPayments', 'kpi', ['payment verification', 'gcash pending', 'unpaid']);
    add('overview', 'Best Performing Branch', 'overviewMetricBestBranch', 'kpi', ['top branch', 'best branch', 'branch score']);
    add('overview', 'Branch Sales Comparison', 'overviewBranchSalesPanel', 'chart', ['branch revenue', 'branch comparison', 'sales by branch']);
    add('overview', 'Daily Order Trends', 'overviewDailyOrdersPanel', 'chart', ['daily orders', 'order trends', 'orders over time']);
    add('overview', 'Inventory Stock Levels', 'overviewInventoryStockPanel', 'chart', ['stock', 'inventory levels', 'available stock']);
    add('overview', 'Business Analytics', 'analyticsTitle', 'section', ['analytics', 'business insights']);
    add('overview', 'Revenue Trend', 'overviewRevenuePanel', 'chart', ['revenue', 'sales trend', 'income trend']);
    add('overview', 'Order Status', 'overviewOrderStatusPanel', 'chart', ['order status', 'pending orders', 'completed orders']);
    add('overview', 'Top Products', 'overviewTopProductsPanel', 'chart', ['best seller', 'best sellers', 'top selling', 'popular products']);
    add('overview', 'Decision-Support Insights', 'overviewDssPanel', 'section', ['decision support', 'insights', 'recommendations']);
    add('overview', 'Inventory Planning', 'dssInsights', 'section', ['stock planning', 'inventory recommendations', 'restock planning']);
    add('overview', 'Demand Signal', 'dssInsights', 'section', ['demand', 'sales signal', 'run rate']);
    add('overview', 'Delivery Workload', 'dssInsights', 'section', ['delivery', 'open deliveries', 'workload']);
    add('overview', 'Customer Support Tickets', 'overviewSupportTicketsPanel', 'section', ['support', 'tickets', 'customer issues', 'help requests']);

    add('sales', 'Add a Sale', 'saleFormTitle', 'form', ['new sale', 'counter sale', 'create sale']);
    add('sales', 'Sales by Date', 'salesTitle', 'section', ['sales date', 'date filter', 'sales history']);
    add('sales', 'Sales History', 'salesTitle', 'section', ['transactions', 'sales records']);
    add('sales', 'Sales Export', 'exportSales', 'section', ['export', 'download sales', 'csv']);
    add('sales', 'Order Number', 'salesTitle', 'record', ['order number', 'sale number', 'transaction id']);
    add('sales', 'Sale Type', 'salesTitle', 'section', ['walk-in', 'call', 'online sale']);
    add('sales', 'Customer Name', 'salesTitle', 'section', ['customer', 'buyer']);
    add('sales', 'Product Name', 'salesTitle', 'section', ['product sold', 'item sold']);
    add('sales', 'Quantity', 'salesTitle', 'section', ['units', 'amount sold']);
    add('sales', 'Location', 'salesTitle', 'section', ['address', 'delivery location']);
    add('sales', 'Payment Method', 'salesTitle', 'section', ['payment', 'cash', 'gcash']);
    add('sales', 'Delivered By', 'salesTitle', 'section', ['delivery staff', 'rider']);
    add('sales', 'Total Sales', 'salesTitle', 'section', ['sales total', 'revenue']);
    add('sales', 'Transaction Time', 'salesTitle', 'section', ['sale time', 'order time', 'timestamp']);

    add('inventory', 'Viewing Branch', 'adminBranchFilter', 'section', ['branch filter', 'inventory branch']);
    add('inventory', 'Add a Product', 'productFormTitle', 'form', ['new product', 'create product']);
    add('inventory', 'Stock Catalogue', 'stockCatalogueTitle', 'section', ['catalogue', 'inventory products', 'stock list']);
    add('inventory', 'Product Name', 'stockCatalogueTitle', 'section', ['product']);
    add('inventory', 'Product Category', 'stockCatalogueTitle', 'section', ['category', 'ice type']);
    add('inventory', 'Product Price', 'stockCatalogueTitle', 'section', ['price', 'cost']);
    add('inventory', 'Stock Quantity', 'stockCatalogueTitle', 'section', ['stock', 'units in stock', 'inventory quantity']);
    add('inventory', 'Product Description', 'stockCatalogueTitle', 'section', ['description', 'details']);
    add('inventory', 'Low Stock Products', 'stockCatalogueTitle', 'section', ['low stock', 'restock soon', 'stock warning']);
    add('inventory', 'Out-of-Stock Products', 'stockCatalogueTitle', 'section', ['out of stock', 'zero stock', 'no stock']);
    add('inventory', 'Restock Soon', 'stockCatalogueTitle', 'section', ['restock', 'low inventory']);
    add('inventory', 'Healthy Stock', 'stockCatalogueTitle', 'section', ['healthy inventory', 'sufficient stock']);
    add('inventory', 'Edit Product', 'productFormTitle', 'form', ['update product', 'modify product']);
    add('inventory', 'Archived Products', 'stockCatalogueTitle', 'section', ['archive', 'inactive products']);

    add('forecasting', 'Predicted Units Sold', 'forecastUnitsMetric', 'kpi', ['demand forecast', 'units forecast', 'forecast units']);
    add('forecasting', 'Expected Stock Shortage', 'forecastShortageMetric', 'kpi', ['stock shortage', 'stockout', 'shortage']);
    add('forecasting', 'Recommended Restock Quantity', 'forecastRestockMetric', 'kpi', ['restock', 'reorder quantity', 'recommended quantity']);
    add('forecasting', 'Predicted Revenue', 'forecastRevenuePanel', 'chart', ['revenue', 'forecast revenue', 'projected sales']);
    add('forecasting', 'Historical Sales and Demand Forecast', 'forecastHistoryPanel', 'chart', ['forecast', 'sales history', 'demand forecast', 'fcst']);
    add('forecasting', 'Forecast Model Validation', 'forecastValidationPanel', 'section', ['accuracy', 'model validation', 'forecast performance']);
    add('forecasting', 'Exponential Smoothing', 'forecastValidationPanel', 'section', ['holt', 'smoothing'], { recordType: 'model', recordId: 'Exponential smoothing' });
    add('forecasting', 'Moving Average', 'forecastValidationPanel', 'section', ['ma', 'simple moving average'], { recordType: 'model', recordId: 'Moving average' });
    add('forecasting', 'Weighted Moving Average', 'forecastValidationPanel', 'section', ['wma', 'weighted average'], { recordType: 'model', recordId: 'Weighted moving average' });
    add('forecasting', 'Linear Regression', 'forecastValidationPanel', 'section', ['regression', 'linear model'], { recordType: 'model', recordId: 'Linear regression' });
    add('forecasting', 'MAE (Mean Absolute Error)', 'forecastMaeHeader', 'section', ['mae', 'mean absolute error', 'accuracy']);
    add('forecasting', 'RMSE (Root Mean Square Error)', 'forecastRmseHeader', 'section', ['rmse', 'root mean square error', 'accuracy']);
    add('forecasting', 'MAPE (Mean Absolute Percentage Error)', 'forecastMapeHeader', 'section', ['mape', 'mean absolute percentage error', 'accuracy']);
    add('forecasting', 'Product Demand', 'forecastProductDemandPanel', 'chart', ['predicted product demand', 'product forecast']);
    add('forecasting', 'Projected Demand by Branch', 'forecastProductDemandPanel', 'chart', ['branch forecast', 'branch demand']);
    add('forecasting', 'Daily Demand Forecast', 'forecastDailyDemandPanel', 'section', ['daily demand', 'forecast by day']);
    add('forecasting', 'Inventory Recommendations', 'forecastInventoryPanel', 'section', ['inventory planning', 'restock recommendations']);
    add('forecasting', 'Available Stock', 'forecastInventoryPanel', 'section', ['stock', 'current inventory']);
    add('forecasting', 'Predicted 7-Day Demand', 'forecastInventoryPanel', 'section', ['seven day demand', 'weekly forecast', '7 day demand']);
    add('forecasting', 'Estimated Remaining Stock', 'forecastInventoryPanel', 'section', ['remaining inventory', 'stock after demand']);
    add('forecasting', 'Recommended Restock', 'forecastInventoryPanel', 'section', ['restock', 'reorder']);
    add('forecasting', 'Restock Recommended', 'forecastInventoryPanel', 'section', ['restock recommendation', 'reorder needed']);
    add('forecasting', 'Sufficient Stock', 'forecastInventoryPanel', 'section', ['healthy stock', 'enough inventory']);
    add('forecasting', 'Demand Insights', 'forecastInsightsPanel', 'section', ['demand analysis', 'forecast insights']);

    add('performance', 'Branch Revenue', 'performanceRevenueMetric', 'kpi', ['revenue by branch', 'branch sales']);
    add('performance', 'Branch Orders', 'performanceOrdersMetric', 'kpi', ['orders by branch']);
    add('performance', 'Open Deliveries', 'performanceDeliveriesMetric', 'kpi', ['delivery workload', 'pending delivery']);
    add('performance', 'Branch Scorecard', 'branchScorecardPanel', 'section', ['scorecard', 'branch score']);
    add('performance', 'Revenue Goal', 'branchScorecardPanel', 'kpi', ['sales target', 'goal']);
    add('performance', 'Fulfillment Rate', 'branchScorecardPanel', 'kpi', ['delivery completion', 'fulfillment']);
    add('performance', 'Branch Comparison', 'branchComparison', 'section', ['compare branches', 'comparison']);
    add('performance', 'Branch Score', 'branchComparison', 'section', ['score', 'branch ranking']);
    add('performance', 'Top Branch', 'branchComparison', 'section', ['best branch', 'highest performing']);
    add('performance', 'Needs Attention', 'branchComparison', 'section', ['underperforming', 'attention']);
    add('performance', 'Sales Performance by Branch', 'performanceSalesChart', 'chart', ['sales by branch', 'branch revenue']);
    add('performance', 'Orders by Branch', 'performanceOrdersChart', 'chart', ['orders per branch']);
    add('performance', 'Monthly Sales per Branch', 'performanceMonthlySalesChart', 'chart', ['monthly sales', 'monthly revenue']);
    add('performance', 'Decision Cue', 'performanceDecisionPanel', 'section', ['decision', 'performance insight']);

    add('gcash', 'GCash Payment Settings', 'gcashSettingsPanel', 'section', ['gcash', 'payment settings', 'mobile number', 'qr code']);
    add('overview', 'GCash Payment Verification', 'overviewMetricPendingPayments', 'section', ['payment verification', 'gcash verification', 'pending payment']);
    add('overview', 'Pending Payments', 'overviewMetricPendingPayments', 'kpi', ['payment pending', 'gcash pending']);

    add('staff_accounts', 'Staff Accounts', 'staffAccountsPanel', 'section', ['team accounts', 'staff management']);
    add('staff_accounts', 'Staff Names', 'staffAccountsPanel', 'section', ['staff name', 'team member']);
    add('staff_accounts', 'Staff Roles', 'staffAccountsPanel', 'section', ['role', 'sales staff', 'delivery staff']);
    add('staff_accounts', 'Assigned Branch', 'staffAccountsPanel', 'section', ['staff branch', 'team branch']);
    add('staff_accounts', 'Create a Staff Account', 'staffCreatePanel', 'form', ['add staff', 'new staff account']);
    add('staff_accounts', 'Staff Access Status', 'staffAccountsPanel', 'section', ['active staff', 'disabled access', 'enable staff']);

    const aliases = {
        'best seller': ['top products', 'top selling', 'popular products'],
        'best sellers': ['top products', 'top selling', 'popular products'],
        accuracy: ['forecast model validation', 'mae', 'rmse', 'mape', 'forecast accuracy'],
        delivery: ['delivery workload', 'open deliveries', 'fulfillment rate', 'delivered by'],
        forecast: ['historical sales and demand forecast', 'daily demand forecast', 'forecast model validation'],
        inventory: ['stock catalogue', 'inventory stock levels', 'inventory recommendations'],
        'low stock': ['low stock products', 'inventory stock levels', 'restock soon'],
        revenue: ['total revenue', 'revenue trend', 'predicted revenue', 'branch revenue'],
        restock: ['inventory recommendations', 'recommended restock quantity', 'restock soon'],
        stock: ['inventory stock levels', 'stock catalogue', 'expected stock shortage', 'available stock'],
        support: ['customer support tickets'],
        'monthly sales': ['monthly sales per branch'],
        rev: ['revenue'],
        inv: ['inventory'],
        fcst: ['forecast'],
        wma: ['weighted moving average'],
        mae: ['mean absolute error'],
        rmse: ['root mean square error'],
        mape: ['mean absolute percentage error'],
    };

    const normalize = value => String(value || '').toLocaleLowerCase().normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
    const escapeHtml = value => String(value ?? '').replace(/[&<>'"]/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;',
    }[character]));

    function editDistanceAtMostOne(left, right) {
        if (Math.abs(left.length - right.length) > 1) return false;
        let i = 0;
        let j = 0;
        let edits = 0;
        while (i < left.length && j < right.length) {
            if (left[i] === right[j]) {
                i++;
                j++;
                continue;
            }
            if (++edits > 1) return false;
            if (left.length > right.length) i++;
            else if (right.length > left.length) j++;
            else {
                i++;
                j++;
            }
        }
        return edits + (i < left.length || j < right.length ? 1 : 0) <= 1;
    }

    function rankResult(result, query) {
        const normalizedQuery = normalize(query);
        const fields = [result.title, result.module, result.location, ...(result.terms || [])].map(normalize);
        const fullText = fields.join(' ');
        let score = 0;
        if (normalize(result.title) === normalizedQuery) score = 1200;
        else if (fields.some(field => field === normalizedQuery)) score = 1000;
        else if (fullText.includes(normalizedQuery)) score = 800;

        const queryWords = normalizedQuery.split(' ').filter(Boolean);
        for (const word of queryWords) {
            const titleWord = normalize(result.title).split(' ').some(candidate => candidate.includes(word));
            const anyWord = fields.some(field => field.split(' ').some(candidate => candidate.includes(word)));
            if (titleWord) score += 60;
            else if (anyWord) score += 30;
            else if (word.length > 3 && fields.some(field =>
                field.split(' ').some(candidate => candidate.length > 3 && editDistanceAtMostOne(word, candidate)))) {
                score += 12;
            } else return 0;
        }

        const expansions = aliases[normalizedQuery] || [];
        for (const expansion of expansions) {
            if (fields.some(field => field.includes(normalize(expansion)))) score = Math.max(score, 620);
        }
        return score;
    }

    function highlight(value, query) {
        const text = String(value ?? '');
        const words = normalize(query).split(' ').filter(word => word.length > 1);
        if (!words.length) return escapeHtml(text);
        const pattern = new RegExp(`(${words.map(word => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'ig');
        let output = '';
        let last = 0;
        let match;
        while ((match = pattern.exec(text))) {
            output += escapeHtml(text.slice(last, match.index)) + `<mark>${escapeHtml(match[0])}</mark>`;
            last = match.index + match[0].length;
        }
        return output + escapeHtml(text.slice(last));
    }

    const searchBox = document.createElement('div');
    searchBox.className = 'global-search';
    searchBox.innerHTML = `
        <label class="sr-only" for="globalSearchInput">Search pages and records</label>
        <div class="global-search__field">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path></svg>
            <input id="globalSearchInput" type="search" placeholder="Search anything..." autocomplete="off"
                aria-autocomplete="list" aria-controls="globalSearchListbox" aria-expanded="false">
            <kbd aria-hidden="true">/</kbd>
        </div>`;
    const brand = document.querySelector('.shell > aside > .brand');
    const nav = document.querySelector('.shell > aside > nav');
    if (!brand || !nav) return;
    brand.insertAdjacentElement('afterend', searchBox);

    const input = searchBox.querySelector('input');
    const panel = document.createElement('div');
    panel.className = 'global-search__panel';
    panel.id = 'globalSearchResults';
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', 'Global search suggestions');
    panel.innerHTML = '<div id="globalSearchListbox" role="listbox" aria-label="Search results"></div>';
    panel.hidden = true;
    document.body.appendChild(panel);

    let timer = 0;
    let requestId = 0;
    let selectedIndex = -1;
    let visibleResults = [];
    let cachedRecords = null;
    let recordsPromise = null;
    let cachedAt = 0;
    let dynamicError = '';

    function updatePanelPosition() {
        if (panel.hidden) return;
        const rect = input.getBoundingClientRect();
        const margin = 12;
        const width = Math.min(560, window.innerWidth - margin * 2);
        const left = Math.min(Math.max(margin, rect.left), window.innerWidth - width - margin);
        panel.style.left = `${left}px`;
        panel.style.width = `${width}px`;
        panel.style.top = `${Math.min(rect.bottom + 8, window.innerHeight - 80)}px`;
        if (rect.bottom + 8 + Math.min(panel.scrollHeight, 420) > window.innerHeight) {
            panel.style.top = `${Math.max(margin, rect.top - Math.min(panel.scrollHeight, 420) - 8)}px`;
        }
    }

    function setOpen(open) {
        panel.hidden = !open;
        input.setAttribute('aria-expanded', String(open));
        if (open) updatePanelPosition();
        else input.removeAttribute('aria-activedescendant');
    }

    function setSelected(index) {
        const options = [...panel.querySelectorAll('[role="option"]')];
        if (!options.length) {
            input.removeAttribute('aria-activedescendant');
            return;
        }
        selectedIndex = (index + options.length) % options.length;
        options.forEach((option, optionIndex) => {
            const active = optionIndex === selectedIndex;
            option.classList.toggle('is-selected', active);
            option.setAttribute('aria-selected', String(active));
        });
        input.setAttribute('aria-activedescendant', options[selectedIndex].id);
        options[selectedIndex].scrollIntoView({ block: 'nearest' });
    }

    function renderResults(query, matches, loading) {
        visibleResults = matches.slice(0, 12);
        selectedIndex = -1;
        const groups = new Map();
        visibleResults.forEach(result => {
            const moduleKey = String(result.module).toLowerCase().replace(/\s+/g, '_');
            const label = modules[moduleKey] || result.module;
            if (!groups.has(label)) groups.set(label, []);
            groups.get(label).push(result);
        });

        let markup = '';
        let statusMarkup = '';
        if (loading) statusMarkup = '<div class="global-search__status" role="status" aria-live="polite"><span class="global-search__spinner"></span>Searching records…</div>';
        let groupIndex = 0;
        for (const [module, results] of groups) {
            const groupId = `globalSearchGroup${groupIndex++}`;
            markup += `<div class="global-search__group" role="group" aria-labelledby="${groupId}"><h2 id="${groupId}">${escapeHtml(module)}</h2>`;
            markup += results.map(result => {
                const resultIndex = visibleResults.indexOf(result);
                const location = result.location || `${module} · ${result.title}`;
                const heading = highlight(result.title, query);
                const exactTitleHasMatch = normalize(result.title).includes(normalize(query));
                const titleMarkup = exactTitleHasMatch ? heading : `<mark class="global-search__alias">${heading}</mark>`;
                return `<button id="globalSearchOption${resultIndex}" type="button" class="global-search__option" role="option" aria-selected="false" data-result-index="${resultIndex}">
                    <span class="global-search__icon" aria-hidden="true">${escapeHtml(iconByType[result.type] || iconByType.section)}</span>
                    <span class="global-search__copy"><strong>${titleMarkup}</strong><small>${escapeHtml(location)}</small></span>
                    <span class="global-search__arrow" aria-hidden="true">↵</span>
                </button>`;
            }).join('');
            markup += '</div>';
        }
        if (!loading && !visibleResults.length) {
            statusMarkup += `<div class="global-search__empty" role="status">No results found${dynamicError ? '<small>Some database results could not be loaded.</small>' : ''}</div>`;
        }
        if (!loading && dynamicError && visibleResults.length) {
            statusMarkup += '<div class="global-search__notice" role="status">Some database results could not be loaded.</div>';
        }
        if (!visibleResults.length && loading) statusMarkup += '<div class="global-search__skeleton">Checking pages and authorized records…</div>';
        panel.innerHTML = `${statusMarkup}<div id="globalSearchListbox" role="listbox" aria-label="Search results">${markup}</div>`;
        input.removeAttribute('aria-activedescendant');
        panel.querySelectorAll('[data-result-index]').forEach(button => {
            button.addEventListener('mouseenter', () => setSelected(Number(button.dataset.resultIndex)));
            button.addEventListener('click', () => navigateTo(visibleResults[Number(button.dataset.resultIndex)]));
        });
        setOpen(true);
    }

    async function readEndpoint(endpoint) {
        const response = await window.rsmApi(endpoint);
        const data = await response.json();
        if (response.status === 401) {
            window.location.href = 'Admin_login.html';
            throw new Error('Your administrator session has expired.');
        }
        if (!response.ok || !data.success) throw new Error(data.message || `Could not search ${endpoint}.`);
        return data;
    }

    async function loadDynamicRecords() {
        if (cachedRecords && Date.now() - cachedAt < 20000) return cachedRecords;
        const endpoints = [
            ['products', 'admin_products.php'],
            ['sales', 'admin_sales_data.php'],
            ['branches', 'admin_branch_comparison.php?branch=all'],
            ['staff', 'admin_staff.php'],
            ['tickets', 'admin_support_tickets.php'],
        ];
        if (recordsPromise) return recordsPromise;
        recordsPromise = (async () => {
            const results = await Promise.all(endpoints.map(async ([key, endpoint]) => {
                try {
                    return { key, data: await readEndpoint(endpoint) };
                } catch (error) {
                    return { key, error: error.message || 'Search data is unavailable.' };
                }
            }));
            const records = {};
            const errors = [];
            results.forEach(result => {
                if (result.data) records[result.key] = result.data;
                if (result.error) errors.push(result.error);
            });
            cachedRecords = records;
            cachedAt = Date.now();
            dynamicError = errors.length ? errors.join(' ') : '';
            return records;
        })();
        try {
            return await recordsPromise;
        } finally {
            recordsPromise = null;
        }
    }

    function buildDynamicResults(records) {
        const results = [];
        const productData = records.products;
        if (productData && Array.isArray(productData.products)) {
            productData.products.forEach(product => {
                const active = Number(product.is_active) === 1;
                const stock = Number(product.stock_qty) || 0;
                const status = !active ? 'archived' : stock === 0 ? 'out of stock low stock restock soon' : stock <= 10 ? 'low stock restock soon' : 'healthy stock';
                results.push({
                    module: 'Inventory',
                    title: product.product_name,
                    location: `Inventory · ${product.category_name || 'Product'} · ${stock} in stock`,
                    targetId: 'stockCatalogueTitle',
                    type: 'record',
                    terms: [product.category_name, product.description, status, 'product name product price stock quantity'],
                    recordType: 'product',
                    recordId: String(product.product_id),
                    archived: !active,
                });
            });
        }
        const salesData = records.sales;
        if (salesData && Array.isArray(salesData.orders)) {
            salesData.orders.forEach(sale => {
                const number = sale.sale_number || `#${sale.order_id || sale.sale_id}`;
                const customer = sale.customer_name || sale.username || 'Customer';
                const productNames = (sale.items || []).map(item => item.product_name).filter(Boolean);
                results.push({
                    module: 'Sales',
                    title: `${number} · ${customer}`,
                    location: `Sales · ${sale.order_day || ''} · ${sale.branch || 'Branch not set'}`,
                    targetId: 'salesTitle',
                    type: 'record',
                    terms: [
                        sale.order_id, sale.sale_id, sale.sale_number, sale.sale_type, sale.customer_name,
                        sale.username, sale.branch, sale.payment_method, sale.delivered_by, sale.location,
                        sale.total_amount, sale.order_time, sale.order_day, ...productNames,
                        ...(sale.items || []).map(item => item.quantity),
                    ],
                    recordType: 'sale',
                    recordId: String(sale.order_id || sale.sale_id),
                    date: sale.order_day,
                });
            });
        }
        const branchData = records.branches;
        if (branchData && Array.isArray(branchData.branches)) {
            branchData.branches.forEach(branch => {
                ['performance', 'inventory', 'forecasting'].forEach((destination, index) => {
                    const targetId = destination === 'performance' ? 'branchComparison' :
                        destination === 'inventory' ? 'adminBranchFilter' : 'forecastBranchFilter';
                    results.push({
                        module: destination === 'performance' ? 'Branches' :
                            destination === 'inventory' ? 'Inventory' : 'Forecasting',
                        title: `${branch.name} · ${modules[destination]}`,
                        location: `${modules[destination]} · Branch record`,
                        targetId,
                        type: 'branch',
                        terms: [branch.name, 'branch', 'branch revenue', 'branch inventory', 'branch forecast', 'branch sales'],
                        branch: branch.name,
                        file: pageFiles[destination],
                        recordType: 'branch',
                        recordId: branch.name,
                        _rank: index,
                    });
                });
            });
        }
        const staffData = records.staff;
        if (staffData && Array.isArray(staffData.staff)) {
            staffData.staff.forEach(account => {
                results.push({
                    module: 'Staff accounts',
                    title: account.full_name,
                    location: `Staff accounts · ${account.role === 'sales' ? 'Sales staff' : 'Delivery staff'} · ${account.branch}`,
                    targetId: 'staffAccountsPanel',
                    type: 'record',
                    terms: [account.role, account.branch, Number(account.is_active) === 1 ? 'active' : 'disabled'],
                    recordType: 'staff',
                    recordId: String(account.staff_id),
                });
            });
        }
        const ticketData = records.tickets;
        if (ticketData && Array.isArray(ticketData.tickets)) {
            ticketData.tickets.forEach(ticket => {
                results.push({
                    module: 'Overview',
                    title: `Ticket #${ticket.ticket_id} · ${ticket.subject || 'Support request'}`,
                    location: `Customer support tickets · ${ticket.status} · ${ticket.branch || 'Branch not set'}`,
                    targetId: 'overviewSupportTicketsPanel',
                    type: 'record',
                    terms: [ticket.category, ticket.priority, ticket.status, ticket.username, ticket.branch, ticket.message],
                    recordType: 'ticket',
                    recordId: String(ticket.ticket_id),
                });
            });
        }
        return results;
    }

    function runSearch(query, records) {
        const normalizedQuery = normalize(query);
        const ranked = [...staticResults, ...buildDynamicResults(records)]
            .map((result, index) => ({ result, index, score: rankResult(result, normalizedQuery) }))
            .filter(item => item.score > 0)
            .sort((left, right) => right.score - left.score || left.index - right.index);
        const visible = ranked.slice(0, 12);
        if (!visible.some(item => item.result.recordType)) {
            const matchingRecord = ranked.find(item => item.result.recordType);
            if (matchingRecord && visible.length) {
                visible[visible.length - 1] = matchingRecord;
                visible.sort((left, right) => right.score - left.score || left.index - right.index);
            }
        }
        return visible.map(item => item.result);
    }

    async function performSearch(query, id) {
        if (query.length < 2) {
            dynamicError = '';
            renderResults(query, [], false);
            setOpen(false);
            return;
        }
        const interim = runSearch(query, cachedRecords || {});
        renderResults(query, interim, true);
        try {
            const records = await loadDynamicRecords();
            if (id !== requestId || input.value.trim() !== query) return;
            renderResults(query, runSearch(query, records), false);
        } catch (error) {
            if (id !== requestId) return;
            dynamicError = error.message || 'Database search is unavailable.';
            renderResults(query, runSearch(query, cachedRecords || {}), false);
        }
    }

    function closeSearch() {
        setOpen(false);
        selectedIndex = -1;
    }

    function getCurrentPageFile() {
        return location.pathname.split('/').pop();
    }

    function findRecord(attribute, value) {
        return [...document.querySelectorAll(`[${attribute}]`)]
            .find(element => element.getAttribute(attribute) === String(value)) || null;
    }

    function pendingStorageKey() {
        return 'rsm_global_search_navigation';
    }

    function revealTargetRecord(pending) {
        if (pending.recordType === 'product') {
            let row = findRecord('data-search-product-id', pending.recordId);
            if (!row) {
                const filter = document.getElementById('inventoryFilter');
                if (filter) {
                    filter.value = pending.archived ? 'archived' : 'all';
                    filter.dispatchEvent(new Event('change', { bubbles: true }));
                    row = findRecord('data-search-product-id', pending.recordId);
                }
            }
            return row;
        }
        if (pending.recordType === 'sale') return findRecord('data-search-sale-id', pending.recordId);
        if (pending.recordType === 'staff') return findRecord('data-search-staff-id', pending.recordId);
        if (pending.recordType === 'ticket') return findRecord('data-search-ticket-id', pending.recordId);
        if (pending.recordType === 'branch') return findRecord('data-search-branch', pending.recordId);
        if (pending.recordType === 'model') return findRecord('data-search-model', pending.recordId);
        return null;
    }

    async function finishNavigation(pending) {
        if (window.rsmAdminPageReady) await window.rsmAdminPageReady;
        let target = revealTargetRecord(pending);
        if (!target && pending.targetId) target = document.getElementById(pending.targetId);
        if (!target && pending.file === pageFiles.forecasting) {
            target = document.getElementById('forecastValidationPanel');
        }
        if (!target) return;
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.classList.add('global-search-highlight');
        window.setTimeout(() => target.classList.remove('global-search-highlight'), 2600);
    }

    function savePending(pending) {
        try {
            sessionStorage.setItem(pendingStorageKey(), JSON.stringify(pending));
        } catch (error) {
            throw new Error('This browser cannot preserve the selected search result. Please enable session storage.');
        }
    }

    function showNavigationError(message) {
        visibleResults = [];
        selectedIndex = -1;
        panel.innerHTML = `<div class="global-search__notice" role="status">${escapeHtml(message)}</div>
            <div id="globalSearchListbox" role="listbox" aria-label="Search results"></div>`;
        setOpen(true);
        input.focus();
    }

    async function navigateTo(result) {
        if (!result) return;
        closeSearch();
        const destination = result.file || pageFiles[result.module === 'Branches' ? 'performance' : result.module.toLowerCase().replace(/\s+/g, '_')];
        if (!destination) return;
        const pending = {
            file: destination,
            targetId: result.targetId,
            recordType: result.recordType || '',
            recordId: result.recordId || '',
            archived: Boolean(result.archived),
        };
        const query = new URLSearchParams();
        const existing = new URLSearchParams(location.search);
        if (['admin_dashboard.html', 'admin_sales.html', 'admin_performance.html'].includes(destination)) {
            if (existing.has('date')) query.set('date', existing.get('date'));
            if (existing.has('period')) query.set('period', existing.get('period'));
        }
        if (result.recordType === 'sale' && result.date) {
            query.set('period', 'day');
            query.set('date', result.date);
            pending.date = result.date;
        }
        const targetUrl = `${destination}${query.size ? `?${query}` : ''}`;
        const destinationBranch = result.branch;
        try {
            savePending(pending);
        } catch (error) {
            showNavigationError(error.message);
            return;
        }
        if (destinationBranch) {
            try {
                const response = await window.rsmApi('admin_branch_context_set.php', {
                    method: 'POST',
                    body: { branch: destinationBranch },
                });
                const data = await response.json();
                if (!response.ok || !data.success) throw new Error(data.message || 'Could not open the selected branch.');
            } catch (error) {
                sessionStorage.removeItem(pendingStorageKey());
                showNavigationError(error.message || 'Could not open the selected branch.');
                return;
            }
        }
        if (destination === getCurrentPageFile() && targetUrl === `${getCurrentPageFile()}${location.search}` && !destinationBranch) {
            sessionStorage.removeItem(pendingStorageKey());
            await finishNavigation(pending);
            return;
        }
        location.href = targetUrl;
    }

    async function restorePendingNavigation() {
        let pending;
        try {
            pending = JSON.parse(sessionStorage.getItem(pendingStorageKey()) || 'null');
            if (!pending || pending.file !== getCurrentPageFile()) return;
            sessionStorage.removeItem(pendingStorageKey());
        } catch (error) {
            console.error('Could not restore the selected global search result.', error);
            return;
        }
        await finishNavigation(pending);
    }

    input.addEventListener('input', () => {
        const query = input.value.trim();
        window.clearTimeout(timer);
        const id = ++requestId;
        if (query.length < 2) {
            dynamicError = '';
            renderResults(query, [], false);
            setOpen(false);
            return;
        }
        renderResults(query, runSearch(query, cachedRecords || {}), true);
        timer = window.setTimeout(() => performSearch(query, id), 300);
    });

    input.addEventListener('focus', () => {
        if (input.value.trim().length >= 2 && panel.innerHTML) setOpen(true);
    });
    input.addEventListener('keydown', event => {
        if (event.key === 'ArrowDown' && !panel.hidden) {
            event.preventDefault();
            setSelected(selectedIndex + 1);
        } else if (event.key === 'ArrowUp' && !panel.hidden) {
            event.preventDefault();
            setSelected(selectedIndex < 0 ? panel.querySelectorAll('[role="option"]').length - 1 : selectedIndex - 1);
        } else if (event.key === 'Enter' && !panel.hidden) {
            event.preventDefault();
            const index = selectedIndex < 0 ? 0 : selectedIndex;
            if (visibleResults[index]) navigateTo(visibleResults[index]);
        } else if (event.key === 'Escape') {
            closeSearch();
            input.blur();
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey
            && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
            event.preventDefault();
            input.focus();
        }
    });
    document.addEventListener('click', event => {
        if (!searchBox.contains(event.target) && !panel.contains(event.target)) closeSearch();
    });
    window.addEventListener('resize', updatePanelPosition);
    window.addEventListener('scroll', updatePanelPosition, true);

    const updateMobilePin = () => {
        const mobile = window.matchMedia('(max-width: 700px)').matches;
        searchBox.classList.toggle('is-pinned-mobile', mobile && brand.getBoundingClientRect().bottom < 0);
        updatePanelPosition();
    };
    window.addEventListener('scroll', updateMobilePin, { passive: true });
    window.addEventListener('resize', updateMobilePin);
    updateMobilePin();

    restorePendingNavigation();
})();
