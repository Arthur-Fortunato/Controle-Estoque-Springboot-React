package com.newcom.estoque.controller;

import com.newcom.estoque.dto.CadastroRequest;
import com.newcom.estoque.dto.LoginRequest;
import com.newcom.estoque.dto.UsuarioResponse;
import com.newcom.estoque.dto.LoginResponse;
import com.newcom.estoque.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public UsuarioResponse cadastrar(@Valid @RequestBody CadastroRequest request) {
        return authService.cadastrar(request);
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }
}