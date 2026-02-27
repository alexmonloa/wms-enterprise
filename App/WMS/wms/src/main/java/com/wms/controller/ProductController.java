package com.wms.controller;

import com.wms.dto.ProductDto;
import com.wms.service.ProductService;
import lombok.RequiredArgsConstructor;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
@Tag(name = "Товари (Products)", description = "API для управління товарами на складі")
public class ProductController {

    private final ProductService productService;

    @GetMapping
    @Operation(
            summary = "Отримати список всіх товарів",
            description = "Повертає повний список товарів із інформацією про категорію",
            tags = {"Товари (Products)"}
    )
    public List<ProductDto> getAllProducts() {
        return productService.getAllProducts().stream()
                .map(product -> new ProductDto(
                        product.getId(),
                        product.getSku(),
                        product.getName(),
                        product.getPrice(),
                        product.getCategory() != null ? product.getCategory().getName() : "Без категорії"
                ))
                .toList();
    }
}
