TRUNCATE TABLE categories, suppliers, warehouses, products, inventory, customers, orders, order_items RESTART IDENTITY CASCADE;

INSERT INTO categories (name, description) VALUES
('Електроніка', 'Ноутбуки, смартфони, планшети'),
('Периферія', 'Миші, клавіатури, монітори'),
('Аксесуари', 'Кабелі, чохли, перехідники');

INSERT INTO suppliers (company_name, contact_email, phone) VALUES
('Tech Import LLC', 'contact@techimport.com', '+380501112233'),
('Global Gadgets', 'sales@globalgadgets.net', '+380671112233');

INSERT INTO warehouses (name, location, capacity) VALUES
('Головний склад (Київ)', 'Київ, вул. Промислова 10', 5000),
('Резервний склад (Львів)', 'Львів, вул. Складська 5', 2000);

INSERT INTO products (sku, name, description, price, category_id, supplier_id) VALUES
('LAP-MBP-14', 'MacBook Pro 14"', 'Apple M3, 16GB RAM, 512GB SSD', 2000.00, 1, 1),
('PHO-IP15-P', 'iPhone 15 Pro', '256GB, Titanium Black', 1200.00, 1, 2),
('PER-MXM-3', 'Logitech MX Master 3S', 'Бездротова лазерна миша', 100.00, 2, 2),
('ACC-USBC-1M', 'Кабель USB-C 1м', 'Швидка зарядка 100W', 15.50, 3, 1);

INSERT INTO inventory (product_id, warehouse_id, quantity) VALUES
(1, 1, 10),  
(1, 2, 5),   
(2, 1, 20), 
(3, 2, 15), 
(4, 1, 100); 

INSERT INTO customers (first_name, last_name, email, phone) VALUES
('Іван', 'Франко', 'ivan.f@example.com', '+380630001122'),
('Леся', 'Українка', 'lesya.u@example.com', '+380970003344');