package com.wms.dto;

public record OrderItemRequestDto(
        Long product_id,
        Long warehouse_id,
        Integer quantity
) {}
