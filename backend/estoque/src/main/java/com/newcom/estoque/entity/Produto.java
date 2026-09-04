package com.newcom.estoque.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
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
    private Integer estoqueMinimo;
    @NotNull
    @Positive
    private BigDecimal quantidadeSaldo;
    @NotNull
    @Positive
    private BigDecimal custoMedio;
    @NotNull
    @Positive
    private BigDecimal valorSaldo;
    private BigDecimal valorUltimoCusto;
    private BigDecimal saldoValorUltimoCusto;
    private BigDecimal precoVenda;
    private BigDecimal valorTotalVenda;
}
