package com.newcom.estoque.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class Produto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @Column(unique = true, nullable = false)
    private String codigoBarra;

    @NotNull
    private String nomeProduto;
    @ManyToOne
    @JoinColumn(name = "categoria_id")

    @NotNull
    private Categoria categoria;

    @NotNull
    private String unidade;

    @NotNull
    @PositiveOrZero
    private Integer estoqueMinimo;

    @NotNull
    @PositiveOrZero
    private BigDecimal quantidadeSaldo;

    @NotNull
    @PositiveOrZero
    private BigDecimal custoMedio;

    @NotNull
    @PositiveOrZero
    private BigDecimal valorSaldo;
    private BigDecimal valorUltimoCusto;
    private BigDecimal saldoValorUltimoCusto;
    private BigDecimal precoVenda;
    private BigDecimal valorTotalVenda;

    @Version
    private Long versao;
}
