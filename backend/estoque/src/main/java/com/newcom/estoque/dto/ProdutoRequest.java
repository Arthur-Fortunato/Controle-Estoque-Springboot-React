package com.newcom.estoque.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

public record ProdutoRequest(
        @NotBlank
        String codigoBarra,

        @NotBlank
        String nomeProduto,

        @NotNull
        Long categoriaId,

        @NotBlank
        String unidade,

        @NotNull
        @PositiveOrZero
        Integer estoqueMinimo,

        @NotNull
        @PositiveOrZero
        BigDecimal precoVenda

) {}