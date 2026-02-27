package com.wms.service;

import com.wms.dto.OrderRequestDto;
import com.wms.repository.OrderRepository;
import tools.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final ObjectMapper objectMapper;

    @Transactional
    public Long createOrder(OrderRequestDto request) {
        if (request.items() == null || request.items().isEmpty()) {
            throw new IllegalArgumentException("Список товарів (items) не може бути порожнім або відсутнім!");
        }
        try {
            String itemsJson = objectMapper.writeValueAsString(request.items());
            return orderRepository.processOrderInDatabase(request.customerId(), itemsJson);
        } catch (Exception e) {
            throw new RuntimeException("Помилка при обробці замовлення: " + e.getMessage(), e);
        }
    }
}
