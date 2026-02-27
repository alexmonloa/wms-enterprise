package com.wms.dto;

import java.math.BigDecimal;

public record InventorySummaryDto(
        Long productId,
        Long warehouseId,
        String sku,
        String productName,
        String categoryName,
        String warehouseName,
        Integer quantity,
        BigDecimal price
) {}