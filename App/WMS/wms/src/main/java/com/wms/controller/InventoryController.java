package com.wms.controller;

import com.wms.dto.InventorySummaryDto;
import com.wms.repository.InventoryRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/inventory")
@RequiredArgsConstructor
@Tag(name = "Склад (Inventory)", description = "API для роботи із залишками")
public class InventoryController {

    private final InventoryRepository inventoryRepository;

    @GetMapping("/summary")
    @Operation(summary = "Отримати зведення по залишкам на складах з можливістю пошуку")
    public List<InventorySummaryDto> getSummary(@RequestParam(required = false) String search) {
        if (search != null && !search.trim().isEmpty()) {
            return inventoryRepository.searchInventorySummary(search.trim());
        }
        return inventoryRepository.getInventorySummary();
    }
}