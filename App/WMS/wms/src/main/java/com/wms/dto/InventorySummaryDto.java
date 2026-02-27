package com.wms.dto;

import java.math.BigDecimal;

public record InventorySummaryDto(
        String sku,
        String productName,
        String categoryName,
        String warehouseName,
        Integer quantity,
        BigDecimal price
) {}