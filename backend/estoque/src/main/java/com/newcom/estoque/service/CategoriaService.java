package com.newcom.estoque.service;

import com.newcom.estoque.entity.Categoria;
import com.newcom.estoque.repository.ICategoriaRepository;

import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class CategoriaService {
    private final ICategoriaRepository categoriaRepository;

    public CategoriaService(ICategoriaRepository categoriaRepository) {
        this.categoriaRepository = categoriaRepository;
    }

    public List<Categoria> listarCategorias() {
        return categoriaRepository.findAll();
    }

    public Categoria buscarCategoria(Long id) {
        return categoriaRepository.findById(id).orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Categoria não encontrada."
                ));
    }

    public Categoria cadastrarCategoria(Categoria categoria) {
        categoria.setId(null);
        return categoriaRepository.save(categoria);
    }

    public Categoria atualizarCategoria(Long id, Categoria categoria) {
        Categoria categoriaExistente = buscarCategoria(id);

        categoriaExistente.setNomeCategoria(categoria.getNomeCategoria());

        categoriaExistente.setDescricao(categoria.getDescricao());

        return categoriaRepository.save(categoriaExistente);
    }

    public void excluirCategoria(Long id) {
        Categoria categoria = buscarCategoria(id);

        categoriaRepository.delete(categoria);
    }
}