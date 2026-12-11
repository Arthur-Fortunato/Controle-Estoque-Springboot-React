package com.newcom.estoque.dto;

import java.math.BigDecimal;
import java.util.List;

public record DashboardResponse(
        long totalProdutos,
        BigDecimal valorEstoque,
        long totalEstoqueBaixo,
        long totalCategorias,
        List<CategoriaQuantidadeResponse> produtosPorCategoria,
        List<EstoqueBaixoResponse> produtosEstoqueBaixo
) {}