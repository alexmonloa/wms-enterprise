CREATE OR REPLACE FUNCTION process_order(
    p_customer_id BIGINT,
    p_items JSONB 
) RETURNS BIGINT AS $$
DECLARE
    v_order_id BIGINT;
    v_total_amount DECIMAL(12, 2) := 0;
    v_item RECORD;
    v_unit_price DECIMAL(10, 2);
    v_available_qty INT;
BEGIN
    INSERT INTO orders (customer_id, status)
    VALUES (p_customer_id, 'PENDING')
    RETURNING id INTO v_order_id;

    FOR v_item IN SELECT * FROM jsonb_to_recordset(p_items) AS x(product_id BIGINT, warehouse_id BIGINT, quantity INT)
    LOOP
        SELECT quantity INTO v_available_qty
        FROM inventory
        WHERE product_id = v_item.product_id AND warehouse_id = v_item.warehouse_id
        FOR UPDATE; 

        IF NOT FOUND THEN
            RAISE EXCEPTION 'Запис у inventory не знайдено для товару % на складі %', v_item.product_id, v_item.warehouse_id;
        END IF;

        IF v_available_qty < v_item.quantity THEN
            RAISE EXCEPTION 'Недостатньо товару %. Доступно: %, Запитано: %', v_item.product_id, v_available_qty, v_item.quantity;
        END IF;

        UPDATE inventory
        SET quantity = quantity - v_item.quantity,
            last_updated = CURRENT_TIMESTAMP
        WHERE product_id = v_item.product_id AND warehouse_id = v_item.warehouse_id;

        SELECT price INTO v_unit_price FROM products WHERE id = v_item.product_id;

        INSERT INTO order_items (order_id, product_id, quantity, unit_price)
        VALUES (v_order_id, v_item.product_id, v_item.quantity, v_unit_price);

        v_total_amount := v_total_amount + (v_unit_price * v_item.quantity);
    END LOOP;

    UPDATE orders SET total_amount = v_total_amount WHERE id = v_order_id;

    RETURN v_order_id;
END;
$$ LANGUAGE plpgsql;