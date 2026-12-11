package com.newcom.estoque.dto;

public record LoginResponse(
        String token,
        UsuarioResponse usuario
) {}