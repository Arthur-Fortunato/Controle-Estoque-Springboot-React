const API_URL = 'http://localhost:8080/categorias';

function obterHeaders() {
    return {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${sessionStorage.getItem('token')}`
    };
}

export async function listarCategorias() {
    const response = await fetch(API_URL, {
        headers: obterHeaders()
    });

    if (!response.ok) {
        throw new Error('Erro ao listar categorias.');
    }

    return await response.json();
}

export async function cadastrarCategoria(categoria) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: obterHeaders(),
        body: JSON.stringify(categoria)
    });

    if (!response.ok) {
        throw new Error('Erro ao cadastrar categoria.');
    }

    return await response.json();
}

export async function atualizarCategoria(id, categoria) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: obterHeaders(),
        body: JSON.stringify(categoria)
    });

    if (!response.ok) {
        throw new Error('Erro ao atualizar categoria.');
    }

    return await response.json();
}

export async function excluirCategoria(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: obterHeaders()
    });

    if (!response.ok) {
        throw new Error('Erro ao excluir categoria.');
    }
}