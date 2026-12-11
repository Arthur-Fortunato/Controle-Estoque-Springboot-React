const API_URL = 'http://localhost:8080/auth';

export async function cadastrarUsuario(nome, email, senha) {
    const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ nome, email, senha })
    });

    if (!response.ok) {
        if (response.status === 409) {
            throw new Error('E-mail já cadastrado.');
        }

        throw new Error('Erro ao realizar cadastro.');
    }

    return response.json();
}

export async function autenticarUsuario(email, senha) {
    const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, senha })
    });

    if (!response.ok) {
        if (response.status === 401) {
            throw new Error('E-mail ou senha inválidos.');
        }

        throw new Error('Erro ao realizar login.');
    }

    return response.json();
}