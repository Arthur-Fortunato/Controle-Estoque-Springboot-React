package com.newcom.estoque.dto;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;

public record SaidaRequest(
        @NotNull
        Long produtoId,

        @NotNull
        @Positive
        BigDecimal quantidade,

        String observacao
) {}