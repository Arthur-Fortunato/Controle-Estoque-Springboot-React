package com.newcom.estoque.dto;

import com.newcom.estoque.entity.TipoMovimentacao;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record MovimentacaoResponse(
        Long id,
        Long produtoId,
        String nomeProduto,
        String nomeUsuario,
        TipoMovimentacao tipo,
        BigDecimal quantidade,
        BigDecimal valorUnitario,
        BigDecimal valorTotal,
        BigDecimal saldoAnterior,
        BigDecimal saldoPosterior,
        LocalDateTime dataMovimentacao,
        String observacao
) {}