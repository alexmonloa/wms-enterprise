package com.wms.dto;

import java.math.BigDecimal;

public record ProductDto(
        Long id,
        String sku,
        String name,
        BigDecimal price,
        String categoryName
) {}
