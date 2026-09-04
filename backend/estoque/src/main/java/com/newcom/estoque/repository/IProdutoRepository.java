package com.newcom.estoque.repository;

import com.newcom.estoque.entity.Produto;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IProdutoRepository extends JpaRepository<Produto, Long> {
}
