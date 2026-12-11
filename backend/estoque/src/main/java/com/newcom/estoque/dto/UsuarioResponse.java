package com.newcom.estoque.dto;

import com.newcom.estoque.entity.Perfil;

public record UsuarioResponse(
        Long id,
        String nome,
        String email,
        Perfil perfil
) {}