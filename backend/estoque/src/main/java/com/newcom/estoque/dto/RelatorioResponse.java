package com.newcom.estoque.dto;

import java.math.BigDecimal;
import java.util.List;

public record RelatorioResponse(
        Long totalMovimentacoes,
        Long totalEntradas,
        Long totalSaidas,
        BigDecimal valorTotalEntradas,
        BigDecimal valorTotalSaidas,
        List<MovimentacaoResponse> movimentacoes
) {
}