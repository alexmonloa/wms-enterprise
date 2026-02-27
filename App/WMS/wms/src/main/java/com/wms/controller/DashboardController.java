package com.wms.controller;

import com.wms.dto.DashboardStatsDto;
import com.wms.service.DashboardService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
@Tag(name = "Дашборд (Dashboard)", description = "API для зведеної статистики")
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/stats")
    @Operation(summary = "Отримати статистику для головної панелі")
    public DashboardStatsDto getStats() {
        return dashboardService.getDashboardStats();
    }
}
