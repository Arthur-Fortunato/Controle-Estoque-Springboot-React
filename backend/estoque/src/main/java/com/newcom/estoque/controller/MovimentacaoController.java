package com.newcom.estoque.controller;

import com.newcom.estoque.dto.EntradaRequest;
import com.newcom.estoque.dto.MovimentacaoResponse;
import com.newcom.estoque.dto.SaidaRequest;
import com.newcom.estoque.service.MovimentacaoService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/movimentacoes")
public class MovimentacaoController {
    private final MovimentacaoService movimentacaoService;

    public MovimentacaoController(MovimentacaoService movimentacaoService) {
        this.movimentacaoService = movimentacaoService;
    }

    @PostMapping("/entradas")
    @ResponseStatus(HttpStatus.CREATED)
    public MovimentacaoResponse registrarEntrada(@Valid @RequestBody EntradaRequest request, Authentication authentication) {
        return movimentacaoService.registrarEntrada(request, authentication.getName());
    }

    @GetMapping("/entradas")
    public List<MovimentacaoResponse> listarEntradas() {
        return movimentacaoService.listarEntradas();
    }

    @PostMapping("/saidas")
    @ResponseStatus(HttpStatus.CREATED)
    public MovimentacaoResponse registrarSaida(@Valid @RequestBody SaidaRequest request, Authentication authentication) {
        return movimentacaoService.registrarSaida(request, authentication.getName());
    }

    @GetMapping("/saidas")
    public List<MovimentacaoResponse> listarSaidas() {
        return movimentacaoService.listarSaidas();
    }
}