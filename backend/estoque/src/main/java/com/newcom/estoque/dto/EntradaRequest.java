package com.newcom.estoque.dto;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;

public record EntradaRequest(
        @NotNull
        Long produtoId,

        @NotNull
        @Positive
        BigDecimal quantidade,

        @NotNull
        @PositiveOrZero
        BigDecimal valorUnitario,

        String observacao
) {}