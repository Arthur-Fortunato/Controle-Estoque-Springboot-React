package com.newcom.estoque.dto;

import java.math.BigDecimal;

public record EstoqueBaixoResponse(
        Long id,
        String nomeProduto,
        String categoria,
        BigDecimal quantidadeSaldo,
        Integer estoqueMinimo
) {}