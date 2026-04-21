// File: your_app/your_app/page/stock_flow/stock_flow.js

frappe.pages['stock_flow'].on_page_load = function (wrapper) {
	const page = frappe.ui.make_app_page({
		parent: wrapper,
		title: 'Stock Flow',
		single_column: true
	});

	const flow = [
		{ label: 'Item Group', route: ['List', 'Item Group'] },
		{ label: 'Item', route: ['List', 'Item'] },
		{ label: 'Warehouse', route: ['List', 'Warehouse'] },
		{ label: 'Stock Entry', route: ['List', 'Stock Entry'] },
		{ label: 'Stock Reconciliation', route: ['List', 'Stock Reconciliation'] }
	];

	const supporting = [
		{ label: 'Pick List', route: ['List', 'Pick List'] },
		{ label: 'Packing Slip', route: ['List', 'Packing Slip'] },
		{ label: 'Batch', route: ['List', 'Batch'] },
		{ label: 'Serial No', route: ['List', 'Serial No'] }
	];

	render_stock_page(page, {
		title: 'Stock',
		description: 'Control items, warehouse movement, picking, packing, and reconciliation from one page.',
		flow,
		supporting
	});
};

function render_stock_page(page, data) {
	$(page.main).html(`
		<div class="erp-flow-shell">
			<style>
				.erp-flow-shell{padding:24px;background:#f8f8f6;min-height:100vh}
				.erp-card{background:#fff;border:1px solid #e3e3df;border-radius:16px;padding:24px;margin-bottom:18px}
				.erp-title{margin:0 0 8px;font-size:28px}
				.erp-text{margin:0;color:#666}
				.erp-track{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px;align-items:center}
				.erp-step,.erp-link,.erp-back{display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:10px 14px;border-radius:999px;text-decoration:none;border:1px solid #d9d9d4;background:#fff;color:#222;font-weight:600}
				.erp-step{background:#eef6f6;color:#0b6b70;border-color:#cfe6e7}
				.erp-arrow{color:#999}
				.erp-links{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
			</style>

			<div class="erp-card">
				<h1 class="erp-title">${data.title}</h1>
				<p class="erp-text">${data.description}</p>
			</div>

			<div class="erp-card">
				<h3>Core Flow</h3>
				<div class="erp-track">
					${data.flow.map((item, i) => `
						<a href="#" class="erp-step open-target" data-route='${JSON.stringify(item.route)}'>${item.label}</a>
						${i < data.flow.length - 1 ? '<span class="erp-arrow">→</span>' : ''}
					`).join('')}
				</div>
			</div>

			<div class="erp-card">
				<h3>Supporting Doctypes</h3>
				<div class="erp-links">
					${data.supporting.map(item => `
						<a href="#" class="erp-link open-target" data-route='${JSON.stringify(item.route)}'>${item.label}</a>
					`).join('')}
				</div>
			</div>

			<div class="erp-card">
				<a href="#" class="erp-back back-home">Back to Navigator</a>
			</div>
		</div>
	`);

	$(page.main).find('.open-target').on('click', function (e) {
		e.preventDefault();
		const route = JSON.parse($(this).attr('data-route'));
		frappe.set_route(...route);
	});

	$(page.main).find('.back-home').on('click', function (e) {
		e.preventDefault();
		frappe.set_route('main_navigator');
	});
}