package com.wms.dto;

import java.math.BigDecimal;

public record DashboardStatsDto(
        long totalProducts,
        long activeOrders,
        long lowStockItems,
        BigDecimal totalRevenue
) {}