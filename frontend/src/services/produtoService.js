const API_URL = 'http://localhost:8080/produtos';

function obterHeaders() {
    return {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${sessionStorage.getItem('token')}`
    };
}

export async function listarProdutos() {
    const response = await fetch(API_URL, {
        headers: obterHeaders()
    });

    if (!response.ok) {
        throw new Error('Erro ao listar produtos.');
    }

    return await response.json();
}

export async function cadastrarProduto(produto) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: obterHeaders(),
        body: JSON.stringify(produto)
    });

    if (response.status === 409) {
        throw new Error('Código de barras já cadastrado.');
    }

    if (!response.ok) {
        throw new Error('Erro ao cadastrar produto.');
    }

    return await response.json();
}

export async function atualizarProduto(id, produto) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: obterHeaders(),
        body: JSON.stringify(produto)
    });

    if (response.status === 409) {
        throw new Error('Código de barras já cadastrado.');
    }

    if (!response.ok) {
        throw new Error('Erro ao atualizar produto.');
    }

    return await response.json();
}

export async function excluirProduto(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: obterHeaders()
    });

    if (response.status === 409) {
        throw new Error('Não é possível excluir um produto com saldo ou histórico de movimentações.');
    }

    if (!response.ok) {
        throw new Error('Erro ao excluir produto.');
    }
}