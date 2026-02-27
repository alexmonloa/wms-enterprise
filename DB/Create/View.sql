CREATE OR REPLACE VIEW v_inventory_summary AS
SELECT 
    p.sku AS "Артикул",
    p.name AS "Товар",
    c.name AS "Категорія",
    w.name AS "Склад",
    i.quantity AS "Залишок",
    p.price AS "Ціна за од.",
    (i.quantity * p.price) AS "Загальна вартість залишків"
FROM inventory i
JOIN products p ON i.product_id = p.id
JOIN categories c ON p.category_id = c.id
JOIN warehouses w ON i.warehouse_id = w.id;

CREATE OR REPLACE VIEW v_low_stock_alerts AS
SELECT 
    p.sku,
    p.name AS product_name,
    w.name AS warehouse_name,
    i.quantity,
    s.company_name AS supplier_name,
    s.contact_email AS supplier_email
FROM inventory i
JOIN products p ON i.product_id = p.id
JOIN warehouses w ON i.warehouse_id = w.id
JOIN suppliers s ON p.supplier_id = s.id
WHERE i.quantity <= 10; 