package com.newcom.estoque.controller;

import com.newcom.estoque.dto.RelatorioResponse;
import com.newcom.estoque.entity.TipoMovimentacao;
import com.newcom.estoque.service.RelatorioService;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequestMapping("/relatorios")
public class RelatorioController {
    private final RelatorioService relatorioService;

    public RelatorioController(RelatorioService relatorioService) {
        this.relatorioService = relatorioService;
    }

    @GetMapping("/movimentacoes")
    public RelatorioResponse gerarRelatorio(
            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate dataInicial,

            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate dataFinal,

            @RequestParam(required = false)
            Long produtoId,

            @RequestParam(required = false)
            Long categoriaId,

            @RequestParam(required = false)
            TipoMovimentacao tipo,

            @RequestParam(required = false)
            Long usuarioId
    ) {
        return relatorioService.gerarRelatorio(
                dataInicial,
                dataFinal,
                produtoId,
                categoriaId,
                tipo,
                usuarioId
        );
    }
}