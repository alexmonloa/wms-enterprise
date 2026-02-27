package com.wms.service;

import com.wms.dto.DashboardStatsDto;
import com.wms.repository.InventoryRepository;
import com.wms.repository.OrderRepository;
import com.wms.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;
    private final InventoryRepository inventoryRepository;

    public DashboardStatsDto getDashboardStats() {
        return new DashboardStatsDto(
                productRepository.count(),
                orderRepository.countActiveOrders(),
                inventoryRepository.countLowStockItems(),
                orderRepository.calculateTotalRevenue()
        );
    }
}
