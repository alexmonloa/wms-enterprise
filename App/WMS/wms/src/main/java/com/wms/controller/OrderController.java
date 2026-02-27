package com.wms.controller;

import com.wms.dto.OrderRequestDto;
import com.wms.service.OrderService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@Tag(name = "Замовлення (Orders)", description = "API для управління замовленнями та списання товарів зі складу")
public class OrderController {

    private final OrderService orderService;

    @PostMapping
    @Operation(summary = "Створити нове замовлення", description = "Перевіряє залишки на складі та створює транзакцію покупки")
    public ResponseEntity<?> placeOrder(@RequestBody OrderRequestDto request) {
        Long newOrderId = orderService.createOrder(request);
        return ResponseEntity.ok("Замовлення успішно створено. ID: " + newOrderId);
    }
}