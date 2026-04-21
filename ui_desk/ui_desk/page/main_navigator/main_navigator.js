// File: your_app/your_app/page/main_navigator/main_navigator.js

frappe.pages['main_navigator'].on_page_load = function (wrapper) {
	const page = frappe.ui.make_app_page({
		parent: wrapper,
		title: 'ERP Flow Navigator',
		single_column: true
	});

	const routes = [
		{ label: 'Buying Flow', route: 'buying_flow', desc: 'Supplier to payment journey' },
		{ label: 'Selling Flow', route: 'selling_flow', desc: 'Customer to collection journey' },
		{ label: 'Stock Flow', route: 'stock_flow', desc: 'Items, warehouses, and movement controls' },
		{ label: 'Accounts Flow', route: 'accounts_flow', desc: 'Invoices, payments, journals, and banking' }
	];

	$(page.main).html(`
		<div class="erp-flow-shell">
			<style>
				.erp-flow-shell{padding:24px;background:#f8f8f6;min-height:100vh}
				.erp-hero{background:#fff;border:1px solid #e3e3df;border-radius:18px;padding:28px;margin-bottom:20px}
				.erp-hero h1{margin:0 0 8px;font-size:28px}
				.erp-hero p{margin:0;color:#666}
				.erp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}
				.erp-card{background:#fff;border:1px solid #e3e3df;border-radius:16px;padding:20px;box-shadow:0 1px 3px rgba(0,0,0,.04)}
				.erp-card h3{margin:0 0 8px;font-size:18px}
				.erp-card p{margin:0 0 16px;color:#666}
				.erp-btn{display:inline-block;background:#0b6b70;color:#fff;padding:10px 14px;border-radius:10px;text-decoration:none;font-weight:600}
				.erp-btn.secondary{background:#eef6f6;color:#0b6b70}
			</style>

			<div class="erp-hero">
				<h1>ERP Module Navigator</h1>
				<p>Open a process page by module, then jump straight into the related ERPNext doctypes.</p>
			</div>

			<div class="erp-grid">
				${routes.map(r => `
					<div class="erp-card">
						<h3>${r.label}</h3>
						<p>${r.desc}</p>
						<a href="#" class="erp-btn open-route" data-route="${r.route}">Open Page</a>
					</div>
				`).join('')}
			</div>
		</div>
	`);

	$(page.main).find('.open-route').on('click', function (e) {
		e.preventDefault();
		frappe.set_route($(this).data('route'));
	});
};