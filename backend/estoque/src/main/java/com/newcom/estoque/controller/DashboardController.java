package com.newcom.estoque.controller;

import com.newcom.estoque.dto.DashboardResponse;
import com.newcom.estoque.service.DashboardService;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/dashboard")
public class DashboardController {
    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping
    public DashboardResponse buscarIndicadores() {
        return dashboardService.buscarIndicadores();
    }
}